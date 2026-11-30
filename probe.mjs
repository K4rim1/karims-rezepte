// Runde 3: komplettes Preis-Update mit Lidl, Penny, dm testen
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
try { console.log(execSync('node preise-update.mjs', { encoding: 'utf8', env: { ...process.env, SITE_URL: 'https://k4rim1.github.io/karims-rezepte/' } })); } catch (e) { console.log('FEHLER', e.stdout, e.stderr); }
const P = JSON.parse(readFileSync('preise.json', 'utf8')), I = JSON.parse(readFileSync('produkte.json', 'utf8'));
console.log('stores', P.stores, 'asOf', JSON.stringify(P.asOf), 'source', P.source);
const cnt = {}; I.p.forEach((x) => { const s = I.stores[x[0]]; cnt[s] = (cnt[s] || 0) + 1; }); console.log('Index je Laden', JSON.stringify(cnt));
const per = {}; Object.values(P.items).forEach((offers) => { const seen = new Set(offers.map((o) => o[0])); seen.forEach((s) => { per[s] = (per[s] || 0) + 1; }); });
console.log('Katalog-Zutaten mit Preis je Laden', JSON.stringify(per), 'von', Object.keys(P.items).length);
for (const s of ['lidl']) { const si = I.stores.indexOf(s); console.log('lidl', I.p.filter((x) => x[0] === si).length, 'gruppen', JSON.stringify(I.p.filter((x) => x[0] === si).reduce((a, x) => { a[x[5]] = (a[x[5]] || 0) + 1; return a; }, {}))); }
for (const id of ['milch', 'butter', 'zwiebel', 'mehl', 'eier', 'haferflocken', 'reis', 'nudeln', 'hendlbrust', 'faschiertes', 'tomaten_dose', 'zucker', 'olivenoel', 'banane', 'paprika']) {
  const o = P.items[id]; if (!o) { console.log(id, '–'); continue; }
  console.log(id.padEnd(13), o.filter((x) => ['lidl', 'penny', 'dm'].includes(x[0])).map((x) => x[0] + ': ' + x[1] + ' ' + x[2] + '€/' + x[3]).join(' | ') || '(nur andere)');
}
for (const s of ['lidl', 'penny', 'dm']) { const si = I.stores.indexOf(s); console.log('\n' + s + ' Beispiele:', I.p.filter((x) => x[0] === si).slice(0, 25).map((x) => x[1] + ' ' + x[2] + '€ ' + x[4] + x[3] + ' [' + x[5] + ']').join(' ; ')); }
const chk = readFileSync('preise-check.txt', 'utf8').split('\n'); console.log('\n' + chk.slice(0, 4).join('\n'));
