# 07 – Umsetzungsreihenfolge

Jede Phase ist so klein, dass sie **in einer Claude-Code-Sitzung** fertig wird (Richtwert: 1–3 Stunden Arbeit). Jede hat ein klares **„fertig, wenn …“**. Reihenfolge so, dass nach **Phase 9** schon eine **nutzbare erste Version (MVP)** existiert und nach **Phase 12** veröffentlicht werden kann.

Vor jeder Phase: `bauplan/` lesen (insbesondere die genannten Dateien). Nach jeder Phase: Commit (siehe `06`).

---

## Phase 0 – Projektgerüst und Schutz
- **Aufgaben:** Neuen Ordner `sql-lernpfad/` anlegen (außerhalb von `SQL-Kurs`). `bauplan/` und `werkzeuge/` hineinkopieren. `material/` anlegen und die Tagesordner aus `SQL-Kurs` hineinkopieren (Kopie, nicht Verschieben). `.gitignore`, `.githooks/pre-commit`, `LIESMICH-urheberrecht.md` anlegen (`06` §2–3). `git init`, Hook aktivieren. Leere Ordnerstruktur nach `03` §2 mit Platzhaltern.
- **Fertig, wenn:** `git status` zeigt **keine** Datei aus `material/`; ein absichtlich versuchter `git add -f material/x.pdf` wird vom Hook **abgelehnt**; Ordnerstruktur entspricht `03` §2.

## Phase 1 – Werkzeuge vervollständigen
- **Aufgaben:** `pptx_lesen.py`, `dateityp_pruefen.py`, `dia_zu_er.py` bauen (`08`), `pruefe_urheberrecht.py` bauen (Dateityp-, Namens- und 8-Wort-Prüfung), `config.json`. Test mit dem vorhandenen Material (alle 13 Tage laufen fehlerfrei durch).
- **Fertig, wenn:** `python -I werkzeuge/material_lesen.py material extrakt` erzeugt für **alle** Dateien einen Auszug und meldet die ZIP-Datei als „nicht Kursmaterial“; `dia_zu_er.py` erzeugt aus 3 Beispiel-Diagrammen gültiges ER-JSON; `pruefe_urheberrecht.py` schlägt bei einer Test-PDF und bei einer kopierten Textzeile an.

## Phase 2 – Seitengerüst, Router, Speicher, Design-Tokens
- **Aufgaben:** `site/index.html`, Hash-Router, leere Seiten laut `05` §3, Kopf/Navigation (Mobil unten, Desktop Seite), `tokens.css` (hell/dunkel), `speicher.js` mit try/catch-Fallback und Banner, `inhalte-laden.js`, `markdown-light.js`. Platzhalter-Thema in `inhalte/` (1 Thema, 1 Abschnitt).
- **Fertig, wenn:** Seite lokal (`python -m http.server`) auf Handy-Breite und Desktop bedienbar; Modus-Umschalter funktioniert; Fortschritt speichern/lesen klappt und bei **gesperrtem** `localStorage` (Browser-Einstellung) zeigt die Seite das Banner **ohne Absturz**.

## Phase 3 – sql.js, Worker, Kompatibilitätsschicht Teil 1 (Tokenizer, Umschreiber, Funktionen)
- **Aufgaben:** sql.js (feste Version) lokal ablegen; `sql-worker.js` (klassischer Worker mit `importScripts`, Fallback Hauptthread); `tokenizer.js`, `zerleger.js`, `umschreiber.js` (Regeln `03` §6.2), `funktionen.js`; Versions-Check des sql.js-Builds (SQLite-Version, RIGHT/FULL JOIN, `CEIL/FLOOR`). `tests/kompat/` mit Testfällen aus **eigenen** Beispielen, die den Mustern der Schul-Lösungen entsprechen (Kommajoin, `"Text"`, `LIMIT 1,2`, `#`-Kommentar, `YEAR()`, `DATE_FORMAT`, `/`).
- **Fertig, wenn:** `node --test tests/kompat` ist grün (≥ 40 Testfälle); alle Funktionen aus `03` §6.2 liefern MariaDB-gleiche Werte bei den Testfällen (`ROUND(-5.5)=-6`, `CEIL(-10.75)=-10`, `5/2=2.5`).

