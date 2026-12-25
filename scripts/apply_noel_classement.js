// Applique le classement et le podium de Noël, puis le vérifie dans une transaction annulée.
// Lancer node scripts/backup_supabase.js juste avant.  --verifier : contrôle seul, sans appliquer.
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const SQL = fs.readFileSync(path.join(__dirname, '../supabase/migrations/20261225_noel_classement.sql'), 'utf8');

(async () => {
  const c = new Client({ connectionString: process.env.SUPABASE_DB_URL, ssl: { rejectUnauthorized: false } });
  await c.connect();
  let echecs = 0;
  const verifier = (nom, ok) => { console.log(`${ok ? '✓' : '✗'} ${nom}`); if (!ok) echecs++; };
  try {
    if (!process.argv.includes('--verifier')) {
      await c.query(SQL);
      console.log('Migration appliquée');
    }
    await c.query('BEGIN');
    // Trois comptes sans trouvaille : seuls des ajouts, annulés à la fin ; les vraies lignes ne sont pas touchées
    const { rows } = await c.query("select id, username from profiles where role <> 'super_admin' and trim(username) <> '' and id not in (select user_id from noel_trouvailles) order by created_at limit 3");
    const { rows: [admin] } = await c.query("select id from profiles where role = 'super_admin' limit 1");
    const [a, b, absent] = rows;
    const poser = (id, h, date) => c.query('insert into noel_trouvailles values ($1, $2, $3) on conflict do nothing', [id, h, date]);
    // a et b à égalité, b arrivé avant ; l'admin devant tous
    await poser(a.id, 1, '2026-12-25 10:00+01'); await poser(a.id, 2, '2026-12-25 13:00+01');
    await poser(b.id, 3, '2026-12-25 11:00+01'); await poser(b.id, 4, '2026-12-25 12:00+01');
    for (let h = 1; h <= 12; h++) await poser(admin.id, h, '2026-12-25 09:00+01');
    const lire = async (id, role = 'authenticated') => {
      await c.query('RESET ROLE');
      await c.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: id, role })]);
      await c.query(`SET LOCAL ROLE ${role}`);
      return (await c.query('select noel_classement() r')).rows[0].r;
    };
    const l = await lire(a.id);
    const deA = l.find(x => x.moi);
    const deB = (await lire(b.id)).find(x => x.moi);
    const classes = l.filter(x => x.rang !== null);
    verifier('à égalité, le premier arrivé devant', deA.total === 2 && deB.total === 2 && deB.rang < deA.rang);
    verifier('rangs continus, totaux décroissants', classes.every((x, i) => x.rang === i + 1 && (!i || x.total <= classes[i - 1].total)));
    verifier('admin en dernier, sans rang', l[l.length - 1].rang === null && l[l.length - 1].total === 12 && classes.length === l.length - 1);
    verifier('une seule ligne « moi »', l.filter(x => x.moi).length === 1 && deA.pseudo === a.username.trim());
    verifier('ni heures ni identifiants', l.every(x => Object.keys(x).sort().join() === 'moi,pseudo,rang,total'));
    verifier('joueur sans trouvaille : absent', !(await lire(absent.id)).some(x => x.moi));
    const refuse = async (nom, id, role, sql) => {
      await c.query('SAVEPOINT s');
      let ok = false;
      try { await lire(id, role); await c.query(sql); } catch (e) { ok = /permission denied/.test(e.message); }
      await c.query('ROLLBACK TO SAVEPOINT s');
      verifier(nom, ok);
    };
    await refuse('classement : visiteur non connecté refusé', null, 'anon', 'select 1');
    await refuse('podium : fonction interne refusée aux joueurs', a.id, 'authenticated', 'select noel_remettre_podium()');
    await refuse('identifiants : fonction interne refusée aux joueurs', a.id, 'authenticated', 'select * from noel_rangs()');

    await lire(a.id);
    verifier('podium : rien avant la fin de la fête', (await c.query('select noel_podium() r')).rows[0].r === false);
    await c.query('RESET ROLE');
    const attendus = (await c.query('select user_id from noel_rangs() where rang <= 3 order by rang')).rows.map(x => x.user_id);
    const TITRES = ['noel_1899_or', 'noel_1899_argent', 'noel_1899_bronze'];
    const detenteurs = async () => (await c.query('select id, badges from profiles where badges && $1::text[]', [TITRES])).rows;
    const avant = (await c.query('select id, badges from profiles where id = any($1)', [attendus])).rows;
    verifier('podium : titres pas encore remis', (await detenteurs()).length === 0);
    const remettre = async () => (await c.query('select noel_remettre_podium() r')).rows[0].r;
    verifier('podium : première remise faite', await remettre() === true);
    verifier('podium : seconde remise sans effet', await remettre() === false);
    const d = await detenteurs();
    verifier('podium : le bon titre à chacun des trois', d.length === 3 && attendus.every((id, i) => d.find(x => x.id === id)?.badges.filter(t => TITRES.includes(t)).join() === TITRES[i]));
    verifier('podium : anciens titres conservés', avant.every(x => (x.badges || []).every(t => d.find(y => y.id === x.id).badges.includes(t))));
  } catch (e) {
    console.error('Erreur :', e.message);
    echecs++;
  } finally {
    await c.query('ROLLBACK');
    const { rows: [n] } = await c.query('select count(*)::int n from noel_trouvailles');
    console.log(`Essais annulés (ROLLBACK), lignes en base : ${n.n}`);
    await c.end();
    process.exitCode = echecs ? 1 : 0;
  }
})();
