#!/usr/bin/env python3
"""Kartenlisten der eigenen Ware (und als Werkzeug für listen.py): jeder Druck einzeln (Nummer, Name, Seltenheit, Fassung) mit Bild und Nummer bei Cardmarket.

Quellen
- https://yugipedia.com/api.php, Seiten „Set Card Galleries:<Set>“: Drucke und Bilder. Yugipedia will, dass Programme die Originalbilder
  laden und selbst verkleinern (keine Vorschaugrößen über die Schnittstelle), langsam und nur, was noch fehlt.
- Kartenseiten von Yugipedia (Feld de_name): deutsche Namen.
- https://downloads.s3.cardmarket.com/productCatalog/ : Produktkatalog und Preisliste, von Cardmarket für alle zum Herunterladen
  bereitgestellt (news.cardmarket.com, „We're Making the Price Guide and Product Catalogue Available for Download“).

Schreibt
- abgleich/karten.json: {kurz: [[Nummer, englischer Name, deutscher Name, [Seltenheiten]], …]} für die Suche und die Unterseiten
- karten/<kurz>.json: die Liste für die Artikelseite, je Druck {n, e, d, s, f, b, v, c}
    n Nummer, e englischer Name, d deutscher Name, s Seltenheit, f Fassung (Extended Art, Manga-Stil …), b Bilddatei,
    v Seltenheit, die das Bild zeigt, wenn es vom eigenen Druck noch keins gibt,
    c Produktnummer bei Cardmarket
- karten/bilder/<kurz>/*.webp
Die Preise selbst schreibt abgleich/preise.py (täglich).

Der Katalog von Cardmarket nennt keine Seltenheit. Zugeordnet wird je Karte: Drucke nach Seltenheit sortiert, Produkte nach Preis
(Durchschnitt 30 Tage, sonst Trend, sonst günstigstes Angebot). Geprüft 21.12.2026: Zahl der Drucke gleich Zahl der Produkte bei
mams 267, gfp2 183, gftp 132, yac1 346, cori 130 gegen 131 (Cardmarket führt eine dritte Griffoh, Nummer 894704, die bei Yugipedia fehlt).

  python3 abgleich/karten.py [kurz …] [--ohne-bilder]
"""
import difflib, html, io, json, os, re, subprocess, sys, time, urllib.parse

H = os.path.dirname(os.path.abspath(__file__))
W = os.path.dirname(H)
UA = 'Kartenfriedhof-Kalender/1.0 (+https://kartenfriedhof.de; info@kartenfriedhof.de)'
CM = 'https://downloads.s3.cardmarket.com/productCatalog/'
SETS = {   # kurz: Galerie bei Yugipedia, Nummer der Edition bei Cardmarket, Karten im Set (offizielle Seite)
    'mams': ('Magnificent Maestros (TCG-EN-1E)', 6680, 125),
    'cori': ('Chaos Origins (TCG-EN-1E)', 6536, 100),
    'gfp2': ('Ghosts From the Past: The 2nd Haunting (TCG-EN-1E)', 4433, 183),
    'gftp': ('Ghosts From the Past (TCG-EN-1E)', 3665, 132),
    'yac1': ('Original Artwork Collection (OCG-JP)', 6786, 100),
}
FASSUNG = {'EA': 'Extended Art', 'MangaStyle-Monochrome': 'Manga-Stil in Schwarzweiß', 'MangaStyle-Color': 'Manga-Stil in Farbe'}
# Karten im Manga-Stil (YAC1-JP071 bis JP100): je vier Versionen, Ultra und Secret Rare, schwarzweiß und in Farbe. Bis 21.12.2026, 22:36 standen sie als
# ein Eintrag mit dem günstigsten Preis da, das war falsch (er: „diese Manga-Stil-Karte gibt es auch für 164 €“). Cardmarket nennt im Katalog keine Version,
# die Nummern der Produkte liegen aber je Karte in fester Folge: Ultra sw, Secret sw, Ultra Farbe, Secret Farbe, bei jeder zweiten Karte genau umgekehrt
# (dieselbe Zickzack-Folge wie bei Secret und Starlight Rare in Magnificent Maestros, dort an den Preisen eindeutig zu sehen). Geprüft: Farbe ist bei allen 30
# teurer als schwarzweiß, wie bei PriceCharting; Blue-Eyes Secret Rare Farbe 164,90 € und schwarzweiß 60 € laut Cardmarket (er hat nachgesehen);
# Jinzo, Harpie Lady und Mirror Force: Secret Rare Farbe am teuersten, wie bei TCG Republic.
MANGA_AB, MANGA_FOLGE = 71, [('Ultra Rare', 'Schwarzweiß'), ('Secret Rare', 'Schwarzweiß'), ('Ultra Rare', 'Farbe'), ('Secret Rare', 'Farbe')]
MANGA_UMGEKEHRT = {'Exchange of the Spirit', 'Gaia The Fierce Knight', 'Harpie Lady', 'Illusionist Faceless Mage', 'Jinzo', 'Magic Cylinder', 'Mirror Force', 'Polymerization',
                   'Saggi the Dark Clown', 'Skull Servant', 'The Legendary Fisherman', 'Winged Dragon, Guardian of the Fortress #1'}
