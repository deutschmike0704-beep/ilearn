import { test } from 'node:test';
import assert from 'node:assert/strict';

class FakeSpeicher {
  constructor() { this.m = new Map(); this.schreibFehler = false; }
  get length() { return this.m.size; }
  key(i) { return [...this.m.keys()][i] ?? null; }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) {
    if (this.schreibFehler && !k.endsWith('__probe')) throw new Error('QuotaExceededError');
    this.m.set(k, String(v));
  }
  removeItem(k) { this.m.delete(k); }
}

let zaehler = 0;
// Frisches Modul pro Test, weil der Speicher seinen Zustand (gesperrt ja/nein) merkt.
async function neu({ gesperrt = false } = {}) {
  const fake = new FakeSpeicher();
  if (gesperrt) {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
  } else {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: fake });
  }
  return { s: await import(`../js/core/speicher.js?t=${++zaehler}`), fake };
}

const datei = (daten, version = 2) => ({ format: 'ilearn-stand', version, erstellt: '', daten });

test('schreiben und lesen, Ersatzwert bei fehlendem Schlüssel', async () => {
  const { s } = await neu();
  assert.equal(s.lesen('x.y', 42), 42);
  assert.equal(s.schreiben('x.y', { a: 1 }), true);
  assert.deepEqual(s.lesen('x.y'), { a: 1 });
  assert.equal(s.istPersistent(), true);
});

test('ungültige Schlüssel und nicht speicherbare Werte werden abgelehnt', async () => {
  const { s, fake } = await neu();
  for (const k of ['', '../x', 'A B', '__proto__', 'x'.repeat(81)]) assert.equal(s.schreiben(k, 1), false);
  assert.equal(s.schreiben('a', undefined), false, 'undefined darf nicht als Text "undefined" landen');
  const kreis = {};
  kreis.selbst = kreis;
  assert.equal(s.schreiben('b', kreis), false);
  assert.equal(fake.length, 0);
  assert.equal(s.istPersistent(), true, 'ein Fehler beim Serialisieren schaltet die Speicherung nicht ab');
});

test('gesperrter Speicher: Arbeitsspeicher-Ersatz ohne Absturz', async () => {
  const { s } = await neu({ gesperrt: true });
  assert.equal(s.istPersistent(), false);
  s.schreiben('a', 5);
  assert.equal(s.lesen('a'), 5);
  assert.deepEqual(s.alleSchluessel(), ['a']);
});

test('Quota-Fehler: bisherige Daten bleiben les- und exportierbar', async () => {
  const { s, fake } = await neu();
  s.schreiben('stand.sql', { gesamt: 4, erledigt: 1 });
  fake.schreibFehler = true;
  assert.equal(s.schreiben('neu', { x: 1 }), true);
  assert.equal(s.istPersistent(), false, 'Warnung muss möglich sein');
  assert.equal(s.lesen('stand.sql').gesamt, 4, 'alter Stand darf nicht unsichtbar werden');
  assert.deepEqual(s.lesen('neu'), { x: 1 });
  const ex = s.exportieren();
  assert.ok(ex.daten['stand.sql'] && ex.daten.neu);
  fake.schreibFehler = false;
  s.schreiben('neu', { x: 2 });
  assert.equal(s.istPersistent(), true, 'nach erfolgreichem Schreiben wieder dauerhaft');
});

test('defekte gespeicherte Daten liefern den Ersatzwert und werden nicht gelöscht', async () => {
  const { s, fake } = await neu();
  fake.setItem('ilearn.v2.kaputt', '{nicht json');
  assert.equal(s.lesen('kaputt', 'ersatz'), 'ersatz');
  assert.equal(fake.getItem('ilearn.v2.kaputt'), '{nicht json');
});

test('Änderungen werden gebündelt gemeldet, ein fehlerhafter Hörer stört nicht', async () => {
  const { s } = await neu();
  const gesehen = [];
  s.beiAenderung(() => { throw new Error('kaputter Hörer'); });
  s.beiAenderung((ks) => gesehen.push(ks));
  s.schreiben('a', 1);
  s.schreiben('b', 2);
  s.schreiben('a', 3);
  await Promise.resolve();
  assert.equal(gesehen.length, 1);
  assert.deepEqual(gesehen[0].sort(), ['a', 'b']);
});

test('Export und Import ergeben denselben Stand', async () => {
  const { s } = await neu();
  s.schreiben('stand.sql', { gesamt: 10, erledigt: 4 });
  const roh = JSON.stringify(s.exportieren());
  s.zuruecksetzen();
  assert.deepEqual(s.alleSchluessel(), []);
  const r = s.importieren(roh, 'ersetzen');
  assert.equal(r.ok, true);
  assert.equal(s.lesen('stand.sql').gesamt, 10);
});

