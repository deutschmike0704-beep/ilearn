# 09 – Offene Fragen, Risiken, Lesestand

## A. Was nicht vollständig gelesen werden konnte (ehrlicher Lesestand)

| Bereich | Stand |
|---|---|
| Alle **Texte** (PDF, DOCX, SQL, Dia, TXT) | **vollständig ausgelesen** (165 Textauszüge). Gelesen wurden die Folien aller 11 verschiedenen PDFs, alle Aufgaben, alle Lösungsvorschläge, alle Beispiel-SQL-Dateien, alle 23 Dia-Diagramme (als Textliste). |
| **Bilder in DOCX-Aufgaben** (78 Stück) | Nur **6 angesehen** (Verkaufsbeleg Tag 04 A1, Loks-Schema Tag 09, Ehe-Tabelle Tag 11, Kurs-Tabelle Tag 12 sowie 2 Folienseiten Tag 13). Die übrigen enthalten – nach Dateinamen und Aufgabentext zu urteilen – **Datentabellen und Schemabilder**, die für die **Aufgabenstellung** nötig sind (z. B. Tag 03 A1–A3 und Tag 04 A1–A2: Schemas/Formulare; Tag 06 FPA: Eingabedaten; Tag 07 FPA2: Bank-Daten; Tag 09 A1: Loks-Daten und Tabellen; Tag 11/12: Tabellenausschnitte). **Für den Bauplan reichte die Aufgabenart; für `/neues-thema` müssen Bilder grundsätzlich angesehen werden** (so steht es im Befehl). |
| **PDF-Abbildungen** (ERD-Beispiele, Tabellen in Abbildungen) | Nicht einzeln angesehen (Text ist vollständig). Besonders **Tag 13** besteht überwiegend aus Screenshots; 2 von 14 Seiten wurden angesehen, die Befehle (`CREATE USER`, `GRANT SELECT ON *.* TO …`, `GRANT … ON db.tabelle`, `SHOW GRANTS`, `REVOKE`, `DROP USER`) lassen sich aus Folientext und Lösungsvorschlag rekonstruieren. |
| `OnlineShop`-Daten | Die Schule nutzt eine Datenbank „OnlineShop“ (Kunde, Abrechnung, Produkt, Hersteller, Spedition) in Tag 03, 07, 11, 12, 13. Das **Schema** ist bekannt (Tag 03 Lösung). Die **Daten** liegen im Material **nicht als Textdatei** vor (evtl. nur im Unterricht erzeugt oder in Bildern). Das Tool braucht sie nicht (eigene Daten). |
| `.docx` Tabellen | Als Textfolge ausgelesen; Struktur nur im Zusammenhang erkennbar (z. B. Stundenplan Tag 04 A3 vollständig lesbar, Datentabellen in Tag 10 gut). |
| `jF6H6Imp.zip.part` | Absichtlich **nicht** weiter geöffnet (Spielmod-Software, kein Kursmaterial). |
| Ordner `Tag 14` | leer. |

**Dateien, die Probleme machten (Werkzeug-Probleme, alle gelöst):**
1. `pdftotext` gab Umlaute zunächst falsch aus → `-enc UTF-8` ergänzt.
2. `.sec` hat zwei verschiedene Inhalte (Diagramm/Text) → Dateikopf-Erkennung.
3. `docx`-Aufgaben mit Schemata nur als Bild → Bildextraktion ergänzt.
4. Kein `pdftoppm`/`python-docx` vorhanden → `pypdfium2` bzw. Eigenbau mit `zipfile`.

## B. Fehler und Ungenauigkeiten im Schulmaterial (das Tool lehrt die korrekte Version)

Diese Punkte sind für **die Inhaltsplanung** wichtig, damit du in der Schule nichts Falsches lernst **und** weißt, wo die Unterlagen abweichen. (Der Befehl `/neues-thema` soll solche Stellen jeweils melden.)

