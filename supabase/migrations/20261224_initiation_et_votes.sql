-- Installé en prod le 24/12/2026 (projet cijtzdfwrmbftmwookac). Rejouable sans risque.
-- 1. Seul un super_admin peut changer is_initiated
create or replace function public.proteger_initiation() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.is_initiated is distinct from old.is_initiated
   and auth.uid() is not null
   and not exists (select 1 from profiles where id = auth.uid() and role = 'super_admin')
  then raise exception 'Seul un super_admin peut initier un Héritier';
  end if;
  return new;
end $$;
drop trigger if exists proteger_initiation on public.profiles;
create trigger proteger_initiation before update on public.profiles
for each row execute function public.proteger_initiation();

-- 2. Votes : tout connecté vote sur les tickets qu'il voit, mais seul son propre vote change
create or replace function public.forge_controler_vote() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  haut jsonb; bas jsonb;
begin
  if moi is null then return new; end if;
  if new.votes is distinct from old.votes then
    -- on repart des votes en base, sans moi, puis on applique seulement mon choix
    select coalesce(jsonb_agg(v), '[]') into haut from jsonb_array_elements_text(coalesce(old.votes->'up', '[]')) v where v <> moi::text;
    select coalesce(jsonb_agg(v), '[]') into bas  from jsonb_array_elements_text(coalesce(old.votes->'down', '[]')) v where v <> moi::text;
    if coalesce(new.votes->'up', '[]') ? moi::text then haut := haut || to_jsonb(moi::text);
    elsif coalesce(new.votes->'down', '[]') ? moi::text then bas := bas || to_jsonb(moi::text);
    end if;
    new.votes := jsonb_build_object('up', haut, 'down', bas);
  end if;
  -- ni auteur ni gardien : seul le vote peut changer
  if moi is distinct from old.user_id
   and not exists (select 1 from profiles where id = moi and role in ('gardien', 'super_admin'))
   and (to_jsonb(new) - 'votes') is distinct from (to_jsonb(old) - 'votes')
  then raise exception 'Un Héritier ne peut que voter sur le ticket d''un autre';
  end if;
  return new;
end $$;
drop trigger if exists forge_controler_vote on public.registre_forge;
create trigger forge_controler_vote before update on public.registre_forge
for each row execute function public.forge_controler_vote();

drop policy if exists "Vote par les Héritiers authentifiés" on public.registre_forge;
create policy "Vote par les Héritiers authentifiés" on public.registre_forge
for update to authenticated using (true) with check (true);
-- 3. Un non-admin ne change que son vote (et, s'il est l'auteur, is_notified_pixie) :
--    statut, ordre et le reste sont réservés aux gardiens et au super_admin.
create or replace function public.forge_controler_vote() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  haut jsonb; bas jsonb;
  permis text[];
begin
  if moi is null then return new; end if;
  if new.votes is distinct from old.votes then
    -- on repart des votes en base, sans moi, puis on applique seulement mon choix
    select coalesce(jsonb_agg(v), '[]') into haut from jsonb_array_elements_text(coalesce(old.votes->'up', '[]')) v where v <> moi::text;
    select coalesce(jsonb_agg(v), '[]') into bas  from jsonb_array_elements_text(coalesce(old.votes->'down', '[]')) v where v <> moi::text;
    if coalesce(new.votes->'up', '[]') ? moi::text then haut := haut || to_jsonb(moi::text);
    elsif coalesce(new.votes->'down', '[]') ? moi::text then bas := bas || to_jsonb(moi::text);
    end if;
    new.votes := jsonb_build_object('up', haut, 'down', bas);
  end if;
  if not exists (select 1 from profiles where id = moi and role in ('gardien', 'super_admin')) then
    permis := case when moi = old.user_id then array['votes', 'is_notified_pixie'] else array['votes'] end;
    if (to_jsonb(new) - permis) is distinct from (to_jsonb(old) - permis) then
      raise exception 'Seuls les gardiens peuvent modifier ce ticket (un Héritier ne peut que voter)';
    end if;
  end if;
  return new;
end $$;
