#!/usr/bin/env python3
"""Dia-Diagramm (gzip-XML, auch mit Endung .sec) -> ENTWURF als ER-JSON + Textbeschreibung.

Aufruf: python -I werkzeuge/dia_zu_er.py <datei> <ausgabeordner>
Ergebnis: <ausgabe>/<name>.er.json (Format wie bauplan/03 §4.7) und <name>.beschreibung.txt
Datenbank-Diagramme (Tabellen + Referenzen) werden als <name>.rdb.json ausgegeben.

Die Zuordnung der Kardinalitäten (freie Textobjekte 1/n/m) zu Linien geschieht über den
kleinsten Abstand zum Linienende an der Entität. Ergebnis IMMER von Hand prüfen.
Das Diagramm dient nur zum Verstehen des Aufgabentyps, nicht als Inhalt (Urheberrecht).
"""
import sys, os, gzip, json, math
import xml.etree.ElementTree as ET


def lok(tag):
    return tag.split('}')[-1]


def punkt(s):
    x, y = s.split(',')
    return float(x), float(y)


def text_von(o):
    for a in o:
        if lok(a.tag) == 'attribute' and a.get('name') in ('name', 'text'):
            for s in a.iter():
                if lok(s.tag) == 'string':
                    return (s.text or '').strip().strip('#')
    return ''


def attr(o, name):
    for a in o:
        if lok(a.tag) == 'attribute' and a.get('name') == name:
            return a
    return None


def lade(pfad):
    b = open(pfad, 'rb').read()
    if b[:2] == b'\x1f\x8b':
        b = gzip.decompress(b)
    return ET.fromstring(b)


def objekte(root):
    res = {}
    for o in root.iter():
        if lok(o.tag) != 'object':
            continue
        d = {'id': o.get('id'), 'typ': o.get('type'), 'name': text_von(o), 'el': o}
        p = attr(o, 'obj_pos')
        if p is not None:
            for c in p:
                if lok(c.tag) == 'point':
                    d['pos'] = punkt(c.get('val'))
        ce = attr(o, 'conn_endpoints')
        if ce is not None:
            d['enden'] = [punkt(c.get('val')) for c in ce if lok(c.tag) == 'point']
        d['verb'] = {}
        for c in o.iter():
            if lok(c.tag) == 'connection':
                d['verb'][c.get('handle')] = c.get('to')
        res[o.get('id')] = d
    return res


