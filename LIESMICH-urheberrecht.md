# Urheberrecht – die Kurzregeln

Das Schulmaterial (Folien, Aufgaben, Lösungen, Bilder, SQL-Dateien) gehört der Schule.

**Darf ins Repo:** eigene Erklärungen, eigene Aufgaben, eigene erfundene Beispieldaten, Code, Bauplan.
**Darf NIE ins Repo:** alles aus `material/` und `extrakt/`, Dateien vom Typ `.pdf .docx .pptx .sec .dia .zip .part`, wörtliche Sätze oder Aufgabenstellungen aus dem Material, identische Tabellendaten.

Schutz: `.gitignore`, Pre-Commit-Hook (`werkzeuge/pruefe_urheberrecht.py`, `werkzeuge/pruefe_projekt.mjs`), Checkliste in `bauplan/sql/04-neues-thema-hinzufuegen.md`.
Hook aktivieren: `git config core.hooksPath .githooks`
