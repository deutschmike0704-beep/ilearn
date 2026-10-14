# 04 – Neues Thema hinzufügen (besonders wichtig)

Es kommt laufend neues Schulmaterial (Tag 14, 15, …). Der Ablauf muss für Anfänger einfach sein: **Dateien ablegen → einen Befehl tippen → Vorschau ansehen → freigeben.** Es muss kein Code angefasst werden.

## 1. Der Ablauf in vier Schritten (Sicht des Lernenden)

1. **Ablegen:** Den neuen Tagesordner genau wie bisher in `material/` kopieren, z. B. `material/Tag 14 - Transaktionen/` (mit Unterordner `Aufgaben`). `material/` ist per `.gitignore` ausgeschlossen, hier passiert nichts Öffentliches.
2. **Befehl:** In Claude Code im Projektordner eingeben: `/neues-thema Tag 14` (oder nur `/neues-thema` – dann nimmt er den neuesten, noch nicht verarbeiteten Ordner).
3. **Plan bestätigen:** Der Befehl zeigt eine kurze Übersicht („Ich habe 12 Dateien gelesen, daraus würden 2 Themen entstehen: …“) und fragt **einmal** nach „Passt das?“. Danach arbeitet er selbstständig.
4. **Vorschau + Freigabe:** Er baut die Seite lokal, nennt die Adresse zum Ansehen (`http://localhost:8080`) und eine Checkliste. Erst nach einem ausdrücklichen **„veröffentlichen“** (Befehl `/veroeffentlichen`) wird committet und gepusht.

## 2. Wo was liegt

| Ort | Inhalt | Im Repo? |
|---|---|---|
| `material/Tag NN - …/` | Original-Schulmaterial | **Nein** (`.gitignore`) |
| `extrakt/Tag NN/` | vom Werkzeug erzeugte Textauszüge + `_analyse.md` | **Nein** (`.gitignore`) |
| `inhalte/themen/…` | die neuen, **eigenen** Themendateien | Ja |
| `inhalte/quellen-register.json` | Liste „welcher Schul-Tag wurde verarbeitet“ (nur Tagnummer, Titel, Datum, erzeugte Themen-IDs, **kein Inhalt**) | Ja |

`quellen-register.json`:
```json
{ "version": 1, "eintraege": [
  { "tag": 7, "titel": "SQL-Operatoren, Aggregatfunktionen", "verarbeitet": "2026-11-02", "themen": ["c04-operatoren", "c06-aggregatfunktionen", "c07-group-by"] }
] }
```

## 3. Welches Werkzeug für welchen Dateityp

Alle Werkzeuge liegen in `werkzeuge/` (Beschreibung und Aufrufe: `08-werkzeuge.md`). Status: **vorhanden** = in dieser Planungssitzung bereits geschrieben und getestet; **zu bauen** = Phase 1 in `07-…`.

| Dateityp | Werkzeug | Was es tut | Status |
|---|---|---|---|
| `.pdf` (Folien/Skripte) | `material_lesen.py` | Text mit `pdftotext` (UTF-8), Fußzeilen der Schule entfernt | vorhanden |
| `.pdf` mit Bildseiten (wenig Text, Screenshots) | `pdf_seiten_rendern.py` | rendert Seiten als PNG, die dann **angesehen** werden (Claude liest Bilder) | vorhanden |
| `.docx` (Aufgaben, Lösungen) | `material_lesen.py` | Text aus dem Dokument-XML (ohne Zusatzpakete) | vorhanden |
| `.docx` mit Bildern (Tabellen/Schemata als Screenshot) | `docx_bilder_extrahieren.py` | zieht nur die Bilder im Text heraus (keine Logos), Bilder werden angesehen | vorhanden |
| `.sec` (gzip) = Dia-Diagramm | `material_lesen.py` (Textauszug) und `dia_zu_er.py` (Entwurf als ER-JSON) | entpackt gzip, liest Entitäten, Attribute, Beziehungen, Kardinalitäten (freie Textobjekte `1/n/m`), Tabellen mit PK/FK, Referenzen | Textauszug vorhanden, `dia_zu_er.py` zu bauen |
| `.sec` (Klartext) = SQL | `material_lesen.py` | liest als Text; Erkennung „gzip oder Text“ am Dateikopf | vorhanden |
| `.dia` (echt) | wie `.sec` (gzip) | gleiche Funktion | vorhanden (gleicher Code) |
| `.sql`, `.txt` | `material_lesen.py` | Klartext lesen | vorhanden |
| `.pptx`/`.potx` | `pptx_lesen.py` | liest Folientexte, Notizen und Bilder aus dem Dateiinneren (`zipfile` + XML, ohne Zusatzpakete) | zu bauen |
| `.xlsx` | `xlsx_lesen.py` | Tabellenblätter als Text (Zellwerte) | zu bauen (nur falls vorkommt) |
| `.csv`, `.json`, `.md` | direkt lesen | – | – |
| Bilder `.png/.jpg` | direkt ansehen | – | – |
| `.zip`, `.part`, unbekannt | `dateityp_pruefen.py` | liest Dateikopf (Magic Bytes), listet ZIP-Inhalt, bewertet „gehört zum Kurs?“ | zu bauen (einfach) |
| Video/Audio/Binär | – | **nicht lesbar** → wird dem Nutzer gemeldet, nicht geraten | – |

