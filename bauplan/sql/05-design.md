# 05 – Design

> **Status: Vorschlag.** Alle Farben, Schriften und Details unten sind **Startpunkte**, die ein Design-Plugin (z. B. „Frontend Design") ausdrücklich überarbeiten soll. **Verbindlich** sind nur die mit **[fest]** markierten Anforderungen (Bedienbarkeit, Lesbarkeit, Struktur).

## 1. Grundrichtung

- **Schlicht, ruhig, gut lesbar, menschlich statt KI-Vorlage.** Keine violetten Verläufe, keine Glas-Effekte, keine generischen Karten-Raster mit Emoji-Icons, keine Floskeln wie „Entfessle dein Potenzial“. Ton: wie ein netter, klarer Nachhilfelehrer („Du“, kurze Sätze, kein Marketing).
- **Charakter:** wie ein gut gemachtes **Lehrbuch / Arbeitsheft**: Fließtext in angenehmer Zeilenlänge, Code und Tabellen als Hauptdarsteller, Hinweise als Randnotizen.
- **Mobile first [fest]:** Entwurf beginnt bei **360 px Breite**; große Tippflächen (≥ 44 × 44 px), **kein seitliches Scrollen** der Seite (Tabellen und Code scrollen **in** ihrer Box), Text ≥ 16 px (sonst zoomt iOS beim Fokussieren des Eingabefelds).
- **Hell und dunkel [fest]:** automatisch nach Systemeinstellung (`prefers-color-scheme`), Umschalter in der Kopfzeile (Auto/Hell/Dunkel, gespeichert; bei gesperrtem Speicher funktioniert Auto weiter). Beide Modi mit WCAG-AA-Kontrast (4,5 : 1 Text).
- **Ruhe:** wenig Animation (nur Feedback beim Prüfen, `prefers-reduced-motion` respektieren), keine Pop-ups über dem Inhalt, Rückmeldungen **an der Stelle**, wo man arbeitet.

## 2. Gestaltungs-Vorschläge (alles änderbar)

| Bereich | Vorschlag | Begründung |
|---|---|---|
| Schrift Text | Serifenlose, gut lesbare Systemschrift (`system-ui`) **oder** lokal mitgelieferte Schrift (z. B. „Atkinson Hyperlegible“ / „Source Sans 3“) | Lesbarkeit, kein Google-Font-Aufruf (Datenschutz) |
| Schrift Code | `ui-monospace, "JetBrains Mono" (lokal), Consolas, monospace`, Größe 15–16 px, Zeilenabstand 1,5 | Tippen auf dem Handy |
| Grundfarben (Vorschlag) | Hell: Papierweiß `#FBFAF7`, Text Tinte `#1E2430`, Akzent Tannengrün `#1F6F5C`, Warnton Bernstein `#B5651D`, Fehler Backstein `#B3402A`, Erfolg Moos `#2E7D4F`. Dunkel: Hintergrund `#14181F`, Text `#E6E3DC`, Akzent `#5FC3A5` | Warm, ruhig, nicht „KI-Blau-Violett“ |
| Eckenradius | klein (4–6 px) | sachlich |
| Abstände | 8-px-Raster, großzügiger Zeilenabstand 1,6 | Lesefluss |
| Icons | wenige, einfache, als eigene SVG; immer mit Text daneben | Verständlichkeit |
| Tabellen | dünne Linien, Zebra dezent, Kopfzeile fixiert beim Scrollen, `NULL` als graues Kursiv-Etikett | Lesbarkeit von Ergebnissen |
| Code-Hervorhebung | Schlüsselwörter fett/farbig, Strings anders, Kommentare gedämpft; **auch ohne Farbe lesbar** (nicht nur Farbe als Unterscheidung) | Farbfehlsichtigkeit |
| Hinweiskästen | linke Randlinie + Beschriftungswort („Merke“, „Achtung“, „MariaDB“, „Zusatzwissen“) | Beschriftung statt nur Farbe |

**Farb-Tokens als CSS-Variablen** (`site/css/tokens.css`): `--farbe-hintergrund`, `--farbe-text`, `--farbe-akzent`, `--farbe-hinweis-*`, `--abstand-1..6`, `--radius`, `--schrift-text`, `--schrift-code`. Das Design-Plugin ändert nur diese Datei und die Komponenten-CSS.

## 3. Seitenübersicht

| Seite | Adresse (Hash) | Zweck |
|---|---|---|
| Start / Lernpfad | `#/` | Module und Themen mit Fortschritt (F-1) |
| Thema | `#/thema/<id>` | Lernseite mit Übungen und Quiz (F-2, F-4, F-7) |
| Übung (Vollbild-Modus auf Handy) | `#/thema/<id>/uebung/<uid>` | eine Aufgabe, viel Platz für Editor |
| SQL-Labor | `#/labor` | freies Ausprobieren (F-3, F-19) |
| Karteikarten | `#/karten` | Lernen/Wiederholen (F-10) |
| Prüfung | `#/pruefung`, `#/pruefung/lauf`, `#/pruefung/ergebnis/<id>` | Simulation (F-8) |
| Spickzettel | `#/spickzettel` | Befehle und Syntax, druckfreundlich (F-11) |
| Glossar | `#/glossar` | Fachbegriffe |
| Fehler-Erklärer | `#/fehler` (auch als Panel im Labor) | Fehlermeldungen nachschlagen (F-9) |
| Mein Stand | `#/stand` | Fortschritt, Export/Import, Einstellungen (F-21) |
| Über / Datenschutz / Impressum | `#/info`, `#/datenschutz`, `#/impressum` | rechtliche Pflichtangaben |

**Navigation [fest]:** Mobil **untere Leiste** mit 4–5 Einträgen (Lernen, Labor, Karten, Prüfung, Mehr), Desktop **linke Seitenleiste** oder Kopfleiste. Es gibt immer einen sichtbaren „Zurück zum Lernpfad“-Weg. Seitentitel (`<title>`) pro Seite, Fokus springt nach Seitenwechsel auf die Überschrift.

## 4. Grober Aufbau jeder Seite (Skizzen)

### 4.1 Start / Lernpfad (Handy)
```
┌──────────────────────────────┐
│ SQL-Lernpfad          ◐ Modus │
├──────────────────────────────┤
│ Weiter, wo du warst:          │
│ ┌──────────────────────────┐ │
│ │ C7 Gruppieren (GROUP BY) │ │
│ │ ▓▓▓▓▓▓░░░░ 60 %   [Weiter]│ │
│ └──────────────────────────┘ │
│ Heute: 12 Karten fällig [Los]│
│                              │
│ A  Grundlagen & Entwurf  ▸   │
│ B  Tabellen anlegen      ▸   │
│ C  Abfragen              ▾   │
│    ● C1 SELECT           ✔   │
│    ● C2 WHERE            ✔   │
│    ● C7 GROUP BY      ◐ 60 % │
│    ○ C8 Funktionen           │
│ …                            │
├──────────────────────────────┤
│ Lernen  Labor  Karten  Prüfg │
└──────────────────────────────┘
```
Desktop: Module als zweispaltige Liste; rechts „Heute“-Panel.

### 4.2 Thema
```
┌──────────────────────────────┐
│ ‹ Abfragen        C7 / 12     │
│ Gruppieren mit GROUP BY       │
│ Danach kannst du …  (3 Ziele) │
│ [Inhalt ▾] Voraussetzung: C6  │
├──────────────────────────────┤
│ ① Die Idee  (Post sortieren)  │
│ ② Der Fachbegriff             │
│ ③ Beispiel  ┌────────────┐    │
│             │SELECT …    │    │
│             └[▶ Ausführen]┘   │
│             ┌ Ergebnis ──┐    │
│ ▌Achtung: …                  │
│ ▌MariaDB: …                  │
│ ⑤ Üben  (6 Aufgaben)         │
│   ✔ leicht  ✔ leicht  ◐ …   │
│ ⑥ Quiz  (8 Fragen)           │
│ [Weiter: C8 Funktionen ›]    │
└──────────────────────────────┘
```

### 4.3 Übung
```
┌──────────────────────────────┐
│ ‹ Thema   Übung 3/6  ●●○○○○  │
│ Aufgabe (Text, Stil Schule)   │
│ ┌ Daten ▾ ─────────────────┐ │   (einklappbar, Tabs je Tabelle)
│ │ kunde │ bestellung │ …   │ │
│ └──────────────────────────┘ │
│ ┌ Dein SQL ────────────────┐ │
│ │ SELECT …                 │ │
│ └──────────────────────────┘ │
│ [ ' ][ " ][ ( ][ ) ][ * ][ ; ]│   Hilfsleiste über der Tastatur
│ [▶ Ausführen] [✔ Prüfen]     │
│ ┌ Ergebnis ────────────────┐ │
│ │ …                        │ │
│ └──────────────────────────┘ │
│ ✘/◐/✔ Rückmeldung + Hinweis  │
│ [💡 Tipp (1/3)] [Lösung]      │
└──────────────────────────────┘
```
Desktop: Aufgabe + Daten links, Editor + Ergebnis rechts (zwei Spalten).

### 4.4 SQL-Labor
Oben Datenbank-Auswahl + „Zurücksetzen“; Editor; Knöpfe; darunter Reiter **Ergebnis | Meldungen | Datenbank (Tabellen/Schema)**; im Fehlerfall direkt darunter die Erklärkarte (F-9).

### 4.5 Karteikarten
Eine große Karte mittig (Vorderseite), Tippen = umdrehen; darunter drei große Tasten **Nicht gewusst / Unsicher / Gewusst**; oben Fortschrittsbalken „7 von 20“, Box-Anzeige klein.

### 4.6 Prüfung
Start: Auswahl Umfang/Themen, Hinweis zur Zeit. Lauf: oben **Timer** (groß, ruhig) + Frage-Navigation (Punkte 1…N, markierte Fragen mit Fähnchen), Aufgabe, Antwortbereich, „Weiter/Zurück/Markieren/Abgeben“. Ergebnis: Gesamtpunkte, **Balken je Thema** (saß/unsicher/wiederholen), Liste aller Aufgaben mit Auswertung.

### 4.7 Spickzettel
Kopf: Suchfeld + Filter (Modul) + „Drucken“. Inhalt: Karten je Befehl mit Syntax-Zeile (Code), Beispiel, MariaDB-Hinweis-Symbol. **Druckansicht:** A4 hoch, zwei Spalten, 9–10 pt, schwarzweiß-tauglich, ohne Navigation.

### 4.8 Mein Stand
Gesamtfortschritt, je Modul Balken, Statistik („gelöste Übungen“, „Karten in Box 4–5“), **Export/Import/Zurücksetzen**, Einstellungen (Modus, MariaDB-Hinweise an/aus, Karten pro Tag).

## 5. Eingabe und Bedienung auf dem Handy [fest]
- SQL-Feld: `autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text"`, Monospace, Mindesthöhe 8 Zeilen, wächst mit.
- **Hilfsleiste** mit Sonderzeichen (`' " ( ) * , ; = < > %`) und häufigen Schlüsselwörtern; Leiste hängt über der Tastatur (`visualViewport`-Anpassung).
- Ergebnistabellen: horizontale Scroll-Box mit Schattenhinweis; erste Spalte optional fixiert.
- Drag & Drop immer mit Tipp-Alternative (F-15).
- ER-Diagramme: Pinch-Zoom und „Passend zoomen“-Knopf.

## 6. Barrierefreiheit [fest]
Tastatur komplett bedienbar; sichtbarer Fokus; Beschriftungen für Eingaben; Rückmeldungen auch per `aria-live`; nicht nur Farbe (✔/✘ + Wort); Tabellen mit `<th scope>`; Sprache `lang="de"`.

## 7. Raum für die Überarbeitung durch ein Design-Plugin
- **Frei änderbar:** alle Farben, Schriften, Abstände, Kartenstil, Icons, Illustrationen, Animationen, Logo/Wortmarke, Startseite-Hero (falls gewünscht), Texte der Mikro-Kopie.
- **Nicht ändern ohne Rücksprache [fest]:** Seitenstruktur und Routen (Abschnitt 3), mobile Bedienlogik (Abschnitt 5), Barrierefreiheit (Abschnitt 6), Datei- und Datenstruktur (`03-…`), die Trennung Code/Inhalt.
- **Hinweise für das Plugin:** Wortmarke „SQL-Lernpfad“ ist ein Arbeitstitel. Ein echtes, handgezeichnetes Element (z. B. Notizzettel-Optik für „Merke“-Kästen) ist ausdrücklich erwünscht, solange Lesbarkeit und Kontrast bleiben.
