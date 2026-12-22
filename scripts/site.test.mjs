// Contrôles sur le site construit (dist/) et sur les données. Lancer `npm run build` avant.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { statut } from '../src/scripts/horaires.ts';
import { poulets, accompagnements, boissons, desserts, sauces, formule, ALLERGENES } from '../src/data/menu.ts';

const pages = readdirSync('dist').filter((f) => f.endsWith('.html'));
const lire = (p) => readFileSync(`dist/${p}`, 'utf8');
const produits = [...poulets, ...accompagnements, ...boissons, ...desserts, ...sauces];

test('horaires à l’heure de Paris, été comme hiver', () => {
  const o = (iso) => statut(new Date(iso), 11, 23).ouvert;
  assert.equal(o('2026-12-22T09:59:00Z'), false);
  assert.equal(o('2026-12-22T10:00:00Z'), true);
  assert.equal(o('2026-12-22T21:59:00Z'), true);
  assert.equal(o('2026-12-22T22:00:00Z'), false);
  assert.equal(o('2026-07-01T09:00:00Z'), true);
  assert.equal(o('2026-07-01T23:30:00Z'), false);
});

test('chaque page a un titre, une description et un seul h1', () => {
  assert.equal(pages.length, 6);
  for (const p of pages) {
    const h = lire(p);
    assert.match(h, /<title>[^<]{10,70}<\/title>/, p);
    assert.match(h, /name="description" content="[^"]{20,170}"/, p);
    assert.equal(h.match(/<h1[\s>]/g)?.length, 1, p);
  }
});

test('aucun lien ni fichier interne cassé', () => {
  for (const p of pages) {
    for (const [, url] of lire(p).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [chemin, ancre] = url.split('#');
      const f = chemin === '/' ? 'index.html' : chemin.slice(1);
      const cible = [f, `${f}.html`].find((c) => existsSync(`dist/${c}`));
      assert.ok(cible, `${p} -> ${url}`);
      if (ancre) assert.ok(lire(cible).includes(`id="${ancre}"`), `${p} -> ${url}`);
    }
  }
});

test('images de partage et icônes présentes', () => {
  for (const f of ['og.jpg', 'favicon.png', 'apple-touch-icon.png', 'icon-512.png']) assert.ok(existsSync(`dist/${f}`), f);
});

test('aucun script inline exécutable (la CSP le bloquerait)', () => {
  for (const p of pages) for (const [, attrs] of lire(p).matchAll(/<script([^>]*)>/g)) assert.match(attrs, /src=|application\/ld\+json/, p);
});

test('les plats et leurs prix sont sur la carte', () => {
  const h = lire('carte.html');
  for (const p of produits) assert.ok(h.includes(p.nom.replace("'", '&#39;')) || h.includes(p.nom), p.nom);
  assert.equal(new Set(produits.map((p) => p.id)).size, produits.length);
});

test('chaque plat photographié a sa fiche, avec allergènes ou renvoi vers l’équipe', () => {
  const h = lire('carte.html');
  for (const p of [...poulets, ...accompagnements, ...desserts]) {
    const fiche = h.split(`data-plat="${p.id}"`)[1]?.split('</article>')[0];
    assert.ok(fiche, p.nom);
    if (p.allergenes) for (const a of p.allergenes) assert.ok(fiche.includes(a), `${p.nom} : ${a}`);
    else assert.match(fiche, /Demande à l/, p.nom);
  }
});

test('allergènes : libellés connus et lignes vides jamais présentées comme sûres', () => {
  for (const p of produits) for (const a of p.allergenes ?? []) assert.ok(ALLERGENES.includes(a));
  for (const p of produits) assert.notDeepEqual(p.allergenes, [], `${p.nom} : utiliser null si non renseigné`);
});

test('toutes les viandes du menu coûtent le même prix à la carte', () => {
  for (const v of formule.viandes) {
    const p = poulets.find((x) => x.id === v.id);
    assert.equal(p.prix * (v.id === 'ailes' ? 1 : v.nombre), 3, v.label);
  }
});

test('JSON-LD valide', () => {
  const j = JSON.parse(lire('index.html').match(/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(j['@type'], 'Restaurant');
  assert.equal(j.hasMenu.hasMenuSection.length, 6);
});

test('accueil : le resto est présenté et les deux stores sont annoncés', () => {
  const h = lire('index.html');
  assert.match(h, /id="resto"/);
  for (const nom of ['App Store', 'Google Play']) assert.ok(h.includes(nom), nom);
});
