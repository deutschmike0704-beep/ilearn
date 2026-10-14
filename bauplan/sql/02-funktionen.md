# 02 – Funktionen

Jede Funktion hat eine **Nummer (F-n)**, einen **Zweck**, einen **Ablauf aus Nutzersicht** und **Sonderfälle**. Priorität: **MUSS** = erste Version, **SPÄTER** = nach der ersten Version.

## Übersicht

| Nr. | Funktion | Priorität |
|---|---|---|
| F-1 | Lernpfad-Übersicht mit Fortschritt | MUSS |
| F-2 | Lernseite pro Thema | MUSS |
| F-3 | SQL-Labor (Editor + Ausführen) | MUSS |
| F-4 | Übungen mit automatischer Prüfung | MUSS |
| F-5 | Tipp-Button (gestuft) | MUSS |
| F-6 | Musterlösung mit Erklärung | MUSS |
| F-7 | Quiz pro Thema | MUSS |
| F-8 | Prüfungssimulation | MUSS (einfache Form) |
| F-9 | Fehler-Erklärer | MUSS |
| F-10 | Karteikarten (Spaced Repetition light) | MUSS |
| F-11 | Spickzettel (druckfreundlich) | MUSS |
| F-12 | ER-Modell-Übung (Chen) | MUSS (Betrachten + Zuordnen); Zeichen-Editor SPÄTER |
| F-13 | Normalformen-Assistent | MUSS |
| F-14 | Wahrheitstabellen-Übung | MUSS |
| F-15 | Zuordnen / Reihenfolge (Drag & Drop mit Tippen-Alternative) | MUSS |
| F-16 | „Fehler vorhersagen"-Übung | MUSS |
| F-17 | RDB-Schema-Bauer (Tabellen/PK/FK per Formular) | SPÄTER |
| F-18 | GRANT-Simulator (Rechte) | SPÄTER |
| F-19 | Datenbank-Betrachter (Tabellen + Schema ansehen) | MUSS |
| F-20 | „Ergebnis vorhersagen" | MUSS |
| F-21 | Fortschritt sichern/zurücksetzen/exportieren | MUSS |
| F-22 | Suche (Begriffe, Befehle) | SPÄTER |
| F-23 | Pseudocode & Ablaufplan-Übung | SPÄTER |
| F-24 | Wochen-Wiederholungsplan | SPÄTER |
| F-25 | Offline-Nutzung (Service Worker) | SPÄTER |
| F-26 | JOIN-Visualisierer | SPÄTER (hoher Lerneffekt) |
| F-27 | Auswertungsreihenfolge-Animation (FROM→WHERE→…) | SPÄTER |
| F-28 | MariaDB-Unterschiede-Hinweise (Kästen) | MUSS |
| F-29 | Eigene Notizen pro Thema | SPÄTER |
| F-30 | Gamification light (Serie, Abzeichen) | SPÄTER, optional |

---

