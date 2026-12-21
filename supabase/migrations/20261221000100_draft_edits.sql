alter table public.research_draft
  add column revision integer not null default 1 check (revision > 0),
  add column subject_style text not null default 'note' check (subject_style in ('note', 'meeting')),
  add column closing_style text not null default 'meeting' check (closing_style in ('meeting', 'details')),
  add column selected_positions smallint[] check (cardinality(selected_positions) between 1 and 4);

create function public.render_draft_body(
  p_candidate_name text, p_offer_name text, p_company text[], p_offer text, p_closing_style text
) returns text language sql immutable set search_path = '' as $$
  select 'Merhaba ' || p_candidate_name || E' ekibi,\n\nHerkese açık örnek sayfalarınızda şunları not ettim:\n'
    || (select string_agg('- ' || claim, E'\n' order by position)
        from unnest(p_company) with ordinality as entry (claim, position))
    || E'\n\nSunduğum hizmet, “' || p_offer_name || '”: ' || p_offer || E'\n\n'
    || case p_closing_style when 'details' then 'Dilerseniz ayrıntıları kısa bir görüşmede paylaşabilirim.'
       else 'Uygun görürseniz kısa bir görüşme için zaman ayırabilirim.' end || E'\n\nSelamlar';
$$;

create or replace function public.render_draft_body(
  p_candidate_name text, p_offer_name text, p_company text[], p_offer text
) returns text language sql immutable set search_path = '' as $$
  select public.render_draft_body(p_candidate_name, p_offer_name, p_company, p_offer, 'meeting');
$$;

create function public.draft_rendered_fields(draft public.research_draft)
returns table (subject text, body text) language sql stable set search_path = '' as $$
  with claims as (
    select
      array_agg(claim.text order by coalesce(array_position(draft.selected_positions, claim.position), claim.position::integer))
        filter (where claim.subject = 'company' and
          (draft.selected_positions is null or claim.position = any(draft.selected_positions))) as company_texts,
      array_agg(claim.text) filter (where claim.subject = 'offer') as offer_texts
    from public.research_draft_claim as claim
    where (claim.tenant_id, claim.draft_id) = (draft.tenant_id, draft.id)
  )
  select case draft.subject_style
      when 'meeting' then offer.name || ' için görüşme önerisi'
      else public.render_draft_subject(offer.name) end,
    public.render_draft_body(candidate.name, offer.name, claims.company_texts, claims.offer_texts[1], draft.closing_style)
  from public.research_candidate as candidate
  join public.offer_version as offer on (offer.tenant_id, offer.id) = (draft.tenant_id, draft.offer_version_id)
  cross join claims
  where (candidate.tenant_id, candidate.run_id, candidate.id) = (draft.tenant_id, draft.run_id, draft.candidate_id)
    and cardinality(claims.company_texts) > 0 and cardinality(claims.offer_texts) = 1
    and (draft.selected_positions is null or cardinality(claims.company_texts) = cardinality(draft.selected_positions));
$$;

create or replace function public.assert_research_draft_rendered(p_tenant_id uuid, p_draft_id uuid)
returns void language plpgsql set search_path = '' as $$
declare
  draft public.research_draft%rowtype;
  rendered record;
begin
  select * into draft from public.research_draft
  where (tenant_id, id) = (p_tenant_id, p_draft_id) for no key update;
  if not found then return; end if;

  select * into rendered from public.draft_rendered_fields(draft);
  if not found or draft.subject is distinct from rendered.subject or draft.body is distinct from rendered.body
  then raise sqlstate 'PT422' using message = 'draft_not_rendered_from_claims'; end if;
end;
$$;

create function public.revise_candidate_draft(
  p_tenant_id uuid, p_draft_id uuid, p_expected_revision integer,
  p_subject_style text, p_closing_style text, p_positions smallint[]
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  session_user_id uuid := auth.uid();
  checked_at timestamptz;
  draft public.research_draft%rowtype;
  rendered record;
begin
  if session_user_id is null then raise sqlstate 'PT401' using message = 'authentication_required'; end if;
  perform 1 from public.tenant as workspace where workspace.id = p_tenant_id and exists (
    select 1 from public.membership as member where member.tenant_id = workspace.id and member.user_id = session_user_id
  ) for no key update of workspace;
  if not found then raise sqlstate 'PT404' using message = 'workspace_not_found'; end if;
  perform 1 from public.membership where tenant_id = p_tenant_id and user_id = session_user_id for key share;
  if not found then raise sqlstate 'PT404' using message = 'workspace_not_found'; end if;
  select * into draft from public.research_draft where (tenant_id, id) = (p_tenant_id, p_draft_id) for no key update;
  if not found then raise sqlstate 'PT404' using message = 'draft_not_found'; end if;
  if draft.revision is distinct from p_expected_revision then raise sqlstate 'PT409' using message = 'draft_version_conflict'; end if;

  if p_subject_style is null or p_subject_style not in ('note', 'meeting')
    or p_closing_style is null or p_closing_style not in ('meeting', 'details')
    or p_positions is null or cardinality(p_positions) not between 1 and 4
    or array_ndims(p_positions) is distinct from 1
  then raise sqlstate 'PT422' using message = 'invalid_draft_edit'; end if;

  draft.subject_style := p_subject_style;
  draft.closing_style := p_closing_style;
  draft.selected_positions := p_positions;
  select * into rendered from public.draft_rendered_fields(draft);
  if not found then raise sqlstate 'PT422' using message = 'invalid_draft_edit'; end if;

  checked_at := clock_timestamp();
  if exists (
    select 1 from public.research_draft_claim as claim
    left join public.research_observation as observation
      on (observation.tenant_id, observation.run_id, observation.candidate_id, observation.id)
        = (claim.tenant_id, claim.run_id, claim.candidate_id, claim.observation_id)
    where (claim.tenant_id, claim.draft_id) = (p_tenant_id, p_draft_id)
      and claim.subject = 'company' and claim.position = any(p_positions)
      and (claim.text is distinct from observation.excerpt
        or not public.draft_claim_observation_usable(observation.observation, draft.candidate_id, checked_at))
  ) then raise sqlstate 'PT422' using message = 'draft_evidence_required'; end if;

  update public.research_draft set subject = rendered.subject, body = rendered.body,
    subject_style = draft.subject_style, closing_style = draft.closing_style,
    selected_positions = draft.selected_positions, revision = draft.revision + 1
  where (tenant_id, id) = (p_tenant_id, p_draft_id);
  return jsonb_build_object('revision', draft.revision + 1);
end;
$$;

revoke all on function public.render_draft_body(text, text, text[], text, text),
  public.draft_rendered_fields(public.research_draft),
  public.revise_candidate_draft(uuid, uuid, integer, text, text, smallint[])
  from public, anon, authenticated, service_role;
grant execute on function public.revise_candidate_draft(uuid, uuid, integer, text, text, smallint[]) to authenticated;

select public.assert_research_draft_rendered(tenant_id, id) from public.research_draft;
notify pgrst, 'reload schema';
