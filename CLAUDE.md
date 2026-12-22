# O'Soso Poulet

Site vitrine Astro statique, en français, tutoiement. Voir README.md pour les commandes et docs/SPEC.md pour le périmètre.

- Vérifier : `npm run build && npm test`, puis regarder le rendu à 390 px et 1440 px.
- Données dans `src/data/` uniquement, jamais en dur dans les pages.
- Allergènes : reprendre la fiche du restaurant telle quelle. `null` si non renseigné, ne jamais déduire.
- Aucun script inline ni service tiers : la CSP de `vercel.json` les bloque.
- Commande en ligne, fidélité et comptes : application mobile (prestation B), hors de ce dépôt.
- Pas de mise en production ni de push sur `main` sans accord explicite.