test('Import lehnt fremde, kaputte, zu große und zu neue Dateien ab', async () => {
  const { s } = await neu();
  assert.equal(s.importieren('kein json').ok, false);
  assert.equal(s.importieren({ format: 'etwas-anderes', daten: {} }).ok, false);
  assert.equal(s.importieren(datei({}, 99)).ok, false);
  assert.equal(s.importieren(datei([1, 2, 3])).ok, false, 'Array als daten');
  assert.equal(s.importieren('x'.repeat(2 * 1024 * 1024 + 1)).ok, false);
  assert.equal(s.importieren(datei({ a: 'ä'.repeat(1.1 * 1024 * 1024) })).ok, false, 'Größe zählt in Bytes, auch bei Objekten');
  const viele = Object.fromEntries(Array.from({ length: 501 }, (_, i) => [`k${i}`, 1]));
  assert.equal(s.importieren(datei(viele)).ok, false);
});

test('Import ignoriert gefährliche Schlüssel und ungültige Werte', async () => {
  const { s } = await neu();
  const roh = '{"format":"ilearn-stand","version":2,"daten":{"__proto__":{"x":1},"constructor":1,"../boese":1,"gut":{"a":1},"stand.sql":"kein objekt","stand.ok":{"gesamt":"5","erledigt":3}}}';
  const r = s.importieren(roh);
  assert.equal(r.ok, true);
  assert.deepEqual(s.alleSchluessel(), ['gut', 'stand.ok']);
  assert.equal(r.abgelehnt, 4);
  assert.deepEqual(s.lesen('stand.ok'), { erledigt: 3 }, 'Text statt Zahl wird verworfen, nicht übernommen');
});

test('Import "ersetzen" prüft zuerst und löscht bei leerem Ergebnis nichts', async () => {
  const { s } = await neu();
  s.schreiben('a', { geaendert: '2026-01-01T00:00:00Z' });
  const r = s.importieren(datei({ '../nur-ungueltig': 1 }), 'ersetzen');
  assert.equal(r.ok, false);
  assert.ok(s.lesen('a'), 'alter Stand muss erhalten bleiben');
});

test('Import "ersetzen" funktioniert auch bei vollem Speicher (Daten bleiben im Arbeitsspeicher)', async () => {
  const { s, fake } = await neu();
  s.schreiben('alt', { x: 1 });
  fake.schreibFehler = true; // alles landet nur noch im Arbeitsspeicher, schreiben() liefert aber true
  const r = s.importieren(datei({ neu: { y: 2 } }), 'ersetzen');
  assert.equal(r.ok, true);
  assert.deepEqual(s.lesen('neu'), { y: 2 });
});

test('Zusammenführen: neuere gewinnen, bei Gleichstand oder ohne Zeitstempel bleibt lokal', async () => {
  const { s } = await neu();
  s.schreiben('a', { geaendert: '2026-02-01T00:00:00Z', wert: 'lokal' });
  s.schreiben('b', { geaendert: '2026-01-01T00:00:00Z', wert: 'alt' });
  s.schreiben('c', { wert: 'lokal-ohne-zeit' });
  s.schreiben('d', { geaendert: '2026-01-01T00:00:00Z', wert: 'gleich-lokal' });
  const r = s.importieren(datei({
    a: { geaendert: '2026-01-01T00:00:00Z', wert: 'import' },
    b: { geaendert: '2026-03-01T00:00:00Z', wert: 'neu' },
    c: { wert: 'import-ohne-zeit' },
    d: { geaendert: '2026-01-01T00:00:00Z', wert: 'gleich-import' },
    e: { wert: 'nur-im-import' },
  }));
  assert.equal(s.lesen('a').wert, 'lokal');
  assert.equal(s.lesen('b').wert, 'neu');
  assert.equal(s.lesen('c').wert, 'lokal-ohne-zeit');
  assert.equal(s.lesen('d').wert, 'gleich-lokal');
  assert.equal(s.lesen('e').wert, 'nur-im-import');
  assert.equal(r.anzahl, 2);
});

test('Zusammenführen: Zeitstempel in der Zukunft sperren einen Eintrag nicht dauerhaft', async () => {
  const { s } = await neu();
  s.schreiben('a', { geaendert: '2999-01-01T00:00:00Z', wert: 'manipuliert' });
  const jetzt = new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString();
  s.importieren(datei({ a: { geaendert: jetzt, wert: 'echt-neuer' } }));
  assert.equal(s.lesen('a').wert, 'manipuliert', 'beide werden auf „jetzt + 1 Tag“ begrenzt, Gleichstand → lokal');
});

test('Modul-Stand wird bereinigt gespeichert und gelesen', async () => {
  const { s } = await neu();
  s.setzeModulStand('sql', { gesamt: 3, erledigt: 1, boese: '<img src=x>' });
  const st = s.modulStand('sql');
  assert.equal(st.gesamt, 3);
  assert.equal('boese' in st, false);
  assert.ok(Date.parse(st.geaendert) > 0);
});
