#!/usr/bin/env python3
"""Liest das komplette Schulmaterial und schreibt Textversionen in einen Ausgabeordner.
Aufruf: python -I material_lesen.py <materialordner> <ausgabeordner>
Typen: .pdf (pdftotext), .docx (zipfile+XML), .sec (gzip->Dia-XML oder Klartext-SQL),
       .txt (Klartext), .zip.part (Versuch, Inhaltsverzeichnis zu lesen)
"""
import sys, os, re, gzip, zipfile, subprocess, html
import xml.etree.ElementTree as ET

def docx_text(p):
    with zipfile.ZipFile(p) as z:
        x = z.read('word/document.xml').decode('utf8')
    x = re.sub(r'</w:p>', '\n', x)
    x = re.sub(r'<w:tab/>', '\t', x)
    x = re.sub(r'<w:br/>', '\n', x)
    x = re.sub(r'<[^>]+>', '', x)
    return html.unescape(x)

def dia_text(raw):
    root = ET.fromstring(raw)
    ns = {'d': 'http://www.lysator.liu.se/~alla/dia/'}
    out = []
    def val(a):
        for ch in a:
            if ch.tag.endswith('string'):
                return (ch.text or '').strip().strip('#')
            if ch.tag.endswith('boolean') or ch.tag.endswith('enum') or ch.tag.endswith('int'):
                return ch.get('val')
        return ''
    objs = root.iter('{%s}object' % ns['d'])
    for o in objs:
        t = o.get('type'); i = o.get('id')
        attrs = {a.get('name'): a for a in o.findall('d:attribute', ns)}
        line = f'[{i}] {t}'
        for k in ('name', 'text', 'label', 'comment', 'type', 'stereotype', 'central_participation', 'description', 'start_point_desc', 'end_point_desc','role_a','role_b','multiplicity_a','multiplicity_b','cardinality'):
            if k in attrs:
                v = val(attrs[k]) if k != 'text' else ''.join(val(c) for c in [attrs[k]])
                if k == 'text':
                    s = attrs[k].find('.//d:string', ns)
                    v = (s.text or '').strip().strip('#') if s is not None else ''
                if v: line += f' | {k}={v}'
        if 'attributes' in attrs:
            for c in attrs['attributes'].findall('d:composite', ns):
                ca = {a.get('name'): val(a) for a in c.findall('d:attribute', ns)}
                line += f"\n     attr: {ca.get('name')} : {ca.get('type')}"
        for c in o.findall('d:connections/d:connection', ns):
            line += f"\n     verbindet {c.get('handle')} -> {c.get('to')}"
        out.append(line)
    return '\n'.join(out)

def convert(p):
    ext = os.path.splitext(p)[1].lower()
    if ext == '.pdf':
        t = subprocess.run(['pdftotext', '-enc', 'UTF-8', '-layout', p, '-'], capture_output=True).stdout.decode('utf8', 'replace')
        # Fußzeile der Schule (Adresse/Bank) ausblenden, spart Platz beim Lesen
        t = re.sub(r'WBS Training SE.*?Aufsichtsrat \(Vorsitz\)[^\n]*\n?', '', t, flags=re.S)
        return re.sub(r'[ \t]+', ' ', t)
    if ext == '.docx':
        return docx_text(p)
    if ext == '.sec':
        b = open(p, 'rb').read()
        if b[:2] == b'\x1f\x8b':
            return '### DIA-DIAGRAMM (entpackt)\n' + dia_text(gzip.decompress(b))
        return b.decode('utf8', 'replace')
    if ext == '.txt':
        return open(p, encoding='utf8', errors='replace').read()
    if p.endswith('.zip.part'):
        try:
            return '\n'.join(zipfile.ZipFile(p).namelist())
        except Exception as e:
            return f'NICHT LESBAR: {e}'
    return None

src, dst = sys.argv[1], sys.argv[2]
for d, _, fs in os.walk(src):
    for f in fs:
        p = os.path.join(d, f)
        try:
            t = convert(p)
        except Exception as e:
            t = f'FEHLER: {e}'
        if t is None: continue
        rel = os.path.relpath(p, src)
        o = os.path.join(dst, rel + '.txt')
        os.makedirs(os.path.dirname(o), exist_ok=True)
        open(o, 'w', encoding='utf8').write(t)
print('fertig')