| # | Stelle (Tag) | Befund | Folge im Tool |
|---|---|---|---|
| 1 | Folien Tag 06, AND-Tabelle | Wahrheitstabelle falsch beschriftet („existiert/unmöglich“ statt wahr/falsch) | Korrekte Tabelle, Hinweiskasten |
| 2 | Folien Tag 06, OR-Tabelle | Letzte Zeile (falsch, falsch) ist mit „wahr“ angegeben, richtig ist „falsch“ | wie oben |
| 3 | Folien Tag 06, XOR-Beispiel | `Ort='Berlin' AND Ort='Hamburg'` ist nie wahr; Beispiel „entweder … oder“ funktioniert nur zufällig | Korrektes XOR-Beispiel mit zwei verschiedenen Spalten |
| 4 | Tag 12, Wiederholungsaufgaben | Behauptung „`USE` funktioniert nicht in MySQL/MariaDB“ ist **falsch** | richtig stellen |
| 5 | Folien Tag 12 | Titel nennt **Views**, Folie behandelt sie nicht; Aufgaben verlangen sie | eigene vollständige Erklärung |
| 6 | Tag 12, Datei `…A1_INSERTsql.sec` | enthält keine INSERTs, sondern eine ganz andere Tabelle `Kunde` (Name passt nicht zum Inhalt); die zugehörige Datei `…_CREATEsql.sec` hat nur das Schema | Keine Daten übernommen; Hinweis |
| 7 | Tag 12, Lösung A1 Nr. 1 | Am Ende ein `SELECT * FROM v_bestandene_studenten;` (View aus einer anderen Aufgabe) | – (nur Hinweis) |
| 8 | Tag 10, `DB_Lokomotiven2.txt` | `INSERT` in `Lokomotive` **vor** `INSERT` in `Hersteller` → mit Fremdschlüssel-Prüfung Fehler | Lehrbeispiel „Reihenfolge beim Einfügen“ |
| 9 | Tag 10, Lösung Aufgabe 2 | Lösung enthält Aufgaben (`AVG`, `Antriebsart`), die in der Aufgabe nicht stehen/anders heißen; Spaltenname `Antriebsart` statt `Antrieb` | Hinweis, eigene saubere Aufgabe |
| 10 | Tag 10, Aufgabe 5 | Antwortoptionen doppelt mit „B)“ beschriftet; `ON DELETE GROUP BY/LIMIT` sind absichtlich Unsinn | OK, aber Hinweis |
| 11 | Folien Tag 09 | „Einfügeanomalie“ wird mit einer FK-Verletzung erklärt; `DELETE Lokomotive WHERE …` ohne `FROM`; ON UPDATE Tippfehler | richtige Anomalien-Beispiele |
| 12 | Folien Tag 03 | „CREATE TABLE Kunde;“ ohne Spalten (unvollständig); Datentyp-Tabelle im PDF verrutscht; „CHANCE“ statt CHANGE; Strict-Mode-Erklärung ungenau (NULL-Beispiel); Behauptung „Tabellen in PostgreSQL klein, in MySQL groß geschrieben“ ist als Regel zu einfach | richtige Erklärung; Hinweis |
| 13 | Folien Tag 08 | Mehrere Beispiele mit falscher Zuordnung (`ROUND(Preis)` mit Ausgabe „12.35“ und Erklärung „auf 2 Stellen“; `CONCAT` mit der Beschreibung „Länge“; `CAST(Preis AS UNSIGNED)` als „Text in Zahl“; `CURDATE()` Beschreibung „aktuelles Datum und Uhrzeit“); `VERSION()` mit „8.0.36“ (MySQL-Nummer) | richtige Beispiele |
| 14 | Folien Tag 07 | Schreibfehler in Stichwörtern (`WGERE`, `BEETWEEN`, `LIMT`) | – |
| 15 | Folien Tag 11/12 | Beispieltext nennt „Anna/Ben/Clara/David“, Tabelle zeigt „Alice/Bob/Carol/Dave“; `e.g.EinName` statt `eg.EinName`; „Im Gegensatz zu UNION“ (gemeint: UNION ALL) | – |
| 16 | Lösungen Tag 07 | Gruppieren nach Namen statt ID (Lösung vermerkt es selbst); `COUNT(*)`/`MIN`-Mischformen | Hinweis „schöner: nach ID“ |
| 17 | Lösung Tag 12 A1 Nr. 1 | `= ANY (…)` mit überflüssigem Doppel-JOIN | Eigene saubere Alternative |
| 18 | Tag 13 | Datenbanknamen uneinheitlich (`Online_Shop`, `OnlineShop`, `Geld_her`) | – |
| 19 | Allgemein | Anführungszeichen in Word-Dokumenten sind teils **typografisch** („ “); wer das 1:1 kopiert, bekommt Syntaxfehler | Fehler-Erklärer erkennt es |
| 20 | Hinweis Tag 11 | Ordnername „JOINs (ohne t(!!!))“ ist ein Wortspiel („Joint“); im Tool neutral benennen | – |

## C. Offene Fragen (bitte entscheiden, ggf. beim Überarbeiten des Bauplans)

