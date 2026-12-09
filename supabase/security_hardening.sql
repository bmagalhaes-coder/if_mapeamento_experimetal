-- IF Mapeamento — instalação e endurecimento da autorização no Supabase.
-- Este arquivo mantém o estado público do mapa legível por visitantes.
-- A gravação de mapas é permitida a admin/editor; a restauração só a admin.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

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
insert into public.authorized_users (email, role)
values ('bmagalhaes@acad.ifma.edu.br', 'admin')
on conflict (email) do update set role='admin';

alter table public.authorized_users enable row level security;
alter table public.site_state enable row level security;

-- Remover as políticas/funções públicas antigas antes de substituí-las.
drop policy if exists "admins read authorized users" on public.authorized_users;
drop policy if exists "admins add authorized users" on public.authorized_users;
drop policy if exists "admins remove authorized users" on public.authorized_users;
drop policy if exists "users read own authorization" on public.authorized_users;
drop policy if exists "public read site state" on public.site_state;
drop policy if exists "authorized users insert site state" on public.site_state;
drop policy if exists "authorized users update site state" on public.site_state;
drop function if exists public.ifm_is_admin();
drop function if exists public.ifm_is_authorized();

-- Predicados de autorização usados pelas políticas RLS.
create or replace function private.ifm_is_authorized()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.authorized_users au
    join auth.users u on lower(u.email)=au.email
    where u.id=(select auth.uid())
      and u.email_confirmed_at is not null
      and lower(u.email)=lower(coalesce((select auth.jwt()->>'email'),''))
  );
$$;

create or replace function private.ifm_is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.authorized_users au
    join auth.users u on lower(u.email)=au.email
    where u.id=(select auth.uid())
      and u.email_confirmed_at is not null
      and lower(u.email)=lower(coalesce((select auth.jwt()->>'email'),''))
      and au.role='admin'
  );
$$;

-- Resolve papel pela identidade verificada no JWT + auth.users + allowlist.
create or replace function private.ifm_site_user_role()
returns text language sql stable security definer set search_path = ''
as $$
  select au.role
  from auth.users u
  join public.authorized_users au on au.email=lower(u.email)
  where u.id=(select auth.uid())
    and u.email_confirmed_at is not null
    and lower(u.email)=lower(coalesce((select auth.jwt()->>'email'),''))
  limit 1;
$$;

-- Salvar estado completo do mapa, mas apenas para contas autorizadas.
create or replace function private.ifm_save_site_state(p_state jsonb)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_role text;
begin
  v_role := private.ifm_site_user_role();
  if v_role not in ('admin','editor') then
    raise exception 'Conta não autorizada a editar o mapa.' using errcode='42501';
  end if;

  if p_state is null
     or jsonb_typeof(p_state) <> 'object'
     or not (p_state ?& array['ifm-admin-room-overrides','ifm-admin-map-elements'])
     or (p_state - array['ifm-admin-room-overrides','ifm-admin-map-elements']) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-room-overrides') <> 'object'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements') <> 'object'
     or not ((p_state -> 'ifm-admin-map-elements') ?& array['corredor','parede'])
     or ((p_state -> 'ifm-admin-map-elements') - array['corredor','parede']) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'corredor') <> 'array'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'parede') <> 'array' then
    raise exception 'Formato de estado do mapa inválido.' using errcode='22023';
  end if;

  insert into public.site_state (id,state,updated_by,updated_at)
  values (1,p_state,(select auth.uid()),now())
  on conflict (id) do update
    set state=excluded.state, updated_by=excluded.updated_by, updated_at=excluded.updated_at;
end;
$$;

