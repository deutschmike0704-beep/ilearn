import { test } from 'node:test';
import assert from 'node:assert/strict';

class FakeNode {}
class FakeText extends FakeNode { constructor(t) { super(); this.text = t; } }
class FakeEl extends FakeNode {
  constructor(tag) { super(); this.tag = tag; this.attrs = {}; this.children = []; this.style = {}; this.dataset = {}; this.listeners = {}; this.className = ''; }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(t, f) { this.listeners[t] = f; }
  append(...k) { this.children.push(...k); }
}
globalThis.Node = FakeNode;
globalThis.document = { createElement: (t) => new FakeEl(t), createTextNode: (t) => new FakeText(t) };

const { el, sichereAdresse } = await import('../js/core/dom.js');

test('sichereAdresse lässt nur relative Adressen innerhalb der Seite zu', () => {
  for (const ok of ['module/sql/', 'index.html', './', '#/thema/c07', 'module/sql/#/labor', 'a/b.html?x=1']) {
    assert.equal(sichereAdresse(ok), ok);
  }
  const boese = [
    'javascript:alert(1)', 'JaVaScRiPt:x', 'java\nscript:x', ' javascript:x', 'data:text/html,x', '//evil.example/x',
    'https://evil.example', 'vbscript:x', '', '/pfad', '/', '../x', 'a/../../x', '..', 'a\\b', 'a b', 5, null, undefined, 'x'.repeat(301),
  ];
  for (const b of boese) assert.equal(sichereAdresse(b), '#', String(b));
});

test('el(): Text wird als Text eingesetzt, nie als HTML', () => {
  const e = el('p', { text: '<img src=x onerror=alert(1)>' });
  assert.equal(e.textContent, '<img src=x onerror=alert(1)>');
  assert.equal(e.children.length, 0);
  const k = el('p', {}, '<b>fett</b>', 5, null, false);
  assert.deepEqual(k.children.map((c) => c.text), ['<b>fett</b>', '5']);
});

test('el(): gefährliche Attribute sind gesperrt', () => {
  for (const name of ['onclick', 'onerror', 'ONLOAD', 'srcdoc', 'formaction', 'xlink:href']) {
    assert.throws(() => el('div', { [name]: 'x' }), /nicht erlaubt/, name);
  }
});

test('el(): Adress-Attribute laufen durch sichereAdresse', () => {
  assert.equal(el('a', { href: 'javascript:alert(1)' }).attrs.href, '#');
  assert.equal(el('a', { href: 'module/sql/' }).attrs.href, 'module/sql/');
  assert.equal(el('img', { src: 'https://evil.example/x.png' }).attrs.src, '#');
  assert.equal(el('form', { action: '//evil' }).attrs.action, '#');
});

test('el(): style nur als Objekt, Ereignisse nur mit Funktion', () => {
  const e = el('div', { style: { width: '5px' }, beiclick: () => {}, beiKaputt: 'kein Handler' });
  assert.equal(e.style.width, '5px');
  assert.equal(typeof e.listeners.click, 'function');
  assert.equal(e.attrs.beiKaputt, undefined);
  assert.equal(e.listeners.kaputt, undefined);
});

test('el(): Eigenschaften und data-Attribute', () => {
  const e = el('button', { disabled: true, daten: { fokus: 'x' }, klasse: 'a b' });
  assert.equal(e.disabled, true);
  assert.equal(e.dataset.fokus, 'x');
  assert.equal(e.className, 'a b');
});
