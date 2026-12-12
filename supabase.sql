-- Run once in your own Supabase SQL editor. Never publish your family code.
create extension if not exists pgcrypto with schema extensions;
create table if not exists public.baby_shared (code_hash text primary key, revision bigint not null, payload jsonb not null);
alter table public.baby_shared enable row level security;
revoke all on public.baby_shared from anon, authenticated;
create or replace function public.baby_read(family_code text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare result jsonb;
begin
 if length(family_code)<24 then raise exception 'Invalid family code'; end if;
 select jsonb_build_object('revision',revision,'payload',payload) into result from public.baby_shared where code_hash=encode(extensions.digest(family_code,'sha256'),'hex');
 return result;
end; $$;
create or replace function public.baby_write(family_code text, expected_revision bigint, new_payload jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare new_rev bigint; h text;
begin
 if length(family_code)<24 or octet_length(new_payload::text)>1000000 then raise exception 'Invalid request'; end if;
 h:=encode(extensions.digest(family_code,'sha256'),'hex');
 if expected_revision=0 then
 insert into public.baby_shared values(h,1,new_payload) on conflict do nothing returning revision into new_rev;
 else
 update public.baby_shared set revision=revision+1,payload=new_payload where code_hash=h and revision=expected_revision returning revision into new_rev;
 end if;
 return jsonb_build_object('ok',new_rev is not null,'revision',new_rev);
end; $$;
revoke all on function public.baby_read(text) from public;
revoke all on function public.baby_write(text,bigint,jsonb) from public;
grant execute on function public.baby_read(text) to anon,authenticated;
grant execute on function public.baby_write(text,bigint,jsonb) to anon,authenticated;
