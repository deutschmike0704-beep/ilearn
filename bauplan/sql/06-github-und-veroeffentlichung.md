# 06 – GitHub und Veröffentlichung

## 1. Repository

- **Name (Vorschlag):** `sql-lernpfad`
- **Kurzbeschreibung (ein Satz):** *„Deutsche SQL-Lernseite für Umschüler und Azubis: erklären, üben und prüfen direkt im Browser, ohne Installation und ohne Login.“*
- **Sichtbarkeit:** Öffentlich (nötig für kostenloses GitHub Pages bei normalen Konten).
- **Themen (Topics):** `sql`, `mariadb`, `sqlite`, `lernen`, `fachinformatiker`, `sql-js`, `deutsch`.
- **Lizenz (Vorschlag, bitte entscheiden):** Code **MIT**; selbst geschriebene Lerninhalte **CC BY-NC-SA 4.0** (Weitergabe mit Namensnennung, nicht kommerziell). Beide Lizenztexte als `LICENSE` und `LICENSE-INHALTE` im Repo. (Offene Frage 9 in `09`.)

**Wichtig – Reihenfolge:** Das Repo wird in einem **neuen Ordner** erstellt (`sql-lernpfad/`), **nicht** im Schulmaterial-Ordner `SQL-Kurs`. Zuerst `.gitignore` und Hook, **dann** erst `git init`/`git add`. Was einmal in der Git-Historie eines öffentlichen Repos war, bleibt dort auch nach dem Löschen (Notfall siehe Abschnitt 6).

## 2. `.gitignore` (Inhalt)

```gitignore
# --- Schulmaterial: gehört der Schule, NIE ins Repo ---
/material/
/extrakt/
Tag [0-9][0-9] */
*.pdf
*.docx
*.doc
*.pptx
*.potx
*.sec
*.dia
*.zip
*.part
*.7z
*.rar
# Bilder und Videos nur in site/icons und inhalte/bilder erlaubt (siehe Ausnahmen unten)
# --- Arbeitsdateien ---
node_modules/
__pycache__/
*.pyc
.DS_Store
Thumbs.db
desktop.ini
*.log
.env
/tmp/
/scratchpad/
# --- Ausnahme: erlaubte Dateien im Projekt (Whitelist-Gedanke) ---
!site/**/*.svg
!site/**/*.png
!inhalte/bilder/**
```
Ergänzend schützt `werkzeuge/pruefe_urheberrecht.py` (Abschnitt 3), falls jemand `git add -f` benutzt.

## 3. Pre-Commit-Hook gegen Urheberrechtsverstöße

- Datei `.githooks/pre-commit` (Shell, ruft `python -I werkzeuge/pruefe_urheberrecht.py --staged` auf; unter Windows/Git Bash funktioniert das).
- Einmalig aktivieren: `git config core.hooksPath .githooks` (steht im README und im Abschlussschritt von Phase 0).
- Das Skript bricht ab (Exit-Code ≠ 0), wenn **eines** zutrifft:
  1. Datei im Staging hat verbotene Endung (`.pdf .docx .pptx .sec .dia .zip .part`) oder liegt unter `material/`, `extrakt/` oder `Tag NN …/`.
  2. Dateiname enthält Muster des Schulmaterials (z. B. `DB1_V11_`, `h_db1_`, `LV_`).
  3. Text in `inhalte/**` enthält **8-Wort-Folgen**, die auch im Material vorkommen (Index wird lokal aus `extrakt/` erzeugt und **nicht** committet).
  4. Bilddateien außerhalb der erlaubten Ordner.
  5. Dateien über 5 MB.
- **Vor jedem Push** zusätzlich: `git ls-files | wc -l` und `git ls-files | grep -v -E "^(site|inhalte|docs|werkzeuge|bauplan|tests|\.github|\.githooks|\.claude)/"` ansehen (nur README, LICENSE usw. dürfen übrig bleiben). Dasselbe prüft `/veroeffentlichen` automatisch.

## 4. README (Inhalt, Deutsch, locker und menschlich, ohne Marketing-Sprech)

Aufbau und Beispielformulierungen (Ton: ein Mensch erzählt, kein Prospekt):

