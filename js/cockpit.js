// Lern-Cockpit: zeigt alle Module, den Lernstand und „Heute dran“. Alle Daten kommen aus data/module.json
// und aus dem gemeinsamen Speicher (js/core/speicher.js). Kein Server, kein Login.
import { el, sichereAdresse } from './core/dom.js';
import { initTheme } from './core/theme.js';
import { exportieren, importieren, istPersistent, modulStand, zuruecksetzen, beiAenderung } from './core/speicher.js';
import { prozent, zeitstempel } from './core/stand.js';

const STATUS_TEXT = { 'in-arbeit': 'im Aufbau', geplant: 'geplant' };
const MAX_DATEI_BYTES = 2 * 1024 * 1024;

let module = [];

function zeigeStatus(text, fehler = false) {
  const status = document.getElementById('status');
  status.textContent = text;
  status.className = 'meldung ' + (fehler ? 'meldung--fehler' : 'meldung--ok');
}

async function ladeModule() {
  const antwort = await fetch('data/module.json', { cache: 'no-cache' });
  if (!antwort.ok) throw new Error('Die Moduldaten konnten nicht geladen werden.');
  const daten = await antwort.json();
  return Array.isArray(daten.module) ? daten.module : [];
}

function modulKarte(modul, stand) {
  const aktiv = modul.status !== 'geplant' && Boolean(modul.url);
  const p = prozent(stand);
  const status = STATUS_TEXT[modul.status];
  const inhalt = [
    el('div', { klasse: 'karte__kopf' },
      el('span', { klasse: 'karte__kennzeichen', 'aria-hidden': 'true', text: modul.kennzeichen ?? '' }),
      status ? el('span', { klasse: 'marke', text: status }) : null,
    ),
    el('h3', { klasse: 'karte__titel', text: modul.titel }),
    el('p', { klasse: 'karte__text', text: modul.kurz }),
    el('ul', { klasse: 'chips', 'aria-label': 'Schwerpunkte' }, (modul.schwerpunkte ?? []).map((s) => el('li', { text: s }))),
  ];
  if (aktiv && stand?.gesamt) {
    inhalt.push(
      el('progress', { klasse: 'fortschritt', max: 100, value: p, 'aria-label': `Fortschritt ${modul.titel}`, text: `${p} %` }),
      el('p', { klasse: 'karte__klein', text: `${Math.min(stand.erledigt ?? 0, stand.gesamt)} von ${stand.gesamt} erledigt` }),
    );
  }
  return aktiv
    ? el('a', { klasse: 'karte', href: modul.url }, inhalt)
    : el('div', { klasse: 'karte karte--inaktiv' }, inhalt);
}

function weiterKarte() {
  const kandidaten = module
    .map((m) => ({ m, s: modulStand(m.id) }))
    .filter((x) => x.s?.zuletzt?.url && sichereAdresse(x.s.zuletzt.url) !== '#')
    .sort((a, b) => zeitstempel(b.s) - zeitstempel(a.s));
  if (!kandidaten.length) return null;
  const { m, s } = kandidaten[0];
  return el('a', { klasse: 'weiter', href: s.zuletzt.url },
    el('span', { klasse: 'weiter__label', text: 'Weiter, wo du warst' }),
    el('strong', { text: s.zuletzt.titel ?? m.titel }),
    el('span', { klasse: 'weiter__modul', text: m.titel }),
  );
}

function heuteKarte() {
  let faellig = 0;
  let ziel = null;
  for (const m of module) {
    const s = modulStand(m.id);
    if (!(s?.faellig > 0)) continue;
    const adresse = sichereAdresse(s.faelligUrl ?? m.url ?? '');
    if (adresse === '#') continue;
    faellig += s.faellig;
    ziel ??= adresse;
  }
  if (!faellig) return null;
  return el('a', { klasse: 'heute', href: ziel },
    el('span', { klasse: 'weiter__label', text: 'Heute dran' }),
    el('strong', { text: `${faellig} Karteikarte${faellig === 1 ? '' : 'n'} fällig` }),
  );
}

