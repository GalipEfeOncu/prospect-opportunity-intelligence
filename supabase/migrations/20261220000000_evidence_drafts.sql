-- M1 B6.1: one local template draft per candidate, grounded in stored evidence.
-- The client never supplies draft text. Text is derived inside the database from
-- stored observation excerpts and the run's fixed offer version, and triggers
-- re-check that rule for every write path, including direct SQL.

alter table public.analysis_run
  add constraint analysis_run_offer_version_key unique (tenant_id, id, offer_version_id);

create table public.research_draft (
  tenant_id uuid not null,
  id uuid not null,
  run_id uuid not null,
  candidate_id uuid not null,
  offer_version_id uuid not null,
  subject text not null check (length(subject) between 1 and 220),
  body text not null check (length(body) between 1 and 4000),
  generation_method text not null check (generation_method = 'template'),
  data_origin text not null check (data_origin = 'synthetic'),
  created_at timestamptz not null default now(),
  primary key (tenant_id, id),
  unique (tenant_id, id, run_id, candidate_id, offer_version_id),
  unique (tenant_id, run_id, candidate_id, offer_version_id),
  foreign key (tenant_id, run_id, candidate_id)
    references public.research_candidate (tenant_id, run_id, id),
  foreign key (tenant_id, run_id, offer_version_id)
    references public.analysis_run (tenant_id, id, offer_version_id)
);

create table public.research_draft_claim (
  tenant_id uuid not null,
  draft_id uuid not null,
  position smallint not null check (position between 1 and 20),
  subject text not null check (subject in ('company', 'offer')),
  run_id uuid not null,
  candidate_id uuid not null,
  offer_version_id uuid not null,
  observation_id uuid,
  text text not null check (length(text) between 1 and 1000),
  primary key (tenant_id, draft_id, position),
  check ((subject = 'company') = (observation_id is not null)),
  foreign key (tenant_id, draft_id, run_id, candidate_id, offer_version_id)
    references public.research_draft (tenant_id, id, run_id, candidate_id, offer_version_id),
  foreign key (tenant_id, run_id, candidate_id, observation_id)
    references public.research_observation (tenant_id, run_id, candidate_id, id)
);

create unique index research_draft_claim_one_offer_claim
  on public.research_draft_claim (tenant_id, draft_id) where subject = 'offer';

-- A stored observation may ground a company sentence only when it is a usable,
-- unexpired, supporting observation of a draftable kind. Mirrors the domain
-- package's usableObservation rules; the domain package re-evaluates freshness
-- when a draft is reopened.
create function public.draft_claim_observation_usable(
  p_observation jsonb, p_candidate_id uuid, p_at timestamptz
) returns boolean language plpgsql stable set search_path = '' as $$
declare
  signal_kind text := p_observation #>> '{signal,kind}';
  source_kind text := p_observation #>> '{source,kind}';
  observed numeric;
  expires numeric;
  now_ms numeric := floor(extract(epoch from p_at) * 1000);