1. **Überschrift + ein Satz:** „SQL-Lernpfad – SQL lernen, üben und für die Prüfung testen. Läuft komplett im Browser.“
2. **Warum es das gibt:** „Ich mache eine Umschulung zum Fachinformatiker für Anwendungsentwicklung und habe mir beim Lernen dieses Werkzeug gebaut. Vielleicht hilft es dir auch.“ (Text von der Person selbst anpassen.)
3. **Was du damit machen kannst:** Kurze Aufzählung (Erklärungen in einfachem Deutsch, Aufgaben mit automatischer Prüfung, Quiz, Karteikarten, Prüfungssimulation, Spickzettel).
4. **Ausprobieren:** Link zur Seite (`https://<benutzer>.github.io/sql-lernpfad/`).
5. **Wichtig zu wissen (ehrlich):** „Im Unterricht arbeiten wir mit MariaDB. Hier läuft SQLite im Browser. Das ist sehr ähnlich, aber nicht gleich. Wo es Unterschiede gibt, steht ein Hinweis. Verlass dich für Prüfungen auf MariaDB-Regeln.“
6. **Woher kommen die Inhalte:** „Alle Texte, Aufgaben und Beispieldaten sind selbst geschrieben. Das Material meines Kurses gehört der Schule und ist **nicht** Teil dieses Projekts.“
7. **Datenschutz in einem Satz:** „Kein Konto, kein Tracking, nichts verlässt deinen Browser. Dein Lernstand wird nur lokal gespeichert (und kann exportiert werden).“
8. **Selbst starten/bauen:** `git clone`, `node werkzeuge/baue.mjs`, `python -m http.server 8080 --directory docs`.
9. **Neue Inhalte hinzufügen (kurz):** Verweis auf `bauplan/04-…`.
10. **Mithelfen:** Fehler melden (Issues), Hinweise zu falschen Erklärungen willkommen.
11. **Lizenz:** Code MIT, Inhalte CC BY-NC-SA 4.0.
12. **Kein Teil der Schule/kein offizielles Prüfungsmaterial:** „Dieses Projekt steht in keiner Verbindung zu meiner Schule oder zur IHK.“

Verboten im README: Schulname als Marke/Logo, Zitate aus dem Material, Marketingwörter („revolutionär“, „KI-gestützt“, „nahtlos“).

## 5. Veröffentlichen mit GitHub Pages (Schritte mit `gh`)

Voraussetzungen: `gh auth status` zeigt eingeloggt (sonst `gh auth login`, vom Nutzer selbst auszuführen). Der Ordner `docs/` ist per `baue.mjs` erzeugt. Alle Befehle im Projektordner `sql-lernpfad/`.

```bash
# 1. Lokales Repo (falls nicht vorhanden) – .gitignore und Hook liegen schon
git init -b main
git config core.hooksPath .githooks
git add README.md LICENSE LICENSE-INHALTE .gitignore .githooks site inhalte docs werkzeuge tests bauplan .claude
git status                      # ALLES prüfen: nichts aus material/ oder extrakt/
git commit -m "Erste Version: Lernpfad, SQL-Labor und Übungen"

# 2. Repo auf GitHub anlegen und pushen
gh repo create sql-lernpfad --public \
  --description "Deutsche SQL-Lernseite für Umschüler und Azubis: erklären, üben und prüfen direkt im Browser." \
  --source . --remote origin --push

# 3. GitHub Pages einschalten: Quelle = Branch main, Ordner /docs
gh api --method POST "repos/{owner}/sql-lernpfad/pages" \
  -f "source[branch]=main" -f "source[path]=/docs"

# 4. Status prüfen und Adresse anzeigen (dauert 1–3 Minuten)
gh api "repos/{owner}/sql-lernpfad/pages" --jq '.html_url, .status'
gh api "repos/{owner}/sql-lernpfad/pages/builds/latest" --jq '.status'

# 5. Topics setzen (optional)
gh repo edit --add-topic sql --add-topic mariadb --add-topic sqlite --add-topic lernen
```
(`{owner}` ersetzt `gh` im Repo-Ordner automatisch durch den eigenen Benutzernamen; falls nicht, den Benutzernamen eintragen.)

