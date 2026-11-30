// Karim’s Rezepte – Zuordnung Supermarktprodukte ↔ Zutaten (wird von preise-update.mjs benutzt)
'use strict';

const STORES = ['hofer', 'lidl', 'spar', 'billa', 'penny', 'dm'];
const DAY = 86400000;
const BIO = /(?<![a-zäöüß])bio(?![a-zäöüß])/;
const NOT_FOOD = /whiskas|sheba|kitekat|pedigree|frolic|vitakraft|hunde|katzen|tiernahrung|futter|gutschein|shampoo|duschgel|kosmetik|deko|autoduft|duftkerze|raumduft|reiniger|spülmittel|waschmittel|seife|lotion|creme für|zahnpasta|kaugummi|romeo|(?<![a-zäöüß])adult(?![a-zäöüß])|(?<![a-zäöüß])senior(?![a-zäöüß])|kitten|welpe/;
// Bei Obst & Gemüse ohne Warengruppe (z. B. Hofer): verarbeitete Produkte aussortieren
const PROCESSED = /geschmack|(?<![a-zäöüß])(mit|ohne|in)(?![a-zäöüß])|suppe|seafood|risotto|antipasti|alternative|medaillon|laibchen|gegrillt|eingelegt|getrocknet|chips|sauce|soße|pfanne|auflauf|gratin|knödel|aufstrich|tortelloni|ravioli|smoothie|saft|getränk|sirup|joghurt|kuchen|snack|kings crown|king's crown|cucina|good choice|primana|wonnemeyer|rettenswert|gerettet|backhendl|fertig|happen|just veg|bbq|efko|käse|staud|iglo|actimel|danone|kids|passiert|(?<![a-zäöüß])&(?![a-zäöüß])/;

// Warengruppen: Billa nutzt ein älteres Code-Schema als Spar/Hofer
const BILLA = {
  '00': 'obst', '01': 'gemuese', '02': 'obst', '03': 'gemuese', '05': 'nuss',
  '10': 'brot', '11': 'brot', '12': 'brot', '13': 'kuchen', '14': 'brot', '15': 'kuchen',
  '20': 'getraenk', '21': 'getraenk', '22': 'kaffee', '23': 'alkohol', '24': 'alkohol', '25': 'wein', '26': 'alkohol', '27': 'alkohol',
  '30': 'eier', '31': 'feinkost', '32': 'kaese', '33': 'getraenk', '34': 'milch', '35': 'dessert', '36': 'kaese', '37': 'teig',
  '40': 'tk_gemuese', '41': 'tk_fisch', '42': 'tk_fertig', '43': 'tk_fertig', '44': 'tk_fertig', '45': 'tk_fertig', '46': 'eis', '47': 'tk_fertig', '48': 'tk_fertig',
  '50': 'cereal', '51': 'honig', '52': 'zucker', '53': 'konserve', '54': 'nudeln', '55': 'sauce', '56': 'sauce', '57': 'mehl', '58': 'backen', '59': 'getreide',
  '5A': 'international', '5B': 'salz', '5C': 'oel_gewuerz', '5D': 'spezial', '5E': 'dessert', '5F': 'drogerie',
  'A': 'wurst', 'B': 'baby', 'C': 'fisch', 'D': 'fertig', 'F': 'fleisch', '7': 'drogerie', '8': 'haushalt', '9': 'tier',
  '100': 'vegan', '101': 'vegan', '102': 'vegan', '103': 'vegan', '104': 'vegan', '105': 'vegan'
};
const STANDARD = {
  '00': 'obst', '01': 'gemuese', '02': 'gemuese', '03': 'nuss',
  '10': 'brot', '11': 'brot', '12': 'brot', '13': 'kuchen', '14': 'brot',
  '20': 'getraenk', '21': 'alkohol', '22': 'kaffee', '23': 'alkohol', '24': 'alkohol', '25': 'wein', '26': 'getraenk',
  '30': 'fertig', '31': 'eier', '32': 'fleisch', '33': 'kaese', '34': 'milch', '35': 'feinkost', '36': 'teig', '37': 'wurst', '38': 'feinkost', '39': 'fisch', '3A': 'feinkost', '3B': 'vegan',
  '40': 'eis', '41': 'tk_fertig', '42': 'tk_fertig', '43': 'tk_fisch', '44': 'tk_gemuese', '45': 'tk_fertig', '46': 'tk_fertig', '47': 'tk_fertig',
  '50': 'international', '51': 'baby', '52': 'backen', '53': 'oel_gewuerz', '54': 'fertig', '55': 'oel_gewuerz', '56': 'honig', '57': 'konserve', '58': 'kuchen', '59': 'mehl',
  '5A': 'cereal', '5B': 'nudeln', '5C': 'sauce', '5D': 'spezial', '5E': 'zucker', '5F': 'fertig',
  '6': 'suess', '7': 'drogerie', '8': 'haushalt', '9': 'tier', 'A0': ''
};
const NEVER = new Set(['drogerie', 'haushalt', 'tier', 'baby', 'alkohol', 'kaffee', 'eis']);
// Nicht-Lebensmittel und Getränke – gilt für Läden, deren Warengruppen weniger verlässlich sind
const BLACK = new Set([...NEVER, 'getraenk', 'suess', 'wein', 'fertig', 'tk_fertig']);
// Nur bei Billa sind die Warengruppen verlässlich genug für eine Positivliste
const TRUST_GROUPS = new Set(['billa']);

