# 08 – Werkzeuge

Alle Hilfsskripte liegen in `werkzeuge/` (aktuell im Ordner `SQL-Kurs/werkzeuge/`, in Phase 0 werden sie in das neue Projekt kopiert). **Keine Skripte liegen im Schulmaterial.** Es wurden **keine MCP-Server** installiert oder benötigt; alles ging mit Python-Bordmitteln und vorhandenen Programmen.

**Sicherheitsregel für alle Aufrufe:** Python immer mit `-I` (isolierter Modus: lädt keinen Code aus dem Ordner der Eingabedateien), Pfade als Argumente, Eingabedateien werden nur **gelesen**.

**Vorhandene Programme auf dem Rechner (geprüft):** Python 3.12, `pdftotext` (Poppler, im MSYS-/UCRT-Pfad), `pypdfium2` und `Pillow` (Python-Pakete), Node.js. **Nicht vorhanden:** `python-docx`, `PyMuPDF`, `pdftoppm`, Word, LibreOffice.

## 1. Bereits vorhandene Werkzeuge (getestet am Material Tag 01–13)

### 1.1 `material_lesen.py`
- **Zweck:** Liest das gesamte Material und schreibt zu **jeder Datei** eine Textdatei (`<Originalpfad>.txt`) in einen Ausgabeordner. Verzeichnisstruktur bleibt erhalten.
- **Aufruf:**
  ```bash
  python -I werkzeuge/material_lesen.py <materialordner> <ausgabeordner>
  # Beispiel:
  python -I werkzeuge/material_lesen.py "material" "extrakt"
  ```
- **Wie je Typ gelesen wird:**
  | Typ | Verfahren |
  |---|---|
  | `.pdf` | `pdftotext -enc UTF-8 -layout`; Fußzeile der Schule (Adresse/Bank) wird herausgefiltert; Mehrfach-Leerzeichen gekürzt |
  | `.docx` | `zipfile` + `word/document.xml`: Absätze, Tabulatoren, Zeilenumbrüche; Tags entfernt, Entities aufgelöst |
  | `.sec` | Dateikopf prüfen: **gzip** (`1f 8b`) → entpacken → Dia-XML → lesbare Liste (Entitäten, Attribute, Beziehungen, `ER - Relationship`, Tabellen mit `(PK)/(FK)`, `Database - Reference` mit `start_point_desc/end_point_desc` = Kardinalität, freie `Standard - Text`-Objekte = Kardinalitäten/Beschriftungen, Verbindungen `verbindet <Handle> -> <Objekt>`). Sonst **Klartext** (SQL) |
  | `.txt` | Klartext |
  | `.zip.part` | Versuch, die Dateiliste zu lesen (ergab: BepInEx-Spielmod, kein Kursmaterial) |
- **Grenzen / bekannte Einschränkungen:**
  - `.docx`: **Bilder** (Tabellen-Screenshots, Schemabilder) und **Zeichenobjekte/Textfelder** erscheinen nicht im Text. Dafür `docx_bilder_extrahieren.py`. Tabellen werden zu Zeilen mit einem Wert pro Zeile „plattgedrückt“ (Zellen nacheinander); die Struktur muss man dann aus dem Zusammenhang lesen.
  - `.pdf`: **Abbildungen und Screenshots** (z. B. gesamter Tag 13) bleiben im Text unsichtbar. Dafür `pdf_seiten_rendern.py`. Die Spaltenanordnung von Tabellen ist wegen `-layout` teils verrutscht (z. B. Datentyp-Tabelle Tag 03).
  - `.sec`-Diagramme: **Kardinalitäten** stehen als **freie Textobjekte** (`m`, `n`, `1`); die Zuordnung zur Linie ergibt sich über die Position. Das Skript gibt sie **nur als Liste** aus. `dia_zu_er.py` (zu bauen) leistet die Zuordnung.
  - `.docx` mit Seitenzahl-/Inhaltsverzeichnis-Feldern liefert Feldcodes (`TOC \o …`) als Text; harmlos.

### 1.2 `pdf_seiten_rendern.py`
- **Zweck:** PDF-Seiten als PNG ausgeben (für Folien, die nur Bilder/Screenshots enthalten). Die PNG-Dateien werden dann **angesehen** (Bild lesen).
- **Aufruf:**
  ```bash
  python -I werkzeuge/pdf_seiten_rendern.py <pdf> <ausgabeordner> [skalierung=1.2] [von-bis]
  # Beispiel (Tag 13, Seiten 5–12 in Bildschirmgröße):
  python -I werkzeuge/pdf_seiten_rendern.py "material/Tag 13 - …/h_db1_03_03_01.pdf" extrakt/seiten13 1.0 5-12
  ```
- **Benutzt:** `pypdfium2`. Ausgabe: `seite_01.png` …
- **Einsatz in dieser Sitzung:** Tag-13-Folien (Seiten 9 und 11 angesehen: `CREATE USER`, `GRANT SELECT ON *.* TO …`, `SELECT user, Insert_priv …`).

### 1.3 `docx_bilder_extrahieren.py`
- **Zweck:** Zieht aus `.docx`-Dateien **nur die Bilder, die im Dokumenttext vorkommen** (keine Logos aus Kopf-/Fußzeile), in einen Ausgabeordner (`<pfad der docx>/01.png`, `02.png` …). Windows-Metafiles (`.emf/.wmf`) und `.svg` werden übersprungen.
- **Aufruf:**
  ```bash
  python -I werkzeuge/docx_bilder_extrahieren.py <materialordner> <ausgabeordner>
  ```