LANG = {'C': 'Common', 'N': 'Common', 'R': 'Rare', 'SR': 'Super Rare', 'UR': 'Ultra Rare', 'ScR': 'Secret Rare', 'GR': 'Ghost Rare', 'StR': 'Starlight Rare', 'UtR': 'Ultimate Rare',
        'CR': "Collector's Rare", 'PScR': 'Prismatic Secret Rare', 'GMR': 'Grand Master Rare'}
RANG = ['Common', 'Normal Parallel Rare', 'Rare', 'Super Rare', 'Ultra Rare', 'Secret Rare', 'Extra Secret Rare', 'Ultimate Rare', "Collector's Rare", 'Prismatic Secret Rare',
        'Secret Rare (Special Red Version)', 'Quarter Century Secret Rare', 'Ghost Rare', 'Holographic Rare', 'Starlight Rare', 'Grand Master Rare']


def holen(url, zeit=60):
    return subprocess.run(['curl', '-sSfL', '--max-time', str(zeit), '-A', UA, url], capture_output=True, check=True).stdout


def api(**p):
    d = json.loads(holen('https://yugipedia.com/api.php?' + urllib.parse.urlencode({'format': 'json', 'formatversion': 2, **p})))
    time.sleep(1)
    return d


ANDERS = {'darknecrofearthedarkestdestructor': 'darknecrofeartherulerofdemise'}   # anderer Name bei Cardmarket


def norm(name):
    return re.sub(r'[^a-z0-9]+', '', re.sub(r'\((?:card|normal)\)', '', html.unescape(name).lower()))


def drucke(galerie):
    """Alle Drucke einer Galerie in der Reihenfolge der Seite."""
    t = api(action='parse', prop='text', page='Set Card Galleries:' + galerie)['parse']['text']
    aus = []
    for x in re.findall(r'<li class="gallerybox".*?</li>', t, re.S):
        text = x[x.index('class="gallerytext"'):]
        nr = re.search(r'>([A-Z0-9]{3,5}-[A-Z]*\d{3})</a>', text)
        selten = re.search(r'title="([^"]+)">([A-Za-z]+)</a>\)', text)
        name = re.search(r'<br\s*/?>.*?<a [^>]*?title="([^"]+)"[^>]*>', text, re.S)
        anzeige = re.search(r'<br\s*/?>\s*(?:"|&quot;|“)?<a [^>]*>(.*?)</a>', text, re.S)
        bild = re.search(r'href="/wiki/File:([^"]+)"', x)
        if not (selten and name):
            print('nicht gelesen:', re.sub(r'<[^>]+>', ' ', text)[:90].strip(), file=sys.stderr)
            continue
        datei = urllib.parse.unquote(html.unescape(bild.group(1))) if bild and '<img' in x else ''
        zusatz = re.search(r'-(EA|MangaStyle-\w+)\.\w+$', datei)
        seite = html.unescape(name.group(1))
        aus.append(dict(n=nr.group(1) if nr else '', seite=seite, e=re.sub(r'\s*\((?:card|Normal)\)$', '', seite), s=html.unescape(selten.group(1)), k=selten.group(2),
                        f=FASSUNG.get(zusatz.group(1), '') if zusatz else '', datei=datei))
    # Karten im Manga-Stil stehen in der Galerie ohne Nummer, aber in der Reihenfolge ihrer Nummern (geprüft an PriceCharting: 30 von 30)
    folge = []
    for d in aus:
        if not d['n'] and d['f'].startswith('Manga-Stil') and galerie.startswith('Original Artwork Collection'):
            if d['seite'] not in folge:
                folge.append(d['seite'])
            d['n'] = f"YAC1-JP{MANGA_AB + folge.index(d['seite']):03d}"
    assert len(folge) in (0, 30), folge
    return aus


