# 00 – Überblick

> Dieser Bauplan beschreibt ein Lernwerkzeug. **Es wird in dieser Phase nichts gebaut.**
> Alle Dateien in `bauplan/` sind so geschrieben, dass eine andere Person oder KI-Sitzung sie ohne Rückfragen umsetzen kann.

## 1. Was ist das Tool?

Eine **Lern-Website für SQL**, die komplett im Browser läuft. Arbeitstitel: **„SQL-Lernpfad"**.

- **Für wen:** Für mich (Umschüler Fachinformatiker Anwendungsentwicklung) und später ggf. Mitlernende. Anfänger, die SQL so lernen wollen, wie es in der Schule (WBS Training, Modul „DB1") drankommt und wie es in der IHK-Prüfung gefragt wird.
- **Ziel:** *„Von null bis prüfungsreif"*. Man startet bei „Was ist eine Datenbank?" und endet bei Prüfungssimulationen, die dem Stil der Bausteinprüfung ähneln.
- **Prinzip:** erklären → ausprobieren → üben → prüfen lassen → wiederholen. Alles auf Deutsch, in einfacher Sprache.

## 2. Rahmenbedingungen (fest)

| Punkt | Entscheidung |
|---|---|
| Hosting | Statische Website über **GitHub Pages** |
| Zugriff | Handy und jeder Rechner, **kein Server, kein Login, keine Konten** |
| SQL-Engine | **sql.js** (= SQLite, kompiliert zu WebAssembly, läuft im Browser) |
| Speicherung | Nur im Browser (`localStorage`), abgesichert (siehe `03-architektur.md`) |
| Sprache | Deutsch |
| Schulsystem | Im Unterricht wird **MariaDB** (über XAMPP/phpMyAdmin) genutzt, nicht SQLite |

**Wichtigste Folge:** SQLite und MariaDB sind *ähnlich, aber nicht gleich*. Ein großer Teil des Schulstoffs (Tag 03 DDL, Tag 08 Funktionen, Tag 09 Fehlermeldungen, Tag 13 Rechte) läuft in SQLite nicht 1:1. Deshalb gibt es im Plan eine **Kompatibilitätsschicht** (`03-architektur.md`, Abschnitt 6) und eigene **MariaDB-Hinweise** pro Thema (`01-lernpfad.md`).

## 3. Was im Schulmaterial wirklich liegt (Ist-Zustand)

Das Material weicht von der ursprünglichen Beschreibung ab. Tatsächlich vorhanden:

- **Tag 01 bis Tag 13** (nicht nur bis 10), je ein Ordner, meist mit Unterordner `Aufgaben`.
- **Folien liegen als PDF vor** (11 verschiedene Dokumente, Kürzel `h_db1_WW_TT_01.pdf`), **nicht als .pptx**. Der Ordner „Tag 01" enthält zusätzlich Kopien fast aller späteren PDFs.
- **Aufgaben und Lösungen als .docx** (70 Dateien).
- **Dateiendung `.sec`** (68 Dateien): Das ist **keine eigene Technik**, sondern nur eine umbenannte Endung. Zwei Sorten:
  - **gzip-komprimierte Dia-Diagramme** (ER-Modelle und RDB-Schemata, Lösungsvorschläge `LV_…dia.sec`),
  - **Klartext-SQL** (Lösungsvorschläge `LV_…sql.sec` und Beispieldatenbanken wie `studentensql.sec`).
- 2 Textdateien (`DB_Lokomotiven.txt`, `DB_Lokomotiven2.txt`) mit SQL.
- **Keine .pptx, keine .sql, keine echten .dia.**
- Eine Datei **gehört nicht zum Kurs**: `jF6H6Imp.zip.part` in Tag 01 (abgebrochener Download, Inhalt: Spiel-Mod-Software „BepInEx"). Sie wird ignoriert und sollte aus dem Ordner entfernt werden.

Details je Tag: `01-lernpfad.md`. Lesewerkzeuge: `08-werkzeuge.md`.

## 4. Urheberrecht – so wird abgesichert

Die Originalmaterialien (Folien, Aufgaben, Lösungsvorschläge, Bilder, SQL-Dateien) **gehören der Schule (WBS Training SE)** und dürfen **nie** ins öffentliche Repository.

**Regeln für das Tool:**
1. Das Tool enthält **nur eigene** Erklärungen, **eigene** Aufgaben (neu formuliert, mit **erfundenen** Daten und Themen) und **eigene** Beispieldatenbanken.
2. Keine wörtlichen Übernahmen von Texten, Aufgabenstellungen, Lösungen oder Bildern. Auch keine 1:1-Übernahme der Schul-Beispielthemen mit identischen Daten (z. B. nicht exakt die Tabellen „OnlineShop" mit denselben Datensätzen). Themen dürfen *ähnlich* sein (Bestellungen, Bibliothek), müssen aber eigene Namen und Werte haben.
3. Bezug zum Original nur als **Verweis in Textform** wie „entspricht Schul-Tag 07". Das ist eine Beschreibung, keine Kopie.

**Technische Absicherung (alle vier Maßnahmen sind Pflicht):**

| Maßnahme | Umsetzung |
|---|---|
| **Ordnertrennung** | Das Schulmaterial liegt **außerhalb** des Repos oder in einem festen Ordner `material/` *im* Projektordner, der niemals versioniert wird. Der Code und die Inhalte des Tools liegen in getrennten Ordnern (`site/`, `inhalte/`). |
| **`.gitignore`** | Enthält `material/`, `extrakt/`, `*.pdf`, `*.docx`, `*.sec`, `*.pptx`, `*.zip`, `*.part`, `Tag */`. Genaue Datei: `06-github-und-veroeffentlichung.md`. |
| **Pre-Commit-Prüfung** | Ein Git-Hook (`werkzeuge/pruefe_urheberrecht.py`) bricht den Commit ab, wenn verbotene Dateitypen oder Pfade im Staging liegen **oder** wenn Textstellen auffallen, die zu lang mit dem Originalmaterial übereinstimmen. |
| **Prüfung vor jedem Push** | Checkliste in `04-neues-thema-hinzufuegen.md` (Abschnitt „Veröffentlichungs-Checkliste"). Zusätzlich `git ls-files` ansehen, bevor gepusht wird. |

Zusätzlich: Die Auszüge, die das Lesewerkzeug erzeugt (`extrakt/`), sind **Kopien des Schulmaterials** und deshalb ebenfalls ausgeschlossen.

**Textähnlichkeits-Prüfung (Idee):** Das Skript zerlegt alle Texte im Material in Wortgruppen (je 8 Wörter hintereinander) und prüft, ob eine solche Gruppe auch in `inhalte/` vorkommt. Treffer = Commit blockiert. Einfach, lokal, ohne Internet.

## 5. Datenschutz und Recht (kurz)

- Kein Tracking, keine Cookies außer `localStorage` für den Lernfortschritt, keine externen Schriften oder Skripte (alles selbst gehostet; sql.js-Dateien werden mit ausgeliefert).
- Für eine öffentlich erreichbare Seite in Deutschland braucht es ein **Impressum** (Name/Anschrift der verantwortlichen Person). Hinweis steht in `09-offene-fragen.md`; vor dem Veröffentlichen ist der Agent `legal-compliance` bzw. `/legal-check` sinnvoll.

## 6. Dateien dieses Bauplans

| Datei | Inhalt |
|---|---|
| `00-ueberblick.md` | dieses Dokument |
| `01-lernpfad.md` | Themen in Reihenfolge, MariaDB/SQLite-Unterschiede |
| `02-funktionen.md` | alle Funktionen, MUSS/SPÄTER |
| `03-architektur.md` | Ordner, Datenformate, Prüfung, Fortschritt |
| `04-neues-thema-hinzufuegen.md` | Ablauf und Inhalt des Befehls `/neues-thema` |
| `05-design.md` | Look, Seiten, Skizzen |
| `06-github-und-veroeffentlichung.md` | Repo, README, Pages, Commits |
| `07-umsetzungsreihenfolge.md` | Bauphasen |
| `08-werkzeuge.md` | Hilfsskripte |
| `09-offene-fragen.md` | Unsicheres, Risiken, Fehler im Material |

## 7. Begriffe (kurz erklärt)

- **DBMS** (Datenbankmanagementsystem): Programm, das Datenbanken verwaltet (MariaDB, SQLite, …).
- **sql.js**: SQLite als WebAssembly (schnell laufender Maschinencode im Browser). Die Datenbank liegt dann im Arbeitsspeicher der Seite.
- **GitHub Pages**: kostenloses Hosting statischer Dateien direkt aus einem GitHub-Repo.
- **Statisch**: Es gibt keinen Server-Code. Der Browser lädt nur Dateien (HTML, CSS, JS, JSON).
- **Schema** (hier zwei Bedeutungen): (a) das Bauplan-Layout einer Datenbank (RDB-Schema); (b) das Datenformat einer JSON-Datei in diesem Projekt. Der Text sagt jeweils dazu, was gemeint ist.
