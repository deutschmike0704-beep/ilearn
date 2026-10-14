// Baut die auslieferbare Seite nach _site/: nur freigegebene Ordner, keine verbotenen Dateien, Build-Info dazu.
// Läuft aus jedem Ordner (Pfade hängen am Projekt, nicht am aktuellen Arbeitsordner).
import { cpSync, rmSync, mkdirSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { WURZEL, AUSLIEFERN, ERLAUBTE_ENDUNGEN, BILD_ENDUNGEN } from './projekt-config.mjs';

const ausgabe = join(WURZEL, '_site');
rmSync(ausgabe, { recursive: true, force: true });
mkdirSync(ausgabe);
for (const eintrag of AUSLIEFERN) {
  const quelle = join(WURZEL, eintrag);
  if (existsSync(quelle)) cpSync(quelle, join(ausgabe, eintrag), { recursive: true });
}

// Die Ausgabe darf nur Dateien enthalten, die auch ins Projekt gehören (und keine Dokumentation).
const unerlaubt = [];
(function pruefe(ordner) {
  for (const name of readdirSync(ordner)) {
    const pfad = join(ordner, name);
    if (statSync(pfad).isDirectory()) pruefe(pfad);
    else {
      const ext = extname(name).toLowerCase();
      if (!(ERLAUBTE_ENDUNGEN.has(ext) || BILD_ENDUNGEN.has(ext)) || ext === '.md' || ext === '.py') unerlaubt.push(pfad);
    }
  }
})(ausgabe);
if (unerlaubt.length) {
  console.error('Build abgebrochen, nicht erlaubte Dateien in der Ausgabe:\n - ' + unerlaubt.join('\n - '));
  process.exit(1);
}
if (!existsSync(join(ausgabe, 'index.html'))) {
  console.error('Build abgebrochen: _site/index.html fehlt.');
  process.exit(1);
}

writeFileSync(join(ausgabe, 'build.json'), JSON.stringify({ gebaut: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? null }) + '\n');
console.log('Seite gebaut: _site/');
