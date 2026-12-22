import { site } from './site';
import { poulets, accompagnements, boissons, desserts, sauces, formule, type Produit } from './menu';

export function restaurant(base: URL) {
  const u = (p: string) => new URL(p, base).href;
  const plat = (p: Produit) => ({
    '@type': 'MenuItem', name: p.nom, ...(p.detail && { description: p.detail }),
    offers: { '@type': 'Offer', price: p.prix.toFixed(2), priceCurrency: 'EUR' },
  });
  const section = (name: string, items: Produit[]) => ({ '@type': 'MenuSection', name, hasMenuItem: items.map(plat) });
  return {
    '@context': 'https://schema.org', '@type': 'Restaurant', '@id': u('/#restaurant'),
    name: site.nom, slogan: site.slogan, url: u('/'), image: u('/og.jpg'), logo: u('/apple-touch-icon.png'),
    description: 'Restaurant de poulet braisé halal à Puteaux, sur place, à emporter et en livraison.',
    servesCuisine: ['Poulet braisé', 'Halal', 'Street food'], priceRange: '€', currenciesAccepted: 'EUR',
    address: { '@type': 'PostalAddress', streetAddress: site.adresse.rue, postalCode: site.adresse.cp, addressLocality: site.adresse.ville, addressCountry: 'FR' },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: `${site.horaires.ouverture}:00`, closes: `${site.horaires.fermeture}:00` }],
    ...(site.telephone && { telephone: site.telephone }), ...(site.email && { email: site.email }),
    sameAs: [site.liens.instagram, site.liens.tiktok, site.liens.snapchat, site.liens.uberEats, site.liens.deliveroo],
    hasMenu: {
      '@type': 'Menu', '@id': u('/carte#menu'), url: u('/carte'), inLanguage: 'fr',
      hasMenuSection: [
        { '@type': 'MenuSection', name: 'Compose ton menu', hasMenuItem: [{ '@type': 'MenuItem', name: 'Menu', description: '1 viande, 1 accompagnement et 1 boisson', offers: { '@type': 'Offer', price: formule.prix.toFixed(2), priceCurrency: 'EUR' } }] },
        section('Les poulets', poulets), section('Les accompagnements', accompagnements), section('Boissons', boissons), section('Dessert', desserts), section('Sauces', sauces),
      ],
    },
  };
}