function groupOf(store, code) {
  const c = String(code == null ? '' : code).trim();
  if (!c || c === 'null' || c === 'undefined') return '';
  const t = store === 'billa' ? BILLA : STANDARD;
  return t[c] ?? t[c.slice(0, 2)] ?? t[c[0]] ?? '';
}

// Standard-Warengruppen je Katalog-Kategorie (einzelne Zutaten können mit g: [...] abweichen)
const DEFAULT_GROUPS = {
  gemuese: ['obst', 'gemuese'],
  fleisch: ['fleisch', 'wurst', 'fisch'],
  milch: ['milch', 'kaese', 'eier', 'feinkost'],
  brot: ['brot', 'teig'],
  nudeln: ['nudeln', 'getreide', 'mehl', 'cereal', 'international'],
  konserven: ['konserve', 'sauce', 'international', 'oel_gewuerz', 'feinkost'],
  backen: ['backen', 'zucker', 'mehl', 'honig', 'nuss', 'suess', 'getreide', 'oel_gewuerz'],
  gewuerze: ['oel_gewuerz', 'salz', 'sauce', 'konserve', 'backen']
};

const UNIT = {
  g: ['g', 1], gr: ['g', 1], gramm: ['g', 1], kg: ['g', 1000], dag: ['g', 10], mg: ['g', 0.001],
  ml: ['ml', 1], l: ['ml', 1000], liter: ['ml', 1000], cl: ['ml', 10], dl: ['ml', 100], '100ml': ['ml', 100], '500ml': ['ml', 500],
  stk: ['stk', 1], 'stk.': ['stk', 1], stück: ['stk', 1], st: ['stk', 1], pkg: ['stk', 1], pck: ['stk', 1], packung: ['stk', 1], bund: ['stk', 1]
};

function sizeOf(item, lname) {
  const u = String(item.unit ?? '').trim().toLowerCase();
  const q = Number(item.quantity);
  if (UNIT[u] && q > 0) return { unit: UNIT[u][0], qty: q * UNIT[u][1] };
  let m = lname.match(/(\d+)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*(kg|dag|g|ml|cl|dl|l)(?![a-zäöüß])/);
  if (m) { const t = UNIT[m[3]]; return { unit: t[0], qty: +m[1] * parseFloat(m[2].replace(',', '.')) * t[1] }; }
  m = lname.match(/(\d+(?:[.,]\d+)?)\s*(kg|dag|g|ml|cl|dl|l|stk|stück)(?![a-zäöüß])/);
  if (m) { const t = UNIT[m[2]]; return { unit: t[0], qty: parseFloat(m[1].replace(',', '.')) * t[1] }; }
  return null;
}