def extended(galerie):
    """Welche Drucke es laut Setliste nur als Extended Art gibt: {(Nummer, Kürzel der Seltenheit)}. Die Galerie zeigt das nur am Dateinamen und nicht immer
    (Chaos Origins: Ultra und Starlight Rare von fünf Karten). Ohne diese Angabe stünde der Preis der Extended Art bei der Secret Rare."""
    titel = 'Set Card Lists:' + re.sub(r'-1E\)$', ')', galerie)
    seite = api(action='query', prop='revisions', rvprop='content', rvslots='main', titles=titel, redirects=1)['query']['pages'][0]
    text = seite['revisions'][0]['slots']['main']['content'] if seite.get('revisions') else ''
    vorgabe = re.search(r'\{\{Set list\|[^\n]*?rarities=([^|\n]*)', text)
    grund, ea, sonst = [x.strip() for x in vorgabe.group(1).split(',')] if vorgabe else [], set(), set()
    for z in text.splitlines():
        m = re.match(r'([A-Z0-9]{3,5}-[A-Z]*\d{3})\s*;[^;]*;?([^;/]*)', z.strip())
        if m:
            selten = [x.strip() for x in m.group(2).split(',') if x.strip()] or grund
            (ea if 'extended art' in z.lower() else sonst).update((m.group(1), LANG.get(x, x)) for x in selten)
    return ea - sonst


def deutsch(namen):
    aus, namen = {}, sorted(set(namen))
    for i in range(0, len(namen), 50):
        seiten = api(action='query', prop='revisions', rvprop='content', rvslots='main', titles='|'.join(namen[i:i + 50]), redirects=1)['query']['pages']
        for s in seiten:
            if not s.get('revisions'):
                continue
            m = re.search(r'\|[ \t]*de_name[ \t]*=[ \t]*([^\n|]+)', s['revisions'][0]['slots']['main']['content'])
            if m:
                aus[s['title']] = re.sub(r'<[^>]+>|\{\{[^}]*\}\}', '', m.group(1)).strip()
    return aus


def urls(dateien):
    aus, dateien = {}, sorted(set(dateien))
    for i in range(0, len(dateien), 50):
        q = api(action='query', prop='imageinfo', iiprop='url', titles='|'.join('File:' + d for d in dateien[i:i + 50]))['query']
        zurueck = {n['to']: n['from'] for n in q.get('normalized', [])}
        for s in q['pages']:
            if s.get('imageinfo'):
                aus[zurueck.get(s['title'], s['title']).split(':', 1)[1].replace(' ', '_')] = s['imageinfo'][0]['url']
    return aus


_KATALOG = {}


def cardmarket():
    """Katalog und Preise, je Lauf einmal geladen."""
    if not _KATALOG:
        k, p = json.loads(holen(CM + 'productList/products_singles_3.json', 180))['products'], json.loads(holen(CM + 'priceGuide/price_guide_3.json', 180))['priceGuides']
        _KATALOG.update(waren=k, preise={x['idProduct']: x for x in p})
    return _KATALOG['waren'], _KATALOG['preise']


