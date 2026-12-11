insert into public.tenant (id, name)
values
  ('26161dae-45ac-48db-af2a-54ea3146ec53', 'Örnek Ajans'),
  ('03782654-b38f-4f56-a29a-783378cc7e5e', 'Diğer Örnek Alan')
on conflict (id) do update set name = excluded.name;

insert into public.offer (tenant_id, id)
values
  ('26161dae-45ac-48db-af2a-54ea3146ec53', '7a100000-0000-4000-8000-000000000001'),
  ('03782654-b38f-4f56-a29a-783378cc7e5e', '7a100000-0000-4000-8000-000000000002')
on conflict (tenant_id, id) do nothing;

insert into public.offer_version (tenant_id, id, offer_id, version, name, service_family, definition)
values
  ('26161dae-45ac-48db-af2a-54ea3146ec53', '7a200000-0000-4000-8000-000000000001',
   '7a100000-0000-4000-8000-000000000001', 1, 'Randevu Talebi A', 'appointment-intake',
   '{"problemSolved":"Randevu taleplerini WhatsApp üzerinden düzenler.", "sectors":["appointments"], "regions":["tr-23"], "requiredChannel":"whatsapp", "integrations":["whatsapp"], "exclusions":[]}'),
  ('03782654-b38f-4f56-a29a-783378cc7e5e', '7a200000-0000-4000-8000-000000000002',
   '7a100000-0000-4000-8000-000000000002', 1, 'Randevu Talebi B', 'appointment-intake',
   '{"problemSolved":"Çevrim içi randevu taleplerini yönlendirir.", "sectors":["appointments"], "regions":["tr-44"], "requiredChannel":"whatsapp", "integrations":["whatsapp"], "exclusions":[]}')
on conflict (tenant_id, id) do nothing;

insert into public.entitlement (tenant_id, analysis_limit)
values
  ('26161dae-45ac-48db-af2a-54ea3146ec53', 5),
  ('03782654-b38f-4f56-a29a-783378cc7e5e', 5)
on conflict (tenant_id) do nothing;