Reihenfolge bei Problemen (wie in der Aufgabenstellung festgelegt): **1.** eigenes Werkzeug/Python-Skript, **2.** passenden, seriösen MCP-Server suchen (Name, Quelle, Funktion zeigen, erst nach OK installieren), **3.** nur danach ein kleiner eigener Konverter (mit 2–3 Sätzen Begründung vorher). Bisher war nichts davon nötig.

## 4. Vollständiger Inhalt des Befehls

Datei anlegen: `.claude/commands/neues-thema.md`. Inhalt (zwischen den Linien, unverändert kopieren):

````markdown
---
description: Liest neues Schulmaterial aus material/ und erzeugt daraus eigene Lerninhalte im festen Schema
argument-hint: "[Tag NN | Ordnername]  (leer = neuester unverarbeiteter Ordner)"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash(python:*), Bash(python3:*), Bash(node:*), Bash(git status:*), Bash(git ls-files:*), Bash(git check-ignore:*)
---

# /neues-thema – neues Schulmaterial in Lerninhalte verwandeln

Du arbeitest für einen Anfänger in der Ausbildung zum Fachinformatiker (Anwendungsentwicklung). Er lernt SQL mit MariaDB. Das Tool läuft im Browser mit sql.js (SQLite). **Sprich mit ihm in einfachem Deutsch**, erkläre Fachwörter beim ersten Mal kurz. Er soll nie Code anfassen müssen.

Lies zuerst `bauplan/00-ueberblick.md`, `bauplan/01-lernpfad.md`, `bauplan/03-architektur.md` (Schema, Prüfregeln, Kompatibilitätsschicht) und `bauplan/09-offene-fragen.md`. Das sind die verbindlichen Regeln.

## 0. Unverrückbare Regeln (Urheberrecht)
- Das Schulmaterial (`material/`, `extrakt/`) gehört der Schule. **Nichts davon darf in `inhalte/`, `site/`, `docs/`, README oder Commit-Nachrichten stehen**: keine Sätze, keine Aufgabenstellungen, keine Lösungen, keine Bilder, keine identischen Tabellendaten, keine Dateinamen des Materials in Inhalten.
- Alle Erklärungen, Aufgaben, Quizfragen und Beispieldaten **neu schreiben**: eigene Wörter, eigene Alltagsvergleiche, **eigene erfundene Datenbanken** (andere Tabellennamen, andere Werte, andere Szenarien als im Material; ähnliche Lernidee ist erlaubt).
- Nur beschreiben, **was behandelt wird**; Gedanken des Materials in eigene Aufgaben übersetzen.
- Was du zum Verständnis ergänzt und was **nicht** im Schulmaterial steht, kennzeichne als `zusatzwissen`.
- Stoppe und frage nach, wenn du unsicher bist, ob etwas zu nah am Original ist.
- Führe nie `git add`, `git commit` oder `git push` aus. (Das macht nur `/veroeffentlichen` auf ausdrücklichen Wunsch.)

## 1. Vorprüfung
1. `git check-ignore -q material extrakt` muss Erfolg melden. Sonst **abbrechen** und sagen: „`material/` ist nicht in `.gitignore` – bitte erst beheben (siehe `bauplan/06-…`).“
2. `git ls-files material extrakt` muss leer sein. Sonst abbrechen und melden.
3. Eingabe bestimmen: `$ARGUMENTS`. Leer → neuesten Ordner in `material/` nehmen, dessen Tagnummer nicht in `inhalte/quellen-register.json` steht. Gibt es keinen → freundlich melden und enden.
4. Zielordner `extrakt/<Ordnername>/` anlegen (falls nicht vorhanden).

