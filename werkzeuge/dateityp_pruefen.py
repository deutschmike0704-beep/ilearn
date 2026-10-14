#!/usr/bin/env python3
"""Findet heraus, was eine Datei wirklich ist (Dateikopf), und schätzt, ob sie zum Kurs gehört.
Aufruf: python -I werkzeuge/dateityp_pruefen.py <datei>
"""
import sys, os, gzip, zipfile

MAGIC = [(b'%PDF', 'PDF-Dokument'), (b'\x1f\x8b', 'gzip-komprimiert (bei .sec/.dia: Dia-Diagramm)'),
         (b'PK\x03\x04', 'ZIP-Container (docx/pptx/xlsx/zip)'), (b'\x89PNG', 'PNG-Bild'),
         (b'\xff\xd8\xff', 'JPEG-Bild'), (b'\xd0\xcf\x11\xe0', 'altes Office-Format (doc/ppt/xls)'),
         (b'MZ', 'Windows-Programm/DLL')]
SOFTWARE = ('.dll', '.exe', '.cfg', '.dat', '.pdb')


def main():
    p = sys.argv[1]
    b = open(p, 'rb').read(4096)
    art = next((n for m, n in MAGIC if b.startswith(m)), None)
    if art is None:
        try:
            b.decode('utf8')
            art = 'Text (UTF-8)'
        except UnicodeDecodeError:
            art = 'unbekanntes Binärformat'
    print(f'Datei: {os.path.basename(p)}  ({os.path.getsize(p)} Bytes)')
    print('Dateikopf sagt:', art)
    urteil = 'wahrscheinlich Kursmaterial'
    if b.startswith(b'PK'):
        try:
            z = zipfile.ZipFile(p)
            n = z.namelist()
            print('ZIP-Inhalt (erste 15):', n[:15], '... insgesamt', len(n))
            if n and 'word/document.xml' in n:
                art = 'Word-Dokument (docx)'
            elif 'ppt/presentation.xml' in n:
                art = 'PowerPoint (pptx)'
            elif 'xl/workbook.xml' in n:
                art = 'Excel (xlsx)'
            else:
                soft = sum(x.lower().endswith(SOFTWARE) for x in n)
                if soft > len(n) * 0.2:
                    urteil = 'KEIN Kursmaterial (enthält überwiegend Programmdateien)'
                else:
                    urteil = 'unklar, bitte nachfragen'
        except zipfile.BadZipFile as e:
            print('ZIP nicht vollständig lesbar:', e)
            urteil = 'unklar/unvollständig'
    elif b.startswith(b'\x1f\x8b'):
        try:
            k = gzip.open(p).read(300).decode('utf8', 'replace')
            print('Inhalt (Anfang):', k[:120].replace('\n', ' '))
        except Exception as e:
            print('gzip nicht lesbar:', e)
    elif art.startswith('Windows'):
        urteil = 'KEIN Kursmaterial (Programmdatei)'
    print('Einschätzung:', urteil)


if __name__ == '__main__':
    main()
