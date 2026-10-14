// Prüft das ganze Projekt: Urheberrecht (Erlaubnisliste, Dateikopf, Pfade), Sicherheit (gefährliche JS-Muster,
// externe Ressourcen, Inline-Code), Struktur (CSP, Sprache, Impressum-Link) und Moduldaten.
// Läuft lokal (npm run check), im Pre-Commit-Hook und in der CI.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, statSync, openSync, readSync, closeSync } from 'node:fs';
import { extname, basename, join } from 'node:path';
import * as C from './projekt-config.mjs';
import { ohneKommentare } from './hilfen.mjs';

const fehler = [];
const git = (...args) => execFileSync('git', args, { cwd: C.WURZEL, encoding: 'utf8' });
const dateien = git('ls-files', '-z', '--cached', '--others', '--exclude-standard')
  .split('\0')
  .filter(Boolean)
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => existsSync(join(C.WURZEL, f)));

const pfad = (f) => join(C.WURZEL, f);
const text = (f) => readFileSync(pfad(f), 'utf8');

function kopf(f) {
  const fd = openSync(pfad(f), 'r');
  try {
    const puffer = Buffer.alloc(8);
    const n = readSync(fd, puffer, 0, 8, 0);
    return puffer.subarray(0, n).toString('latin1');
  } finally {
    closeSync(fd);
  }
}

// ---- 1. Dateien: Erlaubnisliste, Pfade, Dateikopf, Größe --------------------------------------------------------
for (const f of dateien) {
  const ext = extname(f).toLowerCase();
  const name = basename(f);
  if (C.VERBOTENER_PFAD.test(f) || C.MATERIAL_ORDNER.test(f)) fehler.push(`${f}: liegt in einem Material-Ordner`);
  if (C.MATERIAL_NAMEN.test(f)) fehler.push(`${f}: Dateiname entspricht dem Schulmaterial`);
  const erlaubt =
    C.ERLAUBTE_ENDUNGEN.has(ext) || C.ERLAUBTE_NAMEN.has(name) || (C.BILD_ENDUNGEN.has(ext) && C.BILD_ORDNER.test(f));
  if (!erlaubt) fehler.push(`${f}: Dateityp nicht erlaubt (Erlaubnisliste in werkzeuge/projekt-config.mjs)`);
  const k = kopf(f);
  for (const [muster, art] of C.VERBOTENE_KOEPFE) {
    if (k.startsWith(muster)) fehler.push(`${f}: Dateikopf zeigt ${art}, egal wie die Datei heißt`);
  }
  const grenze = ext === '.wasm' ? C.MAX_BYTES_WASM : C.MAX_BYTES;
  if (statSync(pfad(f)).size > grenze) fehler.push(`${f}: größer als ${grenze / 1024 / 1024} MB`);
}

