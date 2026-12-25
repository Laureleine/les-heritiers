# Classement de Noël 1899 : conception

**Date :** 2026-12-25 — **Statut :** validé par David ; publié en v18.3.1

- **But :** que chaque joueur qui participe à la chasse sache où il se situe par rapport aux autres.
- **Où :** fenêtre de l'horloge de Noël, sous le cadran.
- **Qui :** les joueurs ayant au moins une trouvaille, sous leur pseudo. Sans trouvaille : « Trouvez une première surprise pour entrer au classement ».
- **Ordre :** nombre de trouvailles ; à égalité, le premier arrivé à ce score passe devant.
- **David :** hors concours (il connaît les cachettes) : visible en bas, sans rang.
- **Anti-but :** donner un indice. Seul le total est montré, jamais les heures trouvées.
- **Podium (ajout validé le 25/12) :** trois titres exclusifs, or, argent et bronze, remis une seule fois à la fin de la fête. Sans planificateur en base, la première visite à partir du 7 janvier 2027 déclenche la remise. Ni XP ni dés. L'appli n'annonce qu'« une surprise bien à eux », sans dire laquelle (demande de David).
- **Règle affichée :** « À nombre égal de surprises, la meilleure place revient à qui les a trouvées en premier. »
- **Fin :** disparaît avec la fête, le 6 janvier au soir.

## Approches

| Approche | Verdict |
|---|---|
| **Fonction en base renvoyant pseudo, total, rang (retenue)** | Rien d'autre ne sort de la table |
| Ouvrir la lecture de `noel_trouvailles` | Révèle les heures trouvées |
| Recopier le score dans `profiles` | Doublon à tenir à jour |