## 2. Bestandsaufnahme
1. Alle Dateien im Ordner auflisten und nach Typ zählen (Endung **und** Dateikopf: `.sec` kann gzip-Diagramm oder Text sein).
2. Zeige dem Nutzer eine kleine Tabelle: Typ | Anzahl | Werkzeug. Nutze die Zuordnung aus `bauplan/04-neues-thema-hinzufuegen.md`, Abschnitt 3.
3. **Unbekannte oder unlesbare Dateien:** `python -I werkzeuge/dateityp_pruefen.py <datei>` ausführen und das Ergebnis dem Nutzer nennen („Das ist eine ZIP-Datei mit Spiel-Mod-Dateien, gehört vermutlich nicht zum Kurs“). **Warte nicht, wenn die Datei offensichtlich nicht zum Kurs gehört**, melde sie im Abschlussbericht. Bei unklaren Fällen frage genau einmal nach. Wenn kein Werkzeug passt, gehe vor wie in Abschnitt 3 des Bauplans beschrieben (erst eigenes Skript, dann seriöser MCP-Server mit Vorstellung und OK, zuletzt kleiner eigener Konverter mit 2–3 Sätzen Begründung).

## 3. Material lesen (alles, vollständig)
1. `python -I werkzeuge/material_lesen.py "material/<Ordner>" "extrakt/<Ordner>"` (Text aller Dateien).
2. `python -I werkzeuge/docx_bilder_extrahieren.py "material/<Ordner>" "extrakt/<Ordner>/bilder"` und **jede extrahierte Datei ansehen** (Tabellen-Screenshots, Schemabilder, Formulare enthalten oft die eigentlichen Aufgabendaten).
3. Für PDFs: Seiten mit auffällig wenig Text (< 150 Zeichen) mit `python -I werkzeuge/pdf_seiten_rendern.py <pdf> extrakt/<Ordner>/seiten 1.0 <von>-<bis>` rendern und ansehen (Screenshot-Folien).
4. Für Dia-Diagramme: `python -I werkzeuge/dia_zu_er.py <datei> extrakt/<Ordner>/er` und das Ergebnis mit dem Textauszug vergleichen.
5. Lies **alles** wirklich durch. Notiere, welche Dateien du **nicht vollständig** lesen konntest und warum.

## 4. Analyse schreiben (nur für dich, privat)
Schreibe `extrakt/<Ordner>/_analyse.md` mit:
- **Themen** des Tages (in der Reihenfolge des Materials) und welche **Fachbegriffe** neu sind.
- **Aufgabentypen** (z. B. Query schreiben, ER zeichnen, Fehler vorhersagen, Wahr/Falsch, Normalisieren, Rechte vergeben) mit Beispiel-Beschreibung (kein Wortlaut).
- **Schwierigkeit** (leicht/mittel/schwer) und **typische Stolperstellen**.
- **MariaDB-spezifische Befehle**: Gib je Befehl an, ob die Kompatibilitätsschicht ihn unterstützt (`bauplan/03-…` §6). Neue Lücken → Abschnitt „Offene Punkte“.
- **Fehler oder Ungenauigkeiten im Material** (falsche Aussagen, Tippfehler in SQL, Lösung passt nicht zur Aufgabe, fehlende Daten, Widersprüche zu MariaDB-Verhalten).
- **Welche Beispieldatenbanken** im Material vorkommen und was sie lehren (Struktur beschreiben; **nicht kopieren**).

## 5. Einordnung und Plan (EINE Rückfrage an den Nutzer)
1. Lies `inhalte/module.json` und alle vorhandenen `thema.json` (Titel, Voraussetzungen).
2. Entscheide pro Teilthema: **neues Thema** oder **bestehendes Thema erweitern**. Vergib IDs im Muster `<modul><nn>-<kurzname>` (z. B. `e08-self-join`), die bisherige Reihenfolge darf sich nicht ändern. Voraussetzungen setzen.
3. Zeige in einfacher Sprache einen **Plan**: Liste der Themen (ID, Titel, Modul, Einordnung hinter welchem Thema), geplante Anzahl Übungen/Quizfragen/Karten, neue Beispieldatenbanken, Hinweise (z. B. „Das Material nennt X falsch – ich lehre es richtig und markiere es“). Frage: „Passt das so?“ Warte auf die Antwort. Bei Ja geht es ohne weitere Fragen weiter.

