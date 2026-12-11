insert into public.tenant (id, name)
values
  ('26161dae-45ac-48db-af2a-54ea3146ec53', 'Örnek Ajans'),
  ('03782654-b38f-4f56-a29a-783378cc7e5e', 'Diğer Örnek Alan')
on conflict (id) do update set name = excluded.name;