def zuordnen(liste, edition):
    """Produktnummern von Cardmarket an die Drucke. Gibt zurück, wie viele sicher sind.

    Je Karte: Drucke nach Seltenheit, Produkte nach Preis. Liegen die Nummern der Produkte bei mindestens 90 % der Karten in derselben Folge wie die
    Preise, hat Cardmarket sie nach Seltenheit angelegt, dann gilt die Nummer (genauer, wenn zwei Seltenheiten fast gleich viel kosten)."""
    katalog, preise = cardmarket()
    waren = {}
    for p in katalog:
        if p['idExpansion'] == edition:
            waren.setdefault(norm(p['name']), []).append(p['idProduct'])
    def wert(i):
        p = preise.get(i, {})
        return next((p[k] for k in ('avg30', 'trend', 'low') if p.get(k)), 10 ** 9)
    je = {}
    for d in liste:
        je.setdefault(norm(d['e']), []).append(d)      # dieselbe Karte kann zwei Nummern haben (MAMS-EN100 und EN125)
    mehrere = [v for n, l in je.items() for v in [waren.get(n, [])] if len(v) > 1 and len(v) == len(l) and 'Manga-Stil' not in l[0]['f']]
    nach_nummer = len(mehrere) >= 5 and sum(sorted(v) == sorted(v, key=wert) for v in mehrere) >= .9 * len(mehrere)
    offen = set(waren)
    for name, l in je.items():
        nr = l[0]['n']
        name = name if name in waren else ANDERS.get(name, name)
        aehnlich = [] if name in waren else difflib.get_close_matches(name, [k for k in waren if k not in je], 1, .86)      # Schreibfehler bei Cardmarket („Nehkbet“ statt „Nekhbet“)
        ids = waren.get(name) or (waren[aehnlich[0]] if aehnlich else [])
        offen -= {k for k, v in waren.items() if v is ids}
        # Extended Art liegt über dem einfachen Druck derselben Seltenheit und über der Secret Rare
        if 'Manga-Stil' in l[0]['f']:
            ids = sorted(ids, reverse=l[0]['e'] in MANGA_UMGEKEHRT)
            for i, (selten, art) in zip(ids, MANGA_FOLGE):
                next(d for d in l if d['s'] == selten and d['f'].endswith(art))['c'] = i
            continue
        rang = lambda d: RANG.index(d['s']) + (1.5 if d['f'] == 'Extended Art' and d['s'] == 'Ultra Rare' else 0) if d['s'] in RANG else 99
        ids = sorted(ids, key=None if nach_nummer else wert)
        if len(ids) < len(l):
            print('  weniger Produkte als Drucke:', nr, l[0]['e'], len(ids), len(l), file=sys.stderr)
            continue
        if len(ids) > len(l):                       # ein Druck fehlt bei Yugipedia: nur die beiden Enden sind sicher
            print('  mehr Produkte als Drucke:', nr, l[0]['e'], len(ids), len(l), file=sys.stderr)
            if len(l) == 2:
                ids = sorted(ids, key=wert); ids = [ids[0], ids[-1]]
            else:
                continue
        for d, i in zip(sorted(l, key=rang), ids):
            d['c'] = i
    if offen:
        print('  Produkte ohne Karte:', sorted(offen)[:8], file=sys.stderr)
    return sum('c' in d for d in liste)


def bild_name(d):
    nr = d['n'] or re.sub(r'[^a-z0-9]+', '-', d['e'].lower()).strip('-')
    return f"{nr}-{d['k']}{'-EA' if d['f'] == 'Extended Art' else '-MF' if d['f'].endswith('Farbe') else '-MS' if d['f'] else ''}.webp"


