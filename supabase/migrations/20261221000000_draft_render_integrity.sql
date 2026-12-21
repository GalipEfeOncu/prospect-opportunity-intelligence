-- Four 1,000-character excerpts, the candidate and offer names, the offer
-- description, and the fixed template all fit without truncating a claim.
alter table public.research_draft
  drop constraint research_draft_body_check,
  add constraint research_draft_body_check check (length(body) between 1 and 5200);

create function public.assert_research_draft_rendered(p_tenant_id uuid, p_draft_id uuid)
returns void language plpgsql set search_path = '' as $$
declare
  draft public.research_draft%rowtype;
  candidate_name text;
  offer_name text;
  company_texts text[];
  offer_texts text[];
begin
  -- Keep checks for the same draft ordered when its claims change concurrently.
  select * into draft from public.research_draft
  where (tenant_id, id) = (p_tenant_id, p_draft_id) for no key update;
  if not found then return; end if;

  select name into candidate_name from public.research_candidate
  where (tenant_id, run_id, id) = (draft.tenant_id, draft.run_id, draft.candidate_id);
  select name into offer_name from public.offer_version
  where (tenant_id, id) = (draft.tenant_id, draft.offer_version_id);
  select array_agg(text order by position) filter (where subject = 'company'),
    array_agg(text) filter (where subject = 'offer')
  into company_texts, offer_texts
  from public.research_draft_claim where (tenant_id, draft_id) = (draft.tenant_id, draft.id);

  if company_texts is null or cardinality(offer_texts) is distinct from 1
    or draft.subject is distinct from public.render_draft_subject(offer_name)
    or draft.body is distinct from public.render_draft_body(candidate_name, offer_name, company_texts, offer_texts[1])
  then raise sqlstate 'PT422' using message = 'draft_not_rendered_from_claims'; end if;
end;
$$;

revoke all on function public.assert_research_draft_rendered(uuid, uuid)
  from public, anon, authenticated, service_role;

-- Deferred claim events can run after create_candidate_draft has returned to
-- the caller's role. The trigger needs access to the database-only renderer.
create or replace function public.check_research_draft() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'research_draft' then
    perform public.assert_research_draft_rendered(new.tenant_id, new.id);
  elsif tg_op = 'DELETE' then
    perform public.assert_research_draft_rendered(old.tenant_id, old.draft_id);
  else
    perform public.assert_research_draft_rendered(new.tenant_id, new.draft_id);
  end if;
  return null;
end;
$$;

drop trigger research_draft_render_check on public.research_draft;
create constraint trigger research_draft_render_check
  after insert or update on public.research_draft
  deferrable initially deferred
  for each row execute function public.check_research_draft();

-- Claim updates are already rejected by research_draft_claim_grounded.
create constraint trigger research_draft_claim_render_check
  after insert or delete on public.research_draft_claim
  deferrable initially deferred
  for each row execute function public.check_research_draft();

select public.assert_research_draft_rendered(tenant_id, id) from public.research_draft;
