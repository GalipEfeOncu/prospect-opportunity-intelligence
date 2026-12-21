create table public.offer (
  tenant_id uuid not null references public.tenant (id),
  id uuid not null default gen_random_uuid(),
  primary key (tenant_id, id)
);

create table public.offer_version (
  tenant_id uuid not null,
  id uuid not null default gen_random_uuid(),
  offer_id uuid not null,
  version integer not null check (version > 0),
  name text not null check (length(trim(name)) between 1 and 160),
  service_family text not null,
  definition jsonb not null check (jsonb_typeof(definition) = 'object'),
  primary key (tenant_id, id),
  unique (tenant_id, offer_id, version),
  foreign key (tenant_id, offer_id) references public.offer (tenant_id, id)
);

create table public.rubric_version (
  id text primary key,
  service_family text not null
);

insert into public.rubric_version (id, service_family)
values ('appointment-intake-v1', 'appointment-intake');

create table public.entitlement (
  tenant_id uuid primary key references public.tenant (id),
  analysis_limit integer not null check (analysis_limit >= 0)
);

create table public.analysis_run (
  tenant_id uuid not null,
  id uuid not null default gen_random_uuid(),
  offer_version_id uuid not null,
  rubric_version text not null references public.rubric_version (id),
  mode text not null default 'discovery' check (mode = 'discovery'),
  execution_profile text not null default 'demo' check (execution_profile = 'demo'),
  data_origin text not null default 'synthetic' check (data_origin = 'synthetic'),
  state text not null default 'queued' check (
    state in ('queued', 'discovering', 'analyzing', 'completed', 'partial', 'failed', 'canceled')
  ),
  sector text not null check (sector ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(sector) <= 64),
  region text not null check (region ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(region) <= 64),
  target_count integer not null check (target_count between 1 and 20),
  min_fit integer not null check (min_fit between 0 and 100),
  max_analyses integer not null check (max_analyses between target_count and 20),
  idempotency_key text not null check (idempotency_key ~ '^[A-Za-z0-9._:-]{1,128}$'),
  request_hash bytea not null check (octet_length(request_hash) = 32),
  created_at timestamptz not null default now(),
  primary key (tenant_id, id),
  unique (tenant_id, idempotency_key),
  foreign key (tenant_id, offer_version_id) references public.offer_version (tenant_id, id)
);

create unique index analysis_run_one_active_per_tenant
on public.analysis_run (tenant_id)
where state in ('queued', 'discovering', 'analyzing');

create index analysis_run_offer_version_idx on public.analysis_run (tenant_id, offer_version_id);

create table public.job_outbox (
  tenant_id uuid not null,
  run_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (tenant_id, run_id),
  foreign key (tenant_id, run_id) references public.analysis_run (tenant_id, id)
);

create table public.usage_reservation (
  tenant_id uuid not null references public.entitlement (tenant_id),
  run_id uuid not null,
  units integer not null check (units between 1 and 20),
  created_at timestamptz not null default now(),
  primary key (tenant_id, run_id),
  foreign key (tenant_id, run_id) references public.analysis_run (tenant_id, id)
);

alter table public.rubric_version enable row level security;
alter table public.job_outbox enable row level security;
revoke all on public.rubric_version, public.job_outbox from public, anon, authenticated, service_role;

do $$
declare
  relation text;
begin
  foreach relation in array array['offer', 'offer_version', 'entitlement', 'analysis_run', 'usage_reservation']
  loop
    execute format('alter table public.%I enable row level security', relation);
    execute format('revoke all on public.%I from public, anon, authenticated, service_role', relation);
    execute format('grant select on public.%I to authenticated', relation);
    execute format(
      'create policy members_read_own_workspace on public.%I for select to authenticated
       using (exists (
         select 1 from public.membership as member
         where member.tenant_id = %I.tenant_id and member.user_id = (select auth.uid())
       ))',
      relation, relation
    );
  end loop;
end;
$$;