## Phase 4 – Kompatibilitätsschicht Teil 2 (Schema-Modell, DDL, Strict, Fehler)
- **Aufgaben:** `schema-modell.js` (Mini-Parser, Neuaufbau-Logik), `SHOW CREATE TABLE/DESCRIBE/SHOW TABLES`, Constraint-Namen `<tabelle>_ibfk_n`, Strict-Mode-CHECKs, `meldungen.js` (Abbildung auf MariaDB-Fehlernummern).
- **Fertig, wenn:** Ein Testskript führt die **DDL-Muster der Schule** (eigene Variante) aus: `CREATE TABLE`, `ALTER … ADD PRIMARY KEY`, `MODIFY … AUTO_INCREMENT`, `ADD FOREIGN KEY`, `DROP FOREIGN KEY x_ibfk_1`, `CHANGE`, `RENAME`, dann `SHOW CREATE TABLE`; FK-Verstöße liefern MariaDB-ähnliche Fehler; zu langer VARCHAR-Wert wird mit Fehler 1406 abgelehnt.

## Phase 5 – SQL-Labor und Datenbank-Betrachter
- **Aufgaben:** `labor.js`, Editor-Baustein (Mobil-Hilfsleiste, `autocapitalize=off`), Ergebnistabelle (NULL-Darstellung, Scroll-Box, Limit 500), Statusliste pro Statement, Abbruch/Zeitlimit, „Zurücksetzen“, Betrachter (Tabellen/Schema); **erste Beispieldatenbank `shop-klein`** (`schema.sql`, `daten.sql`, `daten-b.sql`, `datenbank.json`); RDB-Schema-SVG aus `schema.sql`.
- **Fertig, wenn:** Auf dem Handy: Datenbank wählen, Query tippen, ausführen, Ergebnis lesen; Kreuzprodukt über 100 000 Zeilen wird sauber abgebrochen; Seite bleibt bedienbar.

## Phase 6 – Lernseite und Übungs-Engine (`sql-abfrage`)
- **Aufgaben:** `thema.js` rendert alle Abschnitts-Typen (`03` §4.2) inkl. ausführbarer Beispiele; Übungsansicht (`bausteine/tipps.js`), `pruefen/ergebnis-vergleich.js`, `merkmale.js`, Gegenprobe, Rückmeldungsstufen ✔/◐/✘, Tipps, Musterlösung mit Erklärung, Fortschritt je Übung.
- **Fertig, wenn:** Eine **Test-Übung** (eigene) wird bei richtiger Lösung als ✔ erkannt, bei anderer richtiger Schreibweise ebenfalls ✔, bei fehlendem `ORDER BY` ◐/✘ mit passendem Hinweis, bei hart codierter Antwort durch Gegenprobe ✘; Unit-Tests für `ergebnis-vergleich` (Reihenfolge, NULL, Zahlen, Duplikate) grün.

## Phase 7 – Build, Prüf- und Testskripte, erstes echtes Thema (Pilot)
- **Aufgaben:** `pruefe_inhalte.mjs`, `teste_loesungen.mjs`, `baue.mjs`; **Pilot-Thema `c07-group-by`** komplett (Lernseite, 6 Übungen, Quiz, 10 Karten) nach den Regeln aus `04` (eigene Daten!). Optional `/neues-thema`-Trockenlauf von Hand.
- **Fertig, wenn:** `node werkzeuge/baue.mjs` läuft grün, erzeugt `docs/`; das Pilot-Thema ist auf dem Handy komplett durchspielbar; `teste_loesungen.mjs` bestätigt, dass alle 6 Musterlösungen ihre eigene Prüfregel bestehen.