begin
  if jsonb_typeof(p_observation) is distinct from 'object'
    or jsonb_typeof(p_observation->'observedAt') is distinct from 'number'
    or p_observation->>'candidateId' is distinct from p_candidate_id::text
    or p_observation->>'status' is distinct from 'observed'
    or p_observation->>'verdict' is distinct from 'supports'
    or jsonb_typeof(p_observation #> '{source,allowedForScoring}') is distinct from 'boolean'
    or p_observation #>> '{source,allowedForScoring}' <> 'true'
    or not coalesce(source_kind = any (array['public_page', 'public_get_check']), false)
    or not coalesce(p_observation->>'confidence' = any (array['high', 'medium']), false)
    or not coalesce(signal_kind = any (array['appointment_service', 'manual_intake', 'intake_issue', 'market']), false)
  then return false; end if;

  if exists (
    select 1 from unnest(array[
      'id', 'source.id', 'source.rightsVersion', 'method',
      'extractorVersion', 'confidenceReason', 'scope', 'reference'
    ]) as required (name)
    where jsonb_typeof(p_observation #> string_to_array(required.name, '.')) is distinct from 'string'
      or btrim(coalesce(p_observation #>> string_to_array(required.name, '.'), '')) = ''
  ) then return false; end if;

  if jsonb_typeof(p_observation #> '{source,url}') is distinct from 'string'
    or (p_observation #>> '{source,url}') !~ '^https?://[^/?#@]+([/?#].*)?$' then return false; end if;

  observed := (p_observation->>'observedAt')::numeric;
  if observed <> floor(observed) or observed <= 0 or observed > now_ms then return false; end if;
  if p_observation ? 'expiresAt' and jsonb_typeof(p_observation->'expiresAt') <> 'null' then
    if jsonb_typeof(p_observation->'expiresAt') <> 'number' then return false; end if;
    expires := (p_observation->>'expiresAt')::numeric;
    if expires < observed or expires <= now_ms then return false; end if;
  end if;
  if now_ms >= observed + 2592000000 then return false; end if;

  if signal_kind = 'intake_issue' and (
    source_kind <> 'public_get_check'
    or jsonb_typeof(p_observation #> '{signal,repeatedStatus}') is distinct from 'number'
    or (p_observation #>> '{signal,repeatedStatus}') not in ('404', '410')
  ) then return false; end if;
  return true;
end;
$$;

create function public.render_draft_subject(p_offer_name text) returns text
language sql immutable set search_path = '' as $$
  select p_offer_name || ' hakkında kısa bir not';
$$;

create function public.render_draft_body(
  p_candidate_name text, p_offer_name text, p_company text[], p_offer text
) returns text language sql immutable set search_path = '' as $$
  select 'Merhaba ' || p_candidate_name || E' ekibi,\n\nHerkese açık örnek sayfalarınızda şunları not ettim:\n'
    || (select string_agg('- ' || claim, E'\n' order by position)
        from unnest(p_company) with ordinality as entry (claim, position))
    || E'\n\nSunduğum hizmet, “' || p_offer_name || '”: ' || p_offer
    || E'\n\nUygun görürseniz kısa bir görüşme için zaman ayırabilirim.\n\nSelamlar';
$$;

create function public.check_research_draft_claim() returns trigger
language plpgsql set search_path = '' as $$
declare
  source_text text;
  stored jsonb;
begin
  if tg_op = 'UPDATE' then
    raise sqlstate 'PT409' using message = 'draft_claim_immutable';
  end if;
  if new.subject = 'company' then
    select excerpt, observation into source_text, stored from public.research_observation
    where (tenant_id, run_id, candidate_id, id) = (new.tenant_id, new.run_id, new.candidate_id, new.observation_id);
    if not found or new.text is distinct from source_text
      or not public.draft_claim_observation_usable(stored, new.candidate_id, clock_timestamp())
    then raise sqlstate 'PT422' using message = 'draft_claim_not_grounded'; end if;
  else
    select definition->>'problemSolved' into source_text from public.offer_version
    where (tenant_id, id) = (new.tenant_id, new.offer_version_id);
    if not found or new.text is distinct from source_text then
      raise sqlstate 'PT422' using message = 'draft_claim_not_grounded';
    end if;
  end if;
  return new;
end;
$$;

create trigger research_draft_claim_grounded
  before insert or update on public.research_draft_claim
  for each row execute function public.check_research_draft_claim();

-- A draft row must equal what the template renders from its stored claims.
create function public.check_research_draft() returns trigger
language plpgsql set search_path = '' as $$
declare
  candidate_name text;
  offer_name text;
  company_texts text[];
  offer_texts text[];
begin
  select name into candidate_name from public.research_candidate
  where (tenant_id, run_id, id) = (new.tenant_id, new.run_id, new.candidate_id);
  select name into offer_name from public.offer_version
  where (tenant_id, id) = (new.tenant_id, new.offer_version_id);
  select array_agg(text order by position) filter (where subject = 'company'),
    array_agg(text) filter (where subject = 'offer')
  into company_texts, offer_texts
  from public.research_draft_claim where (tenant_id, draft_id) = (new.tenant_id, new.id);
  if company_texts is null or cardinality(offer_texts) is distinct from 1
    or new.subject is distinct from public.render_draft_subject(offer_name)
    or new.body is distinct from public.render_draft_body(candidate_name, offer_name, company_texts, offer_texts[1])
  then raise sqlstate 'PT422' using message = 'draft_not_rendered_from_claims'; end if;
  return null;
end;
$$;

create constraint trigger research_draft_render_check
  after insert on public.research_draft
  deferrable initially deferred
  for each row execute function public.check_research_draft();

do $$
declare
  relation text;
begin
  foreach relation in array array['research_draft', 'research_draft_claim']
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

create function public.create_candidate_draft(
  p_tenant_id uuid, p_run_id uuid, p_candidate_id uuid, p_offer_version_id uuid
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  session_user_id uuid := auth.uid();
  selected_run public.analysis_run%rowtype;
  selected_candidate public.research_candidate%rowtype;
  selected_offer public.offer_version%rowtype;
  existing_id uuid;
  new_id uuid := gen_random_uuid();
  company_ids uuid[];
  company_texts text[];
  offer_text text;
  index integer;
begin
  if session_user_id is null then
    raise sqlstate 'PT401' using message = 'authentication_required';
  end if;
  -- Same workspace lock as admission, publication and cancellation.
  perform 1 from public.tenant as workspace
  where workspace.id = p_tenant_id and exists (
    select 1 from public.membership as member
    where member.tenant_id = workspace.id and member.user_id = session_user_id
  ) for no key update of workspace;
  if not found then raise sqlstate 'PT404' using message = 'workspace_not_found'; end if;

  select * into selected_run from public.analysis_run where (tenant_id, id) = (p_tenant_id, p_run_id);
  if not found then raise sqlstate 'PT404' using message = 'run_not_found'; end if;
  if selected_run.offer_version_id <> p_offer_version_id then
    raise sqlstate 'PT409' using message = 'offer_version_mismatch';
  end if;
  if selected_run.state not in ('completed', 'partial') then
    raise sqlstate 'PT409' using message = 'run_not_ready';
  end if;
  select * into selected_candidate from public.research_candidate
  where (tenant_id, run_id, id) = (p_tenant_id, p_run_id, p_candidate_id);
  if not found then raise sqlstate 'PT404' using message = 'candidate_not_found'; end if;
  if selected_candidate.assessment->>'status' is distinct from 'evaluated' then
    raise sqlstate 'PT422' using message = 'candidate_not_draftable';
  end if;

  select id into existing_id from public.research_draft
  where (tenant_id, run_id, candidate_id, offer_version_id) = (p_tenant_id, p_run_id, p_candidate_id, p_offer_version_id);
  if found then return jsonb_build_object('draft_id', existing_id, 'created', false); end if;

  select array_agg(entry.id order by entry.rank, entry.id), array_agg(entry.excerpt order by entry.rank, entry.id)
  into company_ids, company_texts
  from (
    select o.id, o.excerpt, case o.observation #>> '{signal,kind}'
        when 'appointment_service' then 1 when 'manual_intake' then 2 when 'market' then 3 else 4 end as rank
    from public.research_observation as o
    where (o.tenant_id, o.run_id, o.candidate_id) = (p_tenant_id, p_run_id, p_candidate_id)
      and public.draft_claim_observation_usable(o.observation, o.candidate_id, clock_timestamp())
    order by 3, 1 limit 4
  ) as entry;
  if company_ids is null then raise sqlstate 'PT422' using message = 'no_usable_evidence'; end if;

  select * into selected_offer from public.offer_version where (tenant_id, id) = (p_tenant_id, p_offer_version_id);
  offer_text := selected_offer.definition->>'problemSolved';

  insert into public.research_draft (
    tenant_id, id, run_id, candidate_id, offer_version_id, subject, body, generation_method, data_origin
  ) values (
    p_tenant_id, new_id, p_run_id, p_candidate_id, p_offer_version_id,
    public.render_draft_subject(selected_offer.name),
    public.render_draft_body(selected_candidate.name, selected_offer.name, company_texts, offer_text),
    'template', 'synthetic'
  );
  for index in 1 .. cardinality(company_ids) loop
    insert into public.research_draft_claim (
      tenant_id, draft_id, position, subject, run_id, candidate_id, offer_version_id, observation_id, text
    ) values (
      p_tenant_id, new_id, index, 'company', p_run_id, p_candidate_id, p_offer_version_id,
      company_ids[index], company_texts[index]
    );
  end loop;
  insert into public.research_draft_claim (
    tenant_id, draft_id, position, subject, run_id, candidate_id, offer_version_id, text
  ) values (
    p_tenant_id, new_id, cardinality(company_ids) + 1, 'offer', p_run_id, p_candidate_id,
    p_offer_version_id, offer_text
  );
  set constraints public.research_draft_render_check immediate;
  return jsonb_build_object('draft_id', new_id, 'created', true);
end;
$$;

revoke all on function
  public.draft_claim_observation_usable(jsonb, uuid, timestamptz),
  public.render_draft_subject(text),
  public.render_draft_body(text, text, text[], text),
  public.check_research_draft_claim(),
  public.check_research_draft(),
  public.create_candidate_draft(uuid, uuid, uuid, uuid)
  from public, anon, authenticated, service_role;
grant execute on function public.create_candidate_draft(uuid, uuid, uuid, uuid) to authenticated;

notify pgrst, 'reload schema';
