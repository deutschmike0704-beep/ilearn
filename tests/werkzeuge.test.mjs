import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ohneKommentare } from '../werkzeuge/hilfen.mjs';
import { VERBOTENE_KOEPFE, VERBOTENER_PFAD, MATERIAL_ORDNER } from '../werkzeuge/projekt-config.mjs';

test('ohneKommentare entfernt Kommentare, behält Texte', () => {
  const code = "const a = 'http://x'; // x.innerHTML = 1\n/* y.innerHTML */ b.textContent = \"//kein kommentar\";";
  const r = ohneKommentare(code);
  assert.ok(!r.includes('innerHTML'));
  assert.ok(r.includes("'http://x'"));
  assert.ok(r.includes('"//kein kommentar"'));
});

test('ohneKommentare: ein Kommentarzeichen im Text versteckt keinen Code dahinter', () => {
  const r = ohneKommentare("a = 'https://x'; el.innerHTML = 1;");
  assert.ok(r.includes('innerHTML'));
});

test('Dateiköpfe werden unabhängig von der Endung erkannt', () => {
  const erkannt = (s) => VERBOTENE_KOEPFE.some(([m]) => s.startsWith(m));
  assert.equal(erkannt('%PDF-1.7'), true);
  assert.equal(erkannt('PK\x03\x04abc'), true);
  assert.equal(erkannt('\x1f\x8b\x08'), true);
  assert.equal(erkannt('{"json": 1}'), false);
  assert.equal(erkannt('\0asm\x01\0\0\0'), false, 'WebAssembly bleibt erlaubt');
});

test('Material-Pfade werden unabhängig von Groß-/Kleinschreibung erkannt', () => {
  for (const p of ['material/a.txt', 'Material/x', 'extrakt/y', 'a/IHAKA/z', 'WBS Fragen/a', 'Tag 1 - x/a', 'Tag 12 - x/a', 'tag 07 y/b']) {
    assert.ok(VERBOTENER_PFAD.test(p) || MATERIAL_ORDNER.test(p), p);
  }
  for (const p of ['inhalte/sql/tag.json', 'js/core/x.js']) assert.ok(!(VERBOTENER_PFAD.test(p) || MATERIAL_ORDNER.test(p)), p);
});
