import { statut } from './horaires';
import { site } from '../data/site';

const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fenêtre « Commander »
const boite = $<HTMLDialogElement>('#commander')!;
document.querySelectorAll('[data-commander]').forEach((b) => b.addEventListener('click', () => boite.showModal()));
boite.addEventListener('click', (e) => { if (e.target === boite || (e.target as Element).closest('[data-fermer]')) boite.close(); });

// Ouvert / fermé
const etat = $<HTMLElement>('[data-etat]');
if (etat) {
  const maj = () => {
    const { ouvert } = statut(new Date(), site.horaires.ouverture, site.horaires.fermeture);
    etat.textContent = ouvert ? 'Ouvert' : 'Fermé';
    etat.toggleAttribute('data-ferme', !ouvert);
    etat.hidden = false;
  };
  maj(); setInterval(maj, 60_000);
}

// Rouleaux ACCRO : un tour à l'arrivée, puis à chaque clic
const accro = $<HTMLElement>('[data-accro]');
if (accro && !calme) {
  const tourner = () => { accro.classList.remove('tourne'); void accro.offsetWidth; accro.classList.add('tourne'); };
  document.fonts.ready.then(tourner);
  accro.addEventListener('click', tourner);
}

// Compose ton menu
const form = $<HTMLFormElement>('[data-compose]');
if (form) {
  const vitre = $<HTMLElement>('.vitre', form)!, recap = $<HTMLElement>('[data-recap]', form)!, ecran = $<HTMLElement>('.ecran', form)!;
  new ResizeObserver(([e]) => vitre.style.setProperty('--k', String(e.contentRect.width / 441))).observe(ecran);
  const choix = (n: string) => $<HTMLInputElement>(`input[name=${n}]:checked`, form);
  const maj = () => {
    const v = choix('viande'), a = choix('accompagnement');
    form.querySelectorAll<HTMLElement>('[data-v]').forEach((el) => el.classList.toggle('on', el.dataset.v === v?.value));
    form.querySelectorAll<HTMLElement>('[data-a]').forEach((el) => el.classList.toggle('on', el.dataset.a === a?.value));
    if (!v && !a) return;
    vitre.classList.add('on');
    vitre.classList.remove('zap'); void vitre.offsetWidth; vitre.classList.add('zap');
    const manque = !v ? 'Il te reste à choisir ta viande.' : !a ? 'Il te reste à choisir ton accompagnement.' : '';
    recap.textContent = manque || `${v!.dataset.label}, ${a!.dataset.label!.toLowerCase()} et une boisson.`;
  };
  form.addEventListener('change', maj); maj();
}
