# Rules

- **RÈGLE ABSOLUE — worktrees interdits** (`isolation: "worktree"` compris) : tout se fait dans le répertoire principal.
- Sauvegarder la base de données (`node scripts/backup_supabase.js`) uniquement juste avant d'effectuer des modifications sur icelle (migration, script Node d'insertion/mise à jour). Pas au démarrage de session par défaut.
- Règles essentielles tirées du REX : @REX_ESSENTIELS.md
- **Toute nouvelle table** → `TABLES` (ou `EXCLUDED` + raison en commentaire) de `scripts/backup_supabase.js`, dans la même session. Ne jamais ignorer l'avertissement du script.
- Toute modification du modèle de données (nouveau champ, nouvelle table, index, RLS) **doit** être accompagnée d'une migration SQL dans la même session. Ne jamais laisser du code qui dépend d'une colonne non encore créée en base.
- **RÈGLE ABSOLUE — migrations SQL :** Ne jamais utiliser `mcp__claude_ai_Supabase__apply_migration` ni `mcp__claude_ai_Supabase__execute_sql` sur le projet de prod (`cijtzdfwrmbftmwookac`) — le MCP officiel pointe sur un autre compte. Toujours passer par `pg` + `SUPABASE_DB_URL` (variable dans `.env`). Écrire un script Node si besoin.

# Principes

- Créer des tests de non-régression à chaque modification significative, sans hésitation.
- Refacto : tests verts avant ET après. Plan et historique dans `DRY_PLAN.md` (à lire seulement avant un refacto).
- Quand l'utilisateur soumet une idée, toujours affiner en posant toutes les questions pertinentes avant de coder. Se référer aux règles (NotebookLM) et au code existant, et proposer différentes alternatives. Ne jamais coder tant que le périmètre n'est pas entièrement couvert et validé.
- Tests : `npm test` (Vitest).

# Commands

- `/version` (ou l'utilisateur dit "version") : Exécuter dans l'ordre :
  1. Vérifier que tous les tests sont verts.
  2. Sauvegarder la base : `node scripts/backup_supabase.js`.
  3. `git fetch && git log origin/main --oneline -3`, puis incrémenter `src/version.js` (numéro de version, date, description vulgarisée, changelog en langage métier) **et** `public/version.json` (`version` + `buildDate`, lu par `useAutoUpdate.js`).
  4. Rédiger le *Message aux Héritiers* : résumé vulgarisé dans le ton du jeu (Belle Époque, merveilleux, féérique), destiné à être posté sur Discord. Ne jamais mentionner Isabelle. Le consigner **aussi** dans `messages_heritiers.md` à la racine du projet (le plus récent en haut), en plus de l'afficher en chat — l'autrice ne peut pas toujours copier depuis le chat.
  5. Commit + push sur `main`.
  6. Vérifier le déploiement Vercel (build vert, site accessible).
  7. Notifier les abonnés : `node scripts/notify_version.js` (lit `public/version.json` + dernier message de `messages_heritiers.md`).
  8. Rédiger un REX (Retour d'EXpérience) de la session dans un fichier dédié (`REX.md` à la racine) : lister les règles, astuces et enseignements pour gagner du temps et être plus efficace lors de la prochaine session.