## Phase 8 – Quiz, Karteikarten, „Mein Stand“
- **Aufgaben:** Quiz-Baustein (Feedback, Auswertung, falsche → Karteikarte), Karten-Seite mit Leitner-Algorithmus (`02` F-10), „Mein Stand“ mit Export/Import/Reset (F-21), Migrationsgerüst (`03` §7).
- **Fertig, wenn:** Falsch beantwortete Quizfrage erscheint am nächsten „Lernen“-Tag unter den Karten; Export → Reset → Import stellt den Stand exakt wieder her; defekte Importdatei richtet keinen Schaden an.

## Phase 9 – Fehler-Erklärer und MariaDB-Hinweise  ► **MVP-Meilenstein**
- **Aufgaben:** `fehlerkatalog.json` (Mindestliste `02` F-9, mit ≥ 15 Einträgen), Erklärkarte unter Fehlern, typografische Anführungszeichen erkennen; `mariadb-unterschiede.json` mit den Einträgen aus `01` und Kasten-Darstellung (F-28).
- **Fertig, wenn:** Jeder Fehler der Liste (unbekannte Spalte, Syntax, FK-Verletzung, Doppel-PK, NOT NULL, Aggregat in WHERE, …) löst die passende Karte mit deutscher Erklärung **und** MariaDB-Text aus; Test-Eingabe mit „Smart Quotes“ erzeugt die richtige Warnung.
- **Ergebnis:** Nach dieser Phase ist ein erster Release **v0.1-mvp** (Pilot-Thema, Labor, Quiz, Karten, Fortschritt) lokal nutzbar.

## Phase 10 – Spickzettel und Glossar
- **Aufgaben:** Spickzettel-Seite (Filter, Druckstil `druck.css`), Sammlung aus `thema.json`, Glossar aus Kernbegriffen, Suchindex (SPÄTER-Teil weglassen).
- **Fertig, wenn:** Browser-Druckvorschau zeigt A4, zwei Spalten, lesbar in Schwarzweiß; neue Themen erscheinen ohne Codeänderung im Spickzettel.

## Phase 11 – Inhalte Modul C (Abfragen) vollständig
- **Aufgaben:** Themen C1–C9 (`01`) mit je ≥ 6 Übungen, Quiz, Karten, Beispieldatenbanken `bank-konten`, `zahlen-test`, `uni-kurse` teilweise. Dabei Wahrheitstabellen-Baustein (F-14) und „Ergebnis vorhersagen“ (F-20).
- **Fertig, wenn:** `teste_loesungen.mjs` grün für alle Themen; jedes Thema hat mindestens einen MariaDB-Hinweis, wo `01` das vorsieht.

## Phase 12 – Inhalte Module A und B (Entwurf, DDL) + ER-Anzeige + Normalformen
- **Aufgaben:** `er-svg.js` (Chen-Zeichner, `03` §8), ER-Aufgaben (F-12 Stufe 1), Zuordnen/Reihenfolge-Baustein (F-15), Normalformen-Assistent (F-13), Themen A1–A7 und B1–B5, DDL-Übungen (`sql-ddl`, Strukturprüfung `03` §5.9).
- **Fertig, wenn:** Mindestens 3 ER-Diagramme (Mini-Bibliothek, 5-stellige Beziehung, reflexive Beziehung) werden korrekt gezeichnet (Handy lesbar, Pinch-Zoom); eine Normalisierungs-Aufgabe lässt sich komplett lösen; DDL-Übung mit `ALTER TABLE … ADD FOREIGN KEY` wird richtig geprüft.
- **Hinweis:** Bei Platzmangel Phase teilen (12a ER + Module A, 12b Normalformen + B).

## Phase 13 – Inhalte Module D und E (DML, JOINs, Subselect, Views)
- **Aufgaben:** Themen D1–D5, E1–E7, „Fehler vorhersagen“-Baustein (F-16), Beispieldatenbanken `bahn-loks`, `vereine-mitglieder`, `haeuser-miete`.
- **Fertig, wenn:** Alle Musterlösungen grün; Self-Join und Anti-Join-Übungen laufen in der Kompat-Schicht; CASCADE/RESTRICT-Übungen zeigen die Wirkung vorher/nachher.