function lastDate(it) {
  if (it.lastDate) return String(it.lastDate);
  const h = Array.isArray(it.priceHistory) && it.priceHistory[0];
  return (h && h.date) || '';
}
function median(a) { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; }
function round2(v) { return Math.round(v * 100) / 100; }
function rx(s) { return s ? new RegExp(s) : null; }

/**
 * all:     Rohdaten (Array im Format von heisse-preise.io)
 * catalog: Zutaten-Katalog (Regex als Text)
 * today:   'YYYY-MM-DD'
 */
function build(all, catalog, today, sources) {
  const cat = catalog.map((it) => ({ ...it, P: rx(it.p), X: rx(it.x) }));

  // 1. Pro Laden prüfen, ob die Daten aktuell sind
  const info = {};
  for (const it of all) {
    const s = String(it.store || '').toLowerCase();
    if (!STORES.includes(s)) continue;
    const i = info[s] = info[s] || { max: '', avail: 0, total: 0 };
    i.total++;
    const d = lastDate(it);
    if (d > i.max) i.max = d;
    if (it.unavailable !== true) i.avail++;
  }
  const asOf = {}, cutoff = {};
  for (const [s, i] of Object.entries(info)) {
    if (i.avail > 200) { asOf[s] = today; cutoff[s] = null; }
    else { asOf[s] = i.max; cutoff[s] = new Date(new Date(i.max).getTime() - 365 * DAY).toISOString().slice(0, 10); }
  }

  // 2. Produkte aufbereiten
  const products = [];
  for (const it of all) {
    const store = String(it.store || '').toLowerCase();
    if (!info[store]) continue;
    if (it.old) { if (String(it.old) < new Date(new Date(today).getTime() - 500 * DAY).toISOString().slice(0, 10)) continue; }
    else if (cutoff[store] === null ? it.unavailable === true : lastDate(it) < cutoff[store]) continue;
    const price = Number(it.price);
    if (!(price > 0) || !it.name) continue;
    const name = String(it.name).replace(/\s+/g, ' ').trim();
    const lname = name.toLowerCase();
    if (NOT_FOOD.test(lname)) continue;
    const group = it.group != null ? String(it.group) : groupOf(store, it.category);
    const size = sizeOf(it, lname);
    if (!size || !(size.qty > 0)) continue;
    products.push({ store, name, lname, head: lname.split(',')[0], price, unit: size.unit, qty: size.qty, group, bio: !!it.bio || BIO.test(lname), old: it.old || '' });
  }

  const present = STORES.filter((s) => products.some((p) => p.store === s));
  const out = { updated: today, source: sources || 'heisse-preise.io', stores: present, asOf: {}, items: {} };
  present.forEach((s) => { out.asOf[s] = asOf[s]; });
  const report = [];
  const none = [];

  for (const it of cat) {
    const groups = it.g || DEFAULT_GROUPS[it.k] || null;
    let cands = [];
    for (const p of products) {
      if (!it.P.test(p.lname)) continue;
      // "Streichwurst, Zwiebel": Zutat steht nur in der Geschmacksrichtung → kein Treffer
      if (p.head !== p.lname && !it.P.test(p.head)) continue;
      if (it.X && it.X.test(p.lname)) continue;
      if (p.group) {
        if (TRUST_GROUPS.has(p.store)) {
          if (groups && !groups.includes(p.group)) continue;
          if (!groups && NEVER.has(p.group)) continue;
        } else if (BLACK.has(p.group) && !(groups && groups.includes(p.group))) continue;
      }
      if (it.k === 'gemuese' && !TRUST_GROUPS.has(p.store) && PROCESSED.test(p.lname)) continue;
      if (p.unit === 'ml' && it.u === 'g' && (it.k === 'gemuese' || (it.k === 'gewuerze' && it.v))) continue;
      let qty = p.qty;
      if (p.unit !== it.u) {
        if (it.cv && it.cv[p.unit]) qty = qty * it.cv[p.unit];
        else if (p.unit === 'stk' && it.pc) qty = qty * it.pc;
        else if (!((p.unit === 'g' && it.u === 'ml') || (p.unit === 'ml' && it.u === 'g'))) continue;
      }
      if (it.r && (qty < it.r[0] || qty > it.r[1])) continue;
      cands.push({ store: p.store, name: p.name, price: p.price, qty, up: p.price / qty, bio: p.bio, old: p.old });
    }
    // Ausreißer (meist falsch erkannte Packungsgrößen) entfernen
    const med = median(cands.map((c) => c.up));
    cands = cands.filter((c) => c.up >= med * 0.25 && c.up <= med * 6);
    const offers = [];
    report.push('■ ' + it.n + ' (' + it.id + ')');
    for (const s of present) {
      let mine = cands.filter((c) => c.store === s);
      // aktuelle Preise vor älteren (z. B. Hofer-Produkte, die hofer.at nicht online listet)
      if (mine.some((c) => !c.old)) mine = mine.filter((c) => !c.old);
      // Bio nur, wenn es in diesem Laden nichts anderes gibt (außer die Zutat erlaubt Bio ausdrücklich)
      if (!it.bo && mine.some((c) => !c.bio)) mine = mine.filter((c) => !c.bio);
      const byUnit = [...mine].sort((a, b) => a.up - b.up).slice(0, 3);
      const cheapest = [...mine].sort((a, b) => a.price - b.price)[0];
      const pick = cheapest && !byUnit.includes(cheapest) ? byUnit.concat(cheapest) : byUnit;
      pick.forEach((c) => offers.push(c.old ? [s, c.name, round2(c.price), Math.round(c.qty * 10) / 10, c.old] : [s, c.name, round2(c.price), Math.round(c.qty * 10) / 10]));
      report.push('   ' + s.padEnd(6) + (pick.length ? pick.map((c) => c.name + ' · ' + c.price.toFixed(2) + ' € / ' + Math.round(c.qty) + ' ' + it.u + (c.old ? ' (Stand ' + c.old + ')' : '')).join('  |  ') : '–'));
    }
    if (offers.length) out.items[it.id] = offers; else none.push(it.n);
  }
  const head = [
    'Karim’s Rezepte – Preis-Zuordnung vom ' + today,
    'Quelle: ' + (sources || 'heisse-preise.io'),
    'Stand je Laden: ' + present.map((s) => s + ' ' + asOf[s] + (asOf[s] === today ? ' (aktuell)' : ' (ältere Daten)')).join(', '),
    ''
  ];
  report.push('', 'Ohne Treffer: ' + (none.join(', ') || '–'));
  // Kompakter Produktindex für die freie Suche in der App (Zutaten ohne Katalog-Eintrag)
  const idx = { updated: today, stores: present, p: [] };
  for (const p of products) {
    if (NEVER.has(p.group) || p.old) continue;
    idx.p.push([present.indexOf(p.store), p.name.slice(0, 90), round2(p.price), p.unit, Math.round(p.qty * 10) / 10, p.group || '']);
  }
  return { out, idx, report: head.concat(report).join('\n'), stats: { products: products.length, matched: Object.keys(out.items).length, none, index: idx.p.length } };
}

