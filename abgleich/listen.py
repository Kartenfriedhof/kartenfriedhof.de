#!/usr/bin/env python3
"""Kartenlisten zu den Releases im Kalender, mit Bildern und Preisen, sobald es sie gibt (läuft wöchentlich nach kalender.py; für Bilder Pillow).

Quellen wie bei der eigenen Ware (karten.py): Yugipedia (Setliste, Bilder je Druck, deutsche Namen) und Cardmarket (Katalog, Preise).
- Gibt es zu dem Set eine Bildergalerie, steht jeder Druck einzeln mit Bild da, sonst die Liste. Bei kommenden Sets sind das die bisher bekannten Karten.
- Die passende Edition bei Cardmarket wird an den Kartennamen und am Datum erkannt (edition()), der Katalog nennt keine Namen der Editionen.
- Sets, die aus mehreren bestehen (Revolution Booster, The Chronicles Deck DX), werden zusammengenommen, wenn ihr Datum zum Termin passt.
Schreibt karten/r-<release>.json, karten/bilder/r-<release>/ und merkt in kalender.json je Release die Zahl der Karten (Feld karten).
Weniger als zehn Karten: keine Liste. Die Preise selbst schreibt preise.py (täglich).

  python3 listen.py <ordner der Website>
"""
import datetime, html, json, os, re, subprocess, sys, time, urllib.parse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import karten as K
from seiten import eigene_ware, weg

UA = 'Kartenfriedhof-Kalender/1.0 (+https://kartenfriedhof.de; info@kartenfriedhof.de)'
KURZ = {'C': 'Common', 'N': 'Common', 'R': 'Rare', 'SR': 'Super Rare', 'UR': 'Ultra Rare', 'ScR': 'Secret Rare', 'GR': 'Ghost Rare', 'StR': 'Starlight Rare', 'UtR': 'Ultimate Rare',
        'CR': "Collector's Rare", 'QCScR': 'Quarter Century Secret Rare', 'PScR': 'Prismatic Secret Rare', 'GMR': 'Grand Master Rare', 'NPR': 'Normal Parallel Rare'}


def api(**p):
    d = json.loads(subprocess.run(['curl', '-sSfL', '--max-time', '40', '-A', UA, 'https://yugipedia.com/api.php?' + urllib.parse.urlencode({'format': 'json', 'formatversion': 2, **p})],
                                  capture_output=True, check=True).stdout)
    time.sleep(1)
    return d


def inhalt(titel):
    q = api(action='query', prop='revisions', rvprop='content', rvslots='main', titles='|'.join(titel), redirects=1)['query']
    return {s['title']: s['revisions'][0]['slots']['main']['content'] for s in q['pages'] if s.get('revisions')}, {r['from']: r['to'] for r in q.get('redirects', [])}


def liste(text):
    grund, karten = [], {}
    for z in text.splitlines():
        if '{{Set list' in z:                        # jeder Abschnitt nennt seine eigenen Seltenheiten (Deck, Bonuspack)
            vorgabe = re.search(r'rarities=([^|}\n]*)', z)
            grund = [KURZ.get(x.strip(), x.strip()) for x in vorgabe.group(1).split(',') if x.strip()] if vorgabe else []
        m = re.match(r'([A-Z0-9]{3,5}-[A-Z]*(?:\d{3}|[\d?]{3}));\s*([^;/]+?)\s*(?:;\s*([^;/]*))?(?:;|//|$)', z.strip())
        if not m:
            continue
        nr = m.group(1) if '?' not in m.group(1) else ''
        name = re.sub(r'\s*\((?:card|Normal)\)$', '', m.group(2).strip())
        selten = [KURZ.get(x.strip(), x.strip()) for x in (m.group(3) or '').split(',') if x.strip()] or grund
        if not re.search(r'[A-Za-z0-9]', name):          # Nummer schon vergeben, Karte noch nicht bekannt
            continue
        k = karten.setdefault(nr or name, dict(n=nr, e=name, seite=m.group(2).strip(), s=[]))
        k['s'] += [x for x in selten if x not in k['s']]
    mit_nr = {k['e'] for k in karten.values() if k['n']}
    return [k for k in karten.values() if k['n'] or k['e'] not in mit_nr]


MAX_BILDER = 700                                     # neue Bilder je Lauf, der Rest kommt beim nächsten Mal
LISTE, GALERIE = {'tcg': ['TCG-EN'], 'ocg': ['OCG-JP']}, {'tcg': ['TCG-EN-1E', 'TCG-EN-LE', 'TCG-EN', 'TCG-EN-UE'], 'ocg': ['OCG-JP', 'OCG-JP-UE']}
FELDER = {'tcg': ('na', 'eu', 'oc', 'en', 'fr', 'de', 'it', 'pt', 'sp'), 'ocg': ('jp', 'ja', 'ae')}
CODE = {v: k for k, v in reversed(KURZ.items())}


