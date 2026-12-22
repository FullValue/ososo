# O'Soso Poulet

Site vitrine du restaurant O'Soso Poulet, 71 rue de la République à Puteaux. Astro, 100 % statique, sans cookie ni service tiers.

```bash
npm install
npm run dev         # http://localhost:4321
npm run build       # vérifie les types puis génère dist/
npm test            # contrôle dist/ et les données (après un build)
npm run check:prod  # liste les infos encore manquantes avant la mise en ligne
```

Si le build se fige sans message, le dossier est probablement synchronisé par iCloud (Bureau) : cloner le dépôt ailleurs et relancer.

## Modifier le contenu

| Quoi | Où |
|---|---|
| Prix, plats, allergènes | `src/data/menu.ts` |
| Téléphone, e-mail, horaires, liens, infos légales | `src/data/site.ts` |
| Liens App Store et Google Play | `appli` dans `src/data/site.ts` (l'annonce passe seule de « arrive » à « est là ») |
| Photos des plats | `src/assets/produits/` (PNG détourés) |

Un allergène inconnu se note `null`, jamais une liste vide : le site affiche alors « À demander à l'équipe ».

## Mise en ligne

`vercel.json` contient les en-têtes de sécurité et les URL propres. Définir `SITE_URL` (sans slash final) dans les variables d'environnement avant le build : canonical, sitemap et image de partage en dépendent. Changer d'hébergeur implique de mettre à jour `hebergeur` dans `src/data/site.ts`.

Le plan vient d'OpenStreetMap (ODbL), figé dans `src/data/quartier.json`.
