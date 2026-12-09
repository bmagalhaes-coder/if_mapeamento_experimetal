-- Também movemos os predicados usados por RLS para o schema privado.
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

revoke all on function private.ifm_is_authorized() from public, anon;
revoke all on function private.ifm_is_admin() from public, anon;
grant execute on function private.ifm_is_authorized() to authenticated;
grant execute on function private.ifm_is_admin() to authenticated;

drop policy if exists "admins read authorized users" on public.authorized_users;
create policy "admins read authorized users" on public.authorized_users
for select to authenticated using (private.ifm_is_admin());
drop policy if exists "admins add authorized users" on public.authorized_users;
create policy "admins add authorized users" on public.authorized_users
for insert to authenticated with check (private.ifm_is_admin());
drop policy if exists "admins remove authorized users" on public.authorized_users;
create policy "admins remove authorized users" on public.authorized_users
for delete to authenticated using (private.ifm_is_admin());

drop policy if exists "authorized users insert site state" on public.site_state;
create policy "authorized users insert site state" on public.site_state
for insert to authenticated with check (private.ifm_is_authorized());
drop policy if exists "authorized users update site state" on public.site_state;
create policy "authorized users update site state" on public.site_state
for update to authenticated using (private.ifm_is_authorized())
with check (private.ifm_is_authorized());

revoke all on function public.ifm_is_authorized() from public, anon, authenticated;
revoke all on function public.ifm_is_admin() from public, anon, authenticated;

-- IF Mapeamento — endurecimento das gravações no estado compartilhado.
-- Execute esta parte no SQL Editor do Supabase antes de ativar o novo JS.
-- A remoção de DML direto fica no bloco FINAL e só deve ser aplicada
-- depois que o código atualizado estiver publicado em produção.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.ifm_site_user_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select au.role
  from auth.users as u
  join public.authorized_users as au on au.email = lower(u.email)
  where u.id = (select auth.uid())
    and lower(u.email) = lower(coalesce((select auth.jwt() ->> 'email'), ''))
    and u.email_confirmed_at is not null
  limit 1;
$$;

create or replace function private.ifm_save_site_state(p_state jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare v_role text;
begin
  v_role := private.ifm_site_user_role();
  if v_role not in ('admin', 'editor') then
    raise exception 'Conta não autorizada a editar o mapa.' using errcode = '42501';
  end if;

  if p_state is null
     or jsonb_typeof(p_state) <> 'object'
     or not (p_state ?& array['ifm-admin-room-overrides', 'ifm-admin-map-elements'])
     or (p_state - array['ifm-admin-room-overrides', 'ifm-admin-map-elements']) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-room-overrides') <> 'object'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements') <> 'object'
     or not ((p_state -> 'ifm-admin-map-elements') ?& array['corredor', 'parede'])
     or ((p_state -> 'ifm-admin-map-elements') - array['corredor', 'parede']) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'corredor') <> 'array'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'parede') <> 'array' then
    raise exception 'Formato de estado do mapa inválido.' using errcode = '22023';
  end if;

  insert into public.site_state (id, state, updated_by, updated_at)
  values (1, p_state, (select auth.uid()), now())
  on conflict (id) do update
    set state = excluded.state,
        updated_by = excluded.updated_by,
        updated_at = excluded.updated_at;
end;
$$;

create or replace function private.ifm_restore_factory_state()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare v_role text; v_state jsonb;
begin
  v_role := private.ifm_site_user_role();
  if v_role <> 'admin' then
    raise exception 'Somente administradores podem restaurar o estado de fábrica.'
      using errcode = '42501';
  end if;

  -- A base original do mapa permanece nos arquivos estáticos IFMA 2025.
  -- A restauração remove somente personalizações e elementos do editor.
  v_state := jsonb_build_object(
    'ifm-admin-room-overrides', '{}'::jsonb,
    'ifm-admin-map-elements',
      jsonb_build_object('corredor', '[]'::jsonb, 'parede', '[]'::jsonb)
  );

  insert into public.site_state (id, state, updated_by, updated_at)
  values (1, v_state, (select auth.uid()), now())
  on conflict (id) do update
    set state = excluded.state,
        updated_by = excluded.updated_by,
        updated_at = excluded.updated_at;
end;
$$;

revoke all on function private.ifm_site_user_role() from public, anon;
revoke all on function private.ifm_save_site_state(jsonb) from public, anon;
revoke all on function private.ifm_restore_factory_state() from public, anon;
grant execute on function private.ifm_site_user_role() to authenticated;
grant execute on function private.ifm_save_site_state(jsonb) to authenticated;
grant execute on function private.ifm_restore_factory_state() to authenticated;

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

-- ETAPA FINAL: executar SOMENTE depois de publicar o novo js/supabase-sync.js.
-- Isso bloqueia gravações diretas na tabela; as RPCs acima continuam funcionando.
-- revoke insert, update, delete on public.site_state from anon, authenticated;
-- drop policy if exists "authorized users insert site state" on public.site_state;
-- drop policy if exists "authorized users update site state" on public.site_state;
-- grant select on public.site_state to anon, authenticated;
