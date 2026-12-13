// Migration : rename categorie 'titre' → 'statut' dans social_items
// + mise à jour de la contrainte CHECK
require('dotenv').config();
const { Client } = require('pg');

async function main() {
    const client = new Client({ connectionString: process.env.SUPABASE_DB_URL });
    await client.connect();

    try {
        await client.query('BEGIN');

        // 1. Supprimer l'ancienne contrainte d'abord
        await client.query('ALTER TABLE social_items DROP CONSTRAINT social_items_categorie_check');
        console.log('Ancienne contrainte supprimée.');

        // 2. Mettre à jour les données existantes (maintenant sans contrainte)
        const update = await client.query(
            "UPDATE social_items SET categorie = 'statut' WHERE categorie = 'titre'"
        );
        console.log(`Lignes mises à jour (titre → statut) : ${update.rowCount}`);

        // 3. Ajouter la nouvelle contrainte avec 'statut' au lieu de 'titre'
        await client.query(
            "ALTER TABLE social_items ADD CONSTRAINT social_items_categorie_check CHECK (categorie = ANY (ARRAY['metier'::text, 'objet'::text, 'contact'::text, 'langue'::text, 'statut'::text]))"
        );
        console.log("Nouvelle contrainte ajoutée : metier, objet, contact, langue, statut.");

        await client.query('COMMIT');
        console.log('Migration terminée avec succès.');
    } catch (err) {
        await client.query('ROLLBACK');
        console.error('Erreur, rollback :', err.message);
        throw err;
    } finally {
        await client.end();
    }
}

main().catch(err => { console.error(err); process.exit(1); });
