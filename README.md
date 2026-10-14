# iLearn

Eine Lernplattform für angehende Fachinformatiker (Anwendungsentwicklung). Ich habe sie während meiner Umschulung gebaut, weil ich Dinge am besten verstehe, wenn ich sie selbst ausprobieren kann.

**Läuft komplett im Browser** (GitHub Pages), ohne Konto, ohne Tracking, ohne Server. Dein Lernstand bleibt auf deinem Gerät und lässt sich exportieren.

## Was drin ist

- **Lern-Cockpit** (Startseite): alle Module, „Weiter, wo du warst“, „Heute dran“, Export/Import des Lernstands.
- **SQL-Lernpfad** (im Aufbau): erklären, ausprobieren, üben, prüfen. SQL läuft im Browser (sql.js). Der genaue Plan steht in [`bauplan/sql/`](bauplan/sql/00-ueberblick.md).
- Geplant: Netzwerke & Subnetting, Programmierung & Algorithmen, UML, IT-Sicherheit.

## Wichtig zu wissen

- Im Unterricht arbeite ich mit MariaDB, im Browser läuft SQLite. Das ist ähnlich, aber nicht gleich. Wo es Unterschiede gibt, steht ein Hinweis. Für Prüfungen gelten die MariaDB-Regeln.
- Alle Texte, Aufgaben und Beispieldaten sind selbst geschrieben. **Prüfungsunterlagen und Lehrmaterial der Schule sind nicht Teil dieses Projekts** und werden hier nicht veröffentlicht (siehe [`LIESMICH-urheberrecht.md`](LIESMICH-urheberrecht.md)).
- Keine Verbindung zur Schule, zur IHK oder zu offiziellen Prüfungen.

## Selbst starten

```bash
git clone https://github.com/deutschmike0704-beep/ilearn.git
cd ilearn
npm start          # http://localhost:8080
npm test           # Tests
npm run check      # Urheberrecht, Sicherheit, Struktur
npm run build      # baut _site/ (das, was auf GitHub Pages landet)
```

Voraussetzung: Node.js ab Version 20. Es gibt keine externen Abhängigkeiten.

Einmalig im Klon aktivieren, damit nichts Falsches committet wird:

```bash
git config core.hooksPath .githooks
```

## Aufbau

| Ordner | Inhalt |
|---|---|
| `index.html`, `js/cockpit.js` | Lern-Cockpit |
| `js/core/` | gemeinsamer Kern: sicherer Speicher, Theme, DOM-Helfer |
| `data/module.json` | Liste der Module (neues Modul = neuer Eintrag) |
| `module/<name>/` | ein Lernmodul je Ordner |
| `inhalte/` | Lerninhalte (nur eigene!) |
| `css/`, `rechtliches/` | Stil, Impressum und Datenschutz |
| `werkzeuge/` | Build, Prüfungen, Hilfsskripte |
| `tests/` | automatische Tests |
| `bauplan/` | Planungsunterlagen |

## Sicherheit und Datenschutz in Kürze

Strenge Content-Security-Policy auf jeder Seite, keine externen Ressourcen, kein `innerHTML`, Import-Dateien werden streng geprüft, GitHub Actions sind auf Commit-SHAs festgelegt.

## Lizenz

Noch nicht festgelegt (Vorschlag: Code MIT, selbst geschriebene Inhalte CC BY-NC-SA 4.0).
