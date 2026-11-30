// Karim’s Rezepte – tägliches Preis-Update (läuft in GitHub Actions, siehe .github/workflows/kochbuch.yml)
// Holt die aktuellen Supermarktpreise von heisse-preise.io (Open-Source-Projekt von Mario Zechner)
// und – weil Hofer, Lidl, Penny und dm dort veraltet sind – deren Sortiment direkt von den Websites,
// sucht für jede Zutat die günstigsten passenden Produkte je Laden (Logik in preise-core.cjs)
// und schreibt preise.json (für die App), produkte.json (Suche für unbekannte Zutaten)
// und preise-check.txt (zum Nachprüfen).
import { readFile, writeFile } from 'node:fs/promises';
import core from './preise-core.cjs';

const SOURCE = process.env.PREIS_QUELLE || 'https://heisse-preise.io/data/latest-canonical.json';
const SITE = (process.env.SITE_URL || '').replace(/\/?$/, '/');
const here = (f) => new URL(f, import.meta.url);

async function keepOld(reason) {
  console.log('⚠️  ' + reason);
  if (!SITE || SITE === '/') return console.log('Keine alten Preise verfügbar – App läuft ohne Preise weiter.');
  try {
    for (const f of ['preise.json', 'preise-check.txt', 'produkte.json']) {
      const res = await fetch(SITE + f);
      if (!res.ok) throw new Error(f + ': HTTP ' + res.status);
      await writeFile(here('./' + f), await res.text());
    }
    console.log('Alte Preise von ' + SITE + ' übernommen.');
  } catch (e) {
    console.log('Alte Preise nicht abrufbar (' + e.message + ').');
  }
}

const UA = {
  'user-agent': 'Mozilla/5.0 (compatible; karims-rezepte-preise/1.0; privat, 1x täglich)',
  'accept-language': 'de-AT,de;q=0.9', origin: 'https://www.hofer.at', referer: 'https://www.hofer.at/'
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Hofer: öffentliche Produktsuche der Website (gleiche Schnittstelle, die hofer.at/produkte nutzt)
async function fetchHofer(today) {
  const base = 'https://asl.api.hofer.at/commerce/v3/product-search?currency=EUR&q=&limit=60&offset=';
  const out = [];
  let total = 1;
  for (let off = 0; off < total && off < 12000; off += 60) {
    const res = await fetch(base + off, { headers: UA });
    if (!res.ok) throw new Error('HTTP ' + res.status + ' bei Offset ' + off);
    const j = await res.json();
    total = (j.meta && j.meta.pagination && j.meta.pagination.totalCount) || 0;
    for (const d of j.data || []) { const it = core.hoferItem(d, today); if (it) out.push(it); }
    await sleep(250);
  }
  return out;
}

const WEB = { 'user-agent': 'Mozilla/5.0 (compatible; karims-rezepte-preise/1.0; privat, 1x täglich)', 'accept-language': 'de-AT,de;q=0.9', accept: 'application/json' };
const BROWSER = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'accept-language': 'de-AT,de;q=0.9', accept: 'application/json, text/plain, */*' };
async function getJson(url, tries = 5, headers = WEB) {
  let wait = 3000;
  for (let i = 0; ; i++) {
    const res = await fetch(url, { headers });
    if (res.status === 429 && i < tries) { await sleep(wait); wait *= 2; continue; } // dm drosselt schnell
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }
}
// Lidl: die Website listet nur einen Teil des Sortiments mit Preis (Kategorie „Essen & Trinken“)
async function fetchLidl(today) {
  // lidl.at antwortet nur Browsern (sonst 401) – darum eine übliche Browser-Kennung; seitenweise wie auf der Website
  const out = [], seen = new Set();
  for (let off = 0, total = 1, n = 0; off < total && n < 40; off += 48, n++) {
    const j = await getJson('https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&category.id=10068374&fetchsize=48&offset=' + off, 5, BROWSER);
    total = j.numFound || 0;
    for (const x of j.items || []) {
      const d = x && x.gridbox && x.gridbox.data, id = d && (d.productId || d.itemId || d.erpNumber);
      if (!d || seen.has(id)) continue;
      seen.add(id);
      const it = core.lidlItem(d, today); if (it) out.push(it);
    }
    await sleep(500);
  }
  return out;
}
// Penny: öffentliche Produktliste von penny.at (gleiches System wie Billa)
async function fetchPenny(today) {
  const out = [];
  for (let page = 0, total = 1; page * 500 < total && page < 20; page++) {
    const j = await getJson('https://www.penny.at/api/product-discovery/products?page=' + page + '&pageSize=500');
    total = j.total || 0;
    for (const d of j.results || []) { const it = core.pennyItem(d, today); if (it) out.push(it); }
    await sleep(400);
  }
  return out;
}
// dm: Kategorie Ernährung (040000), nach Preis aufgeteilt, weil eine Abfrage höchstens 1000 Produkte liefert
async function fetchDm(today) {
  const out = [], seen = new Set();
  for (const q of ['price.value.to=2', 'price.value.from=2&price.value.to=3', 'price.value.from=3&price.value.to=5', 'price.value.from=5&price.value.to=8', 'price.value.from=8']) {
    const j = await getJson('https://product-search.services.dmtech.com/at/search/crawl?pageSize=1000&allCategories.id=040000&' + q);
    for (const d of j.products || []) { if (seen.has(d.gtin)) continue; seen.add(d.gtin); const it = core.dmItem(d, today); if (it) out.push(it); }
    await sleep(2500);
  }
  return out;
}

