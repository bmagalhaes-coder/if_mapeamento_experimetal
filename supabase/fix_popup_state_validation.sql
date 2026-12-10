-- Corrige a validação do estado sincronizado para aceitar as cinco chaves
-- enviadas por js/supabase-sync.js e os campos reais dos pop-ups.
create or replace function private.ifm_save_site_state(p_state jsonb)
returns void language plpgsql security definer set search_path = ''
as $function$
declare v_role text; v_state jsonb; v_popups jsonb;
begin
  v_role := private.ifm_site_user_role();
  if v_role not in ('admin','editor') then raise exception 'Conta não autorizada a editar o mapa.' using errcode='42501'; end if;
  if p_state is null or jsonb_typeof(p_state) <> 'object'
    or not (p_state ?& array['ifm-admin-room-overrides','ifm-admin-map-elements','ifm-admin-popup-scales','ifm-admin-popup-triggers','ifm-admin-popup-deleted'])
    or (p_state - array['ifm-admin-room-overrides','ifm-admin-map-elements','ifm-admin-popup-scales','ifm-admin-popup-triggers','ifm-admin-popup-deleted']) <> '{}'::jsonb
    or jsonb_typeof(p_state->'ifm-admin-room-overrides') <> 'object'
    or jsonb_typeof(p_state->'ifm-admin-map-elements') <> 'object'
    or not ((p_state->'ifm-admin-map-elements') ?& array['corredor','parede'])
    or ((p_state->'ifm-admin-map-elements') - array['corredor','parede','popup']) <> '{}'::jsonb
    or jsonb_typeof(p_state->'ifm-admin-map-elements'->'corredor') <> 'array'
    or jsonb_typeof(p_state->'ifm-admin-map-elements'->'parede') <> 'array'
    or ((p_state->'ifm-admin-map-elements') ? 'popup' and jsonb_typeof(p_state->'ifm-admin-map-elements'->'popup') <> 'array')
    or jsonb_array_length(coalesce(p_state->'ifm-admin-map-elements'->'popup','[]'::jsonb)) > 100
    or exists (
      select 1 from jsonb_array_elements(coalesce(p_state->'ifm-admin-map-elements'->'popup','[]'::jsonb)) p
      where jsonb_typeof(p) <> 'object'
        or not (p ?& array['id','nome','andar','formato','largura','altura','x','y'])
        or (p - array['id','nome','andar','formato','largura','altura','x','y','botaoLargura','botaoAltura']) <> '{}'::jsonb
        or jsonb_typeof(p->'id') <> 'string' or length(p->>'id') > 100
        or jsonb_typeof(p->'nome') <> 'string' or length(trim(p->>'nome')) not between 1 and 70
        or jsonb_typeof(p->'andar') <> 'string' or p->>'andar' not in ('terreo','primeiro')
        or jsonb_typeof(p->'formato') <> 'string' or p->>'formato' not in ('quadrado','horizontal','vertical','personalizado')
        or jsonb_typeof(p->'largura') <> 'number' or (p->>'largura')::numeric not between 160 and 900
        or jsonb_typeof(p->'altura') <> 'number' or (p->>'altura')::numeric not between 140 and 900
        or jsonb_typeof(p->'x') <> 'number' or (p->>'x')::numeric not between 0 and 100
        or jsonb_typeof(p->'y') <> 'number' or (p->>'y')::numeric not between 0 and 100
        or (p ? 'botaoLargura' and (jsonb_typeof(p->'botaoLargura') <> 'number' or (p->>'botaoLargura')::numeric not between 0.1 and 100))
        or (p ? 'botaoAltura' and (jsonb_typeof(p->'botaoAltura') <> 'number' or (p->>'botaoAltura')::numeric not between 0.1 and 100))
    )
    or jsonb_typeof(p_state->'ifm-admin-popup-scales') <> 'object'
    or exists (
      select 1 from jsonb_each(p_state->'ifm-admin-popup-scales') item(key,value)
      where (item.key not in ('imagens/biblioteca.png','imagens/cantina.png','imagens/cineteatro.png','imagens/blocoAeB.png','imagens/blocoCeD.png','imagens/refeitorio.png','imagens/quadra.png','imagens/hall.png')
        and not exists (select 1 from jsonb_array_elements(coalesce(p_state->'ifm-admin-map-elements'->'popup','[]'::jsonb)) dynamic_popup where dynamic_popup->>'id'=item.key))
        or jsonb_typeof(item.value) <> 'object'
        or (item.value - array['scale','scaleX','scaleY','anchor','widthPx','heightPx']) <> '{}'::jsonb
        or not (item.value ? 'scale' or item.value ?& array['scaleX','scaleY'])
        or (item.value ? 'scale' and (jsonb_typeof(item.value->'scale') <> 'number' or (item.value->>'scale')::numeric not between 0.2 and 3))
        or ((item.value ? 'scaleX') <> (item.value ? 'scaleY'))
        or (item.value ? 'scaleX' and (jsonb_typeof(item.value->'scaleX') <> 'number' or (item.value->>'scaleX')::numeric not between 0.2 and 3))
        or (item.value ? 'scaleY' and (jsonb_typeof(item.value->'scaleY') <> 'number' or (item.value->>'scaleY')::numeric not between 0.2 and 3))
        or (item.value ? 'anchor' and (jsonb_typeof(item.value->'anchor') <> 'string' or item.value->>'anchor' not in ('center center','left top','center top','right top','right center','right bottom','center bottom','left bottom','left center')))
        or (item.value ? 'widthPx' and (jsonb_typeof(item.value->'widthPx') <> 'number' or (item.value->>'widthPx')::numeric not between 160 and 900))
        or (item.value ? 'heightPx' and (jsonb_typeof(item.value->'heightPx') <> 'number' or (item.value->>'heightPx')::numeric not between 140 and 900))
    )
    or jsonb_typeof(p_state->'ifm-admin-popup-triggers') <> 'object'
    or exists (
      select 1 from jsonb_each(p_state->'ifm-admin-popup-triggers') trigger_item(key,value)
      where jsonb_typeof(trigger_item.value) <> 'object'
        or not (trigger_item.value ?& array['x','y','botaoLargura','botaoAltura'])
        or (trigger_item.value - array['x','y','botaoLargura','botaoAltura','andar','formato']) <> '{}'::jsonb
        or jsonb_typeof(trigger_item.value->'x') <> 'number' or (trigger_item.value->>'x')::numeric not between 0 and 100
        or jsonb_typeof(trigger_item.value->'y') <> 'number' or (trigger_item.value->>'y')::numeric not between 0 and 100
        or jsonb_typeof(trigger_item.value->'botaoLargura') <> 'number' or (trigger_item.value->>'botaoLargura')::numeric not between 0.1 and 100
        or jsonb_typeof(trigger_item.value->'botaoAltura') <> 'number' or (trigger_item.value->>'botaoAltura')::numeric not between 0.1 and 100
        or (trigger_item.value ? 'andar' and (jsonb_typeof(trigger_item.value->'andar') <> 'string' or trigger_item.value->>'andar' not in ('terreo','primeiro')))
        or (trigger_item.value ? 'formato' and (jsonb_typeof(trigger_item.value->'formato') <> 'string' or trigger_item.value->>'formato' not in ('quadrado','horizontal','vertical','personalizado')))
    )
    or jsonb_typeof(p_state->'ifm-admin-popup-deleted') <> 'object'
    or exists (select 1 from jsonb_each(p_state->'ifm-admin-popup-deleted') deleted_item(key,value) where jsonb_typeof(deleted_item.value) <> 'boolean')
  then raise exception 'Formato de estado do mapa inválido.' using errcode='22023'; end if;

  v_popups := coalesce(p_state->'ifm-admin-map-elements'->'popup',(select state->'ifm-admin-map-elements'->'popup' from public.site_state where id=1),'[]'::jsonb);
  v_state := p_state
    || jsonb_build_object('ifm-admin-popup-scales',coalesce(p_state->'ifm-admin-popup-scales','{}'::jsonb))
    || jsonb_build_object('ifm-admin-popup-triggers',coalesce(p_state->'ifm-admin-popup-triggers','{}'::jsonb))
    || jsonb_build_object('ifm-admin-popup-deleted',coalesce(p_state->'ifm-admin-popup-deleted','{}'::jsonb))
    || jsonb_build_object('ifm-admin-map-elements',(p_state->'ifm-admin-map-elements') || jsonb_build_object('popup',v_popups));
  insert into public.site_state(id,state,updated_by,updated_at)
  values(1,v_state,(select auth.uid()),now())
  on conflict(id) do update set state=excluded.state,updated_by=excluded.updated_by,updated_at=excluded.updated_at;
end;
$function$;
