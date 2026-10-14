# 03 – Architektur

## 1. Technik-Überblick (Entscheidungen)

| Thema | Entscheidung | Warum |
|---|---|---|
| Seitenaufbau | **Reines HTML, CSS, JavaScript (ES-Module)**, kein Framework, kein Bundler | Einfach zu verstehen, kein Build-Zwang, läuft direkt auf GitHub Pages |
| Routing | **Hash-Routing** (`#/thema/c07-group-by`) | Funktioniert auf GitHub Pages ohne Server-Regeln (kein 404-Problem bei Reload) |
| SQL-Engine | **sql.js** (SQLite als WebAssembly), Version fest eingetragen und **selbst mitgeliefert** (`site/vendor/sqljs/`) | Keine externen Aufrufe (Datenschutz, Offline) |
| Ausführung | In einem **Web Worker** (`site/js/sql-worker.js`) | Seite bleibt bedienbar, Abbruch bei Endlosschleifen möglich |
| Inhalte | **JSON-Dateien** (+ `.sql`-Dateien für Beispieldatenbanken) im Ordner `inhalte/` | Maschinenlesbar, prüfbar, von KI/Befehl erzeugbar |
| Hilfswerkzeuge | **Node.js** (`.mjs`, ohne externe Pakete) für Build/Test, **Python** für das Einlesen des Schulmaterials | Beides ist auf dem Rechner bereits vorhanden (Node, Python 3.12) |
| Speicherung | `localStorage` (abgesichert) + Export/Import als JSON | Kein Server, kein Login |
| Diagramme | **Eigener SVG-Zeichner** (kein Fremdpaket) | Chen-Notation gibt es in keiner gängigen Bibliothek |
| Veröffentlichung | `docs/` als Ausgabeordner, GitHub Pages „Deploy from branch, /docs" | Einfachster Weg mit `gh` |

**Die Seite lädt keine Dateien von fremden Servern** (keine CDNs, keine Webfonts von Google). Schriften werden lokal mitgeliefert oder es werden Systemschriften genutzt.

## 2. Ordner- und Dateistruktur des späteren Projekts

