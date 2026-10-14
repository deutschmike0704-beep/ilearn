#!/usr/bin/env python3
"""Prüft, dass kein Schulmaterial im Projekt/Commit landet.

Aufruf:
  python -I werkzeuge/pruefe_urheberrecht.py --staged
  python -I werkzeuge/pruefe_urheberrecht.py --material material --inhalte inhalte [--docs docs]

Regeln:
 1. verbotene Endungen / Ordner (material/, extrakt/, "Tag NN ...")
 2. Dateinamen mit Mustern des Schulmaterials (DB1_V11_, h_db1_, LV_)
 3. Textähnlichkeit: 8-Wort-Folgen aus dem Material dürfen in inhalte/ nicht vorkommen
 4. Dateien > 5 MB, Bilder außerhalb erlaubter Ordner
Exit-Code 0 = sauber, 1 = Treffer.
"""
import sys, os, re, subprocess, argparse

VERBOTEN_ENDUNG = {'.pdf', '.docx', '.doc', '.pptx', '.potx', '.sec', '.dia', '.zip', '.part', '.7z', '.rar'}
VERBOTEN_PFAD = re.compile(r'(^|/)(material|extrakt)/|(^|/)Tag \d\d[^/]*/')
NAMEN_MUSTER = re.compile(r'DB1_V11_|h_db1_|(^|/)LV_|w_lv_db1|w_aufgaben_db1', re.I)
BILD_ENDUNG = {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.tif', '.tiff'}
BILD_ERLAUBT = ('site/', 'inhalte/bilder/')
TEXT_ENDUNG = {'.json', '.md', '.sql', '.txt', '.html', '.js', '.mjs', '.css'}
FOLGE = 8
MAX_BYTES = 5 * 1024 * 1024


def woerter(text):
    return re.findall(r'\w+', text.lower())


def folgen(ws):
    return {' '.join(ws[i:i + FOLGE]) for i in range(len(ws) - FOLGE + 1)}


def material_index(extrakt_dir):
    idx = {}
    for d, _, fs in os.walk(extrakt_dir):
        for f in fs:
            p = os.path.join(d, f)
            try:
                t = open(p, encoding='utf8', errors='replace').read()
            except OSError:
                continue
            for s in folgen(woerter(t)):
                idx.setdefault(s, os.path.relpath(p, extrakt_dir))
    return idx


def staged_dateien():
    out = subprocess.run(['git', 'diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'],
                         capture_output=True).stdout.decode('utf8', 'replace')
    return [x for x in out.split('\0') if x]


def alle_dateien(wurzel, ordner):
    res = []
    for o in ordner:
        for d, _, fs in os.walk(os.path.join(wurzel, o)):
            for f in fs:
                res.append(os.path.relpath(os.path.join(d, f), wurzel).replace('\\', '/'))
    return res


def pruefe_namen(dateien, wurzel):
    fehler = []
    for f in dateien:
        f = f.replace('\\', '/')
        ext = os.path.splitext(f)[1].lower()
        if ext in VERBOTEN_ENDUNG:
            fehler.append(f'{f}: verbotene Dateiendung {ext}')
        if VERBOTEN_PFAD.search(f):
            fehler.append(f'{f}: liegt in einem Material-Ordner')
        if NAMEN_MUSTER.search(f):
            fehler.append(f'{f}: Dateiname entspricht dem Schulmaterial')
        if ext in BILD_ENDUNG and not f.startswith(BILD_ERLAUBT):
            fehler.append(f'{f}: Bild außerhalb erlaubter Ordner')
        p = os.path.join(wurzel, f)
        if os.path.isfile(p) and os.path.getsize(p) > MAX_BYTES:
            fehler.append(f'{f}: größer als 5 MB')
    return fehler


def pruefe_text(dateien, wurzel, idx):
    fehler = []
    for f in dateien:
        f = f.replace('\\', '/')
        if not f.startswith(('inhalte/', 'site/', 'docs/', 'README')):
            continue
        if os.path.splitext(f)[1].lower() not in TEXT_ENDUNG:
            continue
        p = os.path.join(wurzel, f)
        try:
            t = open(p, encoding='utf8', errors='replace').read()
        except OSError:
            continue
        treffer = [(s, idx[s]) for s in folgen(woerter(t)) if s in idx]
        if treffer:
            s, quelle = treffer[0]
            fehler.append(f'{f}: {len(treffer)} Textfolge(n) wie im Material, z.B. "{s}" (aus {quelle})')
    return fehler


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--staged', action='store_true')
    ap.add_argument('--material')
    ap.add_argument('--inhalte')
    ap.add_argument('--docs')
    ap.add_argument('--extrakt', default='extrakt')
    a = ap.parse_args()
    wurzel = os.getcwd()
    if a.staged:
        dateien = staged_dateien()
    else:
        ordner = [x for x in (a.inhalte, a.docs) if x]
        dateien = alle_dateien(wurzel, ordner) if ordner else []
    fehler = pruefe_namen(dateien, wurzel)
    if os.path.isdir(a.extrakt):
        fehler += pruefe_text(dateien, wurzel, material_index(a.extrakt))
    else:
        print('Hinweis: kein extrakt/-Ordner, Textähnlichkeit wird nicht geprüft '
              '(erst werkzeuge/material_lesen.py ausführen).', file=sys.stderr)
    if fehler:
        print('URHEBERRECHT-PRÜFUNG: %d Treffer' % len(fehler))
        for x in fehler:
            print(' -', x)
        sys.exit(1)
    print('Urheberrecht-Prüfung: sauber (%d Dateien geprüft).' % len(dateien))


if __name__ == '__main__':
    main()
