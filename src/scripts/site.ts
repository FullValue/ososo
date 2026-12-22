import { statut } from './horaires';
import { site } from '../data/site';

const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const surFond = (d: HTMLDialogElement, e: Event) => e.target === d || (e.target as Element).closest('[data-fermer]');

// Fiches des plats : l'adresse suit la fiche ouverte, le bouton retour la ferme
const fiche = $<HTMLDialogElement>('#fiche');
if (fiche) {
  const plats = $$<HTMLElement>('[data-plat]', fiche);
  let ajoutee = false; // une entrée d'historique a été créée par l'ouverture
  const actuel = () => plats.findIndex((p) => `#${p.dataset.plat}` === location.hash);
  const synchro = () => {
    const i = actuel();
    if (i < 0) { ajoutee = false; if (fiche.open) fiche.close(); return; }
    plats.forEach((p, n) => { p.hidden = n !== i; });
    fiche.setAttribute('aria-label', $('h2', plats[i])!.getAttribute('aria-label')!);
    $('.defile', fiche)!.scrollTop = 0;
    if (!fiche.open) fiche.showModal();
  };
  $$<HTMLAnchorElement>('[data-fiche]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, '', `#${a.dataset.fiche}`);
    ajoutee = true; synchro();
  }));
  const pas = (n: number) => {
    const suivant = plats[(actuel() + n + plats.length) % plats.length];
    history.replaceState(null, '', `#${suivant.dataset.plat}`); synchro();
  };
  $$<HTMLElement>('[data-pas]', fiche).forEach((b) => b.addEventListener('click', () => pas(Number(b.dataset.pas))));
  fiche.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') pas(1); if (e.key === 'ArrowLeft') pas(-1); });
  fiche.addEventListener('click', (e) => { if (surFond(fiche, e)) fiche.close(); });
  fiche.addEventListener('close', () => {
    if (actuel() < 0) return;
    if (ajoutee) { ajoutee = false; history.back(); } else history.replaceState(null, '', location.pathname);
  });
  addEventListener('popstate', synchro);
  addEventListener('hashchange', synchro);
  synchro();
}

// Fenêtre « Commander », ouverte sur le bon mode
const boite = $<HTMLDialogElement>('#commander')!;
$$<HTMLElement>('[data-commander]').forEach((b) => b.addEventListener('click', () => {
  const mode = b.dataset.commander;
  if (mode) $<HTMLInputElement>(`input[value=${mode}]`, boite)!.checked = true;
  if (fiche?.open) fiche.close();
  boite.showModal();
}));
boite.addEventListener('click', (e) => { if (surFond(boite, e)) boite.close(); });

// Menu mobile : se ferme quand on suit un lien
const nav = $<HTMLElement>('#nav-mobile');
nav?.addEventListener('click', (e) => { if ((e.target as Element).closest('a, [data-appli-ouvrir]')) nav.hidePopover(); });

// Ouvert / fermé
const etats = $$<HTMLElement>('[data-etat]');
const majEtat = () => {
  const { ouvert } = statut(new Date(), site.horaires.ouverture, site.horaires.fermeture);
  etats.forEach((e) => { e.textContent = ouvert ? 'Ouvert' : 'Fermé'; e.toggleAttribute('data-ferme', !ouvert); e.hidden = false; });
};
majEtat(); setInterval(majEtat, 60_000);

// Annonce de l'application : après un peu de lecture, puis plus pendant 14 jours une fois fermée
const appli = $<HTMLElement>('#appli')!;
const CLE = 'ososo-appli', DELAI = 14 * 86_400_000;
const memoire = { lire: () => { try { return Number(localStorage.getItem(CLE)); } catch { return 0; } }, noter: () => { try { localStorage.setItem(CLE, String(Date.now())); } catch { /* stockage refusé */ } } };
const fermerAppli = () => { appli.hidden = true; memoire.noter(); };
$('[data-appli-fermer]')!.addEventListener('click', fermerAppli);
$$('.appli a').forEach((a) => a.addEventListener('click', memoire.noter));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !appli.hidden && !$('dialog[open]')) fermerAppli(); });
$$('[data-appli-ouvrir]').forEach((b) => b.addEventListener('click', () => { appli.hidden = false; $<HTMLElement>('[data-appli-fermer]')!.focus(); }));
if (appli.hasAttribute('data-auto') && Date.now() - memoire.lire() > DELAI) {
  // Le repère est placé après « Compose ton menu » : l'annonce ne coupe jamais un choix en cours
  const repere = $('[data-promo]');
  if (repere) {
    const essai = () => {
      if (repere.getBoundingClientRect().top > innerHeight * 0.5 || $('dialog[open], :popover-open')) return;
      removeEventListener('scroll', essai);
      if (Date.now() - memoire.lire() > DELAI) appli.hidden = false;
    };
    addEventListener('scroll', essai, { passive: true });
  }
}