Das Projekt entsteht in einem **neuen, eigenen Ordner** (z. B. `C:\Users\deuts\Desktop\sql-lernpfad\`), **nicht** im Schulmaterial-Ordner `SQL-Kurs`. `bauplan/` und `werkzeuge/` werden von dort hineinkopiert.

```
sql-lernpfad/
├─ README.md                       Projektbeschreibung (Deutsch, locker)
├─ LIESMICH-urheberrecht.md        Kurzregeln: was ins Repo darf und was nicht
├─ .gitignore                      schließt Schulmaterial aus (Inhalt: 06-…)
├─ .githooks/pre-commit            ruft werkzeuge/pruefe_urheberrecht.py auf
├─ .claude/
│  └─ commands/neues-thema.md      der Claude-Code-Befehl (Inhalt: 04-…)
│
├─ material/                       ★ SCHULMATERIAL, wird NIE versioniert (.gitignore)
│  ├─ Tag 01 - …/ … Tag 13 - …/    Ablage genau wie vom Kurs geliefert
│  └─ Tag 14 - …/                  (neues Material kommt hier hin)
├─ extrakt/                        ★ Textauszüge aus dem Material (Werkzeug-Ausgabe), nie versioniert
│
├─ inhalte/                        ★ ALLE Lerninhalte (nur eigene Texte/Daten!)
│  ├─ module.json                  Module + Reihenfolge
│  ├─ themen/
│  │  ├─ a01-datenbank-grundbegriffe/
│  │  │   ├─ thema.json            Erklärung (Abschnitte), Lernziele, Verweise
│  │  │   ├─ uebungen.json         Übungen mit Musterlösung + Prüfregel
│  │  │   ├─ quiz.json             Quizfragen
│  │  │   └─ karteikarten.json     Karteikarten
│  │  ├─ c07-group-by/ …
│  │  └─ …
│  ├─ datenbanken/
│  │  └─ shop-klein/
│  │      ├─ datenbank.json        Beschreibung, Tabellenübersicht
│  │      ├─ schema.sql            MariaDB-Stil (läuft über die Kompatibilitätsschicht)
│  │      ├─ daten.sql             Beispieldaten
│  │      └─ daten-b.sql           zweite Datenvariante für die „Gegenprobe" (§5.5)
│  ├─ er/                          ER-Diagramme (JSON, §4.7)
│  ├─ pruefungen/                  Vorlagen für Prüfungssimulationen
│  ├─ spickzettel-extra.json       Zusätzliche Spickzettel-Einträge (die meisten kommen aus den Themen)
│  ├─ fehlerkatalog.json           Fehler-Erklärer (§4.9)
│  ├─ mariadb-unterschiede.json    zentrale MariaDB↔SQLite-Hinweise (§4.10)
│  └─ id-umbenennungen.json        alt-ID → neu-ID (§7)
│
├─ site/                           ★ CODE (keine Lerninhalte)
│  ├─ index.html
│  ├─ css/ (tokens.css, basis.css, komponenten.css, druck.css)
│  ├─ js/
│  │  ├─ app.js                    Start, Router
│  │  ├─ router.js
│  │  ├─ speicher.js               abgesichertes localStorage + Migration
│  │  ├─ inhalte-laden.js          liest Index + JSON
│  │  ├─ markdown-light.js         kleiner Text-Renderer (fett, Code, Listen)
│  │  ├─ sql-worker.js             Web Worker mit sql.js
│  │  ├─ sql-engine.js             Schnittstelle zum Worker
│  │  ├─ kompat/                   Kompatibilitätsschicht (§6)
│  │  │   ├─ tokenizer.js, zerleger.js, umschreiber.js, schema-modell.js,
│  │  │   ├─ funktionen.js (eigene SQL-Funktionen), meldungen.js (Fehler-Abbildung)
│  │  ├─ pruefen/ (ergebnis-vergleich.js, struktur-vergleich.js, merkmale.js)
│  │  ├─ seiten/ (start.js, thema.js, labor.js, pruefung.js, karten.js, spickzettel.js, mein-stand.js, glossar.js)
│  │  ├─ bausteine/ (editor.js, tabelle.js, quiz.js, zuordnen.js, wahrheitstabelle.js, normalisierung.js, er-svg.js, tipps.js)
│  │  └─ rechte-simulator.js       (SPÄTER, F-18)
│  ├─ vendor/sqljs/                sql-wasm.js, sql-wasm.wasm (feste Version, Lizenzdatei dabei)
│  ├─ vendor/fonts/                (optional) lokale Schriften
│  └─ icons/
│
├─ docs/                           ★ BUILD-AUSGABE = Veröffentlichung (wird erzeugt, nicht von Hand bearbeitet)
│  ├─ index.html, css/, js/, vendor/
│  └─ daten/ (kopierte + geprüfte Inhalte, index.json, suchindex.json)
│
├─ werkzeuge/                      ★ Hilfsskripte (Beschreibung: 08-…)
│  ├─ material_lesen.py, pdf_seiten_rendern.py, docx_bilder_extrahieren.py, dia_zu_er.py (neu)
│  ├─ pruefe_inhalte.mjs           Schema-Prüfung aller JSON-Dateien
│  ├─ teste_loesungen.mjs          führt alle Musterlösungen aus, prüft dass sie richtig sind
│  ├─ baue.mjs                     erzeugt docs/ (+ index.json, suchindex)
│  ├─ pruefe_urheberrecht.py       Pre-Commit/Push-Prüfung
│  └─ config.json                  Pfade (materialpfad, extraktpfad)
│
├─ tests/                          automatische Tests für Code (Kompat-Schicht, Prüfer)
└─ bauplan/                        dieser Bauplan (Referenz)
```

Die mit ★ markierten Bereiche sind die vier getrennten Welten: **Material (privat)**, **Inhalte (eigen, öffentlich)**, **Code (öffentlich)**, **Ausgabe (öffentlich, erzeugt)**.

## 3. Strikte Trennung von Code und Inhalt

1. **Code kennt keine Lerninhalte.** In `site/` steht kein Satz Erklärtext und keine Beispielaufgabe. Texte der Benutzeroberfläche (Knopfbeschriftungen) stehen zentral in `site/js/texte.js` (oder `inhalte/ui-texte.json`).
2. **Inhalte kennen keinen Code.** In `inhalte/` steht kein JavaScript. Dynamik entsteht nur über definierte Felder (`typ`, `pruefung`, …).
3. **Einzige Verbindung ist das Schema** (§4). Der Prüfer `werkzeuge/pruefe_inhalte.mjs` bricht den Build ab, wenn eine Datei nicht zum Schema passt.
4. Neues Thema = neuer Ordner in `inhalte/themen/` + eine Zeile in `inhalte/module.json`. **Kein Code ändert sich.**
5. `baue.mjs` erzeugt `docs/daten/index.json` (Liste aller Themen mit Titel/Modul/Reihenfolge/Anzahl Übungen), damit die Seite nicht jeden Ordner einzeln abfragen muss. Themen-Dateien werden bei Bedarf geladen (Lazy Loading).

## 4. Datenformate (Schema) mit Beispielen

Allgemein: UTF-8, JSON, Schlüsselnamen klein mit Unterstrich (`lernziele`), **IDs sind unveränderlich** (kleinbuchstaben, Ziffern, Bindestrich), Textfelder erlauben „Markdown-light": `**fett**`, `*kursiv*`, `` `code` ``, Absätze (Leerzeile), Aufzählungen (`- `). **Kein HTML.** Alle Beispiele unten sind **erfundene** Inhalte und dienen nur dem Format.

### 4.1 `module.json`
```json
{
  "version": 1,
  "module": [
    { "id": "a", "titel": "Grundlagen & Entwurf", "kurz": "Wie plant man eine Datenbank?", "reihenfolge": 1 },
    { "id": "b", "titel": "Tabellen anlegen (DDL)", "kurz": "CREATE, ALTER, Datentypen", "reihenfolge": 2 }
  ]
}
```

### 4.2 Thema: `thema.json`
Pflichtfelder: `id, titel, modul, reihenfolge, lernziele, abschnitte, version`.
```json
{
  "id": "c07-group-by",
  "version": 1,
  "titel": "Gruppieren mit GROUP BY und HAVING",
  "modul": "c",
  "reihenfolge": 7,
  "status": "fertig",
  "schwierigkeit": 2,
  "dauer_min": 35,
  "schule_bezug": { "tage": [7], "hinweis": "Entspricht dem Teil „Filterung mit GROUP BY und HAVING“." },
  "voraussetzungen": ["c06-aggregatfunktionen"],
  "datenbank": "shop-klein",
  "lernziele": [
    "Du kannst erklären, was eine Gruppe in SQL ist.",
    "Du kannst „PRO …“-Fragen mit GROUP BY beantworten.",
    "Du weißt, wann WHERE und wann HAVING gebraucht wird."
  ],
  "kernbegriffe": [
    { "begriff": "Gruppe", "kurz": "Alle Zeilen, die in der Gruppierungsspalte denselben Wert haben." },
    { "begriff": "HAVING", "kurz": "Filter, der erst nach dem Gruppieren auf die Gruppen wirkt." }
  ],
  "abschnitte": [
    {
      "id": "idee",
      "typ": "idee",
      "titel": "Die Idee: Post sortieren",
      "text": "Stell dir vor, du sortierst einen Stapel Briefe in Fächer – pro Empfänger ein Fach. Danach zählst du, wie viele Briefe in jedem Fach liegen. Genau das macht `GROUP BY`."
    },
    {
      "id": "fachbegriff",
      "typ": "begriff",
      "titel": "Der Fachbegriff",
      "text": "Mit `GROUP BY spalte` fasst SQL alle Zeilen mit gleichem Wert in **einer Gruppe** zusammen. Auf jede Gruppe wirkt eine Aggregatfunktion wie `COUNT()` oder `SUM()`."
    },
    {
      "id": "beispiel-1",
      "typ": "beispiel",
      "titel": "Beispiel: Bestellungen pro Kunde",
      "datenbank": "shop-klein",
      "sql": "SELECT kunde_id, COUNT(*) AS anzahl\nFROM bestellung\nGROUP BY kunde_id\nORDER BY anzahl DESC;",
      "erklaerung": "1. `FROM` holt die Tabelle.\n2. `GROUP BY` bildet pro Kunde eine Gruppe.\n3. `COUNT(*)` zählt die Zeilen jeder Gruppe.",
      "ausfuehrbar": true
    },
    { "id": "achtung-id", "typ": "achtung", "titel": "Typischer Fehler", "text": "Nach **Namen** gruppieren statt nach **ID**: Zwei verschiedene Kunden „Müller“ landen dann in einer Gruppe." },
    { "id": "diff-1", "typ": "mariadb", "verweis": "mdb-nackte-spalten" },
    { "id": "extra-1", "typ": "zusatzwissen", "titel": "Zusatzwissen: ONLY_FULL_GROUP_BY", "text": "…" }
  ],
  "spickzettel": [
    { "kategorie": "Abfragen", "befehl": "GROUP BY", "syntax": "SELECT sp, AGG(x) FROM t GROUP BY sp", "beispiel": "SELECT ort, COUNT(*) FROM kunde GROUP BY ort", "mariadb_hinweis": null }
  ],
  "weiter": "c08-skalare-funktionen"
}
```
**Abschnitts-`typ`:** `idee`, `begriff`, `beispiel`, `tabelle` (zeigt Datenbanktabelle: `{ "datenbank": "...", "tabelle": "kunde", "max_zeilen": 6 }`), `diagramm` (`{ "er": "er-id" }` oder `{ "schema": "datenbank-id" }`), `merksatz`, `achtung`, `zusatzwissen`, `mariadb` (Verweis auf Eintrag im zentralen Katalog), `liste`. `zusatzwissen`-Abschnitte werden optisch als **nicht Schulstoff** gekennzeichnet.

### 4.3 Beispieldatenbank: `datenbank.json` (+ `schema.sql`, `daten.sql`, `daten-b.sql`)
```json
{
  "id": "shop-klein",
  "version": 1,
  "titel": "Kleiner Online-Laden",
  "beschreibung": "Ein erfundener Laden mit Kunden, Produkten und Bestellungen. Reicht für Abfragen, Gruppieren und JOINs.",
  "dialekt": "mariadb",
  "tabellen": [
    { "name": "kunde", "beschreibung": "Wer kauft ein?" },
    { "name": "produkt", "beschreibung": "Was wird verkauft?" },
    { "name": "bestellung", "beschreibung": "Ein Einkauf eines Kunden." },
    { "name": "bestellposition", "beschreibung": "Welche Produkte in welcher Menge in einer Bestellung (Hilfstabelle)." }
  ],
  "er": "er-shop-klein",
  "gegenprobe": "daten-b.sql",
  "geschaetzte_groesse_kb": 6
}
```
`schema.sql` (so schreibt man es – bewusst **MariaDB-Stil** wie in der Schule):
```sql
CREATE TABLE kunde (
  kunde_id INT(11) AUTO_INCREMENT,
  vorname VARCHAR(100) NOT NULL,
  nachname VARCHAR(100) NOT NULL,
  ort VARCHAR(100),
  PRIMARY KEY (kunde_id)
);
CREATE TABLE bestellung (
  bestellung_id INT(11) AUTO_INCREMENT,
  kunde_id INT(11) NOT NULL,
  datum DATE NOT NULL,
  PRIMARY KEY (bestellung_id),
  FOREIGN KEY (kunde_id) REFERENCES kunde(kunde_id)
);
```
`daten.sql`: normale `INSERT INTO … VALUES …;` (Eltern vor Kindern).
**Regeln:** Pro Datenbank ≤ 15 Tabellen und ≤ 300 Zeilen insgesamt (schnell ladbar). Alle Daten **erfunden**; keine echten Personen/Firmen. `daten-b.sql` enthält **dieselben Tabellen, andere Zeilen** (siehe Gegenprobe).

Geplante Beispieldatenbanken (eigene Namen/Daten, Themenähnlichkeit zur Schule ist ok, Inhalte nicht kopieren):

| id | Zweck | Zieltage |
|---|---|---|
| `shop-klein` | Standard-Datenbank für Abfragen, JOINs, Gruppen | 06–12 |
| `bahn-loks` | Lokomotiven, Hersteller (FK RESTRICT/CASCADE, LIKE, Aggregate) | 09, 10 |
| `uni-kurse` | Studierende, Kurse, Prüfungen (LEFT JOIN-Zählungen, Subselect, Views) | 08, 12 |
| `vereine-mitglieder` | Beziehungen mit NULL-Partnern, Self-Join, Anti-Join (erfundene Vereine und Mitgliedschaften mit Beginn/Ende; gleicher Lerneffekt wie das Ehe-Beispiel der Schule, aber eigenes Thema) | 11 |
| `haeuser-miete` | Subselect-Übungen | 12 |
| `bank-konten` | Aggregate über 3–4 Tabellen, Beträge | 07 |
| `zahlen-test` | Rundungsfunktionen mit negativen Werten | 08 |
| `leer` | Leere Datenbank für DDL-Übungen | 03 |

### 4.4 Übung mit Musterlösung und Prüfregel: `uebungen.json`
Datei = `{ "version": 1, "uebungen": [ … ] }`.

**Vollständiges Beispiel `sql-abfrage`:**
```json
{
  "id": "c07-u03",
  "version": 1,
  "typ": "sql-abfrage",
  "stil": "schule",
  "schwierigkeit": 2,
  "punkte": 3,
  "datenbank": "shop-klein",
  "titel": "Bestellungen pro Kunde",
  "aufgabe": "Gib pro Kunde die Kunden-ID und die Anzahl seiner Bestellungen aus. Sortiere so, dass der Kunde mit den meisten Bestellungen oben steht. Berücksichtige nur Kunden mit mindestens 2 Bestellungen.",
  "tipps": [
    "Welche Tabelle enthält die Bestellungen? Nach welcher Spalte soll gruppiert werden?",
    "Du brauchst `GROUP BY`, `COUNT(*)` und – weil nach dem Gruppieren gefiltert wird – `HAVING`.",
    "SELECT kunde_id, COUNT(*) FROM … GROUP BY … HAVING … ORDER BY … DESC;"
  ],
  "loesung": {
    "sql": "SELECT kunde_id, COUNT(*) AS anzahl\nFROM bestellung\nGROUP BY kunde_id\nHAVING COUNT(*) >= 2\nORDER BY anzahl DESC;",
    "erklaerung": [
      "`GROUP BY kunde_id` bildet eine Gruppe je Kunde.",
      "`COUNT(*)` zählt die Bestellungen pro Gruppe.",
      "`HAVING` filtert die Gruppen (nicht die Zeilen), deshalb **nicht** `WHERE`."
    ],
    "haeufiger_fehler": "`WHERE COUNT(*) >= 2` – Aggregatfunktionen sind in `WHERE` nicht erlaubt, weil `WHERE` vor dem Gruppieren läuft.",
    "alternativen": [
      { "sql": "SELECT kunde_id, COUNT(bestellung_id) FROM bestellung GROUP BY kunde_id HAVING COUNT(bestellung_id) > 1 ORDER BY 2 DESC;", "kommentar": "Gleiches Ergebnis, andere Schreibweise." }
    ]
  },
  "pruefung": {
    "art": "ergebnis",
    "spalten": { "pruefen": "anzahl", "namen": "egal" },
    "reihenfolge": "wichtig",
    "sortschluessel": [1],
    "zahlen": { "toleranz": 1e-6 },
    "text": { "gross_klein": "wichtig", "trimmen": false },
    "null": "gleich",
    "gegenprobe": true,
    "muss_merkmale": { "enthaelt": ["GROUP BY", "HAVING"], "enthaelt_nicht": [] },
    "rueckmeldungen": {
      "zu_viele_zeilen": "Du gibst auch Kunden mit nur einer Bestellung aus. Prüfe die Bedingung.",
      "falsche_spaltenzahl": "Erwartet werden genau zwei Spalten: Kunden-ID und Anzahl."
    }
  }
}
```

**Bedeutung der `pruefung`-Felder (Ergebnisvergleich, Details §5):**
`art`: `ergebnis` | `zustand` | `struktur` | `auswahl` | `text` | `tabelle` | `reihenfolge` | `paare` | `normalform`. · `spalten.namen`: `egal` (Standard) | `pflicht` (Spaltenüberschriften müssen übereinstimmen, wenn die Aufgabe „unter der Überschrift X" verlangt; dann zusätzlich `alias: ["Durchschnittspreis"]`) · `reihenfolge`: `egal` | `wichtig` (dann `sortschluessel` = 1-basierte Spaltennummern) · `gegenprobe`: Ausführung zusätzlich auf `daten-b.sql` · `muss_merkmale`: Pflicht-/Verbotsbausteine im SQL-Text.

**Beispiel `sql-aenderung`** (Prüfung des **Zustands**):
```json
{
  "id": "d02-u02", "version": 1, "typ": "sql-aenderung", "schwierigkeit": 1, "punkte": 2,
  "datenbank": "shop-klein",
  "aufgabe": "Der Kunde mit der ID 4 ist nach Leipzig gezogen. Ändere seinen Ort.",
  "loesung": { "sql": "UPDATE kunde SET ort = 'Leipzig' WHERE kunde_id = 4;", "erklaerung": ["`UPDATE` ändert Zeilen, `WHERE` wählt aus, welche."], "haeufiger_fehler": "`WHERE` vergessen: dann haben alle Kunden den Ort Leipzig." },
  "pruefung": { "art": "zustand", "tabellen": ["kunde"], "reihenfolge": "egal", "rueckmeldungen": { "zu_viele_aenderungen": "Es wurden auch andere Zeilen geändert. Hast du `WHERE` vergessen?" } }
}
```
**Beispiel `sql-ddl`** (Prüfung der **Struktur**):
```json
{
  "id": "b04-u01", "version": 1, "typ": "sql-ddl", "schwierigkeit": 2, "punkte": 4,
  "datenbank": "leer",
  "aufgabe": "Lege die Tabellen `autor` (autor_id, name) und `buch` (buch_id, titel, autor_id) an. Jedes Buch gehört zu genau einem Autor. Verwende zuerst `CREATE TABLE` ohne Fremdschlüssel und füge ihn danach mit `ALTER TABLE` hinzu.",
  "loesung": { "sql": "CREATE TABLE autor (autor_id INT AUTO_INCREMENT, name VARCHAR(100) NOT NULL, PRIMARY KEY (autor_id));\nCREATE TABLE buch (buch_id INT AUTO_INCREMENT, titel VARCHAR(200) NOT NULL, autor_id INT NOT NULL, PRIMARY KEY (buch_id));\nALTER TABLE buch ADD FOREIGN KEY (autor_id) REFERENCES autor(autor_id);", "erklaerung": ["…"] },
  "pruefung": {
    "art": "struktur",
    "tabellen_namen": "gross_klein_egal",
    "typ_vergleich": "familie",
    "pruefen": ["spalten", "primaerschluessel", "fremdschluessel", "not_null", "auto_increment"],
    "muss_merkmale": { "enthaelt": ["ALTER TABLE"] }
  }
}
```
**Beispiel `auswahl`** (Einfach-/Mehrfachwahl):
```json
{
  "id": "d05-u04", "version": 1, "typ": "auswahl", "schwierigkeit": 1, "punkte": 1,
  "aufgabe": "Welche Aussagen zu `ON DELETE CASCADE` stimmen?",
  "mehrfach": true,
  "optionen": [
    { "id": "a", "text": "Beim Löschen der Elternzeile werden abhängige Kindzeilen automatisch mitgelöscht.", "richtig": true },
    { "id": "b", "text": "Das Löschen wird verhindert, solange Kindzeilen existieren.", "richtig": false, "denkfehler": "Das beschreibt RESTRICT." },
    { "id": "c", "text": "Die Regel gilt nur für Fremdschlüssel, nicht für Primärschlüssel.", "richtig": true }
  ],
  "loesung": { "erklaerung": ["CASCADE = mitziehen, RESTRICT = verhindern."] },
  "pruefung": { "art": "auswahl" }
}
```
**Beispiel `fehler-vorhersagen`:**
```json
{
  "id": "d02-u07", "version": 1, "typ": "fehler-vorhersagen", "schwierigkeit": 2, "punkte": 6,
  "datenbank": "bahn-loks",
  "aufgabe": "Welche dieser Anweisungen laufen, welche nicht? Gib bei „läuft nicht“ den Grund an.",
  "anweisungen": [
    { "id": "1", "sql": "UPDATE lok SET baujahr = 2024 WHERE lok_id = 101;", "erwartet": "laeuft" },
    { "id": "2", "sql": "UPDATE lok SET baujahr = 2024 WHERE lokid = 101;", "erwartet": "fehler", "fehlerklasse": "unbekannte-spalte" },
    { "id": "3", "sql": "DELETE FROM hersteller WHERE hersteller_id = 1;", "erwartet": "fehler", "fehlerklasse": "fk-verletzung" }
  ],
  "fehlerklassen": ["unbekannte-spalte", "fk-verletzung", "syntaxfehler", "unbekannte-tabelle"],
  "ausfuehren": "nacheinander-frisch",
  "loesung": { "erklaerung": ["1: …", "2: Spalte `lokid` gibt es nicht (heißt `lok_id`).", "3: Es gibt noch Loks dieses Herstellers; `RESTRICT` verhindert das Löschen."] },
  "pruefung": { "art": "auswahl" }
}
```
`ausfuehren: "nacheinander-frisch"` = jedes Statement auf frischer Kopie; `"nacheinander-kumulativ"` = im selben Zustand weiter.

**Beispiele weiterer Typen (Kurzform, `pruefung.art` in Klammern):**
- `lueckentext` (`text`): `"vorlage": "SELECT ___ FROM kunde WHERE ort ___ 'Köln';"`, `"luecken": [{ "id": 1, "erlaubt": ["*","vorname, nachname"] }, { "id": 2, "erlaubt": ["="] }]`.
- `zuordnen` (`paare`): `"paare": [{ "links": "PRIMARY KEY", "rechts": "Identifiziert eine Zeile eindeutig" }]`, `"ablenker": ["…"]`.
- `reihenfolge` (`reihenfolge`): `"elemente": ["FROM","WHERE","GROUP BY","HAVING","SELECT","ORDER BY"]` (Reihenfolge der Auflistung = richtige Reihenfolge; Anzeige gemischt).
- `wahrheitstabelle` (`tabelle`): `"ausdruck": "A AND (B OR NOT C)"`, `"variablen": ["A","B","C"]`, Lösung wird berechnet (kein Eintrag nötig).
- `vorhersage` (`tabelle`): `"sql"`, `"datenbank"`, `"leichtere_variante": { "kandidaten": [ … ] }`; Lösung = **tatsächliches Ergebnis** der Musterabfrage (automatisch berechnet).
- `normalisierung` (`normalform`): siehe 4.4a.
- `er-aufgabe` (`auswahl`/`paare`): `"er": "er-id"`, `"fragen": [{ "linie": "b1", "richtig": "n" }]`.

**4.4a `normalisierung`:**
```json
{
  "id": "a07-u02", "version": 1, "typ": "normalisierung", "schwierigkeit": 2, "punkte": 8,
  "aufgabe": "Normalisiere die folgende Tabelle bis zur 3. Normalform.",
  "ausgangstabelle": {
    "spalten": ["rechnung_nr", "kunde_nr", "kunde_name", "artikel_nr", "artikel_name", "menge"],
    "zeilen": [[5001, 1, "Aydin", "P1", "Stift", 2], [5001, 1, "Aydin", "P2", "Heft", 1]]
  },
  "schluessel_ausgang": ["rechnung_nr", "artikel_nr"],
  "abhaengigkeiten": [
    { "von": ["rechnung_nr"], "nach": ["kunde_nr"] },
    { "von": ["kunde_nr"], "nach": ["kunde_name"] },
    { "von": ["artikel_nr"], "nach": ["artikel_name"] },
    { "von": ["rechnung_nr","artikel_nr"], "nach": ["menge"] }
  ],
  "loesung": {
    "tabellen": [
      { "name": "kunde", "pk": ["kunde_nr"], "spalten": ["kunde_nr","kunde_name"] },
      { "name": "artikel", "pk": ["artikel_nr"], "spalten": ["artikel_nr","artikel_name"] },
      { "name": "rechnung", "pk": ["rechnung_nr"], "spalten": ["rechnung_nr","kunde_nr"], "fk": [{ "spalte": "kunde_nr", "ref": "kunde" }] },
      { "name": "rechnungsposition", "pk": ["rechnung_nr","artikel_nr"], "spalten": ["rechnung_nr","artikel_nr","menge"] }
    ],
    "erklaerung": ["…"]
  },
  "pruefung": { "art": "normalform", "tabellennamen": "egal", "reihenfolge_spalten": "egal" }
}
```
Die `abhaengigkeiten` dienen dem Assistenten (F-13), um bei jedem Schritt **gezielte Rückmeldung** zu geben.

### 4.5 Quizfrage: `quiz.json`
```json
{
  "version": 1,
  "fragen": [
    {
      "id": "c07-q02",
      "version": 1,
      "typ": "einfachwahl",
      "frage": "Du willst nur Abteilungen sehen, in denen der Durchschnittsverdienst über 3000 liegt. Was brauchst du?",
      "optionen": [
        { "id": "a", "text": "`WHERE AVG(gehalt) > 3000`", "richtig": false, "denkfehler": "Aggregatfunktionen sind in WHERE nicht erlaubt, WHERE läuft vor dem Gruppieren." },
        { "id": "b", "text": "`GROUP BY abteilung HAVING AVG(gehalt) > 3000`", "richtig": true },
        { "id": "c", "text": "`ORDER BY AVG(gehalt) > 3000`", "richtig": false, "denkfehler": "ORDER BY sortiert nur, es filtert nicht." }
      ],
      "erklaerung": "`HAVING` filtert Gruppen, nachdem sie gebildet und berechnet wurden.",
      "karteikarte": true,
      "schwierigkeit": 2
    }
  ]
}
```
`typ`: `einfachwahl`, `mehrfachwahl`, `wahr-falsch` (`"richtig": true`), `lueckentext`, `query-ergebnis` (Frage zeigt Query + Daten, Optionen sind Ergebnisse). `karteikarte: true` = falsch beantwortet → automatisch Karteikarte.

### 4.6 Karteikarte: `karteikarten.json`
```json
{
  "version": 1,
  "karten": [
    {
      "id": "c07-k01", "version": 1, "typ": "frage-antwort",
      "vorne": "Was ist der Unterschied zwischen `WHERE` und `HAVING`?",
      "hinten": "`WHERE` filtert **Zeilen vor** dem Gruppieren. `HAVING` filtert **Gruppen nach** dem Gruppieren und darf Aggregatfunktionen nutzen.",
      "merkhilfe": "WHERE = Türsteher am Eingang, HAVING = Türsteher am Ausgang.",
      "tags": ["gruppieren", "pruefungsrelevant"]
    },
    {
      "id": "c07-k02", "version": 1, "typ": "luecke",
      "vorne": "SELECT ort, COUNT(*) FROM kunde ___ ort;",
      "hinten": "GROUP BY"
    },
    {
      "id": "c07-k03", "version": 1, "typ": "syntax",
      "vorne": "Schreibe die Syntax: Anzahl der Kunden pro Ort, nur Orte mit mehr als 3 Kunden.",
      "hinten": "SELECT ort, COUNT(*)\nFROM kunde\nGROUP BY ort\nHAVING COUNT(*) > 3;"
    }
  ]
}
```

### 4.7 ER-Diagramm: `inhalte/er/<id>.json` (für Inhalte aus Dia-Diagrammen)
```json
{
  "id": "er-bibliothek",
  "version": 1,
  "titel": "Mini-Bibliothek",
  "notation": "chen",
  "entitaeten": [
    { "id": "e-buch", "name": "Buch", "schwach": false,
      "attribute": [
        { "id": "a1", "name": "Buch_ID", "art": "schluessel" },
        { "id": "a2", "name": "Titel", "art": "normal" },
        { "id": "a3", "name": "Seitenzahl", "art": "normal" } ] },
    { "id": "e-leser", "name": "Leser", "attribute": [
        { "id": "a4", "name": "Leser_ID", "art": "schluessel" },
        { "id": "a5", "name": "Name", "art": "zusammengesetzt", "teile": ["Vorname", "Nachname"] },
        { "id": "a6", "name": "Alter", "art": "abgeleitet" } ] }
  ],
  "beziehungen": [
    { "id": "b1", "name": "leiht aus",
      "teilnehmer": [
        { "entitaet": "e-leser", "kardinalitaet": "m" },
        { "entitaet": "e-buch",  "kardinalitaet": "n" } ],
      "attribute": [ { "id": "ba1", "name": "Ausleihdatum", "art": "normal" } ] }
  ],
  "layout": {
    "e-buch": { "x": 120, "y": 160 }, "e-leser": { "x": 520, "y": 160 }, "b1": { "x": 320, "y": 160 },
    "a1": { "x": 60, "y": 60 }, "a2": { "x": 170, "y": 50 }, "a3": { "x": 220, "y": 90 }
  },
  "quelle": "eigene Darstellung",
  "hinweise_zur_modellierung": "Buchtitel oder einzelnes Exemplar? Hier: Titel."
}
```
- `attribute.art`: `schluessel` | `normal` | `zusammengesetzt` | `abgeleitet` | `fremdschluessel` (nur in RDB-Ansicht).
- `kardinalitaet`: `"1"`, `"n"`, `"m"`. Bei reflexiven Beziehungen steht dieselbe Entität zweimal im `teilnehmer`-Array (mit `rolle`). N-stellige: ≥ 3 Teilnehmer.
- `layout` ist **optional**; fehlt es, berechnet der Zeichner einen einfachen Raster-Auto-Layout (§8).
- `schwach: true` = doppelter Rahmen.
- **Ableitung RDB-Ansicht:** Ein Schema-Diagramm wird nicht getrennt gepflegt, sondern **aus `schema.sql` der Datenbank** erzeugt (Tabellen mit PK/FK, Pfeile).

### 4.8 Prüfungsvorlage: `inhalte/pruefungen/<id>.json`
```json
{
  "id": "pruefung-kurz-abfragen", "titel": "Kurztest Abfragen", "dauer_min": 20,
  "zusammenstellung": [
    { "quelle": "themen", "module": ["c"], "typ": ["auswahl", "sql-abfrage"], "anzahl": 6, "schwierigkeit": [1, 2] },
    { "quelle": "ids", "ids": ["c07-u03"] }
  ],
  "punkte_gesamt": null,
  "bestehen_ab_prozent": 50
}
```

### 4.9 Fehlerkatalog: `fehlerkatalog.json`
```json
{
  "version": 1,
  "eintraege": [
    {
      "id": "unbekannte-spalte",
      "muster": "no such column: (?<name>\\S+)",
      "mariadb": { "code": 1054, "text": "Unknown column '{name}' in 'where clause'" },
      "titel": "Diese Spalte kenne ich nicht",
      "was_es_heisst": "In deinem Befehl steht eine Spalte `{name}`, die es in den benutzten Tabellen nicht gibt.",
      "ursachen": ["Tippfehler im Spaltennamen", "Spalte steht in einer anderen Tabelle (JOIN fehlt)", "Text in doppelten Anführungszeichen, der als Name gelesen wurde"],
      "loesungen": ["Schreibweise mit der Tabellenansicht vergleichen (F-19)", "Mit `SELECT * FROM tabelle LIMIT 1` die Spaltennamen ansehen"],
      "beispiel": { "falsch": "SELECT nachnam FROM kunde;", "richtig": "SELECT nachname FROM kunde;" }
    }
  ]
}
```
Heuristik-Erweiterung: Optionales Feld `"pruefe_zusatz": "typografische-anfuehrungszeichen"` (häufigster Anfängerfehler beim Kopieren aus Word/PDF: „ ” statt " oder ').

### 4.10 MariaDB-Unterschiede: `mariadb-unterschiede.json`
```json
{
  "version": 1,
  "eintraege": [
    {
      "id": "mdb-nackte-spalten",
      "titel": "Spalten ohne GROUP BY im SELECT",
      "schule": "In MariaDB (Standardeinstellung) läuft `SELECT datum, SUM(x) … GROUP BY id` ohne Fehler.",
      "browser": "SQLite erlaubt das ebenfalls.",
      "merke": "Es ist kein sauberes SQL: Welche `datum`-Zeile gezeigt wird, ist zufällig. Gruppiere nach allem, was du ausgibst (außer Aggregaten).",
      "schweregrad": "info"
    },
    {
      "id": "mdb-alter-table-pk",
      "titel": "ALTER TABLE … ADD PRIMARY KEY",
      "schule": "In MariaDB normal.",
      "browser": "SQLite kann das nicht. Das Tool baut die Tabelle im Hintergrund neu auf (Kopie der Daten) und tut so, als hätte der Befehl direkt gewirkt.",
      "merke": "Für die Schule und Prüfung gilt die MariaDB-Schreibweise.",
      "schweregrad": "wichtig",
      "uebersetzung_sichtbar": true
    }
  ]
}
```
`schweregrad`: `info` | `wichtig` | `achtung` (Darstellung unterschiedlich).

### 4.11 Spickzettel
Einträge kommen aus `thema.json → spickzettel[]` (Felder: `kategorie, befehl, syntax, beispiel, mariadb_hinweis`). Zusätzlich `inhalte/spickzettel-extra.json` für themenübergreifende Tabellen (Wahrheitstabellen, JOIN-Mengenbilder als Text, Datentypen-Übersicht). `baue.mjs` fasst alles zu `docs/daten/spickzettel.json` zusammen (nach Kategorie sortiert, Duplikate nach `befehl` zusammengeführt).

### 4.12 Glossar
Wird beim Build aus allen `kernbegriffe` und `begriff`-Abschnitten erzeugt (Begriff, Kurzdefinition, Thema-Link). Keine Pflegedatei.

## 5. Automatische Prüfung von Übungen

### 5.1 Grundprinzip
**Ergebnisse vergleichen, nicht Texte.** Es gibt viele richtige SQL-Schreibweisen. Ablauf bei `sql-abfrage`:
1. Frische Datenbank aus `schema.sql` + `daten.sql` erstellen (im Worker).
2. Nutzer-SQL über die Kompatibilitätsschicht ausführen → Ergebnis A (Spaltennamen + Zeilen) **oder** Fehler.
3. Musterlösung auf einer **zweiten frischen** Datenbank ausführen → Ergebnis B.
4. Vergleichen nach Regeln (5.2–5.4). Bei `gegenprobe: true` dasselbe auf `daten-b.sql` (erkennt „hart codierte" Antworten wie `SELECT 5;`).
5. `muss_merkmale` prüfen (5.7).
6. Rückmeldung zusammensetzen (richtig / fast / falsch, mit Hinweis).

Nutzer-SQL darf **mehrere Statements** enthalten; verglichen wird das Ergebnis des **letzten SELECT**.

### 5.2 Zeilenreihenfolge
- Standard: `reihenfolge: "egal"` → Vergleich als **Multimenge** (Zeilen sortiert nach allen Spalten, Anzahl Duplikate zählt).
- `reihenfolge: "wichtig"` → zusätzlich muss die **Folge der Sortierschlüssel** (`sortschluessel`, 1-basierte Spaltennummern) übereinstimmen. Zeilen, die in allen Schlüsseln **gleich** sind („Gleichstand"), dürfen untereinander beliebig stehen. (Das vermeidet falsche Fehlermeldungen bei Ties.)
- Wird die Aufgabe mit `LIMIT` gestellt und gibt es Gleichstände an der Grenze, muss der Autor die Aufgabe so wählen, dass das Ergebnis eindeutig ist (**Pflicht-Test** in `teste_loesungen.mjs`: Musterlösung auf `daten.sql` **und** auf `daten-b.sql` prüfen und Ties an der Limit-Grenze melden).

### 5.3 Spalten
- Anzahl der Spalten muss stimmen (sonst Meldung „falsche Spaltenzahl").
- Spaltenreihenfolge muss stimmen (Position zählt).
- **Namen** werden standardmäßig ignoriert. Verlangt die Aufgabe eine Überschrift (Schule: „Ausgabe unter der Überschrift Durchschnittspreis"), setzt der Autor `spalten.namen: "pflicht"` + `alias`; der Vergleich ist dann **nicht** Groß-/Kleinschreibung-sensibel.
- Ist nur der Name falsch, ◐ „Fast" mit Hinweis.

### 5.4 Werte
| Fall | Regel |
|---|---|
| Zahlen | `2`, `2.0`, `2.00` sind gleich. Vergleich mit relativer Toleranz (Standard 1e-6); optional `zahlen.nachkommastellen: 2` (beide Seiten vorher runden). SQLite liefert Ganzzahlen bei `/` anders als MariaDB, deshalb schreibt die Kompatibilitätsschicht `/` um (§6) **und** der Vergleich ist tolerant. |
| Text | Standard **Groß/Klein wichtig**, `trimmen: false`. Optional `gross_klein: "egal"`. (Daten kommen aus MariaDB-ähnlichen Vergleichen: Spalten sind `NOCASE`, siehe §6.) |
| `NULL` | `NULL` gleich `NULL`. `NULL` ≠ `''` ≠ `0`. Meldung bei Verwechslung: „Dein Feld ist leer, erwartet wird NULL" (und umgekehrt). |
| Datum | Als Text `YYYY-MM-DD`; kein Zeitzonenproblem. |
| Boolesche Ausdrücke | `TRUE`/`FALSE` werden zu `1`/`0` normalisiert. |
| Duplikate | zählen (außer Aufgabe verlangt `DISTINCT`: dann prüft `muss_merkmale` das Wort oder das Ergebnis enthält keine Dubletten). |

### 5.5 Gegenprobe (Anti-Schummeln und Anti-Zufall)
Mit `daten-b.sql` (andere Zeilen, gleiche Struktur) laufen Musterlösung und Nutzer-Query erneut. Stimmt Variante A, aber nicht B, lautet die Rückmeldung: „Dein Ergebnis passt zu den gezeigten Daten, aber nicht allgemein. Hast du Werte fest eingetippt (z. B. eine ID), die sich aus den Daten ergeben sollten?" Ausnahme: `gegenprobe: false` bei Aufgaben, die absichtlich feste Werte nennen („Kunde mit ID 3").

### 5.6 Zeitabhängige und nicht-deterministische Funktionen
`NOW()`, `CURDATE()`, `RAND()` usw. dürfen **nie** gegen feste Zahlen verglichen werden. Regeln:
- Aufgaben mit solchen Funktionen verwenden `pruefung.art: "struktur-ergebnis"`: Prüfung nur auf **Spaltenzahl und Typfamilie** (Datum/Text/Zahl).
- Alternativ stellt das Labor die **Uhr auf einen festen Wert** („Übungs-Datum" `2026-01-15 10:00:00`): Eigene `NOW()`-Funktion der Kompatibilitätsschicht liefert in **Übungen** immer diesen Wert, im freien Labor die echte Zeit. Standard für Übungen: fester Wert (deterministisch prüfbar). Hinweis im UI („In Übungen steht die Uhr auf …").

### 5.7 Muss-Merkmale
Aufgaben wie „einmal mit Subselect, einmal mit VIEW" oder „ohne MAX()" brauchen eine Prüfung der **Form**. Mini-Analyse auf normalisiertem SQL (Strings und Kommentare entfernt, Großschreibung vereinheitlicht, Whitespace gekürzt) – **kein vollständiger SQL-Parser**:
- `enthaelt: ["GROUP BY","HAVING"]`, `enthaelt_nicht: ["JOIN"]`, `unterabfrage: true` (zählt `SELECT` im Klammerinneren), `anzahl_statements: 2`, `view_erforderlich: true` (`CREATE VIEW` im Nutzer-SQL), `verbote_funktionen: ["MAX"]`.
- Wird ein Merkmal verletzt, ist das Ergebnis höchstens ◐ („Das Ergebnis stimmt, aber die Aufgabe verlangte …").
- Grenzen: Tricks (Schreibweise im Kommentar) werden ignoriert, da Kommentare entfernt werden. Wer bewusst trickst, kann es; das ist akzeptiert (Selbstlernwerkzeug).

### 5.8 Prüfung von Änderungen (DML)
Nutzer-SQL (mehrere Statements) auf frischer DB ausführen → Inhalt der in `tabellen` genannten Tabellen als Multimenge mit Musterergebnis vergleichen (inkl. automatisch vergebener IDs, daher gilt: **Reihenfolge der INSERTs zählt**, wenn AUTO_INCREMENT-IDs verglichen werden; sonst `ids_ignorieren: true`). Rückmeldung nennt Zeilen, die zu viel/zu wenig/falsch sind.

### 5.9 Prüfung von Strukturen (DDL)
Aus dem **Schema-Modell** der Kompatibilitätsschicht (§6.3, nicht aus SQLite direkt) auslesen: Tabellen, Spalten, Typfamilie (`ganzzahl`, `dezimal`, `text`, `datum`, `zeit`), NOT NULL, PK (auch zusammengesetzt), FK (Spalte → Tabelle.Spalte, Aktion RESTRICT/CASCADE), AUTO_INCREMENT. Vergleich mit Musterergebnis. Namen von Constraints werden ignoriert. Typen: `typ_vergleich: "familie"` (INT = BIGINT = INT(11)) oder `"exakt"`.

### 5.10 Wenn der Nutzer-SQL einen Fehler enthält
Ausführung bricht ab, Fehlermeldung geht an den Fehler-Erklärer (F-9). Zusätzlich wird **nicht** als „falsche Lösung gezählt" (Versuchszähler +1, aber keine Abwertung).

## 6. Kompatibilitätsschicht MariaDB → SQLite

Ziel: Schul-SQL so ausführen, wie es in MariaDB gedacht ist, soweit es der Kursumfang braucht; Unterschiede **sichtbar machen**, nicht verstecken. Sie liegt zwischen Editor und sql.js und ist ein **eigenes Modul mit eigenen Tests** (`tests/kompat/`: je Regel ein Testfall aus den Schul-Lösungsvorschlägen).

### 6.1 Verarbeitungskette
1. **Tokenizer:** zerlegt SQL in Tokens: Schlüsselwörter/Namen, Zahlen, Strings (`'…'`, `"…"`), Backtick-Namen, Kommentare (`#`, `-- `, `/* */`), Operatoren. Erkennt typografische Anführungszeichen (`„ “ ” ‚ ‘ ’`) → eigener Fehler „Falsche Anführungszeichen".
2. **Zerleger:** teilt Mehrfach-Statements an `;` (nicht in Strings/Kommentaren).
3. **Umschreiber:** wendet je Statement Regeln an (6.2). Reihenfolge: Statement-Klasse bestimmen (DDL-Modell / Spezial / normal).
4. **Ausführung** über sql.js; bei DDL siehe 6.3.
5. **Fehlerabbildung** (6.5) und **Ergebnisaufbereitung** (z. B. Spaltentypen für die Anzeige).

### 6.2 Umschreib-Regeln (Tabelle)
| MariaDB-Schreibweise (Kurs) | Aktion in SQLite |
|---|---|
| `"Text"` (doppelte Anführungszeichen = String) | in `'Text'` umwandeln (innere `'` verdoppeln) |
| Backticks `` `name` `` | unverändert (SQLite versteht sie) |
| `# Kommentar` | → `-- Kommentar` |
| `INT(11)`, `INT(9)`, `TINYINT(1)`, `BIGINT(20)` | Klammer entfernen (nur in DDL) |
| `FLOAT(7,2)`, `DECIMAL(10,4)` | Typ merken (Schema-Modell), SQLite-Typ `REAL`/`NUMERIC` |
| `AUTO_INCREMENT` | `INTEGER PRIMARY KEY AUTOINCREMENT` (siehe 6.3) |
| `ENGINE=…`, `DEFAULT CHARSET=…`, `COLLATE=…`, `COMMENT '…'` | entfernen |
| `CREATE/DROP DATABASE`, `USE x` | **kein Effekt**; Statusmeldung „Im Browser-Labor gibt es eine Datenbank pro Übung" und Namen für `DATABASE()` merken |
| `INSERT … VALUES (DEFAULT, …)` | `DEFAULT` → `NULL` für AUTO_INCREMENT-Spalten (Spalte aus Schema-Modell) |
| `TRUNCATE [TABLE] t` | `DELETE FROM t;` + Zähler zurücksetzen (`sqlite_sequence`) |
| `RENAME TABLE a TO b` | `ALTER TABLE a RENAME TO b` (und Schema-Modell nachführen) |
| `a XOR b` | `((a) <> (b))` bei Wahrheitswerten (korrekt für 0/1-Ausdrücke) |
| `= ANY (subselect)` | `IN (subselect)` |
| `CAST(x AS UNSIGNED)` / `CONVERT(x, UNSIGNED)` | `CAST(x AS INTEGER)` (Negativ-Fall dokumentiert) |
| Division `/` | `a / b` → `a * 1.0 / b` (MariaDB liefert Dezimalwert, SQLite würde bei Ganzzahlen abschneiden); `DIV` → `/` mit Ganzzahlen |
| `LIMIT a, b` | unverändert (gleiche Bedeutung) |
| `IFNULL`, `COALESCE`, `IS NULL`, `LIKE`, `BETWEEN`, `IN` | unverändert |
| `FULL OUTER JOIN` | unverändert **+ Hinweis** „MariaDB kann das nicht, nimm `UNION`" |
| `CREATE OR REPLACE VIEW v AS …` | `DROP VIEW IF EXISTS v; CREATE VIEW v AS …` |
| `SHOW TABLES`, `SHOW DATABASES`, `DESCRIBE t`/`SHOW COLUMNS FROM t`, `SHOW CREATE TABLE t` | aus Schema-Modell erzeugt (Ausgabe wie MariaDB) |
| `SELECT DATABASE()`, `USER()`, `VERSION()` | feste Werte: Name der Übung, `root@localhost`, `10.4.32-MariaDB (simuliert)` |
| `SET sql_mode = …`, `SET FOREIGN_KEY_CHECKS = 0/1` | Strict-Modus bzw. `PRAGMA foreign_keys` umschalten (nur im Labor) |
| `CREATE USER`, `GRANT`, `REVOKE`, `DROP USER`, `SHOW GRANTS` | im SQL-Labor: Meldung „Das übst du im Rechte-Simulator" (F-18) |
| Funktionen (eigene Implementierung, `db.create_function`) | `NOW, CURDATE, CURTIME, YEAR, MONTH, DAY, DAYOFWEEK, DATE_FORMAT, DATEDIFF, CONCAT, CONCAT_WS, LEFT, RIGHT, LOCATE, REPLACE(ok), UPPER/LOWER(ok), LENGTH (Bytes), CHAR_LENGTH, CEIL, CEILING, FLOOR (falls im Build fehlt), ROUND(x,d), TRUNCATE(x,d), MOD, POW, SQRT, IF(c,a,b), IFNULL, DATABASE, USER, VERSION` (genaue Liste wird in Phase 3 gegen den sql.js-Build abgeglichen) |

### 6.3 DDL über ein **Schema-Modell**
SQLite kann `ADD PRIMARY KEY`, `ADD/DROP FOREIGN KEY`, `MODIFY`, `CHANGE` nicht. Lösung:
- Die Kompatibilitätsschicht hält ein **Schema-Modell** (JavaScript-Objekt, Wahrheit über die MariaDB-Sicht): je Tabelle Spalten (`name`, `typ` roh wie angegeben, `typfamilie`, `laenge`, `skala`, `not_null`, `default`, `auto_increment`), Primärschlüssel (Liste), Fremdschlüssel (`name`, Spalten, Zieltabelle, Zielspalten, `on_delete`, `on_update`), Indizes (nur Anzeige).
- Ein **eigener Mini-Parser** versteht nur diese Befehle (Kursumfang): `CREATE TABLE` (Spaltendefinitionen, `PRIMARY KEY (…)`, `FOREIGN KEY (…) REFERENCES … [ON DELETE …] [ON UPDATE …]`, `CONSTRAINT name`, `UNIQUE`, `NOT NULL`, `NULL`, `DEFAULT`, `AUTO_INCREMENT`), `ALTER TABLE` mit `ADD [COLUMN]`, `DROP [COLUMN]`, `ADD PRIMARY KEY`, `ADD [CONSTRAINT n] FOREIGN KEY`, `DROP FOREIGN KEY n`, `DROP PRIMARY KEY`, `MODIFY [COLUMN]`, `CHANGE [COLUMN]`, `RENAME [TO]`, `RENAME COLUMN a TO b`, `ADD KEY/INDEX` (wird akzeptiert, nur Anzeige), `DROP TABLE [IF EXISTS]`, `CREATE VIEW`. Alles andere → Hinweis „Das ist außerhalb des Kursumfangs und wird im Browser-Labor nicht unterstützt" (kein Absturz).
- **Jede Schema-Änderung** → Modell anpassen → betroffene Tabelle in SQLite **neu aufbauen**: `PRAGMA foreign_keys=OFF` → neue Tabelle `t__neu` mit Spalten/Constraints aus Modell → Daten kopieren (Spaltenzuordnung bei `CHANGE`) → alte löschen → umbenennen → `PRAGMA foreign_key_check` (Verstöße = Fehler wie MariaDB 1215/1452, Änderung zurückrollen) → `PRAGMA foreign_keys=ON`. In einer **Transaktion**.
- **Constraint-Namen** wie in MariaDB: automatisch `<tabelle>_ibfk_<n>` (n zählt je Tabelle hoch), bei Umbenennung der Tabelle mitumbenennen (Schule-Folie zeigt genau das), damit `SHOW CREATE TABLE` und `DROP FOREIGN KEY produkt_ibfk_1` wie im Unterricht funktionieren.
- **Typabbildung:** `typfamilie` → SQLite-Typ: `ganzzahl`→`INTEGER`, `dezimal`/`float`→`REAL` (DECIMAL optional `NUMERIC`), `text`→`TEXT COLLATE NOCASE`, `datum`/`zeit`→`TEXT`.
- **Spalten mit `AUTO_INCREMENT`:** `INTEGER PRIMARY KEY AUTOINCREMENT` (nur zulässig, wenn die Spalte einzelner PK ist; sonst MariaDB-Fehler 1075 nachahmen).
- **Fremdschlüssel in SQLite:** immer `PRAGMA foreign_keys = ON` nach dem Öffnen jeder Datenbank.

### 6.4 „Strict Mode"-Nachbau (B1)
Standard: **an** (wie `STRICT_TRANS_TABLES`). Aus dem Schema-Modell werden **benannte CHECK-Constraints** erzeugt:
- `VARCHAR(n)`/`CHAR(n)`: `CHECK(length(col) <= n)` → Fehler abgebildet auf MariaDB 1406 „Data too long for column 'col' at row 1".
- Ganzzahl-/Dezimalspalten: `CHECK(col IS NULL OR typeof(col) IN ('integer','real'))` → MariaDB 1366 „Incorrect integer value: 'abc' for column 'col' at row 1".
- Datum: `CHECK(col IS NULL OR date(col) = col)` → MariaDB 1292 „Incorrect date value".
- `NOT NULL` ohne Default beim INSERT ohne Wert → 1364 „Field 'x' doesn't have a default value"; explizites `NULL` → 1048 „Column 'x' cannot be null".
Im Labor schaltbar (`SET sql_mode=''`, nur Demo in Thema B1): ohne Strict Mode **werden** zu lange Texte gekürzt und ungültige Zahlen zu 0 (per Trigger-Nachbau), mit Warnhinweis. *Der Nachbau deckt nur diese Fälle ab* (Offene Frage 4 in `09`).

### 6.5 Fehlerabbildung
SQLite-Fehlertext → Eintrag im Fehlerkatalog (`muster`). Das Ergebnis enthält `roh` (SQLite-Text), `mariadb` (nachgebauter MariaDB-Text mit Fehlernummer) und `erklaerung`. Beispiele: `FOREIGN KEY constraint failed` → je nach Statement-Art `1451` (Löschen/Ändern mit abhängigen Kindern) oder `1452` (Einfügen ohne Eltern); `UNIQUE constraint failed` → `1062 Duplicate entry '…' for key 'PRIMARY'`; `NOT NULL constraint failed: t.c` → `1048`; `no such table` → `1146 Table 'db.t' doesn't exist`; `ambiguous column name` → `1052`; `near "x": syntax error` → `1064` mit Hinweis auf die Position.

### 6.6 Grenzen (bewusst)
Kein vollständiger MariaDB-Nachbau: keine gespeicherten Prozeduren/Trigger/Events, keine Zeitzonen, keine Volltextsuche, kein `ONLY_FULL_GROUP_BY`-Modus, keine echten Collations (nur `NOCASE` für ASCII; `ä=a`-Gleichheit von `utf8_general_ci` wird **nicht** nachgebaut), keine Transaktions-Isolation. Jede Grenze steht als Hinweis im Thema **oder** im Fehlerkatalog („Das kann das Browser-Labor nicht").

## 7. Fortschritt: Speicherung und neue Themen

### 7.1 Wo und wie
- Schlüssel `sqllp.v1.fortschritt` in `localStorage` (ein JSON-Dokument, Größe typisch < 100 KB).
- Zugriff nur über `site/js/speicher.js`:
  - **Jeder Zugriff in `try/catch`.** Fehler (`SecurityError`, Speicher voll, privates Fenster, blockiert) → Wechsel auf einen **Arbeitsspeicher-Fallback** und ein sichtbares Banner „Dein Fortschritt kann in diesem Browser nicht gespeichert werden. Exportiere ihn unter ‚Mein Stand‘."
  - Schreiben gebündelt (500 ms Verzögerung), plus beim `visibilitychange`/`pagehide` sofort.
  - `storage`-Ereignis: Wird in einem anderen Tab geändert, neu laden und zusammenführen (jüngster Zeitstempel je Eintrag gewinnt).
  - Defekte/unlesbare Daten: nicht löschen, sondern unter `sqllp.v1.fortschritt.defekt.<zeit>` sichern und mit leerem Stand starten; Nutzer informieren.

### 7.2 Format
```json
{
  "version": 1,
  "geaendert": "2026-10-14T09:12:00Z",
  "einstellungen": { "modus": "auto", "mariadb_hinweise": true, "neue_karten_pro_tag": 10 },
  "themen": { "c07-group-by": { "besucht": "2026-10-14T09:00:00Z" } },
  "uebungen": {
    "c07-u03": { "status": "geloest", "versuche": 3, "tipps": 1, "zuletzt": "2026-10-14T09:10:00Z", "v": 1 }
  },
  "quiz": { "c07-group-by": [ { "zeit": "2026-10-14T09:11:00Z", "punkte": 6, "max": 8, "falsch": ["c07-q02"] } ] },
  "karten": { "c07-k01": { "box": 2, "faellig": "2026-10-17", "richtig": 3, "falsch": 1, "v": 1 } },
  "pruefungen": [ { "id": "pruefung-kurz-abfragen", "start": "2026-10-14T08:00:00Z", "ende": "2026-10-14T08:19:00Z", "punkte": 14, "max": 20, "themen": { "c": [8, 12] } } ],
  "laufende_pruefung": null
}
```
`status`: `offen` | `geloest` | `geloest-mit-tipp` | `musterloesung-gesehen`.

### 7.3 Neue Themen kommen dazu
- Fortschritt hängt **nur an IDs**, nie an Positionen. Neue Themen/Übungen/Karten fehlen im Fortschritt = „offen/neu". Reihenfolgenänderung ist harmlos.
- **Überarbeitete Inhalte:** Steigt `version` einer Übung/Karte **und** ist `"loesung_geaendert": true` gesetzt, wird der Status in der Ansicht als „gelöst (frühere Version)" angezeigt und die Übung zur Wiederholung angeboten; bei Karten geht die Karte zurück auf Box 1.
- **Umbenannte IDs** (Ausnahme!): Eintrag in `inhalte/id-umbenennungen.json` (`{ "alt": "c07-u03", "neu": "c07-u04" }`); `speicher.js` migriert beim Laden. `pruefe_inhalte.mjs` meldet jede ID, die zuvor veröffentlicht war und nun fehlt (Vergleich mit `docs/daten/index.json` aus dem letzten Build), wenn sie nicht in der Umbenennungsliste steht.
- **Gelöschte Themen:** Fortschritt bleibt im Speicher, zählt aber nicht mehr (nur „verwaist"; Hinweis in „Mein Stand" mit Knopf „Aufräumen").
- **Formatänderung der Fortschrittsdatei:** `version` hochzählen und in `speicher.js` eine Funktion `migriere_von_1_nach_2` ergänzen. Alte Exportdateien werden beim Import migriert.

## 8. Anzeige von ER-Diagrammen

**Entscheidung: eigener SVG-Zeichner** (`site/js/bausteine/er-svg.js`, geschätzt 300–400 Zeilen), **keine Bibliothek**.
- **Warum:** Chen-Notation (Rechteck/Oval/Raute, doppelter Rahmen, unterstrichene Schlüssel, gestrichelte abgeleitete Attribute, n-stellige Beziehungen) bieten Mermaid, PlantUML und Co. nicht; Fremdbibliotheken bringen Gewicht und Datenschutzprobleme (CDN).
- **Eingabe:** ER-JSON (§4.7). **Ausgabe:** ein `<svg>` mit `viewBox`, skaliert auf die Breite (mobil: Pinch-Zoom/Doppeltipp-Zoom, `touch-action: pan-x pan-y pinch-zoom`).
- **Formen:** Entität = Rechteck (schwach: doppelter Rahmen), Attribut = Ellipse (Schlüssel: Text unterstrichen; abgeleitet: gestrichelt; zusammengesetzt: Teil-Ellipsen), Beziehung = Raute (Mehrfachlinien bei n-stellig), Kardinalität = kleines Textlabel nahe der Entität (Zahl **am Ende der Linie bei der Entität**, deren Anzahl gemeint ist, wie in der Schule; Erklärung im Thema A4).
- **Layout:** (1) Positionen aus `layout`, falls vorhanden. (2) Sonst Auto-Layout: Entitäten im Raster (max. 3 pro Zeile), Beziehungen in der Mitte zwischen den Teilnehmern, Attribute auf Kreisbahn um ihre Entität (Winkel gleichmäßig, keine Überschneidung mit Linien, einfache Kollisionsprüfung). Reicht für ≤ 6 Entitäten; größere Diagramme brauchen `layout`.
- **Farben und Linien:** nur über CSS-Variablen (hell/dunkel), `stroke-width` ≥ 1.5 für Lesbarkeit.
- **Interaktiv (für F-12):** Elemente haben `data-id`; Klick/Tippen löst Ereignisse aus (Auswahl, Markieren, Kardinalitäts-Dropdown als HTML-Overlay).
- **RDB-Schema-Ansicht** (aus `schema.sql`): Tabellenkarten (Name, Spalten mit 🔑 PK/FK-Symbol), Pfeile FK → PK; Layout: Auto in Spalten nach Abhängigkeit (Elterntabellen links).
- **Konvertierung aus Dia:** `werkzeuge/dia_zu_er.py` liest `.dia`/`.sec` (gzip-XML) und erzeugt ER-JSON **als Entwurf**: Entitäten, Attribute (Zuordnung über Verbindungs-IDs), Beziehungen, Kardinalitäten (freie Textobjekte `1/n/m` werden der Linie mit dem **nächsten Abstand** zugeordnet), Koordinaten (aus `obj_pos`) werden übernommen. **Wichtig:** Das Ergebnis ist die **Grundlage**, nicht der Inhalt: Das Diagramm wird mit **eigenen Namen und eigener Aufgabe** umgebaut (kein Übernehmen der Schul-Diagramme, siehe Urheberrecht). Beim ER-Teil des Lernmaterials dient die Dia-Datei daher nur zum **Verstehen** des Aufgabentyps.

## 9. Build und Tests

- `node werkzeuge/pruefe_inhalte.mjs` → prüft alle JSON-Dateien gegen die Schemata (Pflichtfelder, ID-Eindeutigkeit, Verweise vorhanden, keine HTML-Tags in Texten, keine zu großen Dateien) **und** führt `schema.sql`/`daten.sql` aus (läuft die Datenbank durch die Kompatibilitätsschicht?).
- `node werkzeuge/teste_loesungen.mjs` → führt **jede Musterlösung aus** und prüft: (1) kein Fehler, (2) Ergebnis nicht leer (außer erlaubt), (3) Gegenprobe-Ties, (4) Musterlösung besteht die eigene Prüfregel, (5) `muss_merkmale` werden von der Musterlösung erfüllt, (6) **Fehlerfälle** in `fehler-vorhersagen` verhalten sich wie erwartet. Dieses Skript wird in Node mit denselben Modulen wie die Seite (`kompat/`, `pruefen/`) und `sql.js` ausgeführt.
- `node werkzeuge/baue.mjs` → führt beide Prüfungen aus, kopiert `site/` + `inhalte/` nach `docs/`, erzeugt `index.json`, `spickzettel.json`, `glossar.json`, `suchindex.json`, setzt Build-Nummer/Datum in `index.html`.
- `tests/` → Unit-Tests für Tokenizer, Umschreiber, Schema-Modell, Ergebnisvergleich mit `node --test` (Node-Bordmittel).
- Vor jedem Veröffentlichen: Checkliste in `04-…`.

## 10. Seiten laden und Leistung
- Erst-Ladung: `index.html` + CSS + `app.js` (< 150 KB gesamt ohne sql.js); `sql-wasm.wasm` (~ 650 KB bis 1,2 MB je Version) wird **erst beim ersten SQL-Bedarf** geladen (Lernseiten ohne SQL laden schneller).
- Inhalte per `fetch` mit Cache-Busting über Build-Nummer (`?v=123`).
- Zielgröße `docs/` ohne Bilder < 5 MB.
- Barrierefreiheit: Bedienbarkeit per Tastatur, Fokus-Reihenfolge, ARIA-Rollen für Tabellen/Quiz, Kontrast WCAG AA, `prefers-reduced-motion`.

## 11. Aufgaben, die sich in diesem Format nicht abbilden lassen (bewusst ausgelassen)
- Freihand-ER-Zeichnen mit Bewertung nach Pixeln (ersetzt durch strukturierte Prüfung).
- Abgabe handgeschriebener Antworten („Begründen Sie schriftlich"): ersetzt durch Auswahl/Lückentext/Stichwort-Prüfung (`pruefung.art: "text"` mit `erwartete_stichwoerter`, nur als Orientierungsrückmeldung, nicht als Note).
- Aufgaben, die echte Mehrbenutzer-Konsolen brauchen (Tag 13): in F-18 simuliert.
