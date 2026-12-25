// Le titre remis à qui a fait sonner les douze coups, et les cadeaux qu'il ouvre.
export const TITRE_NOEL = 'minuit_1899';
export const possedeCadeaux = (profile) => Boolean(profile?.badges?.includes(TITRE_NOEL));