**Spätere Updates:** `node werkzeuge/baue.mjs` → `git add …` → `git commit` → `git push`. Pages baut automatisch neu; Cache der Nutzer wird über die Build-Nummer (`?v=…`) umgangen.

**Sonderfälle**
- Pages liefert 404: Ordner `docs/` enthält `index.html`? Quelle auf `/docs` gestellt? `.nojekyll`-Datei in `docs/` anlegen (verhindert Jekyll-Verarbeitung; `baue.mjs` erzeugt sie).
- `.wasm`-Datei wird mit falschem Typ geliefert: GitHub Pages liefert `application/wasm` korrekt; falls der Browser meckert, wird beim Laden `instantiate` statt `instantiateStreaming` genutzt (Fallback im Code).
- Eigene Domain: nicht geplant (kein Impressumsproblem mehr durch Domain, aber Pflichtangaben bleiben).

## 6. Notfall: Urheberrechtlich geschütztes Material wurde versehentlich committet
1. **Nicht pushen**, wenn es noch lokal ist: `git reset --soft HEAD~1`, Datei entfernen, neu committen.
2. Schon gepusht: Repo sofort auf **privat** stellen (`gh repo edit --visibility private --accept-visibility-change-consequences`), Historie bereinigen (`git filter-repo --path material --invert-paths`) und **erzwungen** neu pushen **oder** Repo löschen und neu anlegen. Bei Zweifel (Forks, Caches) die Schule informieren.
3. Ursache beheben (Hook/`.gitignore`) und in der Checkliste ergänzen.

## 7. Commit-Strategie (Deutsch, verständlich)

- **Klein und häufig**, ein Gedanke pro Commit. Nach jeder Bauphase mindestens ein Commit.
- **Stil:** erste Zeile ≤ 72 Zeichen, Befehlsform im Präsens, danach optional Leerzeile und Erklärung.
- **Präfixe (kurz, optional):** `Inhalt:`, `Funktion:`, `Fix:`, `Design:`, `Werkzeug:`, `Doku:`, `Aufräumen:`.
- **Beispiele:**
  - `Funktion: SQL-Labor führt Abfragen im Browser aus`
  - `Inhalt: Thema „Gruppieren“ mit 6 Übungen und Quiz`
  - `Inhalt: Beispieldatenbank „shop-klein“ hinzugefügt`
  - `Fix: LEFT JOIN-Aufgabe prüft jetzt NULL-Werte korrekt`
  - `Werkzeug: Lesen von .pptx-Dateien ergänzt`
  - `Doku: README um Hinweis zu MariaDB und SQLite erweitert`
- **Nie in Commit-Nachrichten:** Namen oder Inhalte aus dem Schulmaterial.
- **Anhang (Attribution):** Commits, die mit Claude entstehen, enden mit der vom Werkzeug vorgegebenen `Co-Authored-By`-Zeile.
- **Branches:** Hauptzweig `main`; für größere Phasen optional `phase-NN-name`, per Pull Request oder direkt mergen (ein-Personen-Projekt, keine Pflicht). Tags für Meilensteine: `v0.1-mvp`, `v0.2-pruefungssimulation`.
- **Build-Ausgabe `docs/`:** wird mitcommittet (nötig für Pages), aber **in eigenem Commit** („Build aktualisiert“), damit Änderungen am Quelltext lesbar bleiben.

## 8. Rechtliches vor dem ersten Veröffentlichen (kurz)
- **Impressum** mit ladungsfähiger Anschrift ist für öffentliche Webseiten in Deutschland in der Regel nötig, auch bei nicht-kommerziellen Angeboten, wenn sie „geschäftsmäßig“ sind (bei reinen Privatprojekten gibt es Ausnahmen). **Keine Rechtsberatung:** vor dem Start `/legal-check` laufen lassen und Ergebnis lesen. Option: Seite zunächst nur über eine nicht verlinkte Adresse teilen.
- **Datenschutzerklärung:** kurz (keine Cookies, kein Tracking, `localStorage` nur lokal, GitHub Pages als Hoster, der technisch IP-Adressen verarbeitet).
- **Marken:** Namen „MariaDB“, „SQLite“, „GitHub“ nur beschreibend verwenden; **kein** Schul-/IHK-Logo.
