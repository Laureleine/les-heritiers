-- Classement et podium de la chasse de Noël 1899. Rejouable sans risque.
-- Le super_admin (auteur des cachettes) est hors concours : rang null, en fin de liste.

-- Calcul commun, interne : jamais appelable depuis l'appli (il contient les identifiants)
create or replace function public.noel_rangs()
returns table (user_id uuid, pseudo text, total int, rang bigint)
language sql stable set search_path = public as $$
  with scores as (
    select p.id, coalesce(nullif(trim(p.username), ''), 'Héritier') as nom,
      coalesce(p.role = 'super_admin', false) as hors_concours,
      count(*)::int as nb, max(t.trouvee_le) as atteint_le
    from noel_trouvailles t join profiles p on p.id = t.user_id
    group by p.id
  )
  select id, nom, nb, case when not hors_concours then
    row_number() over (partition by hors_concours order by nb desc, atteint_le, id) end
  from scores;
$$;
revoke all on function public.noel_rangs() from public, anon, authenticated;

-- Ne révèle que pseudo et total, jamais les heures trouvées
create or replace function public.noel_classement() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'rang', rang, 'pseudo', pseudo, 'total', total, 'moi', user_id = auth.uid()
  ) order by rang nulls last), '[]'::jsonb) from noel_rangs();
$$;
revoke all on function public.noel_classement() from public, anon;
grant execute on function public.noel_classement() to authenticated;

insert into public.titres_honorifiques (id, label, icon_name, color_classes, description, pixie_message) values
('noel_1899_or', 'Premier Coup de Minuit', 'Crown', 'bg-amber-100 text-amber-900 border-amber-400 shadow-md',
  'Première place de la chasse de Noël 1899.',
  'Ding ! Première place ! De tous les chercheurs de minuit, personne n''a fait mieux que toi. Le titre « Premier Coup de Minuit » est à toi, et à toi seulement !'),
('noel_1899_argent', 'Deuxième Coup de Minuit', 'Star', 'bg-stone-200 text-stone-800 border-stone-400 shadow-md',
  'Deuxième place de la chasse de Noël 1899.',
  'Ding, dong ! Deuxième place ! Tu as fouillé le Grimoire comme peu l''ont fait. Le titre « Deuxième Coup de Minuit » brille déjà à ton nom !'),
('noel_1899_bronze', 'Troisième Coup de Minuit', 'Award', 'bg-orange-100 text-orange-800 border-orange-300 shadow-md',
  'Troisième place de la chasse de Noël 1899.',
  'Ding, dong, ding ! Troisième place ! Te voilà sur le podium des chercheurs de minuit. Le titre « Troisième Coup de Minuit » te revient !')
on conflict (id) do nothing;

-- Remise des titres, interne et sans contrôle de date. Une seule fois pour toutes.
create or replace function public.noel_remettre_podium() returns boolean
language plpgsql set search_path = public as $$
declare
  titres text[] := array['noel_1899_or', 'noel_1899_argent', 'noel_1899_bronze'];
begin
  perform pg_advisory_xact_lock(hashtext('noel_podium_1899')); -- deux visiteurs simultanés
  if exists (select 1 from profiles where badges && titres) then return false; end if;
  update profiles p set badges = array_append(coalesce(p.badges, '{}'), titres[r.rang::int])
  from noel_rangs() r where r.user_id = p.id and r.rang <= 3;
  return found;
end $$;
revoke all on function public.noel_remettre_podium() from public, anon, authenticated;

-- Appelée par l'appli en janvier : la première visite après la fête remet les titres.
-- noel_trouver refuse toute trouvaille après le 6 janvier : le classement est donc figé.
create or replace function public.noel_podium() returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Connexion requise'; end if;
  if (now() at time zone 'Europe/Paris')::date < date '2027-01-07' then return false; end if;
  return noel_remettre_podium();
end $$;
revoke all on function public.noel_podium() from public, anon;
grant execute on function public.noel_podium() to authenticated;