create function public.start_analysis_run(
  p_tenant_id uuid,
  p_offer_version_id uuid,
  p_idempotency_key text,
  p_sector text,
  p_region text,
  p_target_count integer,
  p_min_fit integer,
  p_max_analyses integer
)
returns table (run_id uuid, state text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  session_user_id uuid := auth.uid();
  requested_hash bytea;
  existing public.analysis_run%rowtype;
  new_run_id uuid;
  offer_family text;
  allowance integer;
  reserved bigint;
begin
  if session_user_id is null then
    raise sqlstate 'PT401' using message = 'authentication_required';
  end if;

  -- Lock in workspace-first order. The membership filter rejects foreign workspace IDs.
  perform workspace.id
  from public.tenant as workspace
  where workspace.id = p_tenant_id
    and exists (
      select 1 from public.membership as member
      where member.tenant_id = workspace.id and member.user_id = session_user_id
    )
  for no key update of workspace;
  if not found then
    raise sqlstate 'PT404' using message = 'workspace_not_found';
  end if;

  -- Recheck after any lock wait, and prevent a concurrent membership removal until commit.
  perform 1 from public.membership as member
  where member.tenant_id = p_tenant_id and member.user_id = session_user_id
  for key share;
  if not found then
    raise sqlstate 'PT404' using message = 'workspace_not_found';
  end if;

  if p_offer_version_id is null
    or p_idempotency_key is null or p_idempotency_key !~ '^[A-Za-z0-9._:-]{1,128}$'
    or p_sector is null or length(p_sector) > 64 or p_sector !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
    or p_region is null or length(p_region) > 64 or p_region !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
    or p_target_count is null or p_target_count not between 1 and 20
    or p_min_fit is null or p_min_fit not between 0 and 100
    or p_max_analyses is null or p_max_analyses not between p_target_count and 20
  then
    raise sqlstate 'PT422' using message = 'invalid_research_request';
  end if;

  requested_hash := sha256(convert_to(jsonb_build_array(
    'discovery', p_offer_version_id, p_sector, p_region, p_target_count, p_min_fit, p_max_analyses
  )::text, 'UTF8'));

  select run.* into existing
  from public.analysis_run as run
  where run.tenant_id = p_tenant_id and run.idempotency_key = p_idempotency_key;
  if found then
    if existing.request_hash <> requested_hash then
      raise sqlstate 'PT409' using message = 'idempotency_conflict';
    end if;
    return query select existing.id, existing.state;
    return;
  end if;

  select version.service_family into offer_family
  from public.offer_version as version
  where version.tenant_id = p_tenant_id and version.id = p_offer_version_id;
  if not found then
    raise sqlstate 'PT404' using message = 'offer_version_not_found';
  end if;
  if offer_family <> 'appointment-intake' then
    raise sqlstate 'PT422' using message = 'unsupported_offer';
  end if;

  select entitlement.analysis_limit into allowance
  from public.entitlement as entitlement
  where entitlement.tenant_id = p_tenant_id;
  select coalesce(sum(reservation.units), 0) into reserved
  from public.usage_reservation as reservation
  where reservation.tenant_id = p_tenant_id;
  if allowance is null or reserved + p_max_analyses > allowance then
    raise sqlstate 'PT429' using message = 'analysis_quota_exhausted';
  end if;
  if exists (
    select 1 from public.analysis_run as run
    where run.tenant_id = p_tenant_id and run.state in ('queued', 'discovering', 'analyzing')
  ) then
    raise sqlstate 'PT409' using message = 'active_run_exists';
  end if;

  insert into public.analysis_run (
    tenant_id, offer_version_id, rubric_version, sector, region, target_count, min_fit,
    max_analyses, idempotency_key, request_hash
  ) values (
    p_tenant_id, p_offer_version_id, 'appointment-intake-v1', p_sector, p_region, p_target_count,
    p_min_fit, p_max_analyses, p_idempotency_key, requested_hash
  ) returning id into new_run_id;

  insert into public.job_outbox (tenant_id, run_id) values (p_tenant_id, new_run_id);
  insert into public.usage_reservation (tenant_id, run_id, units)
  values (p_tenant_id, new_run_id, p_max_analyses);

  return query select new_run_id, 'queued'::text;
end;
$$;

revoke all on function public.start_analysis_run(uuid, uuid, text, text, text, integer, integer, integer)
from public, anon, authenticated, service_role;
grant execute on function public.start_analysis_run(uuid, uuid, text, text, text, integer, integer, integer)
to authenticated;

notify pgrst, 'reload schema';
