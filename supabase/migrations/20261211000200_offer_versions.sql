create function public.save_appointment_offer(
  p_tenant_id uuid,
  p_offer_id uuid,
  p_expected_version integer,
  p_name text,
  p_problem text,
  p_regions text[],
  p_exclusion text,
  p_price_min integer,
  p_price_max integer
)
returns table (offer_id uuid, version_id uuid, version integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  session_user_id uuid := auth.uid();
  selected_offer uuid := p_offer_id;
  next_version integer;
  new_version_id uuid;
  snapshot jsonb;
begin
  if session_user_id is null then
    raise sqlstate 'PT401' using message = 'authentication_required';
  end if;
  perform workspace.id from public.tenant as workspace
  where workspace.id = p_tenant_id and exists (
    select 1 from public.membership as member
    where member.tenant_id = workspace.id and member.user_id = session_user_id
  ) for no key update of workspace;
  if not found then
    raise sqlstate 'PT404' using message = 'workspace_not_found';
  end if;
  perform 1 from public.membership as member
  where member.tenant_id = p_tenant_id and member.user_id = session_user_id for key share;
  if not found then
    raise sqlstate 'PT404' using message = 'workspace_not_found';
  end if;

  if p_name is null or length(trim(p_name)) not between 1 and 120
    or p_problem is null or length(trim(p_problem)) not between 1 and 480
    or p_regions is null or cardinality(p_regions) not between 1 and 2
    or not (p_regions <@ array['tr-23', 'tr-44']::text[])
    or cardinality(p_regions) <> (select count(distinct region) from unnest(p_regions) as region)
    or length(coalesce(p_exclusion, '')) > 240
    or (p_price_min is null) <> (p_price_max is null)
    or (p_price_min is not null and (p_price_min < 0 or p_price_max < p_price_min or p_price_max > 1000000))
    or (p_offer_id is null) <> (p_expected_version is null)
  then
    raise sqlstate 'PT422' using message = 'invalid_offer';
  end if;

  if selected_offer is null then
    insert into public.offer (tenant_id) values (p_tenant_id) returning id into selected_offer;
    next_version := 1;
  else
    select max(item.version) into next_version from public.offer_version as item
    where item.tenant_id = p_tenant_id and item.offer_id = selected_offer;
    if next_version is null then
      raise sqlstate 'PT404' using message = 'offer_not_found';
    end if;
    if next_version <> p_expected_version then
      raise sqlstate 'PT409' using message = 'offer_version_conflict';
    end if;
    next_version := next_version + 1;
  end if;

  snapshot := jsonb_build_object(
    'problemSolved', trim(p_problem),
    'sectors', array['appointments'],
    'regions', p_regions,
    'requiredChannel', 'whatsapp',
    'integrations', array['whatsapp'],
    'exclusions', case when coalesce(trim(p_exclusion), '') = '' then '[]'::jsonb
      else jsonb_build_array(jsonb_build_object('id', 'offer-exclusion', 'description', trim(p_exclusion))) end
  );
  if p_price_min is not null then
    snapshot := snapshot || jsonb_build_object('priceRange',
      jsonb_build_object('minMinor', p_price_min * 100, 'maxMinor', p_price_max * 100, 'currency', 'TRY'));
  end if;
  insert into public.offer_version (tenant_id, offer_id, version, name, service_family, definition)
  values (p_tenant_id, selected_offer, next_version, trim(p_name), 'appointment-intake', snapshot)
  returning id into new_version_id;
  return query select selected_offer, new_version_id, next_version;
end;
$$;

revoke all on function public.save_appointment_offer(uuid, uuid, integer, text, text, text[], text, integer, integer)
from public, anon, authenticated, service_role;
grant execute on function public.save_appointment_offer(uuid, uuid, integer, text, text, text[], text, integer, integer)
to authenticated;

notify pgrst, 'reload schema';