def tage(text, welt):
    """Erscheinungstage eines Sets aus dem Steckbrief bei Yugipedia, nur für diese Region."""
    aus = []
    for f, wert in re.findall(r'\|\s*(\w+?)_release_date\s*=\s*([A-Z][a-z]+ \d{1,2}, \d{4}|[A-Z][a-z]+ \d{4})', text):
        if f in FELDER[welt]:
            aus.append(datetime.datetime.strptime(wert, '%B %d, %Y' if ',' in wert else '%B %Y').date())
    return aus


def sets(name, r):
    """Das Set selbst oder, wenn es nur Teile gibt („Revolution Booster: …“), die Teile, deren Termin passt."""
    titel = set()
    for art in ('Lists', 'Galleries'):
        for x in api(action='query', list='prefixsearch', pssearch=f'Set Card {art}:{name}', pslimit=50)['query']['prefixsearch']:
            m = re.match(r'Set Card (Lists|Galleries):(.+) \(((?:TCG|OCG)-[\w-]+)\)$', x['title'])
            if m and m.group(3) in (LISTE if art == 'Lists' else GALERIE)[r['welt']]:
                titel.add((m.group(2), art, m.group(3)))
    genau = {t for t in titel if t[0].lower() == name.lower()}
    teile = genau or {t for t in titel if t[0].lower().startswith(name.lower() + ': ')}
    namen = sorted({t[0] for t in teile})
    texte, um = inhalt(namen) if namen else ({}, {})
    j, m, *t = map(int, r['datum'].split('-')); termin = datetime.date(j, m, t[0] if t else 28)
    aus = []
    for n in namen:
        text = texte.get(um.get(n, n), '')
        eigen, fremd = tage(text, r['welt']), tage(text, 'ocg' if r['welt'] == 'tcg' else 'tcg')
        if not genau and not any(abs((d - termin).days) <= 45 for d in eigen):
            continue
        aus.append(dict(name=n, eigen=eigen or [termin], fremd=fremd, liste=next((f'{n} ({c})' for c in LISTE[r['welt']] if (n, 'Lists', c) in teile), None),
                        galerie=next((f'{n} ({c})' for c in GALERIE[r['welt']] if (n, 'Galleries', c) in teile), None)))
    return aus


def karten_von(teil, welt):
    """Alle Drucke eines Sets: aus der Galerie, was dort noch fehlt aus der Setliste."""
    drucke = []
    if teil['galerie']:
        try:
            drucke = K.drucke(teil['galerie']); nur_ea = K.extended(teil['galerie'])
            for d in drucke:
                if (d['n'], d['s']) in nur_ea and not d['f']:
                    d['f'] = 'Extended Art'
        except Exception as e:
            print('   Galerie', teil['galerie'], repr(e), file=sys.stderr)
    if teil['liste']:
        da = {(d['n'] or K.norm(d['e']), d['s']) for d in drucke}; karten_da = {k for k, _ in da}
        text = inhalt(['Set Card Lists:' + teil['liste']])[0]
        for k in liste(next(iter(text.values()), '')):
            schluessel = k['n'] or K.norm(k['e'])
            for s in k['s'] or ([''] if schluessel not in karten_da else []):
                if (schluessel, s) not in da:
                    drucke.append(dict(n=k['n'], e=k['e'], seite=k['seite'], s=s, k=CODE.get(s, re.sub(r'[^A-Z]', '', s)), f='', datei=''))
    reihe = {}
    for d in drucke:
        reihe.setdefault(d['n'] or d['e'], len(reihe))
    return sorted(drucke, key=lambda d: (d['n'] or 'ZZ', reihe[d['n'] or d['e']]))


