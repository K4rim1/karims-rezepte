// Prüft, welche Supermarkt-Quellen erreichbar sind (läuft in GitHub Actions)
const H = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'accept-language': 'de-AT,de;q=0.9,en;q=0.5', accept: 'application/json, text/plain, */*'
};
async function get(url, h = {}) {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 60000);
    const r = await fetch(url, { headers: { ...H, ...h }, signal: ctl.signal, redirect: 'follow' });
    const tx = await r.text(); clearTimeout(t);
    return { s: r.status, t: tx, ct: r.headers.get('content-type') || '', url: r.url };
  } catch (e) { return { s: 0, t: String(e), ct: '' }; }
}
function show(label, r, n = 700) {
  console.log('\n### ' + label + ' -> ' + r.s + ' ' + r.ct + ' len ' + r.t.length + (r.url ? ' ' + r.url : ''));
  console.log(r.t.slice(0, n).replace(/\s+/g, ' '));
}
const J = (r) => { try { return JSON.parse(r.t); } catch { return null; } };

// 1) heisse-preise: welche Läden, wie aktuell?
{
  const r = await get('https://heisse-preise.io/data/latest-canonical.json');
  const d = J(r);
  const all = Array.isArray(d) ? d : (d && (d.items || d.data)) || [];
  console.log('### heisse-preise', r.s, all.length);
  const by = {};
  for (const it of all) {
    const s = it.store; const h = it.priceHistory && it.priceHistory[0]; const dt = (h && h.date) || '';
    const b = by[s] || (by[s] = { n: 0, max: '', recent: 0, ex: [] });
    b.n++; if (dt > b.max) b.max = dt; if (dt >= '2026-11-01') b.recent++;
    if (b.ex.length < 3 && /milch|butter|zwiebel|mehl|reis/i.test(it.name || '')) b.ex.push(it.name + ' ' + it.price + ' ' + it.quantity + it.unit + ' ' + dt);
  }
  for (const [s, b] of Object.entries(by)) console.log(s.padEnd(10), b.n, 'neuestes', b.max, 'seit 1.11.:', b.recent, '|', b.ex.join(' | '));
}

// 2) Lidl
{
  let r = await get('https://www.lidl.at/p/api/gridboxes/AT/de/?max=40000');
  const d = J(r);
  console.log('\n### Lidl gridboxes', r.s, Array.isArray(d) ? d.length : r.t.slice(0, 300));
  if (Array.isArray(d)) {
    const withP = d.filter((x) => x.price && x.price.price);
    console.log('mit Preis', withP.length, 'keys', Object.keys(d[0] || {}).join(','));
    const cats = {};
    withP.forEach((x) => { const c = x.category || (x.wonCategoryPrimary) || (x.categories && x.categories[0]) || '?'; cats[c] = (cats[c] || 0) + 1; });
    console.log('Kategorien', JSON.stringify(Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 25)));
    const food = withP.filter((x) => /milch|butter|käse|brot|nudel|reis|mehl|zucker|joghurt|tomat|zwiebel|apfel|banane|huhn|hendl|rind|schwein|wurst|schinken|ei(er)?\b|öl|essig|gewürz|kaffee|schoko/i.test(x.fullTitle || ''));
    console.log('Lebensmittel-artig', food.length);
    food.slice(0, 12).forEach((x) => console.log(' -', x.fullTitle, '|', x.price.price, '|', x.price.basePrice && x.price.basePrice.text, '|', x.category, '|', x.canonicalUrl));
  }
  for (const u of [
    'https://www.lidl.at/q/api/search?assortment=AT&locale=de_AT&version=v2.0.0&q=milch&fetchsize=12&offset=0',
    'https://www.lidl.at/q/api/search?q=milch&locale=de_AT&assortment=AT&version=2.1.0&fetchsize=12',
    'https://www.lidl.at/q/search?q=milch',
    'https://www.lidl.at/c/lebensmittel-getraenke/s10068374',
    'https://www.lidl.at/c/sortiment/s10007727',
    'https://www.lidl.at/'
  ]) { r = await get(u, u.includes('/api/') ? {} : { accept: 'text/html' }); show('Lidl ' + u, r, 500); const m = r.t.match(/\/c\/[a-z0-9\-]+\/s\d+/g); if (m) console.log('Kategorie-Links:', [...new Set(m)].slice(0, 60).join(' ')); }
}

// 3) Penny
for (const u of [
  'https://www.penny.at/api/products?page=0&pageSize=5',
  'https://www.penny.at/api/product-discovery/products?page=0&pageSize=5',
  'https://www.penny.at/api/product-discovery/search?searchTerm=milch&page=0&pageSize=5',
  'https://www.penny.at/api/product-discovery/categories/lebensmittel/products?page=0&pageSize=5',
  'https://www.penny.at/kategorie',
  'https://www.penny.at/'
]) { const r = await get(u, u.includes('/api/') ? {} : { accept: 'text/html' }); show('Penny ' + u, r, 500); const m = r.t.match(/https?:\/\/[^"' ]*api[^"' ]*/g); if (m) console.log('API-Links:', [...new Set(m)].slice(0, 15).join(' ')); }

// 4) dm
for (const c of ['010000', '020000', '030000', '040000', '050000', '060000', '070000']) {
  const r = await get('https://product-search.services.dmtech.com/at/search/crawl?pageSize=4&allCategories.id=' + c);
  const d = J(r);
  console.log('\n### dm ' + c, r.s, d ? d.count + ' ' + (d.products || []).map((p) => p.title + ' ' + (p.price && p.price.value) + ' ' + p.netQuantityContent + p.contentUnit + ' [' + (p.categoryNames || p.breadcrumbs || '') + ']').join(' | ') : r.t.slice(0, 200));
}
{ const r = await get('https://product-search.services.dmtech.com/at/search/static?query=haferflocken&pageSize=3'); show('dm static', r, 900); }

// 5) Spar
for (const u of [
  'https://search-spar.spar-ics.com/fact-finder/rest/v4/search/products_lmos_at?query=milch&q=milch&page=1&hitsPerPage=3',
  'https://search-spar.spar-ics.com/fact-finder/rest/v5/search/products_lmos_at?query=milch&page=1&hitsPerPage=3',
  'https://www.interspar.at/shop/lebensmittel/search/?q=milch',
  'https://www.spar.at/produktwelt',
  'https://www.spar.at/onlineshop'
]) { const r = await get(u, u.includes('fact-finder') ? {} : { accept: 'text/html' }); show('Spar ' + u, r, 600); const m = r.t.match(/https?:\/\/[^"' ]*(api|search|fact)[^"' ]*/g); if (m) console.log('API-Links:', [...new Set(m)].slice(0, 15).join(' ')); }

// 6) Billa direkt (falls heisse-preise ausfällt)
{ const r = await get('https://shop.billa.at/api/product-discovery/search?searchTerm=milch&page=0&pageSize=3'); show('Billa search', r, 500); }
// 7) Gurkerl (Online-Supermarkt Wien)
{ const r = await get('https://www.gurkerl.at/api/v1/search?search=milch&offset=0&limit=3'); show('Gurkerl', r, 500); }
