-- Recuperação de pop-ups excluídos e de seus elementos internos.
-- A coluna guarda snapshots somente nas 100 atualizações mais recentes.

alter table public.site_state_history
  add column if not exists recoverable_popups jsonb not null default '{}'::jsonb;

create or replace function private.ifm_log_site_state_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  sections text[] := array[]::text[];
  details_json jsonb := '[]'::jsonb;
  recoverable jsonb := '{}'::jsonb;
  recoverable_popup_data jsonb := '{}'::jsonb;
  old_rooms jsonb := coalesce(old.state->'ifm-admin-room-overrides','{}'::jsonb);
  new_rooms jsonb := coalesce(new.state->'ifm-admin-room-overrides','{}'::jsonb);
  old_elements jsonb := coalesce(old.state->'ifm-admin-map-elements','{}'::jsonb);
  new_elements jsonb := coalesce(new.state->'ifm-admin-map-elements','{}'::jsonb);
  old_deleted_popups jsonb := coalesce(old.state->'ifm-admin-popup-deleted','{}'::jsonb);
  new_deleted_popups jsonb := coalesce(new.state->'ifm-admin-popup-deleted','{}'::jsonb);
  old_popup_scales jsonb := coalesce(old.state->'ifm-admin-popup-scales','{}'::jsonb);
  old_popup_triggers jsonb := coalesce(old.state->'ifm-admin-popup-triggers','{}'::jsonb);
  room_key text;
  room_value jsonb;
  matched_key text;
  matched_value jsonb;
  old_prefix text;
  new_prefix text;
  renamed_labels text[] := array[]::text[];
  deleted_popup_labels text[] := array[]::text[];
  description_text text;
  popup_record record;
  popup_id text;
  popup_rooms jsonb;
  popup_walls jsonb;
  popup_corridors jsonb;
