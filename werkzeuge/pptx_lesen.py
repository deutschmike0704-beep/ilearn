#!/usr/bin/env python3
"""Liest .pptx/.potx ohne Zusatzpakete (zipfile + XML): Folientext, Notizen, Bilder.
Aufruf: python -I werkzeuge/pptx_lesen.py <datei> <ausgabeordner>
Ergebnis: <ausgabe>/folien.txt und <ausgabe>/bilder/ (alle eingebetteten PNG/JPG).
"""
import sys, os, re, zipfile, html


def texte(xml):
    xml = re.sub(r'</a:p>', '\n', xml)
    return html.unescape(re.sub(r'<[^>]+>', '', xml)).strip()


def reihenfolge(z):
    pres = z.read('ppt/presentation.xml').decode('utf8')
    rels = z.read('ppt/_rels/presentation.xml.rels').decode('utf8')
    ziel = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="([^"]+)"', rels))
    ziel.update({k: v for v, k in re.findall(r'Target="([^"]+)"[^>]*Id="(rId\d+)"', rels)})
    ids = re.findall(r'<p:sldId [^>]*r:id="(rId\d+)"', pres)
    return ['ppt/' + ziel[i] for i in ids if i in ziel]


def main():
    pfad, aus = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(aus, 'bilder'), exist_ok=True)
    z = zipfile.ZipFile(pfad)
    out = []
    for n, folie in enumerate(reihenfolge(z), 1):
        out.append(f'=== Folie {n} ===\n' + texte(z.read(folie).decode('utf8')))
        notiz = folie.replace('slides/slide', 'notesSlides/notesSlide')
        if notiz in z.namelist():
            t = texte(z.read(notiz).decode('utf8'))
            if t:
                out.append('--- Notizen ---\n' + t)
    open(os.path.join(aus, 'folien.txt'), 'w', encoding='utf8').write('\n\n'.join(out))
    for m in z.namelist():
        if m.startswith('ppt/media/') and m.lower().endswith(('.png', '.jpg', '.jpeg')):
            open(os.path.join(aus, 'bilder', os.path.basename(m)), 'wb').write(z.read(m))
    print(len(reihenfolge(z)), 'Folien gelesen')


if __name__ == '__main__':
    main()