// ---- 2. JavaScript: gefährliche Muster ---------------------------------------------------------------------------
const GEFAEHRLICH = [
  [/\b(innerHTML|outerHTML|insertAdjacentHTML)\b/, 'unsichere HTML-Auswertung'],
  [/\bdocument\s*\.\s*write(ln)?\b/, 'document.write'],
  [/\beval\b|\bFunction\s*\(|\b(setTimeout|setInterval)\s*\(\s*['"`]/, 'Code aus Text ausführen'],
  [/\bimportScripts\s*\(\s*['"`]\s*(https?:)?\/\//, 'Skript von fremdem Server laden'],
];
const SPEICHER = /\b(localStorage|sessionStorage|indexedDB)\b|document\s*\.\s*cookie/;

for (const f of dateien.filter((x) => /^(js|module)\/.+\.m?js$/.test(x))) {
  const quelle = ohneKommentare(text(f));
  for (const [muster, grund] of GEFAEHRLICH) if (muster.test(quelle)) fehler.push(`${f}: ${grund}`);
  if (SPEICHER.test(quelle) && !C.SPEICHER_ERLAUBT.has(f)) {
    fehler.push(`${f}: direkter Browser-Speicher-Zugriff (nur über js/core/speicher.js)`);
  }
}

// ---- 3. HTML: Struktur und CSP-Verträglichkeit -------------------------------------------------------------------
for (const f of dateien.filter((x) => x.endsWith('.html'))) {
  const h = text(f);
  if (!/<html[^>]*\blang="de"/i.test(h)) fehler.push(`${f}: <html lang="de"> fehlt`);
  if (!/name="viewport"/i.test(h)) fehler.push(`${f}: viewport-Meta fehlt`);
  if (!/http-equiv="Content-Security-Policy"/i.test(h)) fehler.push(`${f}: Content-Security-Policy fehlt`);
  if (/<style\b/i.test(h)) fehler.push(`${f}: <style>-Block (von der CSP blockiert)`);
  if (!f.endsWith('rechtliches/impressum.html') && !/impressum\.html/.test(h)) fehler.push(`${f}: Link zum Impressum fehlt`);
  for (const [, tag, attribute] of h.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)) {
    if (/(^|\s)on[a-z]+\s*=/i.test(attribute)) fehler.push(`${f}: Inline-Event-Handler in <${tag}> (von der CSP blockiert)`);
    if (/(^|\s)style\s*=/i.test(attribute)) fehler.push(`${f}: Inline-Style in <${tag}> (von der CSP blockiert)`);
    const t = tag.toLowerCase();
    if (t === 'script' && !/(^|\s)src\s*=/i.test(attribute) && !/type\s*=\s*["']?application\/(ld\+)?json/i.test(attribute)) {
      fehler.push(`${f}: Inline-Skript (von der CSP blockiert)`);
    }
    const ziel = /(^|\s)(src|href|action|data)\s*=\s*["']?([^\s"'>]+)/gi;
    for (const [, , art, wert] of attribute.matchAll(ziel)) {
      const extern = /^(https?:)?\/\//i.test(wert);
      if (!extern) continue;
      if (t === 'a' && art.toLowerCase() === 'href') {
        if (!/rel\s*=\s*["'][^"']*noopener/i.test(attribute)) fehler.push(`${f}: externer Link ohne rel="noopener"`);
      } else fehler.push(`${f}: externe Ressource ${wert} (alles muss lokal ausgeliefert werden)`);
    }
  }
}

for (const f of dateien.filter((x) => /\.(css|js|mjs)$/.test(x) && !/^(werkzeuge|tests)\//.test(x))) {
  const q = f.endsWith('.css') ? text(f).replace(/\/\*[\s\S]*?\*\//g, '') : ohneKommentare(text(f));
  if (/url\(\s*["']?(https?:)?\/\//i.test(q) || /@import\s+(url\()?["']?(https?:)?\/\//i.test(q)) {
    fehler.push(`${f}: externe Ressource (alles muss lokal ausgeliefert werden)`);
  }
}

// ---- 4. Moduldaten -----------------------------------------------------------------------------------------------
try {
  const m = JSON.parse(text('data/module.json'));
  const ids = new Set();
  for (const modul of m.module ?? []) {
    if (!/^[a-z0-9-]+$/.test(modul.id ?? '')) fehler.push(`data/module.json: ungültige id "${modul.id}"`);
    if (ids.has(modul.id)) fehler.push(`data/module.json: doppelte id "${modul.id}"`);
    ids.add(modul.id);
    if (!modul.titel || !modul.kurz) fehler.push(`data/module.json: ${modul.id} braucht titel und kurz`);
    if (!C.MODUL_STATUS.has(modul.status)) fehler.push(`data/module.json: ${modul.id}: unbekannter status "${modul.status}"`);
    if (modul.status !== 'geplant') {
      const u = modul.url ?? '';
      if (!/^[\w./-]+$/.test(u) || u.startsWith('/') || u.split('/').includes('..') || !existsSync(join(C.WURZEL, u, 'index.html'))) {
        fehler.push(`data/module.json: ${modul.id}: url "${u}" ungültig oder ohne index.html`);
      }
    }
  }
} catch (e) {
  fehler.push(`data/module.json: ${e.message}`);
}

if (fehler.length) {
  console.error(`Projektprüfung: ${fehler.length} Problem(e)`);
  fehler.forEach((x) => console.error(' -', x));
  process.exit(1);
}
console.log(`Projektprüfung: sauber (${dateien.length} Dateien).`);
