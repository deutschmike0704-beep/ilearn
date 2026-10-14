# 01 – Lernpfad

Reihenfolge so, dass jedes Thema auf dem vorigen aufbaut. Die Original-Tage (Schule) sind je Thema genannt. **Reihenfolge im Tool ≠ immer Reihenfolge in der Schule**: Einzelne Themen sind vorgezogen, damit Voraussetzungen stimmen (z. B. NULL und Datentypen vor Aggregation).

Kennzeichnung: **Zusatzwissen** = steht nicht im Schulmaterial, hilft aber beim Verstehen. **Schule-Abweichung** = das Schulmaterial sagt oder zeigt etwas, das ungenau/falsch ist (Liste in `09-offene-fragen.md`).

## Übersicht der Module

| Modul | Themen | Schul-Tage |
|---|---|---|
| A Grundlagen & Entwurf | A1 Datenbank-Begriffe · A2 Entwurfsprozess · A3 ER-Modell (Chen) · A4 Kardinalitäten · A5 Relationales Modell · A6 ER → Tabellen · A7 Normalformen | 01, 02, 04, 05 |
| B Tabellen anlegen (DDL) | B1 MariaDB & Strict Mode · B2 CREATE/DROP · B3 Datentypen · B4 ALTER · B5 Namensgebung | 03 |
| C Abfragen (DQL) | C1 SELECT/Projektion · C2 WHERE/Selektion · C3 Boolesche Logik · C4 Operatoren (LIKE, IN, BETWEEN, NULL) · C5 ORDER BY/LIMIT/DISTINCT · C6 Aggregat · C7 GROUP BY/HAVING · C8 Skalare Funktionen · C9 Systemfunktionen | 06, 07, 08 |
| D Daten ändern (DML) | D1 INSERT · D2 UPDATE · D3 DELETE · D4 Anomalien · D5 Referenzielle Integrität | 09 |
| E Mehrere Tabellen | E1 CROSS/INNER JOIN · E2 LEFT/RIGHT/FULL · E3 Self-Join · E4 UNION · E5 IFNULL · E6 Subselect · E7 Views | 11, 12 |
| F Rechte (DCL) | F1 CREATE USER · F2 GRANT/REVOKE · F3 SHOW GRANTS · F4 DROP USER | 13 |
| G Prüfungstraining | Wiederholungen, gemischte Aufgaben, Simulation | 05, 10, 12, 13 |

Empfohlene Reihenfolge der Module: **A → B → C → D → E → F → G** (B vor C, damit Lernende eigene Tabellen bauen können; in der Schule ist es ebenso).

---

## Modul A – Grundlagen & Entwurf

### A1 Datenbank-Grundbegriffe  *(Schul-Tag 02)*
- **Lernziele:** erklären, wofür Datenbanken da sind; Tabelle/Zeile/Spalte/Primärschlüssel/Fremdschlüssel benennen; relational von NoSQL unterscheiden; vier Datenbankmodelle nennen; ACID in eigenen Worten.
- **Kernbegriffe:** Datenbank, DBMS, Tabelle (Relation), Datensatz (Tupel), Attribut, Primärschlüssel (PK), Fremdschlüssel (FK), SQL, NoSQL, relational/hierarchisch/Netzwerk/objektorientiert, Redundanz, Integrität, Transaktion, ACID.
- **Voraussetzungen:** keine.
- **Erklärungsidee:** Tabelle = Excel-Blatt mit Regeln. PK = Personalausweisnummer. FK = „Zettel mit einer Ausweisnummer": verweist auf eine Person, ohne sie zu kopieren. ACID = Überweisung: entweder beide Buchungen oder keine.
- **Aufgabentypen:** Begriffe zuordnen; Quiz; „Welches Modell passt?".
- **Typische Denkfehler:** PK = „irgendeine Nummer" (muss eindeutig und nie leer sein); FK darf beliebige Werte haben (muss auf existierenden PK zeigen); NoSQL = „kein SQL" (Bedeutung: *Not Only SQL*).
- **MariaDB/SQLite:** Kein Unterschied auf dieser Ebene.

