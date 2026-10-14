// Umschalter Auto → Hell → Dunkel. Die Einstellung liegt im gemeinsamen Speicher.
import { lesen, schreiben, beiAenderung } from './speicher.js';
import { bereinigeEinstellungen } from './stand.js';

const REIHENFOLGE = ['auto', 'hell', 'dunkel'];
const BESCHRIFTUNG = { auto: 'Farbschema: automatisch', hell: 'Farbschema: hell', dunkel: 'Farbschema: dunkel' };
const SYMBOL = { auto: 'A', hell: '☀', dunkel: '☾' };

function gespeicherterModus() {
  return bereinigeEinstellungen(lesen('einstellungen', null))?.modus ?? 'auto';
}

function anwenden(modus) {
  const dunkel = modus === 'dunkel' || (modus === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dunkel ? 'dark' : 'light');
  document.documentElement.setAttribute('data-modus', modus);
  document.querySelectorAll('[data-theme-toggle]').forEach((knopf) => {
    knopf.setAttribute('aria-label', `${BESCHRIFTUNG[modus]} (zum Wechseln tippen)`);
    knopf.title = BESCHRIFTUNG[modus];
    const symbol = knopf.querySelector('[data-theme-symbol]');
    if (symbol) symbol.textContent = SYMBOL[modus];
  });
}

export function initTheme() {
  anwenden(gespeicherterModus());
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => anwenden(gespeicherterModus()));
  // Auch nach einem Import oder in einem anderen Tab sofort übernehmen.
  beiAenderung((schluessel) => {
    if (schluessel.includes('einstellungen') || schluessel.includes('*')) anwenden(gespeicherterModus());
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const aktuell = gespeicherterModus();
    const naechster = REIHENFOLGE[(REIHENFOLGE.indexOf(aktuell) + 1) % REIHENFOLGE.length];
    const alt = bereinigeEinstellungen(lesen('einstellungen', null)) ?? {};
    schreiben('einstellungen', { ...alt, modus: naechster, geaendert: new Date().toISOString() });
    anwenden(naechster);
  });
}
