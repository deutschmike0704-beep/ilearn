// Klassisches Skript im <head>: setzt das Farbschema vor dem ersten Zeichnen (kein Aufblitzen).
(function () {
  var modus = 'auto';
  try {
    var roh = localStorage.getItem('ilearn.v2.einstellungen');
    var e = roh ? JSON.parse(roh) : null;
    if (e && (e.modus === 'hell' || e.modus === 'dunkel')) modus = e.modus;
  } catch (err) {
    /* Speicher gesperrt: Auto */
  }
  var dunkel = modus === 'dunkel' || (modus === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dunkel ? 'dark' : 'light');
  document.documentElement.setAttribute('data-modus', modus);
})();