begin
  if old.state is not distinct from new.state then return new; end if;
  details_json := private.ifm_jsonb_diff(old.state,new.state,'');

  -- Renomeações de salas mantêm o mesmo _id e não são tratadas como exclusões.
  for room_key, room_value in
    select key,value from jsonb_each(old_rooms) where not (new_rooms ? key)
  loop
    matched_key := null;
    matched_value := null;
    if nullif(room_value->>'_id','') is not null then
      select key,value into matched_key,matched_value
        from jsonb_each(new_rooms)
       where value->>'_id' = room_value->>'_id'
       limit 1;
    end if;

    if matched_key is not null then
      old_prefix := 'ifm-admin-room-overrides.' || room_key;
      new_prefix := 'ifm-admin-room-overrides.' || matched_key;
      select coalesce(jsonb_agg(d),'[]'::jsonb) into details_json
        from jsonb_array_elements(details_json) d
       where left(d->>'campo',length(old_prefix)) <> old_prefix
         and left(d->>'campo',length(new_prefix)) <> new_prefix;
      details_json := details_json ||
        private.ifm_jsonb_diff(room_value,matched_value,'ifm-admin-room-overrides.' || matched_key);
      renamed_labels := array_append(renamed_labels, room_key || ' → ' || matched_key);
    elsif jsonb_typeof(room_value)='object'
       and not coalesce((room_value->>'_deleted')::boolean,false) then
      recoverable := recoverable || jsonb_build_object(room_key,room_value);
    end if;
  end loop;

  -- Pop-ups criados no editor: salva o pop-up e todos os elementos vinculados
  -- (paredes, corredores e posições popupSq/popupBtn das salas) antes da remoção.
  for popup_record in
    select value from jsonb_array_elements(coalesce(old_elements->'popup','[]'::jsonb)) as p(value)
  loop
    popup_id := popup_record.value->>'id';
    if nullif(popup_id,'') is null then continue; end if;
    if exists (
      select 1 from jsonb_array_elements(coalesce(new_elements->'popup','[]'::jsonb)) as p(value)
       where p.value->>'id' = popup_id
    ) then continue; end if;

    select coalesce(jsonb_agg(e.value),'[]'::jsonb) into popup_walls
      from jsonb_array_elements(coalesce(old_elements->'parede','[]'::jsonb)) as e(value)
     where e.value->>'popup' = popup_id;
    select coalesce(jsonb_agg(e.value),'[]'::jsonb) into popup_corridors
      from jsonb_array_elements(coalesce(old_elements->'corredor','[]'::jsonb)) as e(value)
     where e.value->>'popup' = popup_id;
    select coalesce(jsonb_object_agg(r.key,r.value),'{}'::jsonb) into popup_rooms
      from jsonb_each(old_rooms) as r(key,value)
     where exists (
       select 1
         from jsonb_each(coalesce(r.value->'posicoes','{}'::jsonb)) as pos(key,value)
         cross join lateral jsonb_array_elements(
           case when jsonb_typeof(pos.value)='array' then pos.value else '[]'::jsonb end
         ) as item(value)
        where item.value->>'popup' = popup_id
     );

    recoverable_popup_data := recoverable_popup_data || jsonb_build_object(
      popup_id,
      jsonb_build_object(
        'popup', popup_record.value,
        'parede', popup_walls,
        'corredor', popup_corridors,
        'salas', popup_rooms,
        'escala', old_popup_scales->popup_id
      )
    );
    deleted_popup_labels := array_append(deleted_popup_labels, coalesce(popup_record.value->>'nome',popup_id));
  end loop;

  -- Pop-ups originais são parte do código-base: a exclusão usa uma marca
  -- sincronizada. Guardamos as configurações do botão/escala para reavê-las.
  for popup_record in
    select key,value from jsonb_each(new_deleted_popups) as d(key,value)
     where value = 'true'::jsonb
       and old_deleted_popups->key is distinct from 'true'::jsonb
  loop
    select coalesce(jsonb_agg(e.value),'[]'::jsonb) into popup_walls
      from jsonb_array_elements(coalesce(old_elements->'parede','[]'::jsonb)) as e(value)
     where e.value->>'popup' = popup_record.key;
    select coalesce(jsonb_agg(e.value),'[]'::jsonb) into popup_corridors
      from jsonb_array_elements(coalesce(old_elements->'corredor','[]'::jsonb)) as e(value)
     where e.value->>'popup' = popup_record.key;
    select coalesce(jsonb_object_agg(r.key,r.value),'{}'::jsonb) into popup_rooms
      from jsonb_each(old_rooms) as r(key,value)
     where exists (
       select 1 from jsonb_each(coalesce(r.value->'posicoes','{}'::jsonb)) as pos(key,value)
       cross join lateral jsonb_array_elements(case when jsonb_typeof(pos.value)='array' then pos.value else '[]'::jsonb end) as item(value)
       where item.value->>'popup' = popup_record.key
     );
    recoverable_popup_data := recoverable_popup_data || jsonb_build_object(
      popup_record.key,
      jsonb_build_object(
        'original', true,
        'trigger', old_popup_triggers->popup_record.key,
        'escala', old_popup_scales->popup_record.key,
        'parede', popup_walls,
        'corredor', popup_corridors,
        'salas', popup_rooms
      )
    );
    deleted_popup_labels := array_append(deleted_popup_labels,popup_record.key);
  end loop;

  select coalesce(array_agg(distinct d->>'campo' order by d->>'campo'),array[]::text[])
    into sections
    from jsonb_array_elements(details_json) d
   where d->>'campo' is not null;

  description_text := 'Mapa atualizado: ' || jsonb_array_length(details_json)::text ||
    case when jsonb_array_length(details_json)=1 then ' alteração registrada' else ' alterações registradas' end;
  if cardinality(renamed_labels) > 0 then
    description_text := description_text || '. Sala(s) renomeada(s): ' || array_to_string(renamed_labels,', ');
  end if;
  if recoverable <> '{}'::jsonb then
    description_text := description_text || '. Sala(s) excluída(s): ' ||
      array_to_string(array(select jsonb_object_keys(recoverable) order by 1),', ');
  end if;
  if cardinality(deleted_popup_labels) > 0 then
    description_text := description_text || '. Pop-up(s) excluído(s): ' || array_to_string(deleted_popup_labels,', ');
  end if;

  insert into public.site_state_history
    (changed_by,changed_by_email,changed_sections,description,details,recoverable_rooms,recoverable_popups)
  values
    (auth.uid(),nullif(lower(coalesce(auth.jwt()->>'email','')),''),sections,description_text,details_json,recoverable,recoverable_popup_data);

  -- Mantém os dados de recuperação somente nas 100 atualizações mais recentes.
  update public.site_state_history
     set recoverable_rooms='{}'::jsonb,
         recoverable_popups='{}'::jsonb
   where id <= (select id from public.site_state_history order by id desc offset 99 limit 1)
     and (recoverable_rooms <> '{}'::jsonb or recoverable_popups <> '{}'::jsonb);
  return new;