// Rubriques de la carte : la rubrique affichée est mise en avant
const rayons = $$<HTMLAnchorElement>('[data-rayon]');
if (rayons.length) {
  const barre = $<HTMLElement>('.rayons')!;
  const suivre = () => {
    const ligne = innerHeight * 0.4;
    const actif = rayons.filter((a) => document.getElementById(a.dataset.rayon!)!.getBoundingClientRect().top < ligne).pop() ?? rayons[0];
    if (actif.hasAttribute('aria-current')) return;
    rayons.forEach((a) => a.toggleAttribute('aria-current', a === actif));
    actif.setAttribute('aria-current', 'true');
    barre.scrollTo({ left: actif.offsetLeft - (barre.clientWidth - actif.offsetWidth) / 2, behavior: calme ? 'auto' : 'smooth' });
  };
  addEventListener('scroll', suivre, { passive: true }); suivre();
}

// Rail des petites faims
const rail = $<HTMLElement>('.rail');
if (rail) {
  const fleches = $$<HTMLButtonElement>('[data-rail]');
  const bornes = () => fleches.forEach((b) => { b.disabled = b.dataset.rail === '-1' ? rail.scrollLeft < 8 : rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; });
  fleches.forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: Number(b.dataset.rail) * rail.clientWidth * 0.7, behavior: calme ? 'auto' : 'smooth' })));
  rail.addEventListener('scroll', bornes, { passive: true }); addEventListener('resize', bornes); bornes();
}

// Hero : les poulets suivent légèrement la souris
const hero = $<HTMLElement>('.hero');
if (hero && !calme && matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', (e) => {
  hero.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(2));
  hero.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(2));
});

// Rouleaux ACCRO : un tour à l'arrivée, puis à chaque clic
const accro = $<HTMLElement>('[data-accro]');
if (accro && !calme) {
  const tourner = () => { accro.classList.remove('tourne'); void accro.offsetWidth; accro.classList.add('tourne'); };
  if (document.documentElement.matches('.intro:not(.leve)')) addEventListener('intro-fin', tourner, { once: true });
  else document.fonts.ready.then(tourner);
  accro.addEventListener('click', tourner);
}

// Compose ton menu
const form = $<HTMLFormElement>('[data-compose]');
if (form) {
  const vitre = $<HTMLElement>('.vitre', form)!, recap = $<HTMLElement>('[data-recap]', form)!, ecran = $<HTMLElement>('.ecran', form)!;
  const rappel = $<HTMLElement>('[data-rappel]', boite)!;
  new ResizeObserver(([e]) => vitre.style.setProperty('--k', String(e.contentRect.width / 441))).observe(ecran);
  const choix = (n: string) => $<HTMLInputElement>(`input[name=${n}]:checked`, form);
  const maj = () => {
    const v = choix('viande'), a = choix('accompagnement');
    $$<HTMLElement>('[data-v]', form).forEach((el) => el.classList.toggle('on', el.dataset.v === v?.value));
    $$<HTMLElement>('[data-a]', form).forEach((el) => el.classList.toggle('on', el.dataset.a === a?.value));
    if (!v && !a) return;
    vitre.classList.add('on');
    vitre.classList.remove('zap'); void vitre.offsetWidth; vitre.classList.add('zap');
    const manque = !v ? 'Il te reste à choisir ta viande.' : !a ? 'Il te reste à choisir ton accompagnement.' : '';
    recap.textContent = manque || `${v!.dataset.label}, ${a!.dataset.label!.toLowerCase()} et une boisson.`;
    rappel.hidden = Boolean(manque);
    rappel.textContent = `Ton menu : ${recap.textContent}`;
  };
  form.addEventListener('change', maj); maj();

  // Tirage au sort, comme une machine à sous. L'annonce vocale n'a lieu qu'au résultat final.
  const hasard = $<HTMLButtonElement>('[data-hasard]', form)!;
  hasard.addEventListener('click', () => {
    const groupes = ['viande', 'accompagnement'].map((n) => $$<HTMLInputElement>(`input[name=${n}]`, form));
    const tirer = () => groupes.forEach((g) => { g[Math.floor(Math.random() * g.length)].checked = true; });
    if (calme) { tirer(); maj(); return; }
    hasard.disabled = true;
    let tours = 0;
    const roule = setInterval(() => {
      tirer();
      if (++tours < 10) return;
      clearInterval(roule); hasard.disabled = false; maj();
    }, 90);
  });
}
