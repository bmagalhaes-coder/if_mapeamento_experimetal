-- Aceita as novas dimensões independentes de largura/altura dos pop-ups.
-- Mantém compatibilidade com configurações antigas no formato scale + anchor.
create or replace function private.ifm_save_site_state(p_state jsonb)
returns void
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_role text;
  v_state jsonb;
begin
  v_role := private.ifm_site_user_role();
  if v_role not in ('admin', 'editor') then
    raise exception 'Conta não autorizada a editar o mapa.'
      using errcode = '42501';
  end if;

  if p_state is null
     or jsonb_typeof(p_state) <> 'object'
     or not (p_state ?& array['ifm-admin-room-overrides', 'ifm-admin-map-elements'])
     or (p_state - array[
       'ifm-admin-room-overrides',
       'ifm-admin-map-elements',
       'ifm-admin-popup-scales'
     ]) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-room-overrides') <> 'object'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements') <> 'object'
     or not ((p_state -> 'ifm-admin-map-elements') ?& array['corredor', 'parede'])
     or ((p_state -> 'ifm-admin-map-elements') - array['corredor', 'parede']) <> '{}'::jsonb
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'corredor') <> 'array'
     or jsonb_typeof(p_state -> 'ifm-admin-map-elements' -> 'parede') <> 'array'
     or (
       p_state ? 'ifm-admin-popup-scales'
       and jsonb_typeof(p_state -> 'ifm-admin-popup-scales') <> 'object'
     )
     or exists (
       select 1
       from jsonb_each(coalesce(p_state -> 'ifm-admin-popup-scales', '{}'::jsonb)) as item(key, value)
       where item.key not in (
         'imagens/biblioteca.png',
         'imagens/cantina.png',
         'imagens/cineteatro.png',
         'imagens/blocoAeB.png',
         'imagens/blocoCeD.png',
         'imagens/refeitorio.png',
         'imagens/quadra.png',
         'imagens/hall.png'
       )
       or jsonb_typeof(item.value) <> 'object'
       or not (
         (
           (item.value ?& array['scale', 'anchor'])
           and (item.value - array['scale', 'anchor']) = '{}'::jsonb
           and jsonb_typeof(item.value -> 'scale') = 'number'
           and (item.value ->> 'scale')::numeric between 0.65 and 1.4
           and jsonb_typeof(item.value -> 'anchor') = 'string'
           and item.value ->> 'anchor' in (
             'center center', 'left top', 'center top', 'right top',
             'right center', 'right bottom', 'center bottom',
             'left bottom', 'left center'
           )
         )
         or
         (
           (item.value ?& array['scaleX', 'scaleY'])
           and (item.value - array['scaleX', 'scaleY']) = '{}'::jsonb
           and jsonb_typeof(item.value -> 'scaleX') = 'number'
           and (item.value ->> 'scaleX')::numeric between 0.65 and 1.4
           and jsonb_typeof(item.value -> 'scaleY') = 'number'
           and (item.value ->> 'scaleY')::numeric between 0.65 and 1.4
         )
       )
     ) then
    raise exception 'Formato de estado do mapa inválido.'
      using errcode = '22023';
  end if;

  -- Mantém compatibilidade com versões anteriores do site que ainda enviam
  -- somente as duas chaves originais do estado compartilhado.
  v_state := p_state || jsonb_build_object(
    'ifm-admin-popup-scales',
    coalesce(p_state -> 'ifm-admin-popup-scales', '{}'::jsonb)
  );

  insert into public.site_state (id, state, updated_by, updated_at)
  values (1, v_state, (select auth.uid()), now())
  on conflict (id) do update
    set state = excluded.state,
        updated_by = excluded.updated_by,
        updated_at = excluded.updated_at;
end;
$function$;
