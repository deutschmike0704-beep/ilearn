// Kleine, testbare Hilfsfunktionen für die Projektprüfung.

// Entfernt Kommentare, lässt Texte stehen (einfache Zustandsmaschine; Regex-Literale werden nicht gesondert behandelt).
export function ohneKommentare(code) {
  let aus = '';
  let i = 0;
  let zustand = null; // ' " `
  while (i < code.length) {
    const c = code[i];
    const n = code[i + 1];
    if (zustand) {
      aus += c;
      if (c === '\\') aus += code[++i] ?? '';
      else if (c === zustand) zustand = null;
      i++;
    } else if (c === '/' && n === '/') {
      while (i < code.length && code[i] !== '\n') i++;
    } else if (c === '/' && n === '*') {
      const ende = code.indexOf('*/', i + 2);
      i = ende === -1 ? code.length : ende + 2;
    } else {
      if (c === "'" || c === '"' || c === '`') zustand = c;
      aus += c;
      i++;
    }
  }
  return aus;
}
