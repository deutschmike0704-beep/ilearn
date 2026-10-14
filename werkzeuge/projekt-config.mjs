// Gemeinsame Einstellungen für Build, Dev-Server und Projektprüfung (eine Quelle der Wahrheit).
import { fileURLToPath } from 'node:url';

export const WURZEL = fileURLToPath(new URL('..', import.meta.url));

// Nur diese Einträge werden ausgeliefert (Build und Dev-Server).
export const AUSLIEFERN = ['index.html', 'css', 'js', 'data', 'rechtliches', 'module', 'inhalte'];

// Erlaubnisliste: Alles, was nicht hier steht, darf nicht ins Projekt (Schutz vor versehentlich eingefügtem Schulmaterial).
export const ERLAUBTE_ENDUNGEN = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.wasm', '.woff2', '.md', '.yml', '.yaml', '.py', '.txt']);
export const BILD_ENDUNGEN = new Set(['.png', '.jpg', '.jpeg', '.webp']);
export const BILD_ORDNER = /^(inhalte\/bilder|assets)\//;
export const ERLAUBTE_NAMEN = new Set(['.gitignore', '.gitattributes', 'pre-commit', 'LICENSE', 'LICENSE-INHALTE']);
export const MAX_BYTES = 3 * 1024 * 1024;
export const MAX_BYTES_WASM = 4 * 1024 * 1024;

// Dateikopf-Erkennung (unabhängig von der Endung): PDF, ZIP/Office, gzip, Windows-Programme, altes Office, 7z, Rar.
export const VERBOTENE_KOEPFE = [
  ['%PDF', 'PDF-Dokument'],
  ['PK\x03\x04', 'ZIP/Office-Datei'],
  ['\x1f\x8b', 'gzip-Datei (z. B. Dia-Diagramm)'],
  ['MZ', 'Windows-Programm'],
  ['\xd0\xcf\x11\xe0', 'altes Office-Dokument'],
  ['7z\xbc\xaf', '7z-Archiv'],
  ['Rar!', 'Rar-Archiv'],
];

export const VERBOTENER_PFAD = /(^|\/)(material|extrakt|wbs fragen|ihaka)\//i;
export const MATERIAL_ORDNER = /(^|\/)Tag \d+[^/]*\//i;
export const MATERIAL_NAMEN = /DB1_V11_|h_db1_|(^|\/)LV_|w_lv_db1|w_aufgaben_db1/i;

// Nur diese Dateien dürfen Browser-Speicher direkt ansprechen.
export const SPEICHER_ERLAUBT = new Set(['js/core/speicher.js', 'js/core/theme-init.js']);
export const MODUL_STATUS = new Set(['geplant', 'in-arbeit', 'fertig']);
