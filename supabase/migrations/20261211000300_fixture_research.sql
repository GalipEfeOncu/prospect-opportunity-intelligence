alter table public.analysis_run
  add column discovered_count integer not null default 0 check (discovered_count between 0 and 50),
  add column stop_reason text check (stop_reason in (
    'target_met', 'fixture_exhausted', 'no_candidates', 'fixture_unavailable',
    'analysis_limit', 'canceled', 'fixture_error'
  ));

alter table public.job_outbox
  add column lease_id uuid,
  add column lease_until timestamptz,
  add column attempts integer not null default 0 check (attempts between 0 and 3);

alter table public.usage_reservation
  drop constraint usage_reservation_units_check,
  add constraint usage_reservation_units_check check (units between 0 and 20),
  add column settled_at timestamptz;

create table public.research_candidate (
  tenant_id uuid not null,
  run_id uuid not null,
  id uuid not null,
  name text not null check (length(name) between 1 and 160),
  domain text not null check (domain ~ '^[a-z0-9.-]+[.]example$'),
  assessment jsonb check (assessment is null or jsonb_typeof(assessment) = 'object'),
  primary key (tenant_id, run_id, id),
  unique (tenant_id, run_id, domain),
  foreign key (tenant_id, run_id) references public.analysis_run (tenant_id, id)
);

create table public.research_observation (
  tenant_id uuid not null,
  run_id uuid not null,
  candidate_id uuid not null,
  id uuid not null,
  excerpt text not null check (length(excerpt) between 1 and 1000),
  observation jsonb not null check (jsonb_typeof(observation) = 'object'),
  primary key (tenant_id, run_id, candidate_id, id),
  foreign key (tenant_id, run_id, candidate_id)
    references public.research_candidate (tenant_id, run_id, id)
);

do $$
declare
  relation text;
begin
  foreach relation in array array['research_candidate', 'research_observation']
  loop
    execute format('alter table public.%I enable row level security', relation);
    execute format('revoke all on public.%I from public, anon, authenticated, service_role', relation);
    execute format('grant select on public.%I to authenticated', relation);
    execute format(
      'create policy members_read_research on public.%I for select to authenticated
       using (exists (
         select 1 from public.membership as member
         where member.tenant_id = %I.tenant_id and member.user_id = (select auth.uid())
       ))',
      relation, relation
    );
  end loop;
end;
$$;

create function public.claim_fixture_run() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  selected_job public.job_outbox%rowtype;
  selected_run public.analysis_run%rowtype;
  selected_offer public.offer_version%rowtype;
begin
  select job.* into selected_job from public.job_outbox as job
  join public.analysis_run as run on (run.tenant_id, run.id) = (job.tenant_id, job.run_id)
  where run.state in ('queued', 'discovering', 'analyzing')
    and run.execution_profile = 'demo' and run.data_origin = 'synthetic'
    and (job.lease_until is null or job.lease_until <= clock_timestamp())
  order by job.created_at, job.run_id limit 1;
  if not found then return null; end if;

  perform 1 from public.tenant where id = selected_job.tenant_id for no key update skip locked;
  if not found then return null; end if;

  -- Re-read under the workspace lock acquired by admission, publication and cancellation.
  select job.* into selected_job from public.job_outbox as job
  where (job.tenant_id, job.run_id) = (selected_job.tenant_id, selected_job.run_id)
    and (job.lease_until is null or job.lease_until <= clock_timestamp());
  if not found then return null; end if;

  if selected_job.attempts = 3 then
    update public.analysis_run set state = 'failed', stop_reason = 'fixture_error'
    where (tenant_id, id) = (selected_job.tenant_id, selected_job.run_id);
    update public.usage_reservation set units = 0, settled_at = now()
    where (tenant_id, run_id) = (selected_job.tenant_id, selected_job.run_id);
    delete from public.job_outbox where (tenant_id, run_id) = (selected_job.tenant_id, selected_job.run_id);
    return null;
  end if;

  update public.job_outbox set lease_id = gen_random_uuid(),
    lease_until = clock_timestamp() + interval '20 seconds', attempts = attempts + 1
  where (tenant_id, run_id) = (selected_job.tenant_id, selected_job.run_id)
  returning * into selected_job;

  update public.analysis_run set state = 'discovering', discovered_count = 0
  where (tenant_id, id) = (selected_job.tenant_id, selected_job.run_id)
  returning * into selected_run;
  select * into selected_offer from public.offer_version
  where (tenant_id, id) = (selected_run.tenant_id, selected_run.offer_version_id);

  return jsonb_build_object(
    'tenantId', selected_run.tenant_id, 'runId', selected_run.id, 'leaseId', selected_job.lease_id,
    'region', selected_run.region, 'targetCount', selected_run.target_count,
    'threshold', selected_run.min_fit, 'limit', selected_run.max_analyses,
    'rubricVersion', selected_run.rubric_version, 'offer', selected_offer.definition || jsonb_build_object(
      'id', selected_offer.id, 'offerId', selected_offer.offer_id, 'name', selected_offer.name,
      'version', selected_offer.version, 'serviceFamily', selected_offer.service_family
    )
  );
end;
$$;

create function public.mark_fixture_analyzing(p_tenant_id uuid, p_run_id uuid, p_lease_id uuid, p_discovered integer)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from public.tenant where id = p_tenant_id for no key update;
  if not exists (
    select 1 from public.job_outbox
    where (tenant_id, run_id, lease_id) = (p_tenant_id, p_run_id, p_lease_id)
      and lease_until > clock_timestamp()
  ) then return false; end if;
  update public.analysis_run set state = 'analyzing', discovered_count = p_discovered
  where (tenant_id, id) = (p_tenant_id, p_run_id) and state = 'discovering';
  return found;