// ---------- Hofer: Produkte von hofer.at in das gemeinsame Format bringen ----------
const HOFER_GROUPS = [
  [/tiefkühl/, 'tk_fertig'], [/obst/, 'obst'], [/gemüse|salat|kräuter/, 'gemuese'], [/brot|backwaren|gebäck|backbox/, 'brot'],
  [/fisch|meeresfr/, 'fisch'], [/wurst|würstel|speck|pastete|aufschnitt/, 'wurst'], [/fleisch|geflügel|schwein|rind|faschiert|lamm/, 'fleisch'],
  [/käse/, 'kaese'], [/eier/, 'eier'], [/milch|joghurt|topfen|butter|schlagobers|rahm|dessert/, 'milch'],
  [/nudel|teigwaren|reis|getreide|müsli|cerealien|frühstück/, 'nudeln'], [/konserve|fertiggericht|suppe/, 'konserve'],
  [/sauce|soße|dressing|ketchup|senf|mayonnaise/, 'sauce'], [/öl|essig|gewürz|salz/, 'oel_gewuerz'], [/mehl|zucker|backzutat|backen/, 'backen'],
  [/honig|marmelade|aufstrich/, 'honig'], [/nüsse|nuss|trockenfrücht/, 'nuss'], [/süß|schoko|snack|knabber|weihnacht|ostern|keks|chips/, 'suess'],
  [/kaffee|tee/, 'kaffee'], [/wein|sekt|bier|spirituose|alkohol/, 'alkohol'], [/getränk|saft|wasser|limonade|sirup/, 'getraenk'],
  [/drogerie|kosmetik|pflege|hygiene/, 'drogerie'], [/haushalt|reinig|wasch/, 'haushalt'], [/tier/, 'tier'], [/baby/, 'baby'],
  [/vegan|vegetarisch/, 'vegan'], [/international/, 'international'], [/feinkost|antipasti|aufstrich/, 'feinkost']
];
const HOFER_UNIT = { g: ['g', 1], kg: ['g', 1000], dag: ['g', 10], ml: ['ml', 1], l: ['ml', 1000], cl: ['ml', 10], dl: ['ml', 100], stück: ['stk', 1], stk: ['stk', 1], st: ['stk', 1] };
function hoferItem(d, today) {
  const pr = d && d.price;
  const price = pr && (pr.amountRelevant || pr.amount) ? (pr.amountRelevant || pr.amount) / 100 : 0;
  if (!(price > 0) || !d.name || d.discontinued) return null;
  const brand = String(d.brandName || '').trim();
  const name = String(d.name).replace(/\s+/g, ' ').trim() + (brand && !new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(d.name) ? ' (' + brand + ')' : '');
  let unit = '', quantity = 0;
  // "450 g per Stück", "1 l per Packung", "6 Stück per Packung", "per kg"
  const ss = String(d.sellingSize || d.sellingUnitDisplay || '').toLowerCase();
  let m = ss.match(/(\d+(?:[.,]\d+)?)\s*(?:x\s*(\d+(?:[.,]\d+)?)\s*)?(kg|dag|g|ml|cl|dl|l|stück|stk|st)(?![a-zäöüß])/);
  if (m) {
    const t = HOFER_UNIT[m[3]];
    quantity = parseFloat(m[1].replace(',', '.')) * (m[2] ? parseFloat(m[2].replace(',', '.')) : 1) * t[1]; unit = t[0];
  } else if (/per\s*kg/.test(ss)) { unit = 'g'; quantity = 1000; }
  if (!quantity) {
    // Grundpreis "€ 2,75/1 l" oder "€ 0,89/100 g" → Menge = Preis / Grundpreis
    const c = String((pr && (pr.comparisonDisplay || pr.perUnitDisplay)) || '').toLowerCase().replace(/\s+/g, ' ');
    const cm = c.match(/([\d.,]+)\s*\/\s*(\d+(?:[.,]\d+)?)?\s*(kg|g|ml|l|stück|stk)/);
    if (cm) {
      const up = parseFloat(cm[1].replace('.', '').replace(',', '.')), per = cm[2] ? parseFloat(cm[2].replace(',', '.')) : 1, t = HOFER_UNIT[cm[3]];
      if (up > 0) { unit = t[0]; quantity = Math.round(price / up * per * t[1]); }
    }
  }
  const cats = (d.categories || []).map((c) => String(c && (c.name || c.displayName) || '').toLowerCase()).filter(Boolean);
  const catText = cats.join(' / ');
  let group = '';
  // die genaueste (letzte) Kategorie zuerst prüfen
  for (let i = cats.length - 1; i >= 0 && !group; i--) for (const [re, g] of HOFER_GROUPS) if (re.test(cats[i])) { group = g; break; }
  return {
    store: 'hofer', name, price, unit: unit || undefined, quantity: quantity || undefined, group, category: catText,
    bio: /(?<![a-zäöüß])bio(?![a-zäöüß])/i.test(name), priceHistory: [{ date: today, price }]
  };
}