1. **Aufbau und Gewichtung der echten Prüfung (Bausteinprüfung/IHK):** Das Material erwähnt eine „Bausteinprüfung“ am Ende der 3. Woche (Tag 13). Format (Dauer, Fragetypen, Punkte, erlaubte Hilfsmittel) ist **nicht bekannt**. Hat die Schule Beispielklausuren? Davon hängt die Gewichtung in F-8 ab.
2. **Wie genau muss MariaDB nachgebaut werden?** Vorschlag: Kursumfang (nur das, was in den Aufgaben vorkommt). Alternative für später: echtes MariaDB im Browser ist nicht praktikabel. Entscheidung: bei Kursumfang bleiben, Grenzen offen sagen (`03` §6.6).
3. **Schul-Tagesnummern im öffentlichen Repo:** `schule_bezug.tage` verrät die Gliederung des Kurses. Vorschlag: nur Nummern, keine Titel/Zitate; alternativ Feld beim Build entfernen. Ich empfehle: **Feld im öffentlichen Build entfernen**, lokal behalten.
4. **Strict-Mode-Nachbau:** Reicht der Nachbau von Länge/Typ/NOT NULL/Datum (`03` §6.4)? Der Strict-Mode-Ausschalter („ohne Strict kürzt MariaDB“) ist nur für das Thema B1 gedacht. Entscheidung: Soll der Aus-Modus überhaupt gebaut werden (Aufwand: mittel)?
5. **Schreibweise `JOIN`:** Die Schule lehrt Mehrtabellen-Abfragen mit Komma-Joins; moderne Praxis ist `JOIN … ON`. Im Plan: erst Schul-Stil, dann `JOIN`. Soll das Tool **beide gleichberechtigt** prüfen (ja, vorgeschlagen) oder Komma-Joins als „veraltet“ markieren (nein, Prüfungsstil)?
6. **Datenschutz und Nutzerzahl:** Soll die Seite nur für dich (nicht verlinkt) oder öffentlich und beworben sein? Das beeinflusst Impressumspflicht (`06` §8).
7. **Sprache der Spaltennamen in Beispieldaten:** Deutsch ohne Umlaute (wie Schule) oder Englisch? Vorschlag: **Deutsch ohne Umlaute** (`kunde_id`, `nachname`), weil das der Schule und Prüfung entspricht.
8. **Tag 05/Pseudocode/Ablaufplan:** Gehört nicht zu SQL, kommt aber im Kurs vor. Soll das Tool es abdecken (F-23, Vorschlag SPÄTER) oder bewusst nicht?
9. **Lizenz:** MIT (Code) + CC BY-NC-SA 4.0 (Inhalte) ist ein Vorschlag. Alternativen: komplett MIT; oder Repo privat lassen und Seite nur über Pages mit Zugriffsschutz (nicht möglich ohne Bezahlkonto).
10. **Name:** „SQL-Lernpfad“ ist Arbeitstitel; Schulname soll **nicht** vorkommen.
11. **Wo entsteht das Projekt?** Vorschlag: `C:\Users\deuts\Desktop\sql-lernpfad\` (getrennt vom Ordner `SQL-Kurs`). Das Schulmaterial wird dorthin **kopiert** (`material/`). Alternative: `material/` als Verweis (Pfad in `config.json`) statt Kopie, damit es **gar nicht** im Projektordner liegt (sicherer, etwas umständlicher).

## D. Risiken und Gegenmaßnahmen

| Risiko | Wirkung | Gegenmaßnahme |
|---|---|---|
| **sql.js auf älteren Handys** (WebAssembly, Speicher) | Seite startet nicht / langsam | Mindestanforderung festlegen: iOS ≥ 14 / Android-Chrome ≥ 90 (WebAssembly seit 2017 breit verfügbar). **Klassischer Worker** (kein `type: module`) wegen Safari < 15. Fallback auf Hauptthread. Bei Nichtunterstützung klare Meldung + Lernseiten ohne SQL bleiben nutzbar (SQL wird erst bei Bedarf geladen). Test auf mindestens einem älteren Android-Gerät und einem iPhone in Phase 5. |
| **Größe der WASM-Datei** (~1 MB, mobiles Netz) | Erststart dauert | Nachladen erst beim ersten SQL-Bedarf; Caching (`Cache-Control` durch GitHub Pages) und später Service Worker (F-25); Ladeanzeige. |
| **Größe der Beispieldaten** | Ladezeit/Speicher | Grenzen: ≤ 300 Zeilen je Datenbank, ≤ 15 Tabellen (`03` §4.3); Build-Prüfung meldet Überschreitung. |
| **Unterschiede MariaDB ↔ SQLite** | Falsches Lernen | Kompatibilitätsschicht + Hinweiskästen + Tests (`03` §6); Liste bekannter Abweichungen: Ganzzahl-Division, Groß/Klein-Vergleich (`NOCASE` nur ASCII), `LENGTH` Bytes/Zeichen, `ROUND` bei Kommazahlen (Binär-Gleitkomma vs. DECIMAL), Fehlermeldungstexte, Sortierung mit Umlauten, `GROUP BY`-Verhalten, `FLOAT(7,2)`-Rundung beim Speichern (MariaDB rundet auf 2 Stellen, SQLite nicht), `TIMESTAMP`-Verhalten, kein `ON UPDATE CURRENT_TIMESTAMP`. |
| **sql.js-Build hat nicht alle Funktionen** (z. B. `CEIL/FLOOR`, FULL/RIGHT JOIN nur ab SQLite 3.39) | Funktionen fehlen | Phase 3: Versions-Check; fehlende Funktionen als eigene Funktionen; Mindestversion festlegen. |
| **Eigener DDL-Parser** (`ALTER`/`CREATE`) deckt nicht alles ab | Schul-Aufgaben scheitern | Parser nur für **Kursumfang** (Liste `03` §6.3), mit Tests aus den Schul-Lösungsmustern; unbekannte Syntax → freundliche Meldung statt Absturz. Quelle weiterer Fälle: Fehlerprotokoll („war das hilfreich?“). |
| **Ergebnisvergleich ist zu streng/zu locker** | Frust oder falsche Sicherheit | Stufen ✔/◐/✘, Gegenprobe, Ties-Prüfung im Test, Rückmeldungstexte pro Übung. |
| **Musterlösung falsch** | Falsches Lehren | `teste_loesungen.mjs` Pflicht; Quiz/Karten mit Quellenverweis auf Thema; Fehlermeldung „Fehler melden“-Link. |
| **KI-erzeugte Inhalte enthalten Fehler** | Falsches Lehren | Jede Übung wird **ausgeführt**; Theorie-Aussagen gegen Material (Schulstoff) und Fachwissen geprüft; `zusatzwissen` gekennzeichnet; Inhaltsfreigabe durch dich (Stichproben, `04` §5). |
| **Urheberrecht** | Abmahnung/Vertragsproblem | Vier Schutzmaßnahmen (`00` §4), Hook, Checkliste, eigene Beispiele; im Zweifel Rücksprache mit der Schule. |
| **Material-Lesen unvollständig** (Bilder) | Lücken in Inhalten | Bilder immer ansehen (Befehl), Abschlussbericht nennt Lücken. |
| **`localStorage` gesperrt/gelöscht** | Fortschritt weg | Banner, Export/Import, Hinweis nach 14 Tagen. |
| **Handy: Autokorrektur zerstört SQL** | Frust | Attribute `autocapitalize/autocorrect/spellcheck` aus, Hilfsleiste, Hinweis „Smart Quotes“ im Fehler-Erklärer. |
| **Endlosschleifen/Rekursion, riesige Ergebnisse** | Seite hängt | Worker mit Zeitlimit und Abbruch, Ergebnis-Limit (`02` F-3). |
| **GitHub Pages-Ausfall/Änderungen** | Seite nicht erreichbar | Statisch, daher leicht auf andere Hoster (Netlify/Cloudflare Pages) umziehbar; Offline-Modus (F-25). |
| **Windows-Pfade/Umlaute in Ordnernamen** („Aufgaben“, „Ordner mit Komma“) | Skripte scheitern | Skripte nutzen Python/Node-Pfade (Unicode); getestet am vorhandenen Material. |
| **Sehr viele Inhalte für eine Person** | Projekt wird nie fertig | MVP nach Phase 9, danach Themenweise; `/neues-thema` automatisiert den Großteil. |

## E. Entscheidungen, die ich getroffen habe (kannst du ändern)
- **Vanilla JS statt Framework** (Einfachheit, keine Build-Kette für Anfänger). Wenn ein Design-Plugin eine Komponentenbibliothek bevorzugt, nur `site/` ist betroffen, nicht `inhalte/`.
- **Hash-Routing** statt echter Pfade.
- **Inhalte in JSON** statt Markdown (maschinell prüfbar, von `/neues-thema` erzeugbar). Erklärtexte darin sind Markdown-light.
- **Eigener ER-Zeichner** statt Bibliothek.
- **Beispieldatenbanken als MariaDB-SQL-Skripte**, die durch die Kompatibilitätsschicht laufen (testet sie zugleich).
- **Karteikarten nach Leitner-Boxen** (einfach, offline).
- **Commit der Build-Ausgabe `docs/`** (damit Pages ohne CI läuft).

## F. Was ich nicht sicher entscheiden konnte
- Ob `CEIL/FLOOR/ROUND`-Verhalten im konkreten sql.js-Build identisch ist (wird in Phase 3 gemessen).
- Genaue Gewichtung/Umfang der Prüfung (Frage C1).
- Ob `INTERSECT/EXCEPT`, `UNION` mit `ORDER BY`, `CROSS JOIN` mit Alias zum Prüfungsstoff gehören (Folien nennen sie nur kurz).
- Ob Tag 13 in der Prüfung als Konsolen-Aufgabe oder als Theorie drankommt (bestimmt Priorität von F-18).
- Wie weit Tag-05-Themen (Pseudocode/Ablaufplan) im Tool abgebildet werden sollen.