### A2 Datenbankentwurf – Phasen  *(Tag 01)*
- **Lernziele:** die 5 Phasen in Reihenfolge nennen (Anforderungsanalyse → konzeptionell → logisch → physisch → Implementierung/Test) und je einer Aufgabe zuordnen.
- **Kernbegriffe:** Anforderungsanalyse, konzeptioneller/logischer/physischer Entwurf, ERM, ERD, Normalisierung, DBMS.
- **Erklärungsidee:** Hausbau: Wunschliste → Skizze → Bauplan mit Maßen → Material wählen → Abnahme.
- **Aufgabentypen:** Reihenfolge bringen; Zuordnen („Wer legt Datentypen fest?").
- **Denkfehler:** Normalisierung gehört in den *logischen*, nicht in den konzeptionellen Entwurf.

### A3 ER-Modell in Chen-Notation  *(Tag 01)*
- **Lernziele:** Entität, Attribut, Beziehung zeichnen; starke/schwache Entität; Schlüssel-, zusammengesetzte, abgeleitete Attribute; Beziehungsattribute; reflexive und mehrstellige Beziehungen. ERM (Modell) ≠ ERD (Zeichnung).
- **Kernbegriffe:** Entität(styp), Attribut, Relation/Beziehung, Rechteck/Oval/Raute, schwache Entität, reflexiv, n-stellig.
- **Voraussetzungen:** A1.
- **Erklärungsidee:** Entität = Substantiv, Beziehung = Verb, Attribut = Adjektiv/Eigenschaft („Das Buch *wurde geschrieben von* einer Person").
- **Aufgabentypen:** *ER-Modell zeichnen* (Editor, siehe `02-funktionen.md` F-12) aus Textbeschreibung; Fehler im fertigen ERD finden; Begriffe zuordnen. Schul-Aufgaben (Tag 01) gehen von 3 Entitäten bis zu einer **5-stelligen Beziehung** (Restaurantbesuch).
- **Denkfehler:** Beziehung als Attribut modellieren; Entität statt Beziehung („Ehe"); ID-Attribute vergessen (Schule verlangt: *jede Entität bekommt eine eigene ID*).
- **Schule-Konvention:** Chen-Notation, IHK-konform. Jede Entität hat `<Name>_ID`.

### A4 Kardinalitäten  *(Tag 01)*
- **Lernziele:** 1:1, 1:n, m:n bestimmen mit der **Zwei-Fragen-Methode** („Kann *eine* Person höchstens *ein* Foto geschossen haben?" und umgekehrt).
- **Kernbegriffe:** Kardinalität, 1:1, 1:n (n:1), m:n.
- **Erklärungsidee:** Zwei Fragen stellen, je mit „höchstens 1?" beantworten. Ja = 1, Nein = n/m.
- **Aufgabentypen:** Kardinalität aus Satz bestimmen; Kardinalitäten in ERD eintragen; „Stolperfallen" (Buch vs. Buchexemplar; aktuell vs. historisch; „bloß nicht so voreilig" bei Gemälde/Künstler).
- **Denkfehler:** Seite verwechseln (die Zahl steht am *anderen* Ende!); m:n zwischen Titel und Exemplar; Auftraggeber-Sicht nicht klären. **Merksatz im Quiz:** „Kardinalität hängt von der Definition des Auftraggebers ab".

### A5 Relationales Modell / RDB-Schema  *(Tag 02)*
- **Lernziele:** aus ER-Modell ein RDB-Schema machen: Entität → Tabelle, Attribut → Spalte, Schlüssel eintragen, 1:1/1:n/m:n umsetzen.
- **Kernbegriffe:** RDB-Schema, Tabelle, Spalte, PK, FK, **Hilfstabelle (Zwischentabelle)**, Relationsschema `Mitarbeiter(MitarbeiterNr, Name, …)`.
- **Erklärungsidee:** m:n = Gästeliste mit zwei Spalten „Gast" und „Tisch": die Zwischentabelle ist die Liste, die beide verbindet.
- **Regeln (Schule):** 1:n → FK auf der **n-Seite**; m:n → Hilfstabelle mit zwei FK; 1:1 → FK auf einer Seite, beide Varianten gültig.
- **Aufgabentypen:** *Schema bauen* (Tabellen/Spalten/PK/FK per Klick); Lückentext; „Wo kommt der FK hin?".
- **Denkfehler:** FK auf der 1-Seite; Hilfstabelle ohne zusammengesetzten PK; Pluralnamen/Umlaute.

### A6 ER → RDB (Überführung)  *(Tag 02/05)*
- Wie A5, aber als **durchgängige Aufgabe** (Textbeschreibung → ERD → Schema). Schul-Aufgaben Tag 05 verlangen zusätzlich **Pseudocode** und **Ablaufdiagramm**. Hier als **Zusatzmodul G-3 „Pseudocode & Ablaufplan"** (SPÄTER) vorgesehen, siehe Modul G.

### A7 Normalformen 0NF–3NF  *(Tag 04)*
- **Lernziele:** 1NF (atomar), 2NF (keine Teilabhängigkeit vom zusammengesetzten PK), 3NF (keine transitive Abhängigkeit). Aus einem **Beleg/Formular** oder **Stundenplan** ein 3NF-Schema ableiten.
- **Kernbegriffe:** Normalform, atomar, funktionale Abhängigkeit, Teilabhängigkeit, transitive Abhängigkeit, Redundanz, Anomalie.
- **Voraussetzungen:** A5.
- **Erklärungsidee:** Ein Zettelkasten, in dem „Kundenname" auf jedem Bestellzettel steht: zieht der Kunde um, muss man 40 Zettel ändern. Normalisieren = Kundenkarte anlegen und nur die Nummer notieren.
- **Aufgabentypen:** *Normalisierungs-Assistent* (Schritt für Schritt, F-13); Abhängigkeiten ankreuzen; „In welcher Normalform ist diese Tabelle?"; Formular → Tabellen.
- **Denkfehler:** Zusammengesetzte Spalten nicht zerlegt („Anna Müller" in einer Zelle); 2NF bei Tabellen mit nur einem PK-Attribut (dort automatisch erfüllt); transitive Abhängigkeit übersehen (PLZ → Ort).
- **Schule-Abweichung:** Im Folienbeispiel sind die PK-Markierungen zwischen den Tabellen uneinheitlich. Im Tool saubere, eigene Beispiele verwenden.

---

## Modul B – Tabellen anlegen (DDL)

> **Zentrale MariaDB/SQLite-Falle des ganzen Kurses.** Die Lösungen der Schule nutzen `ALTER TABLE … ADD PRIMARY KEY`, `MODIFY … AUTO_INCREMENT`, `ADD CONSTRAINT … FOREIGN KEY`, `CHANGE`. **SQLite kennt diese Befehle nicht.** Das Tool löst das mit einer **Kompatibilitätsschicht** (`03-architektur.md` §6): MariaDB-DDL wird erkannt, geprüft und in ein SQLite-Äquivalent übersetzt. Die Lernseite zeigt immer den **MariaDB-Befehl** und weist auf Abweichungen hin.

### B1 MariaDB, Strict Mode  *(Tag 03)*
- **Lernziele:** erklären, was der Strict Mode ändert (`STRICT_TRANS_TABLES`): ungültige Werte werden abgelehnt statt stillschweigend „repariert".
- **Kernbegriffe:** Strict Mode, `STRICT_TRANS_TABLES`, `NO_ENGINE_SUBSTITUTION`, implizite Korrektur.
- **Erklärungsidee:** Strenger Türsteher vs. nachsichtiger Türsteher.
- **Aufgabentypen:** Quiz; „Was passiert bei INSERT von NULL in NOT-NULL-Spalte mit/ohne Strict Mode?"
- **MariaDB/SQLite:** *SQLite hat keinen Strict Mode im MariaDB-Sinn.* Es ist von Haus aus locker bei Typen (Text in INT-Spalte wird gespeichert!). NOT NULL dagegen wird auch in SQLite erzwungen. **Das Tool simuliert den Strict-Mode-Effekt** für typische Fälle (zu langer VARCHAR, Text in Zahlenspalte) in der Kompatibilitätsschicht und erklärt den Unterschied im Hinweiskasten.
- **Schule-Abweichung:** Im Beispiel der Folie wird die Wirkung von `INSERT … VALUES (NULL)` ungenau beschrieben; wird im Tool sauber erklärt.

### B2 CREATE / DROP DATABASE, TABLE, USE  *(Tag 03)*
- **Lernziele:** Datenbank/Tabelle anlegen und löschen; `USE`.
- **MariaDB/SQLite:** In SQLite gibt es **kein `CREATE DATABASE`/`USE`** (eine Datei = eine Datenbank). Das Tool **akzeptiert und ignoriert** diese Zeilen (Hinweis „in deinem Browser-Labor gibt es nur eine Datenbank pro Übung") und merkt sich den Namen nur für Anzeige/`SELECT DATABASE()`.
- **Schule-Abweichung:** Die Wiederholungsaufgaben behaupten, `USE` funktioniere in MySQL/MariaDB nicht. **Das stimmt nicht**: `USE` ist dort Standard. Tool lehrt die richtige Aussage und markiert den Widerspruch in einem Hinweis „Achtung bei der Schule-Lösung" (siehe `09`).
- **Denkfehler:** `DROP DATABASE` aus Versehen; Reihenfolge: erst CREATE DATABASE, dann USE.

### B3 Datentypen  *(Tag 03)*
- **Kernbegriffe:** `TINYINT`, `INT`, `BIGINT`, `DECIMAL(p,s)`, `FLOAT`, `CHAR(n)`, `VARCHAR(n)`, `TEXT`, `DATE`, `TIME`, `DATETIME`, `TIMESTAMP`, `NULL`/`NOT NULL`, `AUTO_INCREMENT`, `DEFAULT`.
- **Erklärungsidee:** Datentyp = Schubladengröße und -art.
- **Aufgabentypen:** „Welcher Typ passt?" (PLZ → VARCHAR wegen führender Null; Hausnummer „221b"; Geld → DECIMAL); Zuordnung; Fehlerquiz.
- **Denkfehler:** `INT(11)` bedeutet *nicht* 11 Stellen, sondern nur Anzeigebreite (Zusatzwissen); `FLOAT(7,2)` = 7 Stellen gesamt, 2 Nachkomma (Schule-Definition); Geld in FLOAT (Rundungsfehler).
- **MariaDB/SQLite:** SQLite kennt nur 5 Speicherklassen (NULL, INTEGER, REAL, TEXT, BLOB) und **akzeptiert jeden Typnamen** aus MariaDB, speichert aber lockerer („Typ-Affinität"). `AUTO_INCREMENT` → `INTEGER PRIMARY KEY` (Autowert automatisch). `DATE` ist in SQLite Text im Format `YYYY-MM-DD`. Die Kompatibilitätsschicht hängt bei `INT(11)` die Klammer ab.

### B4 ALTER TABLE  *(Tag 03, 12)*
- **Befehle:** `ADD`, `DROP`, `ADD FOREIGN KEY`, `DROP FOREIGN KEY name`, `CHANGE alt neu typ`, `MODIFY`, `RENAME`, `RENAME COLUMN … TO …`, `RENAME TABLE … TO …`, `SHOW CREATE TABLE`.
- **Erklärungsidee:** Umbau am fertigen Haus.
- **Aufgabentypen:** *Schema aus Bild/Text per ALTER bauen* (Schul-Aufgabentyp: „Implementieren Sie das Schema mit ALTER TABLE"); Einzelbefehl-Aufgaben; „Warum scheitert DROP COLUMN?" (FK noch da → erst FK droppen).
- **Denkfehler:** FK zuerst entfernen, dann Spalte; Name des Constraints (`produkt_ibfk_1`) wird von MariaDB vergeben; bei Tabellen-Umbenennung ändern sich die Constraint-Namen mit.
- **MariaDB/SQLite:** SQLite kann `ADD COLUMN`, `DROP COLUMN`, `RENAME COLUMN`, `RENAME TO`. **Nicht:** `ADD PRIMARY KEY`, `ADD FOREIGN KEY`, `DROP FOREIGN KEY`, `MODIFY`, `CHANGE`. Übersetzung per Tabellen-Neubau (SQLite-Standardverfahren: neue Tabelle, Daten kopieren, alte löschen, umbenennen). Details §6.

### B5 Namensgebung  *(Tag 03)*
- Konventionen: `Tabelle_ID`, FK heißt wie der PK; keine Leerzeichen/Umlaute; einheitliche Schreibweise (Schule: Tabellen **Großbuchstabe am Anfang**, Doku in Chen). **Zusatzwissen:** In MariaDB unter Windows sind Tabellennamen *nicht* groß/klein-sensibel, unter Linux **schon** (Dateisystem). Quiz-Frage.

---

## Modul C – Abfragen (DQL)

> Beispieldaten fürs ganze Modul: **Eigene** Tabellen (Kunde, Produkt, Bestellung, Bestellposition, Mitarbeiter, Lokomotive …). Siehe `03-architektur.md` §4.

### C1 SELECT und Projektion  *(Tag 06, 10)*
- **Lernziele:** `SELECT *`, Spalten auswählen, Alias (`AS`). **Projektion** = Spalten wählen, **Selektion** = Zeilen wählen.
- **Kernbegriffe:** Relation, Attribut, Relationsschema, Tupel, Projektion, Selektion, DQL, Alias.
- **Erklärungsidee:** Tabelle = Fensterscheibe-Raster. Projektion = Spaltenstreifen abdecken; Selektion = Zeilen abdecken.
- **Aufgabentypen:** Query schreiben; Ergebnis vorhersagen; „Ist das Projektion oder Selektion?" (Schul-Tag 10 Aufgabe 1).
- **Denkfehler:** `SELECT *` im Alltag; Spalten mit Leerzeichen im Alias → Anführungszeichen.

### C2 WHERE und Vergleichsoperatoren  *(Tag 06, 07)*
- **Kernbegriffe:** `=`, `<>`/`!=`, `<`, `>`, `<=`, `>=`, `WHERE`.
- **Denkfehler:** `=` statt `==`; String ohne Anführungszeichen; **Zahl als String** (`Baujahr >= "2000"`, die Schule nutzt das so; funktioniert durch implizite Umwandlung, ist aber unsauber; siehe Tag 09 Aufgabe 7).
- **MariaDB/SQLite:** In MariaDB sind `"…"` und `'…'` beide Text. In SQLite sind `"…"` eigentlich Namen (Bezeichner), werden aber notfalls als Text gelesen. **Die Kompatibilitätsschicht wandelt `"Text"` in `'Text'` um**, damit Schul-Syntax läuft; der Hinweiskasten empfiehlt `'…'`.

### C3 Boolesche Algebra: AND, OR, NOT, XOR  *(Tag 06)*
- **Lernziele:** Wahrheitstabellen; Klammern; Vorrang (NOT vor AND vor OR); De Morgan (**Zusatzwissen**); XOR nachbauen.
- **Erklärungsidee:** AND = Zwei Schlüssel für einen Tresor; OR = zwei Türen, eine genügt; NOT = „Alles außer"; XOR = „Entweder-oder".
- **Aufgabentypen:** *Wahrheitstabelle ausfüllen* (F-14); „Welche Zeilen werden gelöscht?" (Morgentest-Typ: 10 DELETE-Bedingungen, Wirkung beschreiben); Bedingung umformen.
- **Denkfehler:** `A OR B AND C` ohne Klammern; `NOT x = 1` vs. `x <> 1`; `PLZ > 10 OR PLZ < 100` ist immer wahr; XOR mit zwei Werten derselben Spalte ist nie wahr.
- **Schule-Abweichung (wichtig):** In den Folien sind die **AND-Wahrheitstabelle** („existiert/unmöglich") und die **OR-Tabelle** (letzte Zeile „falsch, falsch → wahr") **falsch**, und das **XOR-Beispiel** (`Ort='Berlin' AND Ort='Hamburg'`) ist logisch sinnlos. Das Tool lehrt die korrekten Tabellen und zeigt einen Hinweis.
- **MariaDB/SQLite:** `XOR` kennt MariaDB, **SQLite nicht**. Kompatibilitätsschicht: `a XOR b` → `((a) <> (b))` (bei Wahrheitswerten) bzw. `((a) AND NOT (b)) OR (NOT (a) AND (b))`.

### C4 Weitere Operatoren: LIKE, IN, BETWEEN, IS NULL  *(Tag 07, 10)*
- **Lernziele:** `LIKE` mit `%` (beliebig viele Zeichen) und `_` (genau eins); `IN`, `BETWEEN` (Grenzen *eingeschlossen*), `IS NULL`/`IS NOT NULL`; Rechenoperatoren `+ - * / %`.
- **Erklärungsidee:** `LIKE` = Platzhalter beim Kreuzworträtsel.
- **Aufgabentypen:** Muster zu Wörtern zuordnen; Query schreiben („genau 5 Buchstaben" → `_____`).
- **Denkfehler:** `= NULL` statt `IS NULL`; `BETWEEN` ohne Randwerte; `LIKE` ohne Platzhalter.
- **MariaDB/SQLite:** Groß/Klein: MariaDB-`LIKE` ignoriert Groß/Klein meist (Standard-Collation), SQLite-`LIKE` ignoriert es nur für ASCII-Buchstaben. Für den Kurs meist deckungsgleich; Umlaute testen (Kompatibilitätsschicht: Umlaut-Normalisierung nur für `LIKE`, **Zusatzwissen**-Hinweis).

### C5 ORDER BY, LIMIT, DISTINCT  *(Tag 06, 07)*
- **Kernbegriffe:** `ORDER BY a, b DESC`, `LIMIT n`, `LIMIT offset, n`, `DISTINCT`.
- **Denkfehler:** `LIMIT 1,2` heißt *überspringe 1, zeige 2* (Schul-Aufgaben nutzen genau das); `DESC` gilt nur für die Spalte direkt davor; `ASC` ist Standard.
- **MariaDB/SQLite:** `LIMIT offset, n` funktioniert in beiden.

### C6 Aggregatfunktionen  *(Tag 07)*
- **Kernbegriffe:** `COUNT(*)`, `COUNT(spalte)` (zählt NULL **nicht**), `COUNT(DISTINCT …)`, `SUM`, `AVG`, `MIN`, `MAX`.
- **Erklärungsidee:** Kassenzettel unten: Summe, Anzahl, Durchschnitt.
- **Aufgabentypen:** Query schreiben; Ergebnis vorhersagen; „Warum liefert COUNT(spalte) weniger?".
- **Denkfehler:** Aggregat in `WHERE`; nicht-aggregierte Spalte neben Aggregat ohne GROUP BY; `AVG` ignoriert NULL.

### C7 GROUP BY und HAVING  *(Tag 07)*
- **Lernziele:** „PRO …" = GROUP BY. Reihenfolge der Auswertung: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`. WHERE filtert **Zeilen vorher**, HAVING filtert **Gruppen nachher**.
- **Erklärungsidee:** Post in Fächern sortieren (GROUP BY), dann nur Fächer mit mehr als 3 Briefen ansehen (HAVING).
- **Aufgabentypen:** „PRO …"-Aufgaben aus 1–3 Tabellen; Entscheiden „WHERE oder HAVING?"; Auswertungsreihenfolge sortieren (Drag & Drop, F-15).
- **Denkfehler:** Gruppieren nach Name statt nach ID (zwei Kunden „Müller" werden zusammengezählt); `COUNT(*)` bei LEFT JOIN zählt auch NULL-Zeilen.
- **Schule-Konvention:** Die Schule nutzt **Kommajoins** (`FROM a, b WHERE a.id = b.id`) für Mehrtabellenabfragen. Das Tool lehrt zuerst diese Schreibweise (damit Schullösungen verständlich sind) **und** parallel die moderne `JOIN … ON` (in E1).
- **MariaDB/SQLite:** Beide erlauben „nackte" Spalten im SELECT, die nicht in GROUP BY stehen (MariaDB-Standard ohne `ONLY_FULL_GROUP_BY`, SQLite sowieso). Hinweis „Das ist Glück, kein Standard-SQL".

### C8 Skalare Funktionen  *(Tag 08)*
- **Gruppen:** Zeichenketten (`UPPER`, `LOWER`, `LENGTH`, `CONCAT`, `LEFT`, `RIGHT`), Mathematik (`ROUND`, `ABS`, `CEIL`, `FLOOR`), Datum/Zeit (`NOW`, `CURDATE`, `CURTIME`, `YEAR`, `MONTH`, `DAY`, `DATE_FORMAT`), Typumwandlung (`CAST`, `CONVERT`).
- **Erklärungsidee:** Funktion = Maschine: ein Wert rein, ein Wert raus. Skalar = *ein* Wert (Aggregat = viele Werte → einer).
- **Aufgabentypen:** Query schreiben; Rundungstabelle (`ROUND/CEIL/FLOOR` bei negativen Zahlen, wichtiger Stolperstein: `CEIL(-10.75) = -10`); Ergebnis vorhersagen; „Welche Funktion?".
- **Denkfehler:** `LENGTH` zählt in MariaDB *Bytes* (Umlaut = 2), `CHAR_LENGTH` zählt Zeichen (**Zusatzwissen**); `ROUND(5.5) = 6`, `ROUND(-5.5) = -6`; `CEIL` vs. `ROUND`.
- **MariaDB/SQLite (viele Unterschiede!):**

| MariaDB | SQLite | Tool-Lösung |
|---|---|---|
| `NOW()`, `CURDATE()`, `CURTIME()` | nicht vorhanden (`datetime('now')`) | als eigene Funktion eingebaut |
| `YEAR()`, `MONTH()`, `DAY()` | `strftime('%Y', …)` | eigene Funktionen |
| `DATE_FORMAT(d,'%Y-%m')` | `strftime` | eigene Funktion (Formatzeichen-Übersetzung) |
| `CONCAT(a,b)` | `a \|\| b` | eigene Funktion |
| `LEFT()`, `RIGHT()` | `substr` | eigene Funktionen |
| `CEIL`, `FLOOR`, `ROUND` | je nach sql.js-Build | prüfen, sonst eigene |
| `CAST(x AS UNSIGNED)` | anders | Umschreiben auf `CAST(… AS INTEGER)` (nur nicht-negativ) |
| `IFNULL(a,b)` | `IFNULL` ✔ | – |
| `LENGTH` | Zeichen statt Bytes | Hinweis |

Zeitabhängige Funktionen (`NOW`) liefern bei jedem Start andere Werte: **automatische Prüfung** darf sie nie direkt vergleichen, siehe `03-architektur.md` §5.

### C9 Systemfunktionen  *(Tag 08)*
- `DATABASE()`, `USER()`, `VERSION()`. Schule-Beispiel: Version „8.0.36" (das ist eine MySQL-Nummer, MariaDB meldet z. B. „10.4.x-MariaDB"). Im Tool **simuliert** (feste Werte) mit Hinweis.

---

## Modul D – Daten ändern (DML)

### D1 INSERT  *(Tag 06, 09)*
- Varianten: mit Spaltenliste, ohne, mehrere Zeilen, `DEFAULT` für AUTO_INCREMENT.
- **Denkfehler:** Reihenfolge bei FK (erst Eltern, dann Kind: *Schule-Datei `DB_Lokomotiven2.txt` hat die falsche Reihenfolge*); Spaltenzahl ≠ Wertezahl; Text ohne Anführungszeichen; Datumsformat `YYYY-MM-DD`.

### D2 UPDATE  *(Tag 09)*
- `UPDATE … SET … WHERE`. **Denkfehler:** WHERE vergessen = alle Zeilen. Schul-Aufgabentyp: *„Welche der 10 UPDATEs werden nicht ausgeführt? Begründe."* (unbekannte Spalte, FK-Verletzung, Syntaxfehler, implizite Typumwandlung). → Aufgabentyp **„Fehler vorhersagen"** (F-16).

### D3 DELETE  *(Tag 06, 09)*
- `DELETE FROM … WHERE`; Unterschied zu `DROP`/`TRUNCATE`. **Denkfehler:** `DELETE` ohne WHERE; „weder … noch" richtig in Logik übersetzen (`NOT a AND NOT b`). Schul-Aufgabe erklärt, warum DELETE trotz FK-Prüfung klappt: *es existiert kein betroffener Datensatz bzw. niemand verweist auf die Hilfstabelle*.
- **MariaDB/SQLite:** `DELETE tabelle WHERE …` (ohne FROM; kommt in einer Schulfolie vor) ist in MariaDB **ein Syntaxfehler** und in SQLite ebenfalls. Hinweis im Tool.

### D4 Anomalien  *(Tag 09)*
- Einfüge-, Lösch-, Änderungsanomalie. Erklärungsidee: schlecht sortierter Ordner. **Aufgabentyp:** Anomalie erkennen.
- **Schule-Abweichung:** Die Definition der Einfügeanomalie in der Folie ist ungenau (Beispiel zeigt eher eine FK-Verletzung). Tool nutzt eigene, korrekte Beispiele.

### D5 Referenzielle Integrität  *(Tag 09, 10)*
- `FOREIGN KEY … ON DELETE/UPDATE RESTRICT | CASCADE` (Schule). **Zusatzwissen:** `SET NULL`, `NO ACTION`.
- **Merksatz:** RESTRICT = verhindern, CASCADE = mitziehen.
- **Aufgabentypen:** Tabellen nach Befehl zeichnen (vorher/nachher); Wahr/Falsch; „RESTRICT oder CASCADE sinnvoller?"; Constraint nachträglich ändern (`DROP FOREIGN KEY`, dann `ADD CONSTRAINT`).
- **MariaDB/SQLite:** In SQLite muss `PRAGMA foreign_keys = ON` gesetzt sein (**Tool setzt es immer**). Fehlertexte unterscheiden sich → Fehler-Erklärer (F-9).

---

## Modul E – Mehrere Tabellen

### E1 CROSS JOIN und INNER JOIN  *(Tag 11)*
- Kartesisches Produkt, `INNER JOIN … ON`, Alias (`AS`), Gleichheit von Kommajoin und JOIN.
- **Erklärungsidee (Schule: Partygäste):** Einladungsliste vs. Gästeliste. INNER = nur die, die auf **beiden** Listen stehen. (Eigene Beispiele: Kursanmeldung vs. Anwesenheit.)
- **Denkfehler:** ON vergessen = Kreuzprodukt (Zeilenexplosion); falsche Spalten verknüpft.

### E2 LEFT, RIGHT, FULL OUTER JOIN  *(Tag 11)*
- Welche Zeilen bleiben erhalten; NULL für fehlende Partner; **Anti-Join** (`LEFT JOIN … WHERE rechts.id IS NULL`) = „Wer hat nie …?"; „für **jeden** X …" heißt LEFT JOIN. `COUNT(spalte)` statt `COUNT(*)` bei LEFT JOIN.
- **MariaDB/SQLite:** MariaDB hat **kein** `FULL OUTER JOIN` (Schule: per `UNION` von LEFT und RIGHT). SQLite ≥ 3.39 hat FULL/RIGHT JOIN. Tool lehrt die MariaDB-Variante und lässt beides zu.
- **Schule-Abweichung:** Folienbeispiele nennen im Text „Anna/Ben/Clara/David", die Tabelle zeigt „Alice/Bob/Carol/Dave"; Tippfehler `e.g.EinName`; „Im Gegensatz zu UNION" (gemeint: UNION ALL).

### E3 Self-Join  *(Tag 11)*
- Eine Tabelle zweimal mit Alias (`k1`, `k2`); Beispiele: „gleicher Nachname wie Kunde 3", „teuerstes Produkt ohne MAX" (Anti-Join mit `<`).

### E4 UNION / UNION ALL  *(Tag 11)*
- Duplikate behalten oder entfernen. **Zusatzwissen:** `INTERSECT`, `EXCEPT` (Folie nennt sie nur als Stichworte).

### E5 IFNULL  *(Tag 11)*
- NULL durch Ersatzwert; Typmischung (`IFNULL(zahl,'Kein Eintrag')`) zeigen.

### E6 Subselect  *(Tag 12)*
- Innere zuerst, äußere danach; **von innen nach außen lesen**; Skalar-Subselect (`= (SELECT MAX…)`), Listen-Subselect (`IN`, `= ANY`), „alle teuersten Produkte" (`= MAX` mit Ties).
- **Aufgabentypen:** Frage zerlegen (innere/äußere Abfrage) per Klick; Query schreiben; „Subselect oder JOIN?".
- **Denkfehler:** Subselect liefert mehrere Zeilen, äußere erwartet eine (`=` statt `IN`); `LIMIT` im Subselect.
- **MariaDB/SQLite:** `= ANY (…)` kennt SQLite **nicht** → Kompatibilitätsschicht: `ANY` → `IN`.

### E7 Views  *(Tag 12)*
- `CREATE VIEW v_name AS SELECT …`; View = gespeicherte Abfrage („Lesezeichen für eine Abfrage"); View in Subselect/JOIN verwenden; Namenskonvention `v_`.
- **Schule-Abweichung:** Die Folie zu Tag 12 behandelt **keine Views**, die Aufgaben verlangen sie aber. Das Tool erklärt Views vollständig selbst (**Zusatzwissen**-Anteil größer).
- **MariaDB/SQLite:** `CREATE VIEW` ✔; `CREATE OR REPLACE VIEW` ✘ (→ `DROP VIEW IF EXISTS` + Create).

---

## Modul F – Rechte (DCL)  *(Tag 13)*

- **Inhalte:** Nutzer anlegen (`CREATE USER 'a'@'localhost' IDENTIFIED BY 'pw'`), globale Rechte (`GRANT SELECT ON *.* TO …`), lokale Rechte (`GRANT SELECT, INSERT ON db.tabelle TO …`), Rechte auf Views, `SHOW GRANTS`, `REVOKE`, `DROP USER`; Host-Bedeutung (`localhost` vs. IP); neuer Nutzer = keine Rechte; Prinzip der minimalen Rechte.
- **Erklärungsidee:** Hausschlüssel: Generalschlüssel (`*.*`) vs. nur der Schlüssel zum Briefkasten (eine Tabelle).
- **Aufgabentypen:** *GRANT-Simulator* (F-18): Befehle eingeben, simulierter Server antwortet mit MariaDB-Texten (`SELECT command denied to user …`); „Welcher Nutzer darf was?"; Zuordnen.
- **MariaDB/SQLite:** SQLite hat **kein Rechtesystem**. Das Tool braucht eine **eigene Mini-Simulation** (reine JavaScript-Logik, keine echte Datenbank). Die Schule arbeitet mit der `mysql`-Konsole in XAMPP (Folien bestehen hier fast nur aus Screenshots; Inhalte per Bildansicht erschlossen).
- **Schule-Abweichung:** Aufgabe nennt DB-Namen uneinheitlich (`Online_Shop`, `OnlineShop`, `Geld_her`).

---

## Modul G – Prüfungstraining

- **G-1 Wiederholungs-Mischungen** (Schul-Tage 05, 10, 12): gemischte Sets je Modul.
- **G-2 Prüfungssimulation:** Zeitlimit, Mischung aus Theorie (ER, Normalform, Kardinalität) und SQL; Auswertung nach Themen.
- **G-3 Pseudocode & Ablaufplan** (Schul-Tag 05; SPÄTER): Algorithmen (Beispiel: Schaltjahr) in Pseudocode schreiben, Ablaufdiagramm ordnen; Lernziel: erkennen, **wann ein ERD sinnvoll ist und wann nicht**.
- **G-4 Mehrfachwahl-Fragen** „Welche Aussage stimmt?" (Schul-Stil Tag 05/10/13).

---

## Schwierigkeit und Stolperstellen je Tag (Kurzprofil)

| Tag | Schwierigkeit | Haupt-Stolperstellen |
|---|---|---|
| 01 | leicht–mittel | Kardinalitäts-Seite, Beziehung mit Attributen, 5-stellige Beziehung |
| 02 | mittel | m:n → Hilfstabelle, FK auf n-Seite |
| 03 | mittel | `ALTER`-Syntax, FK-Namen, Strict Mode |
| 04 | mittel–schwer | Teil- vs. transitive Abhängigkeit, Beleg/Stundenplan lesen |
| 05 | mittel | Pseudocode/Ablaufplan, Mehrfachwahl |
| 06 | mittel | Logik („weder noch"), LIMIT mit Offset |
| 07 | mittel–schwer | GROUP BY mit 3–6 Tabellen, HAVING vs. WHERE |
| 08 | leicht–mittel | Rundung negativer Zahlen, LEFT JOIN-Zählung |
| 09 | mittel | Fehlermeldungen vorhersagen, CASCADE/RESTRICT |
| 10 | leicht–mittel | Wiederholung, LIKE-Muster |
| 11 | schwer | Self-Join, Anti-Join, mehrere LEFT JOINs |
| 12 | schwer | Subselect-Zerlegung, Views |
| 13 | mittel | Host/Rechteebenen, `mysql`-Konsole |