## 6. Inhalte erzeugen
Für **jedes** Thema im Ordner `inhalte/themen/<id>/`:
1. `thema.json` nach Schema §4.2: Lernziele („Danach kannst du …“), Voraussetzungen, Kernbegriffe, Abschnitte in der Reihenfolge **Idee mit Alltagsvergleich → Fachbegriff → Beispiel → Typischer Fehler → MariaDB-Hinweis (Verweis auf Katalog) → Zusatzwissen (falls nötig)**; Spickzettel-Einträge.
2. `uebungen.json` nach Schema §4.4: **mindestens 6 Übungen** (3 leicht, 2 mittel, 1 schwer), Aufgabentypen passend zum Thema und **im Stil der Schulaufgaben, aber mit eigener Formulierung und eigenen Daten**. Jede Übung: 3 Tipps, Musterlösung mit Erklärung, häufiger Fehler, vollständige Prüfregel (Reihenfolge, Spaltennamen, Gegenprobe, `muss_merkmale`, wo nötig).
3. `quiz.json` nach Schema §4.5: 5–8 Fragen, falsche Antworten sind **echte typische Denkfehler** (Feld `denkfehler`).
4. `karteikarten.json` nach Schema §4.6: 8–15 Karten (Begriffe, Syntax, Fehler).
5. Neue Beispieldatenbank nur, wenn nötig: `inhalte/datenbanken/<id>/` mit `datenbank.json`, `schema.sql` (MariaDB-Stil), `daten.sql`, `daten-b.sql`. Vorhandene Datenbanken **wiederverwenden**, wenn sie passen. Daten: erfunden, ≤ 300 Zeilen.
6. ER-Inhalte (aus `.dia`): neues, eigenes Diagramm in `inhalte/er/<id>.json` (Schema §4.7) mit **anderem Szenario** als im Material; die Kardinalitäts-Lernidee bleibt.
7. Eintrag in `inhalte/mariadb-unterschiede.json` für jeden Befehl, der in MariaDB anders ist als im Browser (Schema §4.10); Einträge im `fehlerkatalog.json` für neue Fehlerarten (Schema §4.9).
8. Stimmt das Material nicht mit MariaDB überein oder enthält Fehler, lehre die **richtige** Aussage und lege einen Hinweis an (`typ: "achtung"` im Thema, Titel „Achtung bei der Schul-Unterlage“, ohne Wortlaut des Materials).

## 7. Testen (Pflicht)
1. `node werkzeuge/pruefe_inhalte.mjs` → alle Schemafehler beheben.
2. `node werkzeuge/teste_loesungen.mjs` → **jede Musterlösung muss laufen und die eigene Prüfregel bestehen.** Bei Fehlern: Lösung oder Daten korrigieren und erneut testen (bis zu drei Durchläufe). Was danach noch nicht klappt, bekommt `"status": "entwurf"` im Thema **und** `"pruefstatus": "fehlgeschlagen"` an der Übung und steht im Abschlussbericht.
3. Sonderfälle: `fehler-vorhersagen`-Übungen müssen ihre erwarteten Fehler wirklich auslösen; Übungen mit unterschiedlichem MariaDB/SQLite-Verhalten bekommen `erwartet_mariadb` und werden gesondert gekennzeichnet.

## 8. In den Lernpfad einhängen
1. `inhalte/module.json` und `reihenfolge` der neuen Themen setzen, `weiter`-Verweise am **Vorgängerthema** ergänzen, `voraussetzungen` prüfen.
2. `inhalte/quellen-register.json` um den Tag ergänzen.
3. **Doppelungen** mit bestehenden Karteikarten/Begriffen vermeiden (gleiche `begriff`-Einträge zusammenlegen, nicht doppelt).

## 9. Bauen und Vorschau
1. `node werkzeuge/baue.mjs` (führt die Prüfungen nochmal aus).
2. Starte einen lokalen Server im Hintergrund: `python -m http.server 8080 --directory docs`. Nenne die Adresse `http://localhost:8080/#/thema/<erste-neue-id>`.

## 10. Urheberrecht-Prüfung (Pflicht)
1. `python -I werkzeuge/pruefe_urheberrecht.py --material material --inhalte inhalte --docs docs` ausführen (Ähnlichkeit: 8-Wort-Folgen; verbotene Dateitypen; Dateinamen des Materials in Inhalten). Jeder Treffer muss **umformuliert** werden. Danach erneut prüfen, bis keine Treffer bleiben.
2. Prüfe händisch stichprobenartig 3 Übungen: Sind Szenario und Daten wirklich anders als im Material?

