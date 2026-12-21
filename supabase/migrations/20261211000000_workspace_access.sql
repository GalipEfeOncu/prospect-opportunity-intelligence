create table public.tenant (
  id uuid primary key,
  name text not null check (length(trim(name)) between 1 and 160)
);

create table public.membership (
  tenant_id uuid not null references public.tenant (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role = 'owner'),
  primary key (tenant_id, user_id)
);

create index membership_user_id_idx on public.membership (user_id);

alter table public.tenant enable row level security;
alter table public.membership enable row level security;

revoke all on public.tenant, public.membership from public, anon, authenticated;
grant select on public.tenant, public.membership to authenticated;
grant select, insert, update on public.tenant, public.membership to service_role;

create policy members_read_own_membership on public.membership
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy members_read_own_workspace on public.tenant
  for select to authenticated
  using (
    exists (
      select 1
      from public.membership as member
      where member.tenant_id = tenant.id and member.user_id = (select auth.uid())
    )
  );
