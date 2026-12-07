-- IF Mapeamento: execute este arquivo no SQL Editor do Supabase.
-- 1) Cria lista de e-mails autorizados e estado compartilhado.
create table if not exists public.authorized_users (
  email text primary key check (email = lower(email)),
  role text not null check (role in ('admin', 'editor')),
  added_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.site_state (
  id integer primary key check (id = 1),
  state jsonb not null default '{"ifm-admin-room-overrides": {}, "ifm-admin-map-elements": {"corredor": [], "parede": []}}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);
insert into public.site_state (id) values (1) on conflict (id) do nothing;

-- E-mail é conferido no token de identidade do Supabase Auth, não no navegador.
create or replace function public.ifm_is_authorized()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (
  select 1 from public.authorized_users au
  where au.email = lower(coalesce(auth.jwt()->>'email',''))
); $$;
create or replace function public.ifm_is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (
  select 1 from public.authorized_users au
  where au.email = lower(coalesce(auth.jwt()->>'email','')) and au.role = 'admin'
); $$;
revoke all on function public.ifm_is_authorized() from public;
revoke all on function public.ifm_is_admin() from public;
grant execute on function public.ifm_is_authorized() to authenticated;
grant execute on function public.ifm_is_admin() to authenticated;

alter table public.authorized_users enable row level security;
alter table public.site_state enable row level security;

drop policy if exists "admins read authorized users" on public.authorized_users;
create policy "admins read authorized users" on public.authorized_users for select to authenticated using (public.ifm_is_admin());
drop policy if exists "users read own authorization" on public.authorized_users;
create policy "users read own authorization" on public.authorized_users for select to authenticated using (email = lower(coalesce(auth.jwt()->>'email', '')));
drop policy if exists "admins add authorized users" on public.authorized_users;
create policy "admins add authorized users" on public.authorized_users for insert to authenticated with check (public.ifm_is_admin());
drop policy if exists "admins remove authorized users" on public.authorized_users;
create policy "admins remove authorized users" on public.authorized_users for delete to authenticated using (public.ifm_is_admin());

drop policy if exists "authorized users read site state" on public.site_state;
drop policy if exists "public read site state" on public.site_state;
-- Qualquer visitante pode consultar o mapa publicado; somente usuários autorizados editam.
create policy "public read site state" on public.site_state for select to anon, authenticated using (true);
drop policy if exists "authorized users update site state" on public.site_state;
create policy "authorized users update site state" on public.site_state for update to authenticated using (public.ifm_is_authorized()) with check (public.ifm_is_authorized());

-- Somente a primeira administradora é cadastrada automaticamente.
insert into public.authorized_users (email, role)
values ('bmagalhaes@acad.ifma.edu.br', 'admin')
on conflict (email) do update set role = 'admin';

-- Depois que a coordenadora informar o e-mail Google que usará para entrar,
-- execute manualmente (substitua o endereço):
-- insert into public.authorized_users (email, role)
-- values ('EMAIL_DA_COORDENADORA', 'admin') on conflict (email) do update set role='admin';

-- Realtime: habilite a tabela site_state em Database > Replication (ou Publications).