## 11. Abschlussbericht (in einfachem Deutsch, kurz)
- Was wurde angelegt (Themen, Übungen, Quizfragen, Karten, Datenbanken, ER-Diagramme).
- Was ist Zusatzwissen, was kommt aus dem Material.
- Welche Dateien ließen sich **nicht oder nicht vollständig** lesen.
- **Fehler im Material**, die du gefunden hast.
- Was ich (Claude) nicht sicher entscheiden konnte.
- Die **Checkliste** (Abschnitt 5 von `bauplan/04-…`) mit Häkchen.
- Letzter Satz: „Schau dir die Vorschau an. Wenn alles passt, schreib `/veroeffentlichen`.“
````

## 5. Veröffentlichungs-Checkliste (vor jedem Push)

Der Befehl hakt sie im Abschlussbericht ab. `/veroeffentlichen` prüft sie **erneut**.

**Urheberrecht**
- [ ] `git status` zeigt **keine** Dateien aus `material/` oder `extrakt/`.
- [ ] `git ls-files | grep -E "\.(pdf|docx|pptx|sec|dia|zip|part)$"` liefert **nichts**.
- [ ] `werkzeuge/pruefe_urheberrecht.py` meldet **0 Treffer**.
- [ ] Stichprobe: 3 Übungen haben eigene Szenarien und eigene Daten.
- [ ] In `inhalte/` und `docs/` kommen keine Schul-Dateinamen, keine Firmenlogos, keine Bilder aus dem Material vor.

**Inhalt**
- [ ] `pruefe_inhalte.mjs` ohne Fehler.
- [ ] `teste_loesungen.mjs`: **alle Musterlösungen bestehen** (oder Thema ist `entwurf` und wird **nicht** im Lernpfad gezeigt).
- [ ] Jedes neue Thema hat Lernziele, ≥ 6 Übungen, Quiz, Karten.
- [ ] `zusatzwissen` ist gekennzeichnet.
- [ ] MariaDB-Unterschiede sind eingetragen, soweit der neue Stoff welche hat.
- [ ] Fehler im Schulmaterial sind **richtiggestellt** und im Abschlussbericht gemeldet.

**Technik**
- [ ] `baue.mjs` fehlerfrei, `docs/` neu erzeugt.
- [ ] Vorschau lokal angeschaut: neues Thema erreichbar, eine Übung gelöst, ein Quiz gemacht, Handy-Breite geprüft (Browser-Entwicklertools, 390 px).
- [ ] Alter Fortschritt (Export aus der vorigen Version) lässt sich importieren; keine verwaisten Einträge außer erwartet.
- [ ] Hell/Dunkel beide angesehen.

**Recht/Sonstiges**
- [ ] Impressum/Kontakt-Hinweis vorhanden (einmalig, siehe `06`).
- [ ] Commit-Nachricht auf Deutsch, verständlich (siehe `06`).

## 6. Zweiter Befehl: `/veroeffentlichen`

Kleiner Befehl `.claude/commands/veroeffentlichen.md`, Inhalt in Stichpunkten (Ausformulierung analog zu oben):
1. Checkliste Abschnitt 5 (Urheberrecht + Technik) **selbst erneut** ausführen; bei einem Fehler abbrechen.
2. `git status` zeigen, `git diff --stat` zusammenfassen („12 Dateien geändert, nur inhalte/ und docs/“).
3. **Nachfragen** („Soll ich das committen und veröffentlichen?“) – ohne Ja kein Commit.
4. `git add inhalte docs site werkzeuge bauplan README.md` (niemals `git add -A`), `git commit` mit deutscher Nachricht (Stil in `06`), `git push`.
5. Prüfen, dass die Pages-Seite aktualisiert wird (`gh run list`/`gh api repos/…/pages/builds/latest`), Link nennen.

## 7. Was ein Anfänger tun muss, wenn etwas schiefgeht

| Problem | Was tun |
|---|---|
| „`material/` ist nicht in `.gitignore`“ | Befehl nicht fortsetzen; die `.gitignore` aus `06-…` kopieren lassen (Claude kann das). |
| Datei nicht lesbar | Der Befehl nennt Datei und Grund. Antworten: „überspringen“ oder die Datei in einem anderen Format (PDF) nochmal ablegen. |
| Musterlösung fehlgeschlagen | Das Thema bleibt `entwurf`, erscheint nicht im Lernpfad; mit „Bitte repariere die fehlgeschlagenen Übungen in <Thema>“ weiterarbeiten. |
| Seite zeigt altes Thema | Browser-Cache leeren oder Seite mit `Strg+F5` neu laden (Build-Nummer prüfen). |
