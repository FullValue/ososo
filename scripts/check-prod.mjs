// Liste ce qui manque avant la mise en ligne. Code de sortie 1 s'il reste un point bloquant.
import { site } from '../src/data/site.ts';
const manque = [];
if (!process.env.SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) manque.push('SITE_URL : adresse définitive du site');
if (!site.telephone) manque.push('site.telephone : obligatoire dans les mentions légales');
if (!site.email) manque.push('site.email : obligatoire dans les mentions légales');
if (!site.societe.capital) manque.push('site.societe.capital : obligatoire pour une SAS');
if (manque.length) { console.error('Il manque avant la mise en ligne :\n- ' + manque.join('\n- ')); process.exit(1); }
console.log('Prêt pour la mise en ligne.');
