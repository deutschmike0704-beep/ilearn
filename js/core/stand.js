// Reine Hilfsfunktionen für den „Modul-Stand“ (kurze Zusammenfassung je Lernmodul). Keine Browser-Abhängigkeit,
// damit alles ohne DOM testbar ist. Alles, was aus dem Speicher oder aus einer Import-Datei kommt, läuft hier durch.

export const MAX_ZAHL = 1_000_000;
const MAX_TEXT = 200;
const ONE_DAY = 24 * 60 * 60 * 1000;

export function ganzzahl(wert) {
  return Number.isInteger(wert) && wert >= 0 && wert <= MAX_ZAHL ? wert : null;
}

function text(wert, max = MAX_TEXT) {
  return typeof wert === 'string' && wert.length > 0 && wert.length <= max ? wert : null;
}

// Zeitstempel eines Eintrags in Millisekunden. 0 = unbekannt. Zukunftswerte werden begrenzt,
// damit ein manipulierter Eintrag nicht für immer „neuer“ bleibt.
export function zeitstempel(eintrag, jetzt = Date.now()) {
  const roh = eintrag && typeof eintrag === 'object' ? eintrag.geaendert : null;
  const t = typeof roh === 'string' ? Date.parse(roh) : Number.NaN;
  return Number.isNaN(t) ? 0 : Math.min(t, jetzt + ONE_DAY);
}

export function bereinigeStand(roh) {
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return null;
  const s = {};
  for (const feld of ['gesamt', 'erledigt', 'faellig']) {
    const z = ganzzahl(roh[feld]);
    if (z !== null) s[feld] = z;
  }
  if (typeof roh.geaendert === 'string' && !Number.isNaN(Date.parse(roh.geaendert)) && roh.geaendert.length <= 40) {
    s.geaendert = roh.geaendert;
  }
  if (roh.zuletzt && typeof roh.zuletzt === 'object') {
    const url = text(roh.zuletzt.url);
    if (url) s.zuletzt = { url, titel: text(roh.zuletzt.titel) ?? undefined };
  }
  const faelligUrl = text(roh.faelligUrl);
  if (faelligUrl) s.faelligUrl = faelligUrl;
  return s;
}

export function prozent(stand) {
  if (!stand || !stand.gesamt) return 0;
  const erledigt = Math.min(stand.erledigt ?? 0, stand.gesamt);
  return Math.round((100 * erledigt) / stand.gesamt);
}

// Einstellungen: nur bekannte Werte durchlassen.
export function bereinigeEinstellungen(roh) {
  if (!roh || typeof roh !== 'object' || Array.isArray(roh)) return null;
  const e = {};
  if (['auto', 'hell', 'dunkel'].includes(roh.modus)) e.modus = roh.modus;
  if (typeof roh.geaendert === 'string' && !Number.isNaN(Date.parse(roh.geaendert))) e.geaendert = roh.geaendert;
  return e;
}

// Tiefe und Größe eines beliebigen JSON-Werts begrenzen.
export function einfacherWert(wert, tiefe = 0) {
  if (tiefe > 8) return false;
  if (wert === null || ['string', 'number', 'boolean'].includes(typeof wert)) {
    return typeof wert !== 'string' || wert.length <= 50_000;
  }
  if (Array.isArray(wert)) return wert.length <= 5000 && wert.every((x) => einfacherWert(x, tiefe + 1));
  if (typeof wert === 'object') {
    const eintraege = Object.entries(wert);
    return eintraege.length <= 2000 && eintraege.every(([, x]) => einfacherWert(x, tiefe + 1));
  }
  return false;
}

// Gibt den geprüften (ggf. bereinigten) Wert zurück oder undefined, wenn der Eintrag abgelehnt wird.
export function pruefeEintrag(schluessel, wert) {
  if (schluessel.startsWith('stand.')) return bereinigeStand(wert) ?? undefined;
  if (schluessel === 'einstellungen') return bereinigeEinstellungen(wert) ?? undefined;
  return einfacherWert(wert) ? wert : undefined;
}
