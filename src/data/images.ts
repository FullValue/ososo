import type { ImageMetadata } from 'astro';
const fichiers = import.meta.glob<{ default: ImageMetadata }>('../assets/produits/*.png', { eager: true });
export const photo = (nom: string): ImageMetadata => {
  const f = fichiers[`../assets/produits/${nom}.png`];
  if (!f) throw new Error(`Photo produit introuvable : ${nom}`);
  return f.default;
};
