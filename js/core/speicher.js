// Gemeinsamer, abgesicherter Speicher für alle Module (localStorage + Arbeitsspeicher-Ersatz).
// Alle Schlüssel beginnen mit "ilearn.v2." – nur darüber wird exportiert und importiert.
import { bereinigeStand, pruefeEintrag, zeitstempel } from './stand.js';

export const PREFIX = 'ilearn.v2.';
export const FORMAT = 'ilearn-stand';
export const FORMAT_VERSION = 2;
export const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
const MAX_EINTRAEGE = 500;
const SCHLUESSEL_MUSTER = /^[a-z0-9][a-z0-9._-]{0,79}$/;
// Namen wie "constructor" oder "tostring" (auch klein geschrieben) sind gesperrt, damit nie ein Objekt-Eigenschaftsname kollidiert.
const OBJEKT_NAMEN = new Set(Object.getOwnPropertyNames(Object.prototype).map((n) => n.toLowerCase()));
const SCHLUESSEL = { test: (k) => typeof k === 'string' && SCHLUESSEL_MUSTER.test(k) && !OBJEKT_NAMEN.has(k) };

// Im Arbeitsspeicher liegen nur Einträge, die nicht dauerhaft gespeichert werden konnten.
const arbeitsspeicher = new Map();
const ungespeichert = new Set();
let gesperrt = null; // true: localStorage gar nicht nutzbar
const hoerer = new Set();
const ausstehend = new Set();
let benachrichtigungGeplant = false;

function speicher() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null; // schon der Zugriff kann eine Ausnahme werfen (blockierte Cookies, Sandbox)
  }
}

function speicherNutzbar() {
  if (gesperrt !== null) return !gesperrt;
  try {
    const s = speicher();
    if (!s) throw new Error('kein localStorage');
    const probe = PREFIX + '__probe';
    s.setItem(probe, '1');
    s.removeItem(probe);
    gesperrt = false;
  } catch {
    gesperrt = true;
  }
  return !gesperrt;
}

// true, wenn wirklich alles dauerhaft gespeichert wird (kein Ersatz im Arbeitsspeicher nötig).
export function istPersistent() {
  return speicherNutzbar() && ungespeichert.size === 0;
}

function benachrichtige(schluessel) {
  ausstehend.add(schluessel);
  if (benachrichtigungGeplant) return;
  benachrichtigungGeplant = true;
  queueMicrotask(() => {
    benachrichtigungGeplant = false;
    const schluesselListe = [...ausstehend];
    ausstehend.clear();
    for (const f of hoerer) {
      try {
        f(schluesselListe);
      } catch {
        /* ein fehlerhafter Hörer darf andere nicht stören */
      }
    }
  });
}

// Hörer bekommen die Liste der geänderten Schlüssel; mehrere Änderungen werden gebündelt.
export function beiAenderung(fn) {
  hoerer.add(fn);
  return () => hoerer.delete(fn);
}

// Änderungen aus einem anderen Tab mitbekommen.
globalThis.addEventListener?.('storage', (e) => {
  if (e.key === null) benachrichtige('*');
  else if (e.key.startsWith(PREFIX)) benachrichtige(e.key.slice(PREFIX.length));
});

export function lesen(schluessel, ersatz = null) {
  if (!SCHLUESSEL.test(schluessel)) return ersatz;
  const voll = PREFIX + schluessel;
  if (arbeitsspeicher.has(voll)) return arbeitsspeicher.get(voll);
  if (!speicherNutzbar()) return ersatz;
  try {
    const roh = speicher().getItem(voll);
    return roh === null ? ersatz : JSON.parse(roh);
  } catch {
    return ersatz; // defekte Daten: nicht löschen, Ersatzwert liefern
  }
}

export function vorhanden(schluessel) {
  if (!SCHLUESSEL.test(schluessel)) return false;
  const voll = PREFIX + schluessel;
  if (arbeitsspeicher.has(voll)) return true;
  try {
    return speicherNutzbar() && speicher().getItem(voll) !== null;
  } catch {
    return false;
  }
}

// Gibt false zurück, wenn der Wert nicht speicherbar ist (ungültiger Schlüssel, undefined, Zirkelbezug).
// true heißt: gespeichert – ob dauerhaft, zeigt istPersistent().
export function schreiben(schluessel, wert) {
  if (!SCHLUESSEL.test(schluessel)) return false;
  let json;
  try {
    json = JSON.stringify(wert);
  } catch {
    return false;
  }
  if (json === undefined) return false;
  const voll = PREFIX + schluessel;
  if (speicherNutzbar()) {
    try {
      speicher().setItem(voll, json);
      arbeitsspeicher.delete(voll);
      ungespeichert.delete(voll);
      benachrichtige(schluessel);
      return true;
    } catch {
      /* Speicher voll: Wert bleibt im Arbeitsspeicher, bisherige Daten bleiben sichtbar */
    }
  }
  arbeitsspeicher.set(voll, JSON.parse(json));
  ungespeichert.add(voll);
  benachrichtige(schluessel);
  return true;
}