def edition(namen, teil, welt, vergeben):
    """Nummer der Edition bei Cardmarket: fast alle Karten müssen vorkommen, dann entscheidet das Datum. Lieber keine als eine falsche."""
    waren, _ = K.cardmarket()
    namen = {K.norm(n) for n in namen}
    if not hasattr(edition, 'je'):
        edition.je = {}
        for p in waren:
            e = edition.je.setdefault(p['idExpansion'], (set(), [])); e[0].add(K.norm(p['name'])); e[1].append(p['dateAdded'][:10])
    beste = None
    for nr, (n, tage_) in edition.je.items():
        gemeinsam = len(namen & n)
        if nr in vergeben or gemeinsam < 5 or gemeinsam < .75 * len(namen):
            continue
        ganz = gemeinsam >= .9 * len(namen) and gemeinsam >= .9 * len(n)
        mitte = datetime.date.fromisoformat(sorted(tage_)[len(tage_) // 2])
        nah = lambda l: min((abs((d - mitte).days) for d in l), default=10 ** 6)
        eigen = nah(teil['eigen'])
        if eigen > (400 if ganz else 100) or nah(teil['fremd']) < eigen:
            continue
        rang = (not ganz, eigen)
        if beste is None or rang < beste[0]:
            beste = (rang, nr)
    return beste[1] if beste else None


def main(ziel):
    K.W = os.path.abspath(ziel)
    pfad = os.path.join(ziel, 'kalender.json')
    kalender = json.load(open(pfad, encoding='utf-8'))
    os.makedirs(os.path.join(ziel, 'karten'), exist_ok=True)
    eu = [r for r in kalender['releases'] if r['welt'] == 'tcg']
    eigene = eigene_ware(ziel)
    for r in kalender['releases']:
        if r.get('id') in eigene:                    # steht im Shop: eigene Artikelseite mit Bildern und Preisen
            r['ziel'] = eigene[r['id']]
            r.pop('karten', None)
            continue
        alt = os.path.join(ziel, 'karten', 'r-' + weg(r) + '.json')
        if os.path.exists(alt):                      # kalender.py schreibt die Datei neu: vorhandene Listen gelten, bis es eine neuere gibt
            r['karten'] = len(json.load(open(alt, encoding='utf-8'))['karten'])
    schreiben = lambda: open(pfad, 'w', encoding='utf-8').write(json.dumps(kalender, ensure_ascii=False, indent=1) + '\n')
    schreiben()
    # Set-Kürzel (IMPH) ist bei Yugipedia eine Weiterleitung auf das Set
    try:
        _, um = inhalt([r['id'].upper() for r in eu if re.fullmatch(r'[a-z0-9]{3,5}', r.get('id', ''))]) if eu else ({}, {})
    except Exception as e:
        return print('Yugipedia nicht erreichbar, Listen bleiben:', e, file=sys.stderr)
    offen = MAX_BILDER
    vergeben = {}                                    # Edition -> Release, damit dieselbe nicht zweimal vorkommt (TCG und OCG haben dieselben Karten)
    for r in kalender['releases']:
        if r.get('ziel'):
            continue
        # erst der Name aus dem Kalender, dann das Set hinter dem Kürzel: SDHF führt bei Yugipedia auf die All-Foil Edition, im Kalender steht das normale Deck
        kuerzel = um.get(r.get('id', '').upper(), '') if r['welt'] == 'tcg' else ''
        namen = list(dict.fromkeys(n for n in (html.unescape(r['name']), re.sub(r' \([^)]*Edition\)$', '', kuerzel), kuerzel) if n))
        try:
            drucke, teile = [], []
            for name in namen:
                teile = teile or sets(name, r)
            for teil in teile:
                l = karten_von(teil, r['welt'])
                if len(l) < 5:
                    continue
                e = edition({d['e'] for d in l}, teil, r['welt'], vergeben)
                if e:
                    vergeben[e] = r['name']; print('  ', teil['name'], 'Edition', e, 'mit Preis', K.zuordnen(l, e), 'von', len(l))
                drucke += l
            if len({d['n'] or d['e'] for d in drucke}) < 10:
                continue
            de = K.deutsch([d['seite'] for d in drucke])
            for d in drucke:
                d['d'] = de.get(d['seite'], '')
            kurz = 'r-' + weg(r)
            if any(d['datei'] for d in drucke) and offen > 0:
                offen -= K.bilder(kurz, drucke, offen)
            if not any(d.get('b') or d.get('c') for d in drucke):          # nur Namen bekannt: je Karte eine Zeile
                je = {}
                for d in drucke:
                    k = je.setdefault(d['n'] or d['e'], dict(d, s=[])); k['s'] += [d['s']] if d['s'] and d['s'] not in k['s'] else []
                drucke = [dict(k, s=', '.join(k['s'])) for k in je.values()]
            K.schreiben(kurz, [dict(d, s=d['s'].replace(' (Special Red Version)', ' Special Red')) for d in drucke])
            r['karten'] = len({d['n'] or d['e'] for d in drucke})
            print(r['name'], r['welt'], r['karten'], 'Karten,', len(drucke), 'Einträge,', sum(bool(d.get('b')) for d in drucke), 'mit Bild,', sum(bool(d.get('c')) for d in drucke), 'mit Preis', flush=True)
        except Exception as e:
            print(r['name'], 'bleibt wie es ist:', repr(e), file=sys.stderr)
    schreiben()


if __name__ == '__main__':
    main(sys.argv[1])