- **Ergebnis am Material:** **78 Bilder** aus 28 Dokumenten (Tabellen-Screenshots aus einem Datenbank-Programm, ER-/Schemabilder, Formular-Scan „Verkaufsbeleg“, Tabellen mit Aufgabendaten).
- **Grenze:** `.emf`-Grafiken (Windows-Vektorformat) werden nicht ausgegeben; in diesem Material waren das nur Vorlagen-Grafiken im Kopfbereich.

## 2. In Phase 1 gebaute Werkzeuge (`dateityp_pruefen.py`, `dia_zu_er.py`, `pptx_lesen.py`, `pruefe_urheberrecht.py` sind vorhanden und getestet, außer `pptx_lesen.py`: kein Testmaterial; Node-Werkzeuge folgen in Phase 7)

| Werkzeug | Zweck | Aufruf (geplant) | Bemerkung |
|---|---|---|---|
| `dateityp_pruefen.py` | Dateikopf (Magic Bytes) lesen, ZIP-Inhalte auflisten, Einschätzung „Kursmaterial? ja/nein/unklar“ (z. B. viele `.dll` = Software) | `python -I werkzeuge/dateityp_pruefen.py <datei>` | Gibt Klartext-Ergebnis zurück, damit der Befehl `/neues-thema` es melden kann |
| `pptx_lesen.py` | Folientext, Notizen, eingebettete Bilder aus `.pptx` | `python -I werkzeuge/pptx_lesen.py <datei> <ausgabeordner>` | Nur `zipfile` + XML (`ppt/slides/slideN.xml`, `a:t`), keine Zusatzpakete; Reihenfolge nach `presentation.xml`. (In diesem Material **kam keine .pptx vor**, die Funktion wird für künftiges Material gebraucht.) |
| `xlsx_lesen.py` (optional) | Tabellenblätter als Text | wie oben | Nur bauen, falls je eine `.xlsx` auftaucht |
| `dia_zu_er.py` | Dia-Diagramm (gzip-XML) → **Entwurf** im ER-Format von `03` §4.7 | `python -I werkzeuge/dia_zu_er.py <datei> <ausgabeordner>` | Ordnet freie Texte `1/n/m` der **nächstgelegenen Linie** zu (Koordinaten `obj_pos`, `conn_endpoints`), erkennt Entität/Attribut/Beziehung/Tabelle/Referenz. Schreibt zusätzlich eine Textbeschreibung („Buch –[wurde geschrieben von]– Person; Kardinalität …“). **Ergebnis immer von Hand prüfen** |
| `pruefe_urheberrecht.py` | Pre-Commit/Push-Prüfung | `python -I werkzeuge/pruefe_urheberrecht.py --staged` oder `--material material --inhalte inhalte --docs docs` | Regeln in `06` §3 |
| `pruefe_inhalte.mjs` | Schema-Prüfung aller JSON-Inhalte | `node werkzeuge/pruefe_inhalte.mjs` | `03` §9 |
| `teste_loesungen.mjs` | Führt alle Musterlösungen aus | `node werkzeuge/teste_loesungen.mjs [--thema <id>]` | `03` §9 |
| `baue.mjs` | Baut `docs/` | `node werkzeuge/baue.mjs` | `03` §9 |
| `config.json` | Pfade (`materialpfad`, `extraktpfad`) | – | Standard `material/`, `extrakt/` |

**Zuordnung Dateityp → Werkzeug** (vollständige Tabelle für den Befehl `/neues-thema`): `04-neues-thema-hinzufuegen.md` §3.

## 3. Ergebnisse der Dateiprüfung (diese Sitzung)

| Beobachtung | Ergebnis |
|---|---|
| Endung `.sec` (68 Dateien) | **Umbenannte Endung**, kein eigenes Format. 23 Dateien gzip-komprimiertes Dia-XML (ER-Modelle/RDB-Schemata), 45 Dateien Klartext-SQL (UTF-8, meist CRLF) |
| Ordner `Tag 14` | Beim Abschluss der Sitzung vorhanden, aber **leer** (noch kein Material) |
| `.dia`, `.pptx`, `.sql` | Kommen **nicht** vor (Inhalte stecken in `.sec`/`.pdf`/`.docx`/`.txt`) |
| Datei `jF6H6Imp.zip.part` (Tag 01, 684 KB) | Unvollständiges ZIP einer Spielmod-Software (BepInEx/Harmony/Mono.Cecil). **Nicht kursrelevant**, sollte aus dem Ordner gelöscht werden (**nicht** automatisch gelöscht) |
| `desktop.ini` im Hauptordner | Windows-Systemdatei, irrelevant |
| Doppelte Dateien | Der Ordner „Tag 01“ enthält Kopien (identische Prüfsummen) der PDFs von Tag 02, 03, 04, 06, 07, 08, 09, 11, 12, 13 sowie `h_db1_01_01_01-1.pdf` und `-2.pdf` (identisch zu `h_db1_01_01_01.pdf`) und `h_db1_02_01_01-1.pdf`. Ebenfalls doppelt: `DB1_V11_Woche3_Tag2_A2sql.sec` (Tag 11 = Tag 12), `testtabelleroundabsceilfloorsql.sec` (Tag 07 = Tag 08), `LV_FPA1(c)sql.sec` = `LV_FPA2(1-5)sql.sec` (Tag 11) |

## 4. Reihenfolge, wenn eine Datei nicht lesbar ist (Regel)
1. **Eigene Werkzeuge** (Python, vorhandene Kommandozeilentools).
2. **Passenden, seriösen MCP-Server suchen.** Dem Nutzer **Name, Quelle, Funktion** zeigen; **erst nach dessen OK installieren.**
3. **Kleiner eigener Konverter/MCP-Server**, vorher in 2–3 Sätzen erklären, warum.
Bisher war **Schritt 1 ausreichend** (nichts installiert).