end;
$function$;

create or replace function public.ifm_restore_deleted_popup(p_history_id bigint, p_popup_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_role text;
  v_snapshot jsonb;
  v_state jsonb;
  v_elements jsonb;
  v_rooms jsonb;
  v_room jsonb;
  v_existing jsonb;
  v_positions jsonb;
  v_position_type text;
  v_room_key text;
  v_deleted jsonb;
  v_scales jsonb;
  v_triggers jsonb;
  v_saved_positions jsonb;
begin
  v_role := private.ifm_site_user_role();
  if v_role is null or v_role not in ('admin','editor') then
    raise exception 'Conta não autorizada a recuperar pop-ups.' using errcode='42501';
  end if;
  if p_popup_id is null or length(p_popup_id)>300 then
    raise exception 'Identificação do pop-up inválida.' using errcode='22023';
  end if;

  select recoverable_popups->p_popup_id into v_snapshot
    from public.site_state_history where id=p_history_id;
  if v_snapshot is null then
    raise exception 'Este pop-up não está mais disponível para recuperação. O prazo de 100 atualizações pode ter expirado.' using errcode='P0002';
  end if;

  select state into v_state from public.site_state where id=1 for update;
  if v_state is null then raise exception 'Estado compartilhado não encontrado.'; end if;

  v_deleted := coalesce(v_state->'ifm-admin-popup-deleted','{}'::jsonb);
  v_scales := coalesce(v_state->'ifm-admin-popup-scales','{}'::jsonb);
  v_triggers := coalesce(v_state->'ifm-admin-popup-triggers','{}'::jsonb);

  if coalesce((v_snapshot->>'original')::boolean,false) then
    if not coalesce((v_deleted->>p_popup_id)::boolean,false) then
      raise exception 'Este pop-up original já está ativo.' using errcode='23505';
    end if;
    v_deleted := v_deleted - p_popup_id;
    v_state := jsonb_set(v_state,'{ifm-admin-popup-deleted}',v_deleted,true);
    if jsonb_typeof(v_snapshot->'trigger') = 'object' then
      v_triggers := jsonb_set(v_triggers,array[p_popup_id],v_snapshot->'trigger',true);
      v_state := jsonb_set(v_state,'{ifm-admin-popup-triggers}',v_triggers,true);
    end if;
    if jsonb_typeof(v_snapshot->'escala') = 'object' then
      v_scales := jsonb_set(v_scales,array[p_popup_id],v_snapshot->'escala',true);
      v_state := jsonb_set(v_state,'{ifm-admin-popup-scales}',v_scales,true);
    end if;
    -- Recoloca também paredes, corredores e posições das salas/botões do pop-up original.
    v_elements := coalesce(v_state->'ifm-admin-map-elements','{}'::jsonb);
    v_elements := jsonb_set(v_elements,'{parede}',coalesce(v_elements->'parede','[]'::jsonb)||coalesce(v_snapshot->'parede','[]'::jsonb),true);
    v_elements := jsonb_set(v_elements,'{corredor}',coalesce(v_elements->'corredor','[]'::jsonb)||coalesce(v_snapshot->'corredor','[]'::jsonb),true);
    v_state := jsonb_set(v_state,'{ifm-admin-map-elements}',v_elements,true);
    v_rooms := coalesce(v_state->'ifm-admin-room-overrides','{}'::jsonb);
    for v_room_key, v_room in select key,value from jsonb_each(coalesce(v_snapshot->'salas','{}'::jsonb))
    loop
      if v_rooms ? v_room_key then
        v_existing := v_rooms->v_room_key;
        v_positions := coalesce(v_existing->'posicoes','{}'::jsonb);
        for v_position_type in select key from jsonb_each(coalesce(v_room->'posicoes','{}'::jsonb))
        loop
          select coalesce(jsonb_agg(item.value),'[]'::jsonb) into v_saved_positions
            from jsonb_array_elements(coalesce(v_room->'posicoes'->v_position_type,'[]'::jsonb)) as item(value)
           where item.value->>'popup' = p_popup_id;
          if jsonb_array_length(v_saved_positions)>0 then
            v_positions := jsonb_set(v_positions,array[v_position_type],coalesce(v_positions->v_position_type,'[]'::jsonb)||v_saved_positions,true);
          end if;
        end loop;
        v_existing := jsonb_set(v_existing,'{posicoes}',v_positions,true);
      else
        v_existing := v_room;
      end if;
      v_rooms := jsonb_set(v_rooms,array[v_room_key],v_existing,true);
    end loop;
    v_state := jsonb_set(v_state,'{ifm-admin-room-overrides}',v_rooms,true);
  else
    v_elements := coalesce(v_state->'ifm-admin-map-elements','{}'::jsonb);
    if exists (
      select 1 from jsonb_array_elements(coalesce(v_elements->'popup','[]'::jsonb)) as p(value)
       where p.value->>'id' = p_popup_id
    ) then
      raise exception 'Já existe um pop-up com esse identificador. Nada foi alterado.' using errcode='23505';
    end if;
    if jsonb_typeof(v_snapshot->'popup') <> 'object' then
      raise exception 'O registro do pop-up está incompleto e não pode ser recuperado.' using errcode='22023';
    end if;
    v_elements := jsonb_set(
      v_elements,'{popup}',
      coalesce(v_elements->'popup','[]'::jsonb) || jsonb_build_array(v_snapshot->'popup'),true
    );
    v_elements := jsonb_set(
      v_elements,'{parede}',
      coalesce(v_elements->'parede','[]'::jsonb) || coalesce(v_snapshot->'parede','[]'::jsonb),true
    );
    v_elements := jsonb_set(
      v_elements,'{corredor}',
      coalesce(v_elements->'corredor','[]'::jsonb) || coalesce(v_snapshot->'corredor','[]'::jsonb),true
    );
    v_state := jsonb_set(v_state,'{ifm-admin-map-elements}',v_elements,true);

    v_rooms := coalesce(v_state->'ifm-admin-room-overrides','{}'::jsonb);
    for v_room_key, v_room in
      select key,value from jsonb_each(coalesce(v_snapshot->'salas','{}'::jsonb))
    loop
      if v_rooms ? v_room_key then
        v_existing := v_rooms->v_room_key;
        v_positions := coalesce(v_existing->'posicoes','{}'::jsonb);
        for v_position_type in
          select key from jsonb_each(coalesce(v_room->'posicoes','{}'::jsonb))
        loop
          select coalesce(jsonb_agg(item.value),'[]'::jsonb) into v_saved_positions
            from jsonb_array_elements(coalesce(v_room->'posicoes'->v_position_type,'[]'::jsonb)) as item(value)
           where item.value->>'popup' = p_popup_id;
          if jsonb_array_length(v_saved_positions) > 0 then
            v_positions := jsonb_set(
              v_positions,array[v_position_type],
              coalesce(v_positions->v_position_type,'[]'::jsonb) || v_saved_positions,
              true
            );
          end if;
        end loop;
        v_existing := jsonb_set(v_existing,'{posicoes}',v_positions,true);
      else
        -- Se a sala também tiver sido removida depois, recupera o registro
        -- integral que existia quando o pop-up foi excluído.
        v_existing := v_room;
      end if;
      v_rooms := jsonb_set(v_rooms,array[v_room_key],v_existing,true);
    end loop;
    v_state := jsonb_set(v_state,'{ifm-admin-room-overrides}',v_rooms,true);

    if jsonb_typeof(v_snapshot->'escala') = 'object' then
      v_scales := jsonb_set(v_scales,array[p_popup_id],v_snapshot->'escala',true);
      v_state := jsonb_set(v_state,'{ifm-admin-popup-scales}',v_scales,true);
    end if;
  end if;

  update public.site_state
     set state=v_state,updated_by=(select auth.uid()),updated_at=now()
   where id=1;

  update public.site_state_history
     set recoverable_popups = coalesce(recoverable_popups,'{}'::jsonb) - p_popup_id
   where id=p_history_id;
end;
$function$;

revoke all on function public.ifm_restore_deleted_popup(bigint,text) from public, anon;
grant execute on function public.ifm_restore_deleted_popup(bigint,text) to authenticated;