// ---------- Lidl, Penny, dm: Website-Daten in das gemeinsame Format bringen ----------
const MORE_GROUPS = [[/katze|hund|haustier|tiernahrung/, 'tier'], [/pflanzen|blumen|bekleidung|textil|spiele|bücher|lampen|batterie|non-food|nonfood|strumpf/, 'haushalt'],
  [/müllsäck|gefrierbeutel|küchenroll|wc-papier|taschentüch|serviette|raumspray|kerze/, 'haushalt'], [/seife|dusch|haar|mund|zahn|haut|lippen/, 'drogerie'],
  [/fertiggericht|fertigmahlzeit|schnelle küche|pizza|baguette/, 'fertig'], [/(?<![a-zäöüß])eis(?![a-zäöüß])|speiseeis|eiscreme/, 'eis'], [/müsli|cerealien|flocken/, 'cereal'], [/mehl/, 'mehl']];
// Wenn eine Kategorie mehrere Gruppen nennt („Käse, Aufstriche & Salate“), gewinnt die genauere
const PRIO = ['tier', 'drogerie', 'haushalt', 'baby', 'alkohol', 'wein', 'kaffee', 'eis', 'tk_fertig', 'fertig', 'kaese', 'wurst', 'fisch', 'fleisch', 'eier', 'milch', 'brot', 'cereal', 'mehl',
  'nudeln', 'konserve', 'sauce', 'oel_gewuerz', 'backen', 'honig', 'nuss', 'suess', 'getraenk', 'vegan', 'international', 'feinkost', 'obst', 'gemuese'];