## Phase 14 – Prüfungssimulation
- **Aufgaben:** `pruefung.js` (Auswahl, Timer mit Zeitstempel, laufende Sicherung, Auswertung nach Themen, Wiederholungssatz), Prüfungsvorlagen.
- **Fertig, wenn:** Eine 20-Minuten-Simulation lässt sich starten, Seite neu laden (Timer läuft weiter), abgeben, auswerten; Auswertung zeigt Themen-Ampel; „schwache Themen wiederholen“ erzeugt Karten.

## Phase 15 – GitHub, Pages, README, Recht
- **Aufgaben:** README, LICENSE, Impressum/Datenschutz-Texte (nach `/legal-check`), `gh repo create`, Pages einschalten (`06` §5), erster Release-Tag.
- **Fertig, wenn:** Seite ist unter der Pages-Adresse erreichbar, SQL läuft dort auf Handy **und** Desktop, `git ls-files` enthält nichts aus dem Material, Checkliste (`04` §5) vollständig abgehakt.

## Phase 16 – Design-Überarbeitung
- **Aufgaben:** Design-Plugin (Frontend Design) auf `05-design.md` anwenden: Tokens, Komponenten, Startseite; **Struktur und Bedienlogik bleiben** (`05` §7).
- **Fertig, wenn:** Beide Modi (hell/dunkel) auf 390 px und 1280 px geprüft, Kontrast ≥ AA, Tastaturbedienung unverändert, alle Seiten behalten ihre Routen.
- **Hinweis:** Wenn gewünscht, schon **vor Phase 2** ziehen (dann entstehen `tokens.css` und Komponenten bereits im neuen Look).

## Phase 17 – Befehle `/neues-thema` und `/veroeffentlichen` anlegen und testen
- **Aufgaben:** Dateien `.claude/commands/neues-thema.md` (Inhalt `04` §4) und `.claude/commands/veroeffentlichen.md` anlegen; Trockenlauf mit einem **bekannten** Schul-Tag (z. B. Tag 13 oder ein später gelieferter Tag), prüfen, dass kein Material in `inhalte/` landet.
- **Fertig, wenn:** Befehl erzeugt aus einem Tag selbstständig Themen, die `pruefe_inhalte`, `teste_loesungen` und `pruefe_urheberrecht` bestehen; Abschlussbericht ist verständlich; Lernpfad zeigt das neue Thema ohne Codeänderung.

## Phase 18 – Inhalte Modul F und G (Rechte, Prüfungstraining)
- **Aufgaben:** Themen F1–F4; GRANT-Simulator (F-18) **oder** vorerst Quizform; Modul G (Wiederholungsmischungen, Mehrfachwahl-Sets, Pseudocode/Ablaufplan F-23 optional).
- **Fertig, wenn:** Ein vollständiges Rechte-Szenario (Nutzer anlegen, Rechte vergeben, Zugriff testen, entziehen, löschen) ist im Simulator durchspielbar, Fehlermeldungen im MariaDB-Stil.

---

## SPÄTER (nach der ersten Version, einzeln planbar)
ER-Zeichen-Editor (F-12 Stufe 2), RDB-Schema-Bauer (F-17), Offline-Modus (F-25), JOIN-Visualisierer (F-26), Auswertungsreihenfolge-Animation (F-27), Suche (F-22), Wochenplan (F-24), Notizen (F-29), Autovervollständigung im Editor, adaptiver Prüfungsmodus, Datenbank als vorgebautes `.sqlite`-Paket statt Skript.

## Abhängigkeiten (Kurzüberblick)
```
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 (MVP)
                         └→ 10 ─┐
                     7 → 11 → 12 → 13 → 14 → 15 (Veröffentlichung) → 16 → 17 → 18
```
Phase 10 kann parallel zu 11 laufen. Phase 16 kann vorgezogen werden. Phase 17 braucht Phase 7 (Prüfskripte) und 15 (Hook).
