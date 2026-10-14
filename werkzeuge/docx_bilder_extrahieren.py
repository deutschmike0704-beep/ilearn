#!/usr/bin/env python3
"""Zieht aus DOCX-Dateien nur die Bilder, die im Dokumenttext vorkommen (keine Logos aus Kopf/Fußzeile).
Aufruf: python -I docx_bilder_extrahieren.py <materialordner> <ausgabeordner>
Ergebnis: <ausgabe>/<relativer pfad der docx>/<bildname>; Windows-Metafiles (.emf/.wmf) werden übersprungen.
"""
import sys, os, re, zipfile
src, dst = sys.argv[1], sys.argv[2]
for d, _, fs in os.walk(src):
    for f in fs:
        if not f.lower().endswith('.docx'): continue
        p = os.path.join(d, f)
        z = zipfile.ZipFile(p)
        doc = z.read('word/document.xml').decode('utf8')
        rels = z.read('word/_rels/document.xml.rels').decode('utf8')
        ids = re.findall(r'r:embed="([^"]+)"', doc)
        for n, rid in enumerate(ids, 1):
            m = re.search(r'Id="%s"[^>]*Target="([^"]+)"' % rid, rels) or re.search(r'Target="([^"]+)"[^>]*Id="%s"' % rid, rels)
            if not m or not m.group(1).startswith('media/'): continue
            ext = os.path.splitext(m.group(1))[1].lower()
            if ext in ('.emf', '.wmf', '.svg'): continue
            o = os.path.join(dst, os.path.relpath(p, src), f'{n:02d}{ext}')
            os.makedirs(os.path.dirname(o), exist_ok=True)
            open(o, 'wb').write(z.read('word/' + m.group(1)))
            print(os.path.relpath(o, dst))
