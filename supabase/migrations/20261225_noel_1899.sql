-- Noël 1899 : la chasse aux douze coups de minuit. Rejouable sans risque.
create table if not exists public.noel_trouvailles (
  user_id uuid not null references auth.users(id) on delete cascade,
  heure smallint not null check (heure between 1 and 12),
  trouvee_le timestamptz not null default now(),
  primary key (user_id, heure)
);
alter table public.noel_trouvailles enable row level security;
-- Lecture de ses propres lignes seulement ; aucune écriture directe (tout passe par noel_trouver)
revoke all on public.noel_trouvailles from anon, authenticated;
grant select on public.noel_trouvailles to authenticated;
drop policy if exists "Chacun lit ses trouvailles" on public.noel_trouvailles;
create policy "Chacun lit ses trouvailles" on public.noel_trouvailles
for select to authenticated using (user_id = auth.uid());

insert into public.titres_honorifiques (id, label, icon_name, color_classes, description, pixie_message)
values ('minuit_1899', 'Minuit, 1899', 'Moon',
  'bg-lh-nuit text-lh-or-clair border-lh-or shadow-md',
  'A fait sonner les douze coups de minuit, une nuit de Noël 1899.',
  'Ding, dong ! Les douze coups de minuit, et c''est toi qui les as tous fait sonner ! Te voilà « Minuit, 1899 ». Des dés de givre et une carte de vœux t''attendent dans tes préférences !')
on conflict (id) do update set color_classes = excluded.color_classes;

create or replace function public.noel_trouver(p_heure smallint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  moi uuid := auth.uid();
  jour date := (now() at time zone 'Europe/Paris')::date;
  v_heures int[];
  v_titre boolean := false;
begin
  if moi is null then raise exception 'Connexion requise'; end if;
  if p_heure is null or p_heure not between 1 and 12 then raise exception 'Heure inconnue'; end if;
  if not (extract(month from jour) = 12 or (extract(month from jour) = 1 and extract(day from jour) <= 6)) then
    raise exception 'Noël est passé';
  end if;
  -- Verrou : deux trouvailles simultanées ne doivent pas se rater l'une l'autre
  perform 1 from profiles where id = moi for update;
  insert into noel_trouvailles (user_id, heure) values (moi, p_heure) on conflict do nothing;
  select array_agg(heure::int order by heure) into v_heures from noel_trouvailles where user_id = moi;
  if array_length(v_heures, 1) = 12 then
    update profiles set badges = array_append(coalesce(badges, '{}'), 'minuit_1899')
    where id = moi and not ('minuit_1899' = any(coalesce(badges, '{}')));
    v_titre := found;
  end if;
  return jsonb_build_object('heures', v_heures, 'titre_gagne', v_titre);
end $$;
revoke all on function public.noel_trouver(smallint) from public, anon;
grant execute on function public.noel_trouver(smallint) to authenticated;
