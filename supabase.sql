begin;

create schema if not exists ilha_grande_private;
revoke all on schema ilha_grande_private from public, anon, authenticated;

create table if not exists ilha_grande_private.profiles (
  name text primary key check (name in ('Lara', 'Tainá', 'Du', 'Sergio')),
  access_code uuid not null unique default gen_random_uuid(),
  answer jsonb,
  changed_at timestamptz
);

alter table ilha_grande_private.profiles enable row level security;
revoke all on ilha_grande_private.profiles from public, anon, authenticated;

create table if not exists ilha_grande_private.group_access (
  singleton boolean primary key default true check (singleton),
  access_code text not null default pg_catalog.substr(
    pg_catalog.replace(pg_catalog.gen_random_uuid()::text, '-', ''), 1, 16
  )
);

alter table ilha_grande_private.group_access enable row level security;
alter table ilha_grande_private.group_access
  add column if not exists require_code boolean not null default true;
revoke all on ilha_grande_private.group_access from public, anon, authenticated;

insert into ilha_grande_private.group_access (singleton)
values (true)
on conflict (singleton) do nothing;

insert into ilha_grande_private.profiles (name)
values ('Lara'), ('Tainá'), ('Du'), ('Sergio')
on conflict (name) do nothing;

create or replace function public.ilha_grande_poll(
  p_person text, p_code text, p_answer jsonb default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  group_answers jsonb;
  has_group_access boolean;
begin
  select exists (
    select 1 from ilha_grande_private.group_access
    where not require_code or access_code = pg_catalog.lower(pg_catalog.btrim(p_code))
  ) into has_group_access;

  if not exists (
    select 1 from ilha_grande_private.profiles
    where name = p_person and (has_group_access or access_code::text = p_code)
  ) then
    raise insufficient_privilege using message = 'Invalid travel profile code';
  end if;

  if p_answer is not null then
    if pg_catalog.octet_length(p_answer::text) > 12000
      or pg_catalog.jsonb_typeof(p_answer->'trips') is distinct from 'array'
      or pg_catalog.jsonb_typeof(p_answer->'meals') is distinct from 'array'
      or pg_catalog.jsonb_typeof(p_answer->'days') is distinct from 'object'
      or pg_catalog.jsonb_typeof(p_answer->'notes') is distinct from 'string'
      or pg_catalog.length(p_answer->>'notes') > 1000
    then
      raise invalid_parameter_value using message = 'Invalid travel response';
    end if;

    if not ('["abraao","lopes","abraaozinho","azul","meia","barco","mirante","feiticeira","acaia","paradisiacas","guaxuma","aventureiro","caipirinha"]'::jsonb @> (p_answer->'trips'))
      or not ('["Cocinar juntos","Restaurante juntos","Desayunar juntos","Picnic o comida para llevar","Cada quien a su ritmo"]'::jsonb @> (p_answer->'meals'))
      or exists (
        select 1 from pg_catalog.jsonb_each(p_answer->'days') as day(slot_day, moments)
        where slot_day not in ('29', '30', '31', '01', '02', '03')
          or pg_catalog.jsonb_typeof(moments) <> 'array'
          or not ('["Mañana","Almuerzo","Tarde","Cena"]'::jsonb @> moments)
      )
    then
      raise invalid_parameter_value using message = 'Invalid survey option';
    end if;

    update ilha_grande_private.profiles
    set answer = pg_catalog.jsonb_build_object(
      'trips', p_answer->'trips', 'meals', p_answer->'meals',
      'days', p_answer->'days', 'notes', p_answer->'notes'
    ), changed_at = pg_catalog.now()
    where name = p_person and (has_group_access or access_code::text = p_code);

    if not found then
      raise insufficient_privilege using message = 'Invalid travel profile code';
    end if;
  end if;

  select coalesce(pg_catalog.jsonb_object_agg(name, answer), '{}'::jsonb)
  into group_answers from ilha_grande_private.profiles where answer is not null;
  return group_answers;
end;
$$;

revoke all on function public.ilha_grande_poll(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.ilha_grande_poll(text, text, jsonb) to anon, authenticated;

commit;