function groupFrom(cats) {
  const list = cats.map((c) => String(c || '').toLowerCase()).filter(Boolean);
  for (let i = list.length - 1; i >= 0; i--) {
    const hits = [];
    for (const [re, g] of MORE_GROUPS.concat(HOFER_GROUPS)) if (re.test(list[i])) hits.push(g);
    if (hits.length) return hits.sort((a, b) => (PRIO.indexOf(a) + 1 || 99) - (PRIO.indexOf(b) + 1 || 99))[0];
  }
  return '';
}
// dm führt fast nur Bio (dmBio) – darum zählt dort „dmBio“ nicht als Bio-Aufpreis-Variante
const isBio = (n) => /(?<![a-zäöüß])bio(?![a-zäöüß])/i.test(n);
const num = (s) => parseFloat(String(s).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
// Grundpreis-Text → Menge: Preis / Grundpreis × Bezugsmenge
function fromBase(price, up, per, u) {
  const t = HOFER_UNIT[String(u || '').toLowerCase()];
  if (!t || !(up > 0) || !(price > 0)) return null;
  return { unit: t[0], quantity: Math.round(price / up * (per > 0 ? per : 1) * t[1] * 10) / 10 };
}
function lidlItem(d, today) {
  const pr = d && d.price;
  const price = pr && +pr.price;
  if (!(price > 0) || !d.fullTitle) return null;
  const name = String(d.fullTitle).replace(/\s+/g, ' ').trim();
  let size = null;
  // "1 kg = 11.16", "1 l = 1.29", "1 kg = 13.72/11.96"
  const bt = String((pr.basePrice && pr.basePrice.text) || '').toLowerCase().replace(',', '.');
  let m = bt.match(/(\d+(?:\.\d+)?)?\s*(kg|g|l|ml|stk|stück)\s*=\s*(\d+(?:\.\d+)?)/);
  if (m) size = fromBase(price, +m[3], m[1] ? +m[1] : 1, m[2]);
  if (!size) {
    const desc = String((d.keyfacts && d.keyfacts.description) || '').replace(/<[^>]+>/g, ' ').toLowerCase();
    m = desc.match(/(\d+(?:[.,]\d+)?)\s*-?\s*(kg|g|ml|l)(?![a-zäöüß])/);
    if (m) { const t = HOFER_UNIT[m[2]]; size = { unit: t[0], quantity: num(m[1]) * t[1] }; }
  }
  const cats = String((d.keyfacts && d.keyfacts.wonCategoryPrimary) || d.wonCategoryPrimary || '').split('/');
  return { store: 'lidl', name, price, unit: size ? size.unit : undefined, quantity: size ? size.quantity : undefined, group: groupFrom(cats), category: cats.join(' / '), bio: isBio(name), priceHistory: [{ date: today, price }] };
}
const PENNY_UNIT = { kg: ['g', 1000], g: ['g', 1], gr: ['g', 1], dag: ['g', 10], l: ['ml', 1000], lt: ['ml', 1000], ml: ['ml', 1], cl: ['ml', 10],
  st: ['stk', 1], stk: ['stk', 1], pk: ['stk', 1], pa: ['stk', 1], bd: ['stk', 1], tb: ['stk', 1], rl: ['stk', 1], bt: ['stk', 1], ds: ['stk', 1], fl: ['stk', 1], be: ['stk', 1] };
function pennyItem(d, today) {
  const pr = d && d.price;
  // Mengenrabatte („ab 3 Stück“) zählen nicht – dann der Normalpreis
  const multi = pr && pr.regular && (pr.regular.promotionQuantity > 1 || pr.regular.standardizedPromotionQuantity > 1);
  const cents = pr && (multi && pr.standard && pr.standard.value > 0 ? pr.standard.value : pr.regular && pr.regular.value);
  const price = cents > 0 ? cents / 100 : 0;
  if (!(price > 0) || !d.name || d.published === false) return null;
  const clean = (t) => String(t || '').replace(/[*¹²³⁴]+/g, ' ').replace(/\s+/g, ' ').trim();
  const brand = d.brand && d.brand.name ? clean(d.brand.name) : '';
  const base = clean(d.name), extra = clean(d.descriptionShort);
  const name = (brand && base.toLowerCase().indexOf(brand.toLowerCase()) === -1 ? brand + ' ' : '') + base + (extra && extra.length < 40 && !/kauf|aktion|gültig|kombination/i.test(extra) ? ' ' + extra : '');
  let unit, quantity;
  const u = PENNY_UNIT[String(d.volumeLabelKey || '').toLowerCase()], amt = num(d.amount);
  if (u && amt > 0) { unit = u[0]; quantity = amt * u[1]; }
  // Gewichtsartikel bzw. ohne Menge: über den Grundpreis (Cent je kg/l)
  const per = multi && pr.standard ? pr.standard.perStandardizedQuantity : pr.regular.perStandardizedQuantity;
  if ((!quantity || d.weightArticle) && per > 0) {
    const s = fromBase(price, per / 100, num(pr.basePriceFactor) || 1, pr.baseUnitShort);
    if (s) { unit = s.unit; quantity = s.quantity; }
  }
  const cats = [].concat(...(d.parentCategories || []).slice(0, 1).map((p) => (p || []).map((c) => c && c.name))).concat([d.category]);
  return { store: 'penny', name, price, unit, quantity, group: groupFrom(cats), category: cats.filter(Boolean).join(' / '), bio: isBio(name), priceHistory: [{ date: today, price }] };
}
function dmItem(d, today) {
  const t = d && d.tileData;
  const pv = t && t.price && t.price.price && t.price.price.current && t.price.price.current.value;
  const price = pv ? num(String(pv).replace(/[^\d.,]/g, '')) : 0;
  if (!(price > 0) || !d.title) return null;
  const brand = String(d.brandName || '').trim();
  const title = String(d.title).replace(/(\d)\s(\d{3})(?!\d)/g, '$1$2').replace(/\s+/g, ' ').trim();
  const name = (brand && title.toLowerCase().indexOf(brand.toLowerCase()) === -1 ? brand + ' ' : '') + title;
  let size = null;
  // "1 l (2,95 € je 1 l)", "500 g (0,59 € je 100 g)"
  const info = String(((t.price.tileInfos || [])[0]) || '').replace(/(\d)\s(\d{3})(?!\d)/g, '$1$2');
  const m = info.match(/\(\s*([\d.,]+)\s*€\s*je\s*([\d.,]*)\s*(kg|g|l|ml|stück|stk|st)\b/i);
  if (m) size = fromBase(price, num(m[1]), m[2] ? num(m[2]) : 1, m[3] === 'st' ? 'stk' : m[3]);
  const cats = (t.trackingData && t.trackingData.categories) || [];
  return { store: 'dm', name, price, unit: size ? size.unit : undefined, quantity: size ? size.quantity : undefined, group: groupFrom(cats), category: cats.join(' / '), bio: isBio(name), priceHistory: [{ date: today, price }] };
}

module.exports = { build, groupOf, STORES, hoferItem, lidlItem, pennyItem, dmItem };