## F-1 Lernpfad-Übersicht mit Fortschritt (MUSS)
- **Zweck:** Zeigt alle Module/Themen (aus `01-lernpfad.md`) und was schon erledigt ist.
- **Ablauf:** Startseite zeigt Module als Karten, darin Themen mit Fortschrittsring (0–100 %). Klick → Lernseite. Ein Thema ist „geschafft", wenn (a) Lernseite geöffnet, (b) ≥ 70 % der Pflichtübungen gelöst, (c) Quiz ≥ 70 %. Eine Schaltfläche „Weiter wo ich aufgehört habe" springt ins zuletzt bearbeitete Thema.
- **Sonderfälle:** Neue Themen erscheinen automatisch (Daten-getrieben), mit Kennzeichen „Neu". Gelöschte/umbenannte Themen: Fortschritt bleibt unter alter ID erhalten und wird nicht gezählt (Regel in `03-architektur.md` §7). `localStorage` gesperrt → Banner „Fortschritt wird nicht gespeichert", Seite funktioniert trotzdem. Module sind **empfohlen**, nicht gesperrt (nichts blockieren; Hinweis „Empfohlene Voraussetzung: …").
- **Lernstand-Anzeige:** Pro Thema Ampel: grau (neu), gelb (begonnen), grün (sicher), orange (Wiederholung fällig, wenn Karteikarten dort schwach).

## F-2 Lernseite pro Thema (MUSS)
- **Zweck:** Erklärt ein Thema in dieser Reihenfolge: **Idee (Alltagsvergleich) → Fachbegriff → Beispiel → selbst probieren**.
- **Aufbau (von oben nach unten):** Titel + Lernziele („Danach kannst du …") → Voraussetzungen (Links) → Abschnitte (Karten) → Beispiel-Queries mit Knopf „Ausführen" → „Typische Fehler"-Kasten → MariaDB-Hinweis (F-28) → Übungen (F-4) → Quiz (F-7) → „Weiter zu …".
- **Abschnitt-Typen:** `idee`, `begriff` (mit Kurzdefinition, wird auch Karteikarte), `beispiel` (SQL), `tabelle` (Beispieldaten sehen), `diagramm` (ER/Schema), `merksatz`, `achtung`, `zusatzwissen` (optisch abgesetzt, ausklappbar, damit klar ist, dass es **nicht** zum Schulstoff gehört).
- **Fachbegriffe:** Beim ersten Auftauchen in einer Lernseite mit Tooltip (Tippen auf Handy) und Glossar-Eintrag.
- **Sonderfälle:** Sehr lange Seiten: Inhaltsverzeichnis oben (einklappbar); „Vorlesen" nicht Teil der ersten Version.

## F-3 SQL-Labor (MUSS)
- **Zweck:** Freies Ausprobieren in einer Beispieldatenbank. Auch als Baustein in Übungen.
- **Ablauf:** Auswahl der Beispieldatenbank (Dropdown) → Editor (mehrzeilig, Monospace, großer Ausführen-Button, `Strg+Enter`) → Ergebnistabelle darunter. Unter dem Editor: Zeitangabe, Zeilenzahl. Knopf „Datenbank zurücksetzen".
- **Mehrere Statements:** Durch `;` getrennte Befehle laufen nacheinander; es wird das **Ergebnis des letzten SELECT** angezeigt, dazu eine Statusliste pro Befehl (✔ „3 Zeilen geändert" / ✘ Fehler).
- **Sonderfälle:**
  - Kompatibilitätsschicht übersetzt MariaDB-Schreibweisen (§6 in `03-architektur.md`); Knopf „Zeige, was wirklich ausgeführt wurde" (aufklappbar) für Transparenz.
  - Endlosschleifen/Riesen-Ergebnisse: Ergebnisanzeige auf 500 Zeilen begrenzt (Hinweis); Kreuzprodukt-Schutz: Abbruch bei > 100 000 Zeilen Ergebnis oder > 3 s (Ausführung im **Web Worker**, damit die Seite bedienbar bleibt).
  - `DROP`, `DELETE` ohne WHERE usw. sind erlaubt (Labor ist ein Sandkasten), „Zurücksetzen" stellt alles her.
  - NULL wird als graue Markierung `NULL` angezeigt, Leerstring leer (nicht verwechselbar).
  - Mobil: Eingabe-Hilfsleiste über der Tastatur mit Schaltflächen für `'`, `"`, `(`, `)`, `*`, `;`, `,` und Schlüsselwörter (SELECT, FROM, WHERE …); Autokorrektur/Großschreibung des Telefons wird im Editor ausgeschaltet (`autocapitalize=off`, `spellcheck=false`).
  - Schreibhilfe (SPÄTER): Autovervollständigung für Tabellen- und Spaltennamen.

## F-4 Übungen mit automatischer Prüfung (MUSS)
- **Zweck:** Aufgaben im Stil der Schule (eigene Formulierungen, eigene Daten), Schwierigkeit **leicht → mittel → schwer**.
- **Übungstypen** (Feld `typ`, Schema in `03-architektur.md`):
  | typ | Beschreibung | Prüfung |
  |---|---|---|
  | `sql-abfrage` | Query schreiben (SELECT) | Ergebnisvergleich (siehe §5) |
  | `sql-aenderung` | INSERT/UPDATE/DELETE | Zustand der Tabellen danach vergleichen |
  | `sql-ddl` | CREATE/ALTER schreiben | Struktur (Tabellen, Spalten, Schlüssel) vergleichen |
  | `lueckentext` | SQL mit Lücken | Eingabe gegen Liste erlaubter Antworten |
  | `auswahl` | Einfach-/Mehrfachwahl („Welche Aussage stimmt?") | Menge der richtigen Optionen |
  | `zuordnen` | Begriffe ↔ Definitionen, Drag & Drop (F-15) | Paarvergleich |
  | `reihenfolge` | Elemente ordnen (F-15) | Reihenfolge |
  | `wahrheitstabelle` | Tabelle ausfüllen (F-14) | Zellenvergleich |
  | `vorhersage` | Ergebnistabelle eintippen (F-20) | Zellenvergleich |
  | `fehler-vorhersagen` | läuft / läuft nicht + Grund (F-16) | Auswahl + Fehlerklasse |
  | `normalisierung` | Schritt-für-Schritt (F-13) | Strukturvergleich |
  | `er-aufgabe` | Kardinalitäten/Elemente bestimmen (F-12) | Auswahl je Stelle |
- **Ablauf (sql-abfrage):** Aufgabentext + Tabellenansicht der Daten → Editor → „Prüfen" → Rückmeldung in drei Stufen: ✔ richtig / ◐ „Fast: Ergebnis stimmt, aber …" (z. B. Spaltenreihenfolge/Alias/Sortierung) / ✘ falsch mit **konkretem Hinweis** („Dein Ergebnis hat 7 Zeilen, erwartet 5", „Es fehlt die Zeile mit …", „Spalte `Anzahl` fehlt"). Nach 2 falschen Versuchen wird der Tipp-Button hervorgehoben, nach 3 die Musterlösung angeboten (nie erzwungen).
- **Mehrere gültige Lösungen:** Prüfung vergleicht **Ergebnisse, nicht Text**. Zusätzlich kann eine Übung **Muss-Merkmale** verlangen (z. B. „muss GROUP BY verwenden", „darf kein JOIN nutzen" für Subselect-Übungen). Siehe Prüfregeln.
- **Schwierigkeitsstufen:** `leicht` (1 Konzept), `mittel` (2–3 Konzepte), `schwer` (Schul-Niveau Tag 07/11/12). Jedes Thema: mindestens 6 Übungen (3 leicht, 2 mittel, 1 schwer) als Ziel.
- **Sonderfälle:** Aufgaben mit **Zeitfunktionen** (`NOW`) werden nur auf Struktur/Typ geprüft (siehe §5.6). Aufgaben, die Fehler erwarten (`fehler-vorhersagen`), führen Nutzerbefehle nicht aus, sondern vergleichen die Vorhersage. Wiederholen: „Nochmal mit anderen Daten" (SPÄTER; Datensatz-Varianten gegen Auswendiglernen).

## F-5 Tipp-Button (MUSS)
- **Zweck:** Hilfe ohne sofort die Lösung zu verraten.
- **Ablauf:** Pro Übung 1–3 Tipps in Stufen: (1) **Denkanstoß** („Welche Tabelle braucht die Frage?"), (2) **Baustein** („Du brauchst `GROUP BY` und `COUNT`"), (3) **Gerüst** (SQL mit Lücken). Jeder Tipp zählt im Fortschritt als „mit Hilfe gelöst" (Abzeichen halbvoll; keine Strafe).
- **Sonderfall:** Übungen ohne Tipps bekommen automatisch den Standardtipp aus dem Thema (`tipp_standard`).

## F-6 Musterlösung mit Erklärung (MUSS)
- **Zweck:** Lösung verstehen, nicht nur ansehen.
- **Ablauf:** Nach „Lösung zeigen" (oder nach richtiger Lösung): Musterlösung (SQL), **Erklärung in Schritten** („1. FROM … 2. …"), **Häufiger Fehler**, optional **alternative Lösung** (z. B. Subselect statt JOIN). Knopf „In Labor öffnen" kopiert die Lösung ins SQL-Labor.
- **Sonderfall:** Hat die Übung `muss_merkmale`, erklärt die Musterlösung, warum diese verlangt werden.

## F-7 Quiz pro Thema (MUSS)
- **Zweck:** Kurzer Wissenscheck (5–8 Fragen) und Quelle für „typische Denkfehler".
- **Typen:** Einfachwahl, Mehrfachwahl, Wahr/Falsch, Lückentext, „Was gibt diese Query zurück?" (mit Ausführung im Hintergrund).
- **Ablauf:** Eine Frage pro Bildschirm, sofortiges Feedback mit Erklärung (auch bei richtiger Antwort), am Ende Ergebnis + Liste „Das solltest du wiederholen" mit Links. **Falsch beantwortete Fragen wandern in die Karteikarten** (F-10) als Karte.
- **Denkfehler-Distraktoren:** Falsche Antworten sind **echte typische Fehler** (Feld `denkfehler` an der Option erklärt, welcher Irrtum dahinter steckt).
- **Sonderfälle:** Antwort-Reihenfolge wird gemischt (Seed pro Durchgang); Fragen mit Code werden mit Syntax-Hervorhebung angezeigt.

## F-8 Prüfungssimulation (MUSS einfache Form)
- **Zweck:** Prüfungsgefühl: Zeitdruck, gemischte Aufgaben, ehrliche Auswertung.
- **Ablauf:** Auswahl: Umfang (Kurz 20 min/10 Aufgaben, Mittel 45 min/20, Lang 90 min/35), Themenbereich (alle bisherigen / Modul wählen). Start → **Timer** sichtbar oben → Fragen nacheinander **oder** Übersichtsleiste (springen, markieren, später antworten). Keine Tipps, keine Musterlösung während des Laufs. Abgabe oder Zeit abgelaufen → **Auswertung**.
- **Auswertung:** Punkte gesamt; **Aufschlüsselung nach Themen** (✔ saß / ◐ unsicher / ✘ wiederholen); jede Aufgabe mit eigener Antwort + Musterlösung + Erklärung; Knopf „Schwache Themen als Karteikarten/Übungen" erzeugt einen Wiederholungssatz; Verlauf der letzten Versuche (Liniendiagramm klein).
- **Punkte:** Jede Aufgabe hat `punkte`; Teilpunkte bei ◐ („Ergebnis richtig, Form falsch" = 50 %).
- **Sonderfälle:** Tab-Wechsel/Seite neu laden: Timer läuft anhand Startzeit weiter (Zeitstempel in `localStorage`), Antworten werden laufend gesichert; abgelaufene Zeit beim Wiederöffnen → direkt Auswertung. Handy sperrt Bildschirm: gleiche Logik. Optional „Ohne Zeit"-Modus (Übungsmodus).
- **SPÄTER:** Themen-Gewichtung wie reale Bausteinprüfung (sobald Prüfungsaufbau bekannt, siehe `09`), adaptiver Modus (mehr Aufgaben aus schwachen Themen).

## F-9 Fehler-Erklärer (MUSS)
- **Zweck:** SQL-Fehlermeldungen in verständliches Deutsch übersetzen und konkrete nächste Schritte nennen.
- **Ablauf:** Läuft ein Statement im SQL-Labor oder in Übungen auf einen Fehler, erscheint unter der Rohmeldung eine **Erklärkarte**: „Was das heißt" → „Wahrscheinliche Ursache in deinem Befehl" (mit Markierung der Stelle, wenn möglich) → „So behebst du es" → ggf. „Tipp: In MariaDB steht hier …" (MariaDB-Originaltext zum Wiedererkennen in der Schule).
- **Fehlerkatalog** (Datei `inhalte/fehlerkatalog.json`, Schema in `03-architektur.md`): Jeder Eintrag hat ein **Muster** (regulärer Ausdruck auf die SQLite-Fehlermeldung bzw. Meldung der Kompatibilitätsschicht), eine **MariaDB-Entsprechung** (Fehlercode und Text), Erklärung, Ursachen, Lösungen, Beispiel. Mindestliste:
  - Unbekannte Spalte/Tabelle (MariaDB 1054/1146), Syntaxfehler (1064) mit Heuristiken („Komma vor FROM", „fehlendes Anführungszeichen", „Schlüsselwort falsch geschrieben: `SELCT`"), Spalte mehrdeutig (1052), FK-Verletzung beim Einfügen/Löschen/Ändern (1452/1451), doppelter Primärschlüssel (1062), NOT-NULL-Verletzung (1048/1364), falsche Spaltenzahl (1136), Aggregat in WHERE (1111), Subselect liefert mehrere Zeilen (1242), Spalte nicht in GROUP BY (nur Hinweis, da nicht strikt), Tabelle existiert bereits (1050), `DROP COLUMN`/FK blockiert (1553 u. ä.), Rechtefehler (1142, in F-18).
- **Sonderfälle:** Unbekannte Fehler → Standardkarte „Das kenne ich noch nicht", Rohmeldung + Link „Das war hilfreich / nicht hilfreich" (lokal gespeichert, Datenquelle für Katalog-Ausbau). Mehrere mögliche Ursachen → Liste nach Wahrscheinlichkeit. **Übersetzte Meldungen müssen klar als „So würde MariaDB melden" gekennzeichnet sein** (Tool läuft auf SQLite).

## F-10 Karteikarten (MUSS)
- **Zweck:** Begriffe, Befehle, Syntax, typische Fehler dauerhaft merken. Falsch beantwortete Karten kommen **öfter**.
- **Ablauf:** „Heute lernen" → Karte zeigt Vorderseite → Nutzer tippt „Aufdecken" → bewertet **„Gewusst" / „Unsicher" / „Nicht gewusst"** → nächste Karte. Sitzung endet nach 20 Karten oder wenn Stapel leer; Zusammenfassung.
- **Algorithmus (einfach, ohne Server):** Leitner-Boxen 1–5. „Gewusst" → Box +1, „Unsicher" → Box bleibt, „Nicht gewusst" → Box 1. Fälligkeit je Box: 0, 1, 3, 7, 14 Tage. Zeigt zuerst fällige Karten, dann nach Boxnummer aufsteigend; **Box 1 wird pro Sitzung bis zu 3× wiederholt**, bis „gewusst".
- **Karten-Quellen:** (a) `karteikarten.json` je Thema, (b) automatisch aus `begriff`-Abschnitten, (c) falsch beantwortete Quizfragen/Übungen (Karte mit „Warum falsch").
- **Kartentypen:** Frage/Antwort, Lücke (Cloze), „Was macht dieser Befehl?", „Schreibe die Syntax für …".
- **Sonderfälle:** Neues Thema → neue Karten starten in Box 1, werden aber **gedrosselt** (max. 10 neue pro Tag, einstellbar). Fortschritt der Karten hängt an `karte.id`; ändert sich der Kartentext inhaltlich, erhöht der Autor `version`, dann wird die Karte zurück auf Box 1 gesetzt.

## F-11 Spickzettel (MUSS)
- **Zweck:** Alle Befehle + Syntax auf einen Blick; auch zum Ausdrucken.
- **Ablauf:** Seite „Spickzettel" mit Kapiteln je Modul (SELECT, WHERE-Operatoren, Aggregate, JOIN-Typen, DDL, DML, DCL, Datentypen, Normalformen, Kardinalitäten, Logik-Tabellen). Je Eintrag: Befehl, Syntax, 1 Beispiel, **MariaDB-Besonderheit** (kleines Symbol). Filterfeld, Knopf „Drucken" (A4, 2 Spalten, schwarz-weiß-tauglich, `@media print`), Knopf „Als PDF" nutzt die Druckfunktion des Browsers (kein eigener PDF-Code).
- **Datenquelle:** Datei `inhalte/spickzettel.json`, **gespeist aus den Themen** (jedes Thema liefert `spickzettel`-Einträge) → bleibt automatisch aktuell.
- **Sonderfälle:** Nur die schon behandelten Themen anzeigen (Option „alles zeigen"); Dunkelmodus beim Drucken immer hell.

## F-12 ER-Modell-Übung (Chen) (MUSS: Anzeigen + Zuordnen; SPÄTER: Zeichen-Editor)
- **Zweck:** ER-Modelle verstehen und bauen (ersetzt das Programm „Dia" aus der Schule).
- **Stufe 1 – MUSS:** Fertige ERDs werden als **SVG** dargestellt (aus `er-diagramm`-Daten). Aufgabentypen:
  1. *Kardinalitäten bestimmen:* Auf jeder Beziehungslinie ein Auswahlfeld (1/n/m). Prüfung pro Linie.
  2. *Elemente erkennen:* Klick auf Entität, Attribut, Beziehung, Schlüsselattribut („Klicke das Primärschlüssel-Attribut").
  3. *Fehler finden:* Diagramm hat 1–3 Fehler (fehlende Kardinalität, Beziehung als Attribut …).
  4. *Text → Auswahl:* Textbeschreibung („Eine Person kann mehrere Lieder singen …") → richtige Kardinalität aus Liste.
- **Stufe 2 – SPÄTER:** **Zeichen-Editor:** Entitäten/Attribute/Beziehungen als Bausteine aus Palette auf Fläche ziehen (Touch-tauglich: Tippen zum Platzieren statt Ziehen), Linien verbinden per Tippen auf zwei Elemente, Kardinalität per Auswahl. Prüfung **strukturell** (nicht nach Pixeln): Vergleich Menge der Entitäten (mit synonymen Namen), Attribute je Entität, Beziehungen mit Kardinalitäten. Das ER-Diagramm kann als SVG/PNG gespeichert werden.
- **Sonderfälle:** Mehrere richtige Modellierungen (Schule betont das bei 1:1; „Buchtitel vs. Buchexemplar") → Aufgabe kann `varianten` mit je Begründung enthalten. Beziehungsattribute (Menge in „Gericht–Zutat") und n-stellige Beziehungen sind unterstützte Elemente. Rendern ohne Bibliothek (siehe `03-architektur.md` §8).

## F-13 Normalformen-Assistent (MUSS)
- **Zweck:** Normalisieren Schritt für Schritt üben (0NF → 1NF → 2NF → 3NF).
- **Ablauf:** Ausgangs-Tabelle (oder Beleg/Formular als HTML-Karte, z. B. Verkaufsbeleg, Stundenplan) → Schritt 1: „Welche Spalten sind nicht atomar?" (Spalten anklicken) → „Neue Tabelle(n) in 1NF" (Spalten per Antippen auf Tabellenkarten verteilen; PK markieren) → Schritt 2: „Teilabhängigkeiten": je Nichtschlüssel-Spalte Auswahl „hängt ab von: ganzer PK / Teil des PK" → Aufspalten → Schritt 3: transitive Abhängigkeiten ankreuzen → Aufspalten → Ergebnis: **3NF-Schema** wird mit Musterlösung strukturell verglichen (Tabellen dürfen anders heißen; Spaltenzuordnung zählt).
- **Rückmeldung:** pro Schritt sofort („Falsch: `PName` hängt nur von `ProduktID` ab, nicht von der ganzen Kombination").
- **Sonderfälle:** Aufgaben mit mehreren gültigen 3NF-Lösungen (z. B. Lehrer-Qualifikation als eigene Tabelle) → `varianten`. Schwierigkeitsgrade: Mini-Tabelle (leicht), Beleg (mittel), Stundenplan (schwer, Stufe „Zusatz").

## F-14 Wahrheitstabellen-Übung (MUSS)
- **Zweck:** Boolesche Logik sicher beherrschen (AND/OR/NOT/XOR, Klammern, Vorrang).
- **Ablauf:** Ausdruck wie `A AND (B OR NOT C)` → Tabelle mit allen Kombinationen → Zellen anklicken (W/F umschalten) → „Prüfen". Zusatzmodus: „Welche Zeilen der Beispiel-Tabelle löscht dieser DELETE?" (Zeilen antippen, Prüfung durch Ausführen auf Testdaten).
- **Sonderfälle:** Ausdrücke mit NULL (dreiwertige Logik, **Zusatzwissen**, optional): W/F/NULL.

## F-15 Zuordnen / Reihenfolge (MUSS)
- **Zweck:** Begriffe ↔ Definitionen, Phasen des Entwurfs, Auswertungsreihenfolge von SELECT.
- **Ablauf:** Drag & Drop **und** gleichwertig per Tippen (erst Element antippen, dann Ziel antippen) und Tastatur (Barrierefreiheit). „Prüfen" färbt richtig/falsch.
- **Sonderfälle:** Doppeldeutige Zuordnungen → `paare` mit Mehrfach-Lösungen.

## F-16 „Fehler vorhersagen" (MUSS)
- **Zweck:** Schul-Aufgabentyp („Welche Statements werden nicht ausgeführt? Begründe.") trainieren.
- **Ablauf:** Eine Datenbank (Schema + Daten sichtbar) und 6–10 Statements. Pro Statement: ☐ läuft / ☐ läuft nicht → bei „läuft nicht" Grund aus Liste (Unbekannte Spalte, FK-Verletzung, Syntaxfehler, Tabelle existiert nicht, …). Prüfung: Das Tool **führt jedes Statement tatsächlich aus** (in frischer Kopie der DB, in der festgelegten Reihenfolge) und vergleicht mit der Vorhersage; **die Autorenlösung ist durch Ausführung abgesichert** (siehe Testskript `04`).
- **Sonderfälle:** Statements, die „stillschweigend etwas Unerwartetes tun" (Beispiel Schule: `Baujahr = "2025"` String→Zahl, läuft!) werden als **„läuft, aber Vorsicht"** markiert. Fälle, bei denen **MariaDB und SQLite verschieden reagieren**, dürfen nur mit hinterlegter MariaDB-Erwartung (`erwartet_mariadb`) verwendet werden, die **nicht** durch Ausführung geprüft werden kann; sie werden als solche im Datensatz gekennzeichnet und gesondert freigegeben.

## F-17 RDB-Schema-Bauer (SPÄTER)
- **Zweck:** Aus Textbeschreibung ein RDB-Schema zusammenklicken (Tabellen anlegen, Spalten, PK, FK, Hilfstabellen).
- **Ablauf:** Formularbasiert (kein freies Zeichnen): „Tabelle hinzufügen" → Spalten (Name, Typ, PK-Häkchen, FK-Auswahl auf andere Tabelle) → Schema wird als Diagramm gezeigt → Prüfung gegen Musterschema (Strukturvergleich wie F-13) → Optionaler Knopf „SQL erzeugen", der aus dem Schema `CREATE TABLE`-Text (MariaDB-Stil) erzeugt und im Labor ausführt.

## F-18 GRANT-Simulator (SPÄTER)
- **Zweck:** Rechtevergabe (Tag 13) üben, obwohl SQLite keine Rechte kennt.
- **Ablauf:** Eine simulierte Server-Konsole (Terminal-Optik) mit Nutzerwechsel: „Als root anmelden", `CREATE USER`, `GRANT`, `SHOW GRANTS`, `REVOKE`, `DROP USER`, dann „Als Nutzer X anmelden" und Test-Queries (`SELECT * FROM kunde;`). Antworten im Stil von MariaDB (`ERROR 1142 (42000): SELECT command denied to user …`).
- **Technik:** Reine Regel-Logik in JavaScript (Tabelle der Nutzer, Hosts, Rechte auf Ebene global/DB/Tabelle). **Kein** Anspruch auf Vollständigkeit; nur der Kursumfang (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `ALL PRIVILEGES`, `*.*`, `db.*`, `db.tabelle`, Views). Aufgaben prüfen den **Endzustand** (Rechtetabelle) und/oder Befehlsmuster.
- **Sonderfälle:** Passwörter werden nur simuliert (nie echte Passwörter eintippen lassen, Hinweis). Host `localhost` vs. IP wird unterschieden.

## F-19 Datenbank-Betrachter (MUSS)
- **Zweck:** Zu jeder Beispieldatenbank sehen, wie sie aussieht.
- **Ablauf:** Tabs „Tabellen" (alle Tabellen mit Daten, Spalten mit Typ/PK/FK-Symbol), „Schema" (RDB-Diagramm, SVG), „ER-Modell" (falls vorhanden). Schaltfläche „Im Labor öffnen". Beim Bearbeiten einer Übung ist die Datenansicht **einklappbar neben/über** dem Editor (auf dem Handy als Reiter).
- **Sonderfälle:** Große Tabellen: scrollen mit fixierter Kopfzeile, max. 50 Zeilen sichtbar mit „mehr laden".

## F-20 „Ergebnis vorhersagen" (MUSS)
- **Zweck:** Denken wie die Datenbank. Gegeben: Query + Tabelle(n); gesucht: Ergebnistabelle.
- **Ablauf:** Leeres Raster in passender Größe (oder Auswahl der richtigen Ergebnistabelle aus 3–4 Kandidaten, leichtere Variante) → ausfüllen → „Prüfen". Danach „Query ausführen und vergleichen".
- **Sonderfälle:** Reihenfolge nur dann bewertet, wenn die Query ein ORDER BY hat. NULL wird als leeres Kästchen „NULL" eingegeben (Knopf).

## F-21 Fortschritt sichern/zurücksetzen/exportieren (MUSS)
- **Zweck:** Der Fortschritt liegt nur im Browser; Gerät wechseln oder Browserdaten löschen darf nicht „alles weg" bedeuten.
- **Ablauf:** Seite „Mein Stand": Knopf **„Fortschritt exportieren"** (lädt eine kleine `.json`-Datei herunter), **„Fortschritt importieren"** (Datei wählen, Vorschau „X Themen, Y Karten", zusammenführen oder ersetzen), **„Zurücksetzen"** (mit Rückfrage, je Thema oder alles). Hinweis oben, wenn >14 Tage nicht exportiert wurde.
- **Sonderfälle:** Import einer Datei neuerer Version → Migration (siehe `03` §7); fehlerhafte Datei → verständliche Meldung, nichts wird überschrieben.

## F-22 Suche (SPÄTER)
- Volltext-Suche (Begriffe, Befehle, Fehlermeldungen) im Browser mit kleinem Index (beim Build erzeugt, siehe `03`). Ergebnisse gruppiert: Themen, Spickzettel, Glossar, Fehlerkatalog.

## F-23 Pseudocode & Ablaufplan-Übung (SPÄTER)
- **Zweck:** Schul-Tag 05 (Schaltjahr-Logik): Pseudocode lesen/ordnen und Ablaufdiagramm-Symbole zuordnen; Entscheidung „ERD sinnvoll? Ja/Nein".
- **Ablauf:** (1) Zeilen eines Pseudocodes in richtige Reihenfolge bringen; (2) Ablaufdiagramm als SVG mit Lücken füllen (Start/Ende, Ein-/Ausgabe, Verzweigung); (3) Auswahl „Welches Modell passt: ERD oder Ablaufplan?".

## F-24 Wochen-Wiederholungsplan (SPÄTER)
- Vorschlag „Heute dran": 10 Karten + 1 schwache Übung + 1 Mini-Quiz, abgeleitet aus Karten-Boxen und Übungsstatistik. Lokale Berechnung.

## F-25 Offline-Nutzung (SPÄTER)
- Service Worker legt Seite, sql.js (WASM) und Inhalte im Cache ab → Lernen ohne Netz (Bahnfahrt). Versionsnummer im Cache; Hinweis „Neue Version verfügbar".

## F-26 JOIN-Visualisierer (SPÄTER)
- Zwei kleine Tabellen nebeneinander; Auswahl INNER/LEFT/RIGHT/FULL/CROSS; passende Zeilen werden verbunden und farblich gezeigt, Ergebnistabelle wächst Zeile für Zeile. Basiert auf realen Ergebnissen aus sql.js, nicht auf Handgemaltem.

## F-27 Auswertungsreihenfolge-Animation (SPÄTER)
- Eine Aggregat-Query wird in Phasen `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT` mit Zwischenergebnissen gezeigt (Zwischentabellen werden durch automatisch erzeugte Teil-Queries berechnet).

## F-28 MariaDB-Unterschiede-Hinweise (MUSS)
- **Zweck:** In der Schule nichts Falsches lernen.
- **Ablauf:** An Lernseiten, Übungen und Spickzettel-Einträgen erscheint, wo relevant, ein **dezenter Kasten „MariaDB ↔ SQLite"** mit drei Zeilen: *Was die Schule/MariaDB macht* / *Was hier im Browser passiert* / *Was du dir merken sollst*. Datenquelle: `inhalte/mariadb-unterschiede.json` (zentraler Katalog; Themen verweisen per ID). Die Kästen sind in der Seite per Schalter ausblendbar („Experten-Modus"), standardmäßig an.
- **Sonderfälle:** Gibt es für einen Befehl eine Übersetzung in der Kompatibilitätsschicht, zeigt der Kasten diese an („Hier wurde `YEAR(d)` intern zu `strftime('%Y', d)`").

## F-29 Notizen (SPÄTER)
- Freitext pro Thema, lokal gespeichert; fließt in Export (F-21) ein.

## F-30 Gamification light (SPÄTER, optional)
- „Lernserie" (Tage in Folge, freundlich, ohne Strafe), Themen-Abzeichen. Bewusst zurückhaltend, wegen Designrichtung (`05-design.md`).

---

## Weitere Funktionen, die beim Material aufgefallen sind (Vorschläge)
1. **Schul-Stil-Übungen mit „PRO …"-Wording** (Die Schulaufgaben beschreiben Gruppierungen mit „pro …“ und hängen Einschränkungen wie „nur wer mindestens einmal etwas bestellt hat“ in Nebensätzen an). Ein eigener Übungs-Schreibstil, damit man diesen Satzbau liest und in SQL übersetzen lernt → **als Übungsmerkmal `stil: "schule"`** (in F-4 enthalten).
2. **„Anders formulieren"-Aufgaben:** Dieselbe Abfrage einmal als Kommajoin, einmal als `JOIN … ON`, einmal als Subselect/View (Schul-Tag 12 verlangt „einmal mit Subselect, einmal mit VIEW") → Aufgabentyp `sql-abfrage` mit `muss_merkmale` (siehe Prüfregeln).
3. **„Warum klappte der DELETE trotzdem?"** (Schul-Tag 06): Erklärfragen als Mehrfachwahl.
4. **Beleg → Datenbank** (Tag 04 Verkaufsbeleg): Übung „Welche Entitäten stecken in diesem Formular?" (Formular als HTML-Karte).
5. **Modellieren-nach-Interview:** Kunden-Gespräch als Text → Fragen an Auftraggeber („Meinst du Buchtitel oder Exemplar?") → Kardinalität. Trainiert die Schul-„Stolperfalle"-Logik.
6. **Glossar** aller Fachbegriffe (aus `begriff`-Abschnitten), verlinkt.
7. **IHK-Hinweis-Kästen:** Wenn der Kursumfang bekannt ist (siehe `09`), kennzeichnen, was „prüfungsrelevant" ist.
