import { db } from '../config/db';

// Les personnages du joueur, dans un ordre stable (rotation et cartes de vœux)
export async function chargerPersonnages(userId) {
  try {
    const { data } = await db.from('characters')
      .select('id, nom, type_fee, portrait_masked_url, portrait_unmasked_url, is_unmasked_revealed')
      .eq('user_id', userId).order('created_at');
    return data || [];
  } catch {
    return []; // la fête se jouera avec le pseudo
  }
}
