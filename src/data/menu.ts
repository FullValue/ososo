// Prix : affiches du restaurant (décembre 2026).
// Allergènes : fiche Hygie remplie à la main par le restaurant.
// `null` = ligne vide ou plat absent de la fiche. Ne jamais l'afficher comme « sans allergène ».
export const ALLERGENES = [
  'Arachides', 'Céleri', 'Crustacés', 'Fruits à coque', 'Gluten', 'Lait', 'Lupin',
  'Mollusques', 'Moutarde', 'Œufs', 'Poisson', 'Sésame', 'Soja', 'Sulfites',
] as const;
export type Allergene = (typeof ALLERGENES)[number];

export interface Produit {
  id: string;
  nom: string;
  /** Mot mis en avant sur la première ligne, puis complément plus petit */
  titre: [string, string?];
  detail?: string;
  prix: number;
  image?: string;
  allergenes: Allergene[] | null;
}

const BRAISE: Allergene[] = ['Gluten', 'Lait', 'Moutarde'];

export const poulets: Produit[] = [
  { id: 'poulet-entier', nom: 'Poulet entier', titre: ['Poulet', 'entier'], detail: 'Braisé', prix: 8, image: 'poulet-entier', allergenes: BRAISE },
  { id: 'demi-poulet', nom: 'Demi-poulet', titre: ['Demi-', 'poulet'], detail: 'Braisé', prix: 4.5, image: 'demi-poulet', allergenes: BRAISE },
  { id: 'cuisse', nom: 'Cuisse de poulet', titre: ['Cuisse', 'de poulet'], prix: 3, image: 'cuisse', allergenes: BRAISE },
  { id: 'pilon', nom: 'Pilon de poulet', titre: ['Pilon', 'de poulet'], prix: 1, image: 'pilon', allergenes: BRAISE },
  { id: 'ailes', nom: 'Ailes de poulet x4', titre: ['Ailes x4', 'de poulet'], prix: 3, image: 'aile', allergenes: BRAISE },
  { id: 'blanc', nom: 'Blanc de poulet', titre: ['Blanc', 'de poulet'], prix: 4, image: 'blanc', allergenes: null },
  { id: 'saucisse', nom: 'Saucisse de poulet', titre: ['Saucisse', 'de poulet'], prix: 1.5, image: 'saucisse', allergenes: ['Lait'] },
  { id: 'tenders', nom: 'Tenders spicy', titre: ['Tenders', 'spicy'], detail: 'Pané et relevé', prix: 1.5, image: 'tenders', allergenes: ['Gluten', 'Lait'] },
  { id: 'donut', nom: "Donut's au poulet", titre: ["Donut's", 'au poulet'], prix: 2, image: 'donut', allergenes: ['Gluten', 'Lait'] },
  { id: 'brick', nom: 'Brick au poulet', titre: ['Brick', 'au poulet'], detail: 'Curry, pomme de terre et fromage', prix: 2, image: 'brick', allergenes: ['Gluten', 'Lait'] },
];

export const accompagnements: Produit[] = [
  { id: 'riz', nom: 'Riz thaï au poulet', titre: ['Riz thaï', 'au poulet'], prix: 3.5, image: 'riz', allergenes: ['Gluten', 'Moutarde'] },
  { id: 'pates', nom: 'Pâtes au poulet', titre: ['Pâtes', 'au poulet'], detail: 'À la crème', prix: 3.5, image: 'pates', allergenes: ['Gluten', 'Lait'] },
  { id: 'allocos', nom: 'Bananes allocos', titre: ['Bananes', 'allocos'], detail: 'Banane plantain', prix: 3.5, image: 'allocos', allergenes: null },
  { id: 'pommes', nom: 'Pommes de terre', titre: ['Pommes', 'de terre'], detail: 'Sautées', prix: 3.5, image: 'pommes', allergenes: ['Gluten'] },
  { id: 'haricots', nom: 'Haricots verts', titre: ['Haricots', 'verts'], prix: 3.5, image: 'haricots', allergenes: ['Moutarde'] },
];

export const boissons: Produit[] = [
  { id: 'boisson', nom: 'Boisson', titre: ['Boisson'], prix: 1.5, image: 'canette', allergenes: null },
  { id: 'bissap', nom: 'Bissap', titre: ['Bissap'], prix: 2.5, image: 'bissap', allergenes: null },
  { id: 'citronnade', nom: 'Citronnade', titre: ['Citronnade'], prix: 2.5, allergenes: null },
  { id: 'gingembre', nom: 'Jus de gingembre', titre: ['Jus de gingembre'], prix: 2.5, allergenes: null },
];

export const desserts: Produit[] = [
  { id: 'tiramisu', nom: 'Tiramisu', titre: ['Tiramisu'], prix: 3.5, image: 'tiramisu', allergenes: null },
];

export const PRIX_SAUCE = 0.3;
export const PRIX_2_SAUCES = 0.5;
export const sauces: Produit[] = [
  { id: 'sauce-verte', nom: 'Sauce verte', titre: ['Verte'], prix: PRIX_SAUCE, image: 's-verte', allergenes: ['Gluten', 'Lait', 'Mollusques', 'Moutarde', 'Œufs', 'Poisson', 'Soja'] },
  { id: 'sauce-piquante', nom: 'Sauce piquante', titre: ['Piquante'], prix: PRIX_SAUCE, image: 's-piquante', allergenes: null },
  { id: 'sauce-oignons', nom: 'Sauce oignons', titre: ['Oignons'], prix: PRIX_SAUCE, image: 's-oignons', allergenes: ['Gluten', 'Lait', 'Sésame', 'Soja'] },
];

export const formule = {
  prix: 7.5,
  viandes: [
    { id: 'pilon', label: '3 pilons de poulet', image: 'pilon', nombre: 3 },
    { id: 'ailes', label: '4 ailes de poulet', image: 'aile', nombre: 4 },
    { id: 'cuisse', label: '1 cuisse de poulet', image: 'cuisse', nombre: 1 },
    { id: 'saucisse', label: '2 saucisses', image: 'saucisses2', nombre: 2 },
  ],
  accompagnements: accompagnements.map(({ id, nom, image }) => ({ id, label: nom, image: image! })),
};