function loadCatalog(html) {
  const m = html.match(/<script type="application\/json" id="katalog">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('Katalog in index.html nicht gefunden');
  return JSON.parse(m[1]);
}

async function main() {
  const catalog = loadCatalog(await readFile(here('./index.html'), 'utf8'));
  console.log('Lade ' + SOURCE + ' …');
  let data;
  try {
    const res = await fetch(SOURCE, { headers: { 'user-agent': 'karims-rezepte-preise (privat, 1x täglich)' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    data = await res.json();
  } catch (e) {
    return keepOld('Preisdaten konnten nicht geladen werden: ' + e.message);
  }
  let all = Array.isArray(data) ? data : (data.items || data.data || []);
  const today = new Date().toISOString().slice(0, 10);
  let sources = 'heisse-preise.io';
  try {
    const hofer = await fetchHofer(today);
    console.log('Hofer (hofer.at): ' + hofer.length + ' Produkte mit Preis.');
    if (hofer.length >= 300) {
      // hofer.at listet nur einen Teil des Sortiments online – ältere Hofer-Preise bleiben als Ersatz, gekennzeichnet
      all = all.map((it) => {
        if (String(it.store || '').toLowerCase() !== 'hofer') return it;
        const h = Array.isArray(it.priceHistory) && it.priceHistory[0];
        return { ...it, old: (h && h.date) || 'älter' };
      }).concat(hofer);
      sources = 'heisse-preise.io, hofer.at';
    }
  } catch (e) {
    console.log('⚠️  Hofer nicht abrufbar (' + e.message + ') – nehme die Daten von heisse-preise.io.');
  }
  // Weitere Läden direkt von ihren Websites (ersetzen die veralteten Daten von heisse-preise.io)
  for (const [store, label, fn, min] of [['lidl', 'lidl.at', fetchLidl, 80], ['penny', 'penny.at', fetchPenny, 150], ['dm', 'dm.at', fetchDm, 400]]) {
    // heisse-preise.io hat für diese Läden nur noch sehr alte Daten – die fliegen in jedem Fall raus
    all = all.filter((it) => String(it.store || '').toLowerCase() !== store);
    try {
      const items = await fn(today);
      console.log(label + ': ' + items.length + ' Produkte mit Preis.');
      if (items.length >= min) { all = all.concat(items); sources += ', ' + label; }
      else console.log('⚠️  ' + label + ': zu wenige Produkte – heute ohne ' + store + '.');
    } catch (e) {
      console.log('⚠️  ' + label + ' nicht abrufbar (' + e.message + ') – heute ohne ' + store + '.');
    }
  }
  const r = core.build(all, catalog, today, sources);
  console.log(all.length + ' Produkte geladen, ' + r.stats.products + ' verwendbar.');
  console.log('Stand je Laden: ' + JSON.stringify(r.out.asOf));
  if (r.stats.products < 1000) return keepOld('Zu wenige Produkte – Datenformat geändert?');
  await writeFile(here('./preise.json'), JSON.stringify(r.out));
  await writeFile(here('./preise-check.txt'), r.report);
  await writeFile(here('./produkte.json'), JSON.stringify(r.idx));
  console.log('Produktindex: ' + r.stats.index + ' Produkte, ' + Math.round(JSON.stringify(r.idx).length / 1024) + ' KB.');
  console.log(r.stats.matched + ' von ' + catalog.length + ' Zutaten mit Preisen. Ohne Treffer: ' + (r.stats.none.join(', ') || '–'));
}

main().catch((e) => keepOld('Fehler: ' + (e && e.stack || e)));