-- Restaurar a base IFMA 2025: remove somente as personalizações guardadas
-- no banco; o desenho original permanece nos arquivos estáticos do repositório.
create or replace function private.ifm_restore_factory_state()
returns void language plpgsql security definer set search_path = ''
as $$
declare v_role text; v_state jsonb;
begin
  v_role := private.ifm_site_user_role();
  if v_role <> 'admin' then
    raise exception 'Somente administradores podem restaurar o estado de fábrica.'
      using errcode='42501';
  end if;

  v_state := jsonb_build_object(
    'ifm-admin-room-overrides','{}'::jsonb,
    'ifm-admin-map-elements',jsonb_build_object('corredor','[]'::jsonb,'parede','[]'::jsonb)
  );

  insert into public.site_state (id,state,updated_by,updated_at)
  values (1,v_state,(select auth.uid()),now())
  on conflict (id) do update
    set state=excluded.state, updated_by=excluded.updated_by, updated_at=excluded.updated_at;
end;
$$;

revoke all on function private.ifm_is_authorized() from public, anon;
revoke all on function private.ifm_is_admin() from public, anon;
revoke all on function private.ifm_site_user_role() from public, anon;
revoke all on function private.ifm_save_site_state(jsonb) from public, anon;
revoke all on function private.ifm_restore_factory_state() from public, anon;
grant execute on function private.ifm_is_authorized() to authenticated;
grant execute on function private.ifm_is_admin() to authenticated;
grant execute on function private.ifm_site_user_role() to authenticated;
grant execute on function private.ifm_save_site_state(jsonb) to authenticated;
grant execute on function private.ifm_restore_factory_state() to authenticated;

-- Funções RPC públicas são invoker; validação e gravação ficam no schema privado.
create or replace function public.ifm_save_site_state(p_state jsonb)
returns void language sql security invoker set search_path = ''
as $$ select private.ifm_save_site_state(p_state); $$;

create or replace function public.ifm_restore_factory_state()
returns void language sql security invoker set search_path = ''
as $$ select private.ifm_restore_factory_state(); $$;

revoke all on function public.ifm_save_site_state(jsonb) from public, anon;
revoke all on function public.ifm_restore_factory_state() from public, anon;
grant execute on function public.ifm_save_site_state(jsonb) to authenticated;
grant execute on function public.ifm_restore_factory_state() to authenticated;

-- RLS: visitantes leem; usuários autorizados podem salvar temporariamente
-- pelo endpoint antigo até o JavaScript com RPC estar publicado.
create policy "admins read authorized users" on public.authorized_users
for select to authenticated using (private.ifm_is_admin());
create policy "users read own authorization" on public.authorized_users
for select to authenticated using (email=lower(coalesce((select auth.jwt()->>'email'),'')));
create policy "admins add authorized users" on public.authorized_users
for insert to authenticated with check (private.ifm_is_admin());
create policy "admins remove authorized users" on public.authorized_users
for delete to authenticated using (private.ifm_is_admin());

create policy "public read site state" on public.site_state
for select to anon, authenticated using (true);
create policy "authorized users insert site state" on public.site_state
for insert to authenticated with check (private.ifm_is_authorized());
create policy "authorized users update site state" on public.site_state
for update to authenticated using (private.ifm_is_authorized())
with check (private.ifm_is_authorized());

grant select on public.site_state to anon, authenticated;
grant select, insert, delete on public.authorized_users to authenticated;
grant select, insert, update on public.site_state to authenticated;

-- ETAPA FINAL: depois de publicar o novo js/supabase-sync.js e confirmar
-- salvamento + restauração, executar estas linhas para bloquear DML direto:
-- revoke insert, update, delete on public.site_state from anon, authenticated;
-- drop policy if exists "authorized users insert site state" on public.site_state;
-- drop policy if exists "authorized users update site state" on public.site_state;
-- grant select on public.site_state to anon, authenticated;

-- Coordenadora: quando o e-mail Google dela for definido, adicionar como admin:
-- insert into public.authorized_users(email,role)
-- values ('EMAIL_DA_COORDENADORA','admin')
-- on conflict(email) do update set role='admin';