export function entfernen(schluessel) {
  if (!SCHLUESSEL.test(schluessel)) return;
  const voll = PREFIX + schluessel;
  arbeitsspeicher.delete(voll);
  ungespeichert.delete(voll);
  try {
    if (speicherNutzbar()) speicher().removeItem(voll);
  } catch {
    /* ignorieren */
  }
  benachrichtige(schluessel);
}

export function alleSchluessel() {
  const res = new Set();
  for (const k of arbeitsspeicher.keys()) res.add(k.slice(PREFIX.length));
  try {
    const s = speicherNutzbar() ? speicher() : null;
    for (let i = 0; s && i < s.length; i++) {
      const k = s.key(i);
      if (k?.startsWith(PREFIX)) res.add(k.slice(PREFIX.length));
    }
  } catch {
    /* ignorieren */
  }
  return [...res].filter((k) => SCHLUESSEL.test(k)).sort();
}

// ---- Modul-Stand: kurze Zusammenfassung, die das Lern-Cockpit anzeigt --------------------------

export function setzeModulStand(modulId, stand) {
  const sauber = bereinigeStand({ ...stand, geaendert: new Date().toISOString() });
  return sauber ? schreiben(`stand.${modulId}`, sauber) : false;
}

// Liest immer bereinigt: Auch ein manipulierter Eintrag kann die Anzeige nicht durcheinanderbringen.
export function modulStand(modulId) {
  return bereinigeStand(lesen(`stand.${modulId}`, null));
}

// ---- Export / Import ---------------------------------------------------------------------------

export function exportieren() {
  const daten = {};
  for (const k of alleSchluessel()) {
    const wert = lesen(k, undefined);
    if (wert !== undefined) daten[k] = wert;
  }
  return { format: FORMAT, version: FORMAT_VERSION, erstellt: new Date().toISOString(), daten };
}

function byteLaenge(text) {
  return new TextEncoder().encode(text).length;
}

// modus: "zusammenfuehren" (neuere Einträge gewinnen, bei Gleichstand oder fehlendem Zeitstempel bleibt lokal)
// oder "ersetzen" (erst prüfen, dann tauschen; bei einem Schreibfehler wird der alte Stand wiederhergestellt).
export function importieren(quelle, modus = 'zusammenfuehren') {
  let obj = quelle;
  try {
    const roh = typeof quelle === 'string' ? quelle : JSON.stringify(quelle);
    if (typeof roh !== 'string' || byteLaenge(roh) > MAX_IMPORT_BYTES) return { ok: false, fehler: 'Die Datei ist zu groß.' };
    if (typeof quelle === 'string') obj = JSON.parse(roh);
  } catch {
    return { ok: false, fehler: 'Die Datei ist keine gültige Stand-Datei (kein JSON).' };
  }
  if (!obj || obj.format !== FORMAT || !obj.daten || typeof obj.daten !== 'object' || Array.isArray(obj.daten)) {
    return { ok: false, fehler: 'Das ist keine iLearn-Stand-Datei.' };
  }
  if (!Number.isInteger(obj.version) || obj.version > FORMAT_VERSION) {
    return { ok: false, fehler: 'Die Datei stammt aus einer neueren Version von iLearn.' };
  }
  const roheEintraege = Object.entries(obj.daten);
  if (roheEintraege.length > MAX_EINTRAEGE) return { ok: false, fehler: 'Die Datei enthält zu viele Einträge.' };

  const gueltig = [];
  let abgelehnt = 0;
  for (const [k, v] of roheEintraege) {
    const sauber = SCHLUESSEL.test(k) ? pruefeEintrag(k, v) : undefined;
    if (sauber === undefined) abgelehnt++;
    else gueltig.push([k, sauber]);
  }
  if (modus === 'ersetzen' && gueltig.length === 0) {
    return { ok: false, fehler: 'Die Datei enthält keine gültigen Einträge. Dein Stand wurde nicht verändert.' };
  }

  let uebernommen = 0;
  if (modus === 'ersetzen') {
    const sicherung = exportieren().daten;
    alleSchluessel().forEach(entfernen);
    if (!gueltig.every(([k, v]) => schreiben(k, v))) {
      alleSchluessel().forEach(entfernen);
      Object.entries(sicherung).forEach(([k, v]) => schreiben(k, v));
      return { ok: false, fehler: 'Der Stand konnte nicht übernommen werden. Dein alter Stand wurde wiederhergestellt.' };
    }
    uebernommen = gueltig.length;
  } else {
    for (const [k, v] of gueltig) {
      if (vorhanden(k) && zeitstempel(v) <= zeitstempel(lesen(k))) continue;
      if (schreiben(k, v)) uebernommen++;
    }
  }
  return { ok: true, anzahl: uebernommen, uebersprungen: gueltig.length - uebernommen, abgelehnt };
}

export function zuruecksetzen() {
  alleSchluessel().forEach(entfernen);
}
