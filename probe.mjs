// Runde 2: Datenformate von Lidl, Penny, dm, Spar
const H = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'accept-language': 'de-AT,de;q=0.9,en;q=0.5', accept: 'application/json, text/plain, */*'
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, h = {}) {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 60000);
    const r = await fetch(url, { headers: { ...H, ...h }, signal: ctl.signal, redirect: 'follow' });
    const tx = await r.text(); clearTimeout(t);
    return { s: r.status, t: tx, ct: r.headers.get('content-type') || '', url: r.url };
  } catch (e) { return { s: 0, t: String(e), ct: '' }; }
}
function show(label, r, n = 700) {
  console.log('\n### ' + label + ' -> ' + r.s + ' ' + r.ct + ' len ' + r.t.length);
  console.log(r.t.slice(0, n).replace(/\s+/g, ' '));
}
const J = (r) => { try { return JSON.parse(r.t); } catch { return null; } };

// ---- Lidl
{
  let r = await get('https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&q=milch&fetchsize=3&offset=0');
  let d = J(r);
  console.log('### Lidl Suche Struktur: keys', Object.keys(d || {}).join(','));
  const items = (d && d.items) || [];
  console.log('items', items.length);
  if (items[0]) console.log(JSON.stringify(items[0]).slice(0, 3000));
  for (const u of [
    'https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&category.id=10068374&fetchsize=24&offset=0',
    'https://www.lidl.at/q/api/category/essen-trinken/s10068374?assortment=AT&locale=de_AT&version=v2.0.0&fetchsize=24&offset=0',
    'https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&q=*&fetchsize=24&offset=0',
    'https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&q=&fetchsize=24&offset=0'
  ]) {
    r = await get(u); d = J(r);
    console.log('\n### ' + u + ' -> ' + r.s + ' numFound ' + (d && d.numFound) + ' items ' + (d && d.items ? d.items.length : '-'));
    if (d && d.items) d.items.slice(0, 8).forEach((it) => { const g = it.gridbox && it.gridbox.data; console.log(' -', g ? (g.fullTitle + ' | ' + (g.price && g.price.price) + ' | ' + (g.price && g.price.basePrice && g.price.basePrice.text) + ' | cat ' + g.category + ' | ' + (g.wonCategoryPrimary || '')) : JSON.stringify(it).slice(0, 200)); });
    if (d && d.facets) console.log('facets', JSON.stringify(d.facets).slice(0, 1500));
    if (!d) console.log(r.t.slice(0, 300));
  }
  r = await get('https://www.lidl.at/c/essen-trinken/s10068374', { accept: 'text/html' });
  const links = [...new Set((r.t.match(/\/c\/[a-z0-9\-]+\/s\d+/g) || []))];
  console.log('\n### Lidl Essen & Trinken: ' + links.length + ' Links:', links.join(' '));
  const i = r.t.indexOf('"price"'); console.log('price-Ausschnitt:', i > -1 ? r.t.slice(Math.max(0, i - 600), i + 400).replace(/\s+/g, ' ') : 'keiner');
  const m = r.t.match(/data-grid-data="([^"]{0,1500})/); console.log('grid-data:', m ? m[1].slice(0, 1500) : 'keins');
  const api = [...new Set((r.t.match(/\/q\/api\/[^"'\s]{0,200}/g) || []))]; console.log('API im HTML:', api.slice(0, 20).join(' '));
}

// ---- Penny
{
  let r = await get('https://www.penny.at/api/product-discovery/products?page=0&pageSize=2');
  let d = J(r);
  console.log('\n### Penny total', d && d.total);
  if (d && d.results) console.log(JSON.stringify(d.results[0]).slice(0, 3500));
  r = await get('https://www.penny.at/api/product-discovery/products?page=0&pageSize=500'); d = J(r);
  console.log('Penny pageSize 500 ->', r.s, d && d.results && d.results.length, 'total', d && d.total);
  if (d && d.results) {
    const cats = {}; d.results.forEach((x) => { cats[x.category] = (cats[x.category] || 0) + 1; });
    console.log('Kategorien', JSON.stringify(cats));
  }
  for (const u of ['https://www.penny.at/api/product-discovery/categories', 'https://www.penny.at/api/categories', 'https://www.penny.at/api/product-discovery/categories/obst-und-gemuese-13055/products?page=0&pageSize=5']) { r = await get(u); show('Penny ' + u, r, 900); }
  r = await get('https://www.penny.at/kategorie', { accept: 'text/html' });
  const links = [...new Set((r.t.match(/\/kategorie\/[a-z0-9\-]+/g) || []))]; console.log('Penny Kategorie-Links', links.length, links.slice(0, 80).join(' '));
}

// ---- dm
{
  await sleep(4000);
  let r = await get('https://product-search.services.dmtech.com/at/search/crawl?pageSize=2&allCategories.id=040000');
  let d = J(r);
  console.log('\n### dm 040000', r.s, d && d.count);
  if (d && d.products) console.log(JSON.stringify(d.products[0]).slice(0, 3000));
  if (d && d.facets) console.log('facets', JSON.stringify(d.facets).slice(0, 2000));
}

// ---- Spar: Kanal-Namen raten
for (const ch of ['products_lmos_at', 'products_interspar_at', 'products_spar_at', 'products_eurospar_at', 'products_lmos_interspar_at', 'interspar_at', 'products_at', 'lmos_at', 'products_onlineshop_at', 'products_spar_onlineshop_at']) {
  const r = await get('https://search-spar.spar-ics.com/fact-finder/rest/v4/search/' + ch + '?query=milch&q=milch&page=1&hitsPerPage=2');
  console.log('Spar Kanal ' + ch + ' -> ' + r.s + ' ' + r.t.slice(0, 160).replace(/\s+/g, ' '));
}
for (const u of ['https://search-spar.spar-ics.com/fact-finder/rest/v4/channels', 'https://search-spar.spar-ics.com/fact-finder/rest/v5/channels', 'https://search-spar.spar-ics.com/']) { const r = await get(u); show('Spar ' + u, r, 400); }
