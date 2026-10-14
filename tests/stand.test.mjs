import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bereinigeStand, prozent, zeitstempel, pruefeEintrag, einfacherWert } from '../js/core/stand.js';

test('bereinigeStand lässt nur bekannte, gültige Felder durch', () => {
  const s = bereinigeStand({
    gesamt: 10, erledigt: '3', faellig: -1, geaendert: '2026-01-01T00:00:00Z',
    zuletzt: { url: 'module/sql/', titel: { x: 1 } }, faelligUrl: 'x'.repeat(300), extra: '<script>',
  });
  assert.deepEqual(s, { gesamt: 10, geaendert: '2026-01-01T00:00:00Z', zuletzt: { url: 'module/sql/', titel: undefined } });
  for (const nein of [null, 'x', 5, [], undefined]) assert.equal(bereinigeStand(nein), null);
});

test('prozent: robust gegen fehlende und unsinnige Werte', () => {
  assert.equal(prozent(null), 0);
  assert.equal(prozent({ gesamt: 0, erledigt: 5 }), 0);
  assert.equal(prozent({ gesamt: 4, erledigt: 1 }), 25);
  assert.equal(prozent({ gesamt: 4, erledigt: 99 }), 100);
  assert.equal(prozent({ gesamt: 4 }), 0);
});

test('zeitstempel: ungültig = 0, Zukunft wird begrenzt', () => {
  const jetzt = Date.parse('2026-06-01T00:00:00Z');
  assert.equal(zeitstempel({}, jetzt), 0);
  assert.equal(zeitstempel({ geaendert: 'quatsch' }, jetzt), 0);
  assert.equal(zeitstempel({ geaendert: 5 }, jetzt), 0);
  assert.equal(zeitstempel({ geaendert: '2999-01-01T00:00:00Z' }, jetzt), jetzt + 86400000);
  assert.equal(zeitstempel({ geaendert: '2026-01-01T00:00:00Z' }, jetzt), Date.parse('2026-01-01T00:00:00Z'));
});

test('pruefeEintrag: Einstellungen und allgemeine Werte', () => {
  assert.deepEqual(pruefeEintrag('einstellungen', { modus: 'dunkel', boese: 1 }), { modus: 'dunkel' });
  assert.equal(pruefeEintrag('einstellungen', 'text'), undefined);
  assert.equal(pruefeEintrag('stand.x', 'text'), undefined);
  assert.deepEqual(pruefeEintrag('sonst', { a: [1, 2] }), { a: [1, 2] });
  assert.equal(pruefeEintrag('sonst', { f: () => 1 }), undefined);
});

test('einfacherWert begrenzt Tiefe und Größe', () => {
  let tief = {};
  for (let i = 0; i < 12; i++) tief = { x: tief };
  assert.equal(einfacherWert(tief), false);
  assert.equal(einfacherWert('x'.repeat(50_001)), false);
  assert.equal(einfacherWert(new Array(5001).fill(1)), false);
  assert.equal(einfacherWert({ a: [1, 'b', null, true] }), true);
});
