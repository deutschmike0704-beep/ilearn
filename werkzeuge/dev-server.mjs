// Kleiner lokaler Webserver zum Ausprobieren: npm start  →  http://localhost:8080
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { WURZEL, AUSLIEFERN } from './projekt-config.mjs';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8',
};
const port = Number(process.env.PORT) || 8080;
const wurzel = resolve(WURZEL);

function antworte(res, status, koerper, typ = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(status, { 'Content-Type': typ, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache', ...extra });
  res.end(koerper);
}

createServer(async (anfrage, antwort) => {
  let pfad;
  try {
    pfad = decodeURIComponent(new URL(anfrage.url, 'http://x').pathname);
  } catch {
    return antworte(antwort, 400, 'Ungültige Adresse');
  }
  try {
    let datei = resolve(wurzel, '.' + pfad);
    const erster = datei.slice(wurzel.length + 1).split(sep)[0];
    if (datei !== wurzel && (!datei.startsWith(wurzel + sep) || !AUSLIEFERN.includes(erster))) return antworte(antwort, 404, 'Nicht gefunden');
    const info = await stat(datei).catch(() => null);
    if (info?.isDirectory()) {
      // Wie GitHub Pages: Ordner ohne Schrägstrich werden umgeleitet, sonst index.html ausliefern.
      if (!pfad.endsWith('/')) return antworte(antwort, 301, '', 'text/plain', { Location: pfad + '/' });
      datei = resolve(datei, 'index.html');
    } else if (datei === wurzel) datei = resolve(wurzel, 'index.html');
    if (!(await stat(datei).catch(() => null))?.isFile()) return antworte(antwort, 404, 'Nicht gefunden');
    return antworte(antwort, 200, await readFile(datei), MIME[extname(datei).toLowerCase()] ?? 'application/octet-stream');
  } catch {
    return antworte(antwort, 500, 'Serverfehler');
  }
}).listen(port, '127.0.0.1', () => console.log(`iLearn läuft auf http://localhost:${port}`));