def bilder(kurz, liste, hoechstens=10 ** 6):
    from PIL import Image
    ordner = os.path.join(W, 'karten', 'bilder', kurz)
    os.makedirs(ordner, exist_ok=True)
    fehlt = [d for d in liste if d['datei'] and not os.path.exists(os.path.join(ordner, bild_name(d)))][:hoechstens]
    if fehlt:
        adressen = urls([d['datei'] for d in fehlt])
        for k, d in enumerate(fehlt):
            u = adressen.get(d['datei'].replace(' ', '_'))
            if not u:
                print('  kein Bild:', d['datei'], file=sys.stderr)
                continue
            try:
                im = Image.open(io.BytesIO(holen(u))).convert('RGB')
                if im.width > 360:
                    im = im.resize((360, round(im.height * 360 / im.width)), Image.LANCZOS)
                im.save(os.path.join(ordner, bild_name(d)), 'WEBP', quality=72, method=6)
            except Exception as e:
                print('  Bild:', d['datei'], e, file=sys.stderr)
            time.sleep(.6)
            if k % 50 == 49:
                print(f'  {kurz}: {k + 1} von {len(fehlt)} Bildern', flush=True)
    for d in liste:                                 # Druck ohne eigenes Bild: ein anderer Druck derselben Karte, möglichst mit derselben Fassung
        eigen = bild_name(d)
        if d['datei'] and os.path.exists(os.path.join(ordner, eigen)):
            d['b'] = eigen
            continue
        andere = [x for x in liste if x['n'] == d['n'] and x['seite'] == d['seite'] and x is not d and x['datei'] and os.path.exists(os.path.join(ordner, bild_name(x)))]
        andere.sort(key=lambda x: (x['f'] != 'Extended Art' if d['s'] in ('Starlight Rare', 'Grand Master Rare') else x['f'] != d['f'], abs(stufe(x['s']) - stufe(d['s']))))
        if andere:
            d['b'], d['v'] = bild_name(andere[0]), andere[0]['s'] + (', ' + andere[0]['f'] if andere[0]['f'] else '')
    return len(fehlt)


SCHLUESSEL = ('n', 'e', 'd', 's', 'f', 'b', 'v', 'c')


def stufe(selten):
    return RANG.index(selten) if selten in RANG else 5      # neue Seltenheit: wie Secret Rare, damit die Liste trotzdem entsteht


def schreiben(kurz, liste):
    os.makedirs(os.path.join(W, 'karten'), exist_ok=True)
    open(os.path.join(W, 'karten', kurz + '.json'), 'w', encoding='utf-8').write(json.dumps(
        dict(set=kurz, karten=[{k: d.get(k, '') for k in SCHLUESSEL if d.get(k) or k == 's'} for d in liste]), ensure_ascii=False, separators=(',', ':')) + '\n')


def main():
    wahl = [a for a in sys.argv[1:] if a in SETS] or list(SETS)
    pfad = os.path.join(H, 'karten.json')
    alt = json.load(open(pfad, encoding='utf-8')) if os.path.exists(pfad) else {}
    for kurz in wahl:
        galerie, edition, soll = SETS[kurz]
        try:
            l, nur_ea = drucke(galerie), extended(galerie)
            print('  nur als Extended Art laut Setliste:', len(nur_ea))
            for d in l:
                if (d['n'], d['s']) in nur_ea and not d['f']:
                    alt_name = os.path.join(W, 'karten', 'bilder', kurz, bild_name(d))
                    d['f'] = 'Extended Art'
                    if os.path.exists(alt_name):
                        os.rename(alt_name, os.path.join(W, 'karten', 'bilder', kurz, bild_name(d)))
            de = deutsch([d['seite'] for d in l])
        except Exception as e:
            print(kurz, 'Yugipedia nicht erreichbar, bleibt wie es ist:', e, file=sys.stderr)
            continue
        nummern = {(d['n'], d['seite'] if not d['n'] else '') for d in l}
        print(kurz, len(l), 'Drucke,', len(nummern), 'Karten', '' if len(nummern) == soll else f'(offiziell {soll})')
        if not l:
            continue
        for d in l:
            d['d'] = de.get(d['seite'], '')
        try:
            print('  mit Produktnummer:', zuordnen(l, edition))
        except Exception as e:
            print('  Cardmarket nicht erreichbar, ohne Preise:', e, file=sys.stderr)
        if '--ohne-bilder' not in sys.argv:
            bilder(kurz, l)
        schreiben(kurz, l)
        kurzliste = {}
        for d in l:
            k = kurzliste.setdefault(d['n'] or d['e'], [d['n'], d['e'], d['d'], []])
            if d['s'] not in k[3]:
                k[3].append(d['s'])
        alt[kurz] = sorted(kurzliste.values(), key=lambda k: k[0] or 'ZZ')
        open(pfad, 'w', encoding='utf-8').write(json.dumps(alt, ensure_ascii=False, indent=0) + '\n')


if __name__ == '__main__':
    main()
