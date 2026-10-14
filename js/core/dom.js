// Kleine Hilfsfunktion zum Bauen von DOM-Elementen. Kein innerHTML: Texte werden immer als Text eingesetzt.

const VERBOTENE_ATTRIBUTE = /^(on|srcdoc$|formaction$|xlink:)/i;
const ADRESS_ATTRIBUTE = new Set(['href', 'src', 'action']);
const EIGENSCHAFTEN = new Set(['value', 'checked', 'selected', 'disabled', 'hidden']);

// Nur relative Adressen innerhalb dieser Seite zulassen (verhindert javascript:-, data:- und fremde Links aus Daten).
// Erlaubt: "module/sql/", "index.html", "./", "#/thema/x". Nicht erlaubt: leer, "/pfad", "../", "//host", "https://…".
export function sichereAdresse(url) {
  if (typeof url !== 'string' || url.length === 0 || url.length > 300) return '#';
  if (!/^[\w./#?=&%-]+$/.test(url)) return '#';
  if (url.startsWith('/') || url.split(/[/?#]/).includes('..')) return '#';
  return url;
}

export function el(tag, eigenschaften = {}, ...kinder) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(eigenschaften ?? {})) {
    if (v === false || v == null) continue;
    if (k === 'klasse') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('bei')) {
      if (typeof v === 'function') e.addEventListener(k.slice(3).toLowerCase(), v);
    } else if (k === 'daten') Object.entries(v).forEach(([dk, dv]) => (e.dataset[dk] = dv));
    else if (k === 'style') Object.assign(e.style, v); // Objekt statt Text: von der CSP erlaubt
    else if (VERBOTENE_ATTRIBUTE.test(k)) throw new Error(`Attribut "${k}" ist in el() nicht erlaubt.`);
    else if (ADRESS_ATTRIBUTE.has(k)) e.setAttribute(k, sichereAdresse(String(v)));
    else if (EIGENSCHAFTEN.has(k)) e[k] = v === true ? true : v;
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  for (const kind of kinder.flat()) {
    if (kind == null || kind === false) continue;
    e.append(kind instanceof Node ? kind : document.createTextNode(String(kind)));
  }
  return e;
}
