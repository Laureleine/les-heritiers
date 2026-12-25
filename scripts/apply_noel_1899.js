// Applique la migration de Noël 1899, puis la vérifie dans une transaction annulée.
// Lancer node scripts/backup_supabase.js juste avant.  --verifier : contrôle seul, sans appliquer.
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const SQL = fs.readFileSync(path.join(__dirname, '../supabase/migrations/20261225_noel_1899.sql'), 'utf8');

(async () => {
  const c = new Client({ connectionString: process.env.SUPABASE_DB_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  let echecs = 0;
  const verifier = (nom, ok) => { console.log(`${ok ? '✓' : '✗'} ${nom}`); if (!ok) echecs++; };
  const refuse = async (nom, sql, args) => {
    await c.query('SAVEPOINT s');
    try { await c.query(sql, args); verifier(nom, false); } catch { verifier(nom, true); }
    await c.query('ROLLBACK TO SAVEPOINT s');
  };
  try {
    await c.query('BEGIN');
    if (!process.argv.includes('--verifier')) {
      await c.query(SQL);
      await c.query('COMMIT');
      console.log('Migration appliquée (COMMIT)');
      await c.query('BEGIN');
    }
    // Deux comptes réels, simulés sans rien garder
    const { rows } = await c.query("select id from profiles where not ('minuit_1899' = any(coalesce(badges, '{}'))) and id not in (select user_id from noel_trouvailles) order by created_at limit 2");
    const [a, b] = rows.map(r => r.id);
    const incarner = async (id, role = 'authenticated') => {
      await c.query('RESET ROLE');
      await c.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: id, role })]);
      await c.query(`SET LOCAL ROLE ${role}`);
    };
    const trouver = async (h) => (await c.query('select noel_trouver($1::smallint) r', [h])).rows[0].r;
    await incarner(a);
    let r;
    for (let h = 1; h <= 11; h++) r = await trouver(h);
    verifier('11 heures : pas de titre', r.heures.length === 11 && r.titre_gagne === false);
    r = await trouver(11);
    verifier('heure déjà trouvée : comptée une fois', r.heures.length === 11);
    r = await trouver(12);
    verifier('12 heures : titre gagné', r.titre_gagne === true);
    r = await trouver(12);
    verifier('titre donné une seule fois', r.titre_gagne === false);
    const { rows: [p] } = await c.query("select array_length(array_positions(badges, 'minuit_1899'), 1) n from profiles where id = $1", [a]);
    verifier('un seul titre dans le profil', p.n === 1);
    await refuse('heure 13 refusée', 'select noel_trouver(13::smallint)');
    await refuse('écriture directe refusée', 'insert into noel_trouvailles (user_id, heure) values ($1, 1)', [a]);
    await refuse('suppression directe refusée', 'delete from noel_trouvailles');
    verifier('ses lignes visibles', (await c.query('select * from noel_trouvailles')).rowCount === 12);
    await incarner(b);
    verifier('lignes d’autrui invisibles', (await c.query('select * from noel_trouvailles')).rowCount === 0);
    await incarner(null, 'anon');
    await refuse('visiteur non connecté refusé', 'select noel_trouver(1::smallint)');
  } catch (e) {
    console.error('Erreur :', e.message);
    echecs++;
  } finally {
    await c.query('ROLLBACK');
    const { rows: [n] } = await c.query('select count(*)::int n from noel_trouvailles').catch(() => ({ rows: [{ n: '?' }] }));
    console.log(`Essais annulés (ROLLBACK), lignes en base : ${n.n}`);
    await c.end();
    process.exitCode = echecs ? 1 : 0;
  }
})();