end;
$$;

create function public.finish_fixture_run(p_tenant_id uuid, p_run_id uuid, p_lease_id uuid, p_candidates jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  selected_run public.analysis_run%rowtype;
  candidate jsonb;
  entry jsonb;
  charged integer := 0;
  qualified integer := 0;
  attempted integer := 0;
  final_state text;
  reason text;
begin
  perform 1 from public.tenant where id = p_tenant_id for no key update;
  if not exists (
    select 1 from public.job_outbox
    where (tenant_id, run_id, lease_id) = (p_tenant_id, p_run_id, p_lease_id)
      and lease_until > clock_timestamp()
  ) then return false; end if;
  select * into selected_run from public.analysis_run
  where (tenant_id, id) = (p_tenant_id, p_run_id) and state in ('discovering', 'analyzing');
  if not found then return false; end if;

  if p_candidates is null then
    final_state := 'failed';
    reason := 'fixture_error';
  else
    if selected_run.state <> 'analyzing' or jsonb_typeof(p_candidates) <> 'array'
      or jsonb_array_length(p_candidates) > least(selected_run.max_analyses, selected_run.discovered_count)
      or (jsonb_array_length(p_candidates) = 0 and selected_run.discovered_count > 0)
    then raise sqlstate 'PT422' using message = 'invalid_fixture_results'; end if;

    for candidate in select jsonb_array_elements(p_candidates)
    loop
      attempted := attempted + 1;
      insert into public.research_candidate (tenant_id, run_id, id, name, domain, assessment)
      values (p_tenant_id, p_run_id, (candidate->>'id')::uuid, candidate->>'name',
        candidate->>'domain', nullif(candidate->'assessment', 'null'::jsonb));
      for entry in select jsonb_array_elements(candidate->'evidence')
      loop
        insert into public.research_observation (tenant_id, run_id, candidate_id, id, excerpt, observation)
        values (p_tenant_id, p_run_id, (candidate->>'id')::uuid,
          (entry#>>'{observation,id}')::uuid, entry->>'excerpt', entry->'observation');
      end loop;
      if jsonb_typeof(candidate->'assessment') = 'object' then
        charged := charged + 1;
        if candidate#>>'{assessment,eligibleForHighFit}' = 'true' then qualified := qualified + 1; end if;
      end if;
    end loop;

    final_state := case
      when attempted = 0 or qualified >= selected_run.target_count then 'completed'
      when charged = 0 then 'failed'
      else 'partial'
    end;
    reason := case
      when attempted = 0 then 'no_candidates'
      when qualified >= selected_run.target_count then 'target_met'
      when charged < attempted then 'fixture_unavailable'
      when attempted < selected_run.discovered_count then 'analysis_limit'
      else 'fixture_exhausted'
    end;
  end if;

  update public.analysis_run set state = final_state, stop_reason = reason
  where (tenant_id, id) = (p_tenant_id, p_run_id);
  update public.usage_reservation set units = charged, settled_at = now()
  where (tenant_id, run_id) = (p_tenant_id, p_run_id);
  delete from public.job_outbox where (tenant_id, run_id) = (p_tenant_id, p_run_id);
  return true;
end;
$$;

create function public.cancel_fixture_run(p_tenant_id uuid, p_run_id uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare
  session_user_id uuid := auth.uid();
  current_state text;
begin
  if session_user_id is null then
    raise sqlstate 'PT401' using message = 'authentication_required';
  end if;
  perform 1 from public.tenant as workspace
  where workspace.id = p_tenant_id and exists (
    select 1 from public.membership as member
    where member.tenant_id = workspace.id and member.user_id = session_user_id
  ) for no key update of workspace;
  if not found then raise sqlstate 'PT404' using message = 'workspace_not_found'; end if;
  perform 1 from public.membership as member
  where member.tenant_id = p_tenant_id and member.user_id = session_user_id for key share;
  if not found then raise sqlstate 'PT404' using message = 'workspace_not_found'; end if;
  select state into current_state from public.analysis_run
  where (tenant_id, id) = (p_tenant_id, p_run_id);
  if not found then raise sqlstate 'PT404' using message = 'run_not_found'; end if;
  if current_state not in ('queued', 'discovering', 'analyzing') then return current_state; end if;

  update public.analysis_run set state = 'canceled', stop_reason = 'canceled'
  where (tenant_id, id) = (p_tenant_id, p_run_id);
  update public.usage_reservation set units = 0, settled_at = now()
  where (tenant_id, run_id) = (p_tenant_id, p_run_id);
  delete from public.job_outbox where (tenant_id, run_id) = (p_tenant_id, p_run_id);
  return 'canceled';
end;
$$;

revoke all on function public.claim_fixture_run(), public.mark_fixture_analyzing(uuid,uuid,uuid,integer),
 public.finish_fixture_run(uuid,uuid,uuid,jsonb), public.cancel_fixture_run(uuid,uuid)
 from public, anon, authenticated, service_role;
grant execute on function public.claim_fixture_run(), public.mark_fixture_analyzing(uuid,uuid,uuid,integer),
 public.finish_fixture_run(uuid,uuid,uuid,jsonb) to service_role;
grant execute on function public.cancel_fixture_run(uuid,uuid) to authenticated;

notify pgrst, 'reload schema';
