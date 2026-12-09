-- Correção do histórico: renomear uma sala não é excluir uma sala.
-- Aplicado no projeto Supabase IF-Mapeamento em 09/12/2026.
-- O _id estável da sala permite parear a chave antiga com a nova.
create or replace function private.ifm_log_site_state_update()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare
  sections text[] := array[]::text[];
  details_json jsonb := '[]'::jsonb;
  recoverable jsonb := '{}'::jsonb;
  old_rooms jsonb := coalesce(old.state->'ifm-admin-room-overrides','{}'::jsonb);
  new_rooms jsonb := coalesce(new.state->'ifm-admin-room-overrides','{}'::jsonb);
  room_key text;
  room_value jsonb;
  matched_key text;
  matched_value jsonb;
  old_prefix text;
  new_prefix text;
  renamed_labels text[] := array[]::text[];
  description_text text;
begin
  if old.state is not distinct from new.state then return new; end if;
  details_json := private.ifm_jsonb_diff(old.state,new.state,'');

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

  insert into public.site_state_history
    (changed_by,changed_by_email,changed_sections,description,details,recoverable_rooms)
  values
    (auth.uid(),nullif(lower(coalesce(auth.jwt()->>'email','')),''),sections,description_text,details_json,recoverable);

  update public.site_state_history
     set recoverable_rooms='{}'::jsonb
   where id <= (select id from public.site_state_history order by id desc offset 99 limit 1)
     and recoverable_rooms <> '{}'::jsonb;
  return new;
end;
$function$;