def abstand(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


def er(objs, name):
    ents = {i: o for i, o in objs.items() if o['typ'] == 'ER - Entity'}
    attrs = {i: o for i, o in objs.items() if o['typ'] == 'ER - Attribute'}
    rels = {i: o for i, o in objs.items() if o['typ'] == 'ER - Relationship'}
    kard = [o for o in objs.values() if o['typ'] == 'Standard - Text' and o['name'].lower() in ('1', 'n', 'm')]
    linien = [o for o in objs.values() if o['typ'] == 'Standard - Line' and len(o['verb']) == 2]
    ent_json = {i: {'id': 'e-' + i, 'name': o['name'], 'attribute': []} for i, o in ents.items()}
    rel_json = {i: {'id': 'b-' + i, 'name': o['name'], 'teilnehmer': [], 'attribute': []} for i, o in rels.items()}
    lay = {}
    for i, o in {**ents, **attrs, **rels}.items():
        if 'pos' in o:
            lay[('e-' if i in ents else 'b-' if i in rels else 'a-') + i] = {'x': round(o['pos'][0] * 20), 'y': round(o['pos'][1] * 20)}
    for l in linien:
        a, b = l['verb'].get('0'), l['verb'].get('1')
        for x, y in ((a, b), (b, a)):
            if x in attrs and y in ents:
                ent_json[y]['attribute'].append({'id': 'a-' + x, 'name': attrs[x]['name'], 'art': 'normal'})
            elif x in attrs and y in rels:
                rel_json[y]['attribute'].append({'id': 'a-' + x, 'name': attrs[x]['name'], 'art': 'normal'})
        for x, y in ((a, b), (b, a)):
            if x in rels and y in ents:
                ende = l.get('enden', [None, None])
                h = '0' if l['verb'].get('0') == y else '1'
                p = ende[int(h)] if len(ende) == 2 else None
                k = None
                if p and kard:
                    k = min(kard, key=lambda t: abstand(t.get('pos', (1e9, 1e9)), p))['name'].lower()
                rel_json[x]['teilnehmer'].append({'entitaet': 'e-' + y, 'kardinalitaet': k})
    # Linien direkt von Entität zu Entität (Raute hängt frei daneben): Beziehung aus der nächsten Raute ableiten
    for l in linien:
        a, b = l['verb'].get('0'), l['verb'].get('1')
        if a in ents and b in ents and len(l.get('enden', [])) == 2:
            mitte = ((l['enden'][0][0] + l['enden'][1][0]) / 2, (l['enden'][0][1] + l['enden'][1][1]) / 2)
            raute = min(rels.values(), key=lambda r: abstand(r.get('pos', (1e9, 1e9)), mitte), default=None)
            teil = []
            for h, ent in (('0', a), ('1', b)):
                p = l['enden'][int(h)]
                k = min(kard, key=lambda t: abstand(t.get('pos', (1e9, 1e9)), p))['name'].lower() if kard else None
                teil.append({'entitaet': 'e-' + ent, 'kardinalitaet': k})
            rel_json['direkt-' + l['id']] = {'id': 'b-direkt-' + l['id'], 'name': (raute['name'] if raute else '?') + ' (Zuordnung geraten)',
                                            'teilnehmer': teil, 'attribute': []}
    for e in ent_json.values():  # Schlüssel raten: Attribut endet auf _ID / ID
        for a in e['attribute']:
            if a['name'].lower().endswith('id'):
                a['art'] = 'schluessel'
    return {'id': 'er-' + name, 'version': 1, 'titel': name, 'notation': 'chen',
            'entitaeten': list(ent_json.values()), 'beziehungen': [r for r in rel_json.values() if r['teilnehmer']],
            'layout': lay, 'quelle': 'ENTWURF aus Dia-Datei, von Hand prüfen und eigenständig umbauen'}


def rdb(objs, name):
    tab = {}
    for i, o in objs.items():
        if o['typ'] == 'Database - Table':
            cols = []
            a = attr(o['el'], 'attributes')
            if a is not None:
                for c in a:
                    if lok(c.tag) == 'composite':
                        d = {}
                        for x in c:
                            if lok(x.tag) == 'attribute':
                                for s in x.iter():
                                    if lok(s.tag) in ('string', 'boolean', 'enum') and x.get('name') in ('name', 'type', 'primary_key', 'nullable'):
                                        d[x.get('name')] = (s.text or '').strip('#') if lok(s.tag) == 'string' else s.get('val')
                        cols.append(d)
            tab[i] = {'name': o['name'], 'spalten': cols}
    refs = []
    for o in objs.values():
        if o['typ'] == 'Database - Reference':
            v = o['verb']
            refs.append({'von': tab.get(v.get('0'), {}).get('name'), 'nach': tab.get(v.get('1'), {}).get('name')})
    return {'id': 'rdb-' + name, 'tabellen': list(tab.values()), 'referenzen': refs}


def beschreibung(e):
    z = []
    for b in e['beziehungen']:
        namen = {x['id']: x['name'] for x in e['entitaeten']}
        z.append(f"{b['name']}: " + ' – '.join(f"{namen.get(t['entitaet'], '?')} ({t['kardinalitaet']})" for t in b['teilnehmer']))
    for x in e['entitaeten']:
        z.append(f"Entität {x['name']}: " + ', '.join(a['name'] for a in x['attribute']))
    return '\n'.join(z)


def main():
    pfad, aus = sys.argv[1], sys.argv[2]
    os.makedirs(aus, exist_ok=True)
    name = os.path.splitext(os.path.basename(pfad))[0]
    objs = objekte(lade(pfad))
    typen = {o['typ'] for o in objs.values()}
    if 'ER - Entity' in typen:
        e = er(objs, name)
        json.dump(e, open(os.path.join(aus, name + '.er.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=2)
        open(os.path.join(aus, name + '.beschreibung.txt'), 'w', encoding='utf8').write(beschreibung(e))
        print('ER-Entwurf:', name, len(e['entitaeten']), 'Entitäten,', len(e['beziehungen']), 'Beziehungen')
    if 'Database - Table' in typen:
        r = rdb(objs, name)
        json.dump(r, open(os.path.join(aus, name + '.rdb.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=2)
        print('RDB-Entwurf:', name, len(r['tabellen']), 'Tabellen')


if __name__ == '__main__':
    main()
