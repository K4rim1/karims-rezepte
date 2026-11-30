// wger.de: offene Übungsdatenbank (CC-BY-SA) – Übungen mit Bildern und deutschen Texten sammeln
import { writeFileSync } from 'node:fs';
const H = { 'user-agent': 'karims-rezepte (privat)', accept: 'application/json' };
let url = 'https://wger.de/api/v2/exerciseinfo/?limit=200&offset=0', all = [], cors = '';
while (url) {
  const r = await fetch(url, { headers: { ...H, origin: 'https://k4rim1.github.io' } });
  cors = r.headers.get('access-control-allow-origin');
  if (!r.ok) { console.log('HTTP', r.status, url); break; }
  const j = await r.json(); all = all.concat(j.results || []); url = j.next; console.log('geladen', all.length, '/', j.count);
}
console.log('CORS:', cors);
const lic = await (await fetch('https://wger.de/api/v2/license/', { headers: H })).json().catch(() => ({}));
console.log('Lizenzen', JSON.stringify((lic.results || []).map((l) => [l.id, l.short_name])));
const out = all.map((e) => {
  const tr = (l) => (e.translations || []).filter((t) => t.language === l)[0] || null;
  const de = tr(1), en = tr(2);
  return { id: e.id, cat: e.category && e.category.name, en: en && en.name, de: de && de.name, deDesc: de && de.description, enDesc: en && en.description,
    muscles: (e.muscles || []).map((m) => m.name_en || m.name), equip: (e.equipment || []).map((q) => q.name),
    img: (e.images || []).map((i) => ({ url: i.image, main: i.is_main, author: i.license_author, lic: i.license, style: i.style })) };
}).filter((e) => e.en || e.de);
writeFileSync('wger.json', JSON.stringify(out));
console.log('mit Bild', out.filter((e) => e.img.length).length, 'von', out.length, '| mit deutschem Namen', out.filter((e) => e.de).length);