function exportDatei() {
  const blob = new Blob([JSON.stringify(exportieren(), null, 2)], { type: 'application/json' });
  const link = el('a', { href: '#', download: `ilearn-stand-${new Date().toISOString().slice(0, 10)}.json` });
  const url = URL.createObjectURL(blob);
  link.href = url; // Blob-Adresse bewusst direkt gesetzt (el() erlaubt nur seiteninterne Adressen)
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  zeigeStatus('Stand exportiert. Die Datei ist nicht verschlüsselt – bewahre sie sicher auf.');
}

async function importDatei(datei) {
  if (datei.size > MAX_DATEI_BYTES) return zeigeStatus('Die Datei ist zu groß (mehr als 2 MB).', true);
  const ergebnis = importieren(await datei.text(), 'zusammenfuehren');
  if (!ergebnis.ok) return zeigeStatus(ergebnis.fehler, true);
  zeigeStatus(
    `Importiert: ${ergebnis.anzahl} Einträge. ${ergebnis.uebersprungen} waren lokal gleich oder neuer, ${ergebnis.abgelehnt} ungültige wurden ignoriert.`,
  );
}

function standBereich() {
  const dateiFeld = el('input', { type: 'file', accept: 'application/json,.json', klasse: 'versteckt', 'aria-hidden': 'true', tabindex: '-1' });
  dateiFeld.addEventListener('change', () => {
    const datei = dateiFeld.files?.[0];
    dateiFeld.value = '';
    if (datei) importDatei(datei);
  });
  return el('div', { klasse: 'knopfreihe' },
    el('button', { type: 'button', klasse: 'knopf', daten: { fokus: 'export' }, text: 'Stand exportieren', beiclick: exportDatei }),
    el('button', { type: 'button', klasse: 'knopf knopf--zweit', daten: { fokus: 'import' }, text: 'Stand importieren', beiclick: () => dateiFeld.click() }),
    dateiFeld,
    el('button', {
      type: 'button',
      klasse: 'knopf knopf--gefahr',
      daten: { fokus: 'reset' },
      text: 'Alles zurücksetzen',
      beiclick: () => {
        if (!confirm('Wirklich den gesamten Lernstand auf diesem Gerät löschen?')) return;
        zuruecksetzen();
        zeigeStatus('Lernstand gelöscht.');
      },
    }),
  );
}

function renderCockpit() {
  const fokus = document.activeElement?.dataset?.fokus;
  document.getElementById('speicher-warnung').hidden = istPersistent();
  const oben = [weiterKarte(), heuteKarte()].filter(Boolean);
  const teile = [
    oben.length ? el('section', { klasse: 'oben', 'aria-label': 'Weitermachen' }, oben) : null,
    el('section', { 'aria-labelledby': 'h-module' },
      el('h2', { id: 'h-module', text: 'Lernmodule' }),
      el('div', { klasse: 'karten' }, module.map((m) => modulKarte(m, modulStand(m.id)))),
    ),
    el('section', { 'aria-labelledby': 'h-stand', klasse: 'stand' },
      el('h2', { id: 'h-stand', text: 'Mein Stand' }),
      el('p', { text: 'Dein Lernstand liegt nur in diesem Browser. Mit Export und Import nimmst du ihn auf ein anderes Gerät mit.' }),
      standBereich(),
    ),
  ];
  document.getElementById('cockpit').replaceChildren(...teile.filter(Boolean));
  if (fokus) document.querySelector(`[data-fokus="${fokus}"]`)?.focus();
}

async function start() {
  initTheme();
  try {
    module = await ladeModule();
    renderCockpit();
    // Nur neu zeichnen, wenn sich ein Lernstand ändert (nicht bei Einstellungen wie dem Farbschema).
    beiAenderung((schluessel) => {
      if (schluessel.some((k) => k === '*' || k.startsWith('stand.'))) renderCockpit();
    });
  } catch (fehler) {
    document.getElementById('cockpit').replaceChildren(el('p', { klasse: 'meldung meldung--fehler', text: fehler.message }));
  }
}

start();
