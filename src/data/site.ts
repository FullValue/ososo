// Toutes les infos du restaurant sont ici. `null` = pas encore fourni par le client :
// la ligne ne s'affiche pas sur le site, et `npm run check:prod` la signale.
export const site = {
  nom: "O'Soso Poulet",
  slogan: 'Le goût qui rend accro',
  adresse: { rue: '71 rue de la République', cp: '92800', ville: 'Puteaux' },
  geo: { lat: 48.88607, lng: 2.24352 },
  // Tous les jours, heure de Paris
  horaires: { ouverture: 11, fermeture: 23 },
  telephone: null as string | null,
  email: null as string | null,
  liens: {
    uberEats: 'https://www.ubereats.com/fr/store/ososo-poulet/zGb3_pNNWgOgyRumRoUfug',
    deliveroo: 'https://deliveroo.fr/fr/menu/paris/puteaux-front-de-seine/ososo-poulet',
    instagram: 'https://www.instagram.com/ososopoulet/',
    tiktok: 'https://www.tiktok.com/@ososopoulet',
    snapchat: 'https://www.snapchat.com/add/ososopoulet',
    itineraire:
      'https://www.google.com/maps/dir/?api=1&destination=71%20rue%20de%20la%20R%C3%A9publique%2C%2092800%20Puteaux',
  },
  // Liens des stores : null tant que l'application n'est pas sortie
  appli: { ios: null as string | null, android: null as string | null },
  societe: {
    raisonSociale: 'KF PUTEAUX',
    forme: 'Société par actions simplifiée (SAS)',
    capital: null as string | null,
    siege: '71 rue de la République, 92800 Puteaux',
    siret: '994 660 959 00010',
    siren: '994 660 959',
    tva: 'FR19994660959',
    president: 'Landry Meyimpanga Simon',
  },
  hebergeur: {
    nom: 'Vercel Inc.',
    adresse: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis',
    site: 'https://vercel.com',
  },
};

export const euros = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
