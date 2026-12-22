#!/usr/bin/env python3
"""Fertige Unterseiten für Suchmaschinen und geteilte Links (nur Standardbibliothek, für die Vorschaubilder Pillow, wenn vorhanden).

bau.py legt online/abgleich/schale.html ab: die leere Seite mit Platzhaltern <!--KOPF-->, <!--INHALT--> und data-fest="".
Dieses Skript setzt je Release Titel, Beschreibung, Vorschaubild, Angaben und den lesbaren Text ein und schreibt release/<name>/index.html
und sitemap.xml. Läuft wöchentlich nach kalender.py und listen.py. bau.py nutzt dieselben Funktionen für Produkte, Listen und Kalender.
Seiten von Releases, die nicht mehr im Kalender stehen, bleiben erhalten: abgleich/archiv.json merkt sich alle, sie werden jedes Mal mit neu gebaut
(Links von außen sollen nicht ins Leere gehen, und Stil und Skript der Seite ändern ihren Namen).

  python3 seiten.py <ordner der Website>
"""
import datetime, html, json, os, re, sys

URL = 'https://kartenfriedhof.de/'
WELT = {'tcg': 'TCG Europa', 'ocg': 'OCG Japan'}
MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
e = lambda t: html.escape(html.unescape(str(t)), quote=True)


def weg(r):
    """Adresse eines Releases (dieselbe Regel wie relWeg() in der Seite)."""
    n = html.unescape(r['name']).lower().translate(str.maketrans({'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}))
    return re.sub(r'[^a-z0-9]+', '-', n).strip('-') + ('-japan' if r['welt'] == 'ocg' else '')


def eigene_ware(ziel):
    """Set-Kürzel der eigenen Ware mit ihrer Adresse (abgleich/eigene.json aus bau.py)."""
    f = os.path.join(ziel, 'abgleich', 'eigene.json')
    return json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}


def datum(r):
    j, m, *t = r['datum'].split('-')
    if r.get('ungefaehr') or not t:
        return f"{r.get('ungefaehr', 'Ende ' + MONATE[int(m) - 1])} {j}"
    return f'{int(t[0])}. {MONATE[int(m) - 1]} {j}'


def kopf(titel, beschreibung, pfad, bild='vorschau.jpg', ld=(), typ='website', bild_alt='Kartenfriedhof', mass=(1200, 630)):
    graph = [{'@type': 'Organization', '@id': URL + '#shop', 'name': 'Kartenfriedhof', 'url': URL, 'email': 'info@kartenfriedhof.de', 'logo': URL + 'apple-touch-icon.png',
              'sameAs': ['https://www.whatnot.com/user/kartenfriedhof'], 'address': {'@type': 'PostalAddress', 'addressLocality': 'Berlin', 'addressCountry': 'DE'}},
             {'@type': 'WebSite', 'name': 'Kartenfriedhof', 'url': URL, 'inLanguage': 'de'}, *ld]
    return (f'<title>{e(titel)}</title>\n<meta name="description" content="{e(beschreibung)}">\n<link rel="canonical" href="{URL}{pfad}">\n'
            f'<meta property="og:type" content="{typ}">\n<meta property="og:site_name" content="Kartenfriedhof">\n<meta property="og:locale" content="de_DE">\n'
            f'<meta property="og:title" content="{e(titel)}">\n<meta property="og:description" content="{e(beschreibung)}">\n<meta property="og:url" content="{URL}{pfad}">\n'
            f'<meta property="og:image" content="{URL}{bild}">\n<meta property="og:image:width" content="{mass[0]}">\n<meta property="og:image:height" content="{mass[1]}">\n'
            f'<meta property="og:image:alt" content="{e(bild_alt)}">\n<meta name="twitter:card" content="summary_large_image">\n'
            '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False).replace('</', '<\\/') + '</script>\n')


def krumen(*teile):
    return {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': URL + p} for i, (n, p) in enumerate(teile)]}


def pfadleiste(*teile):
    return '<ol class="krumen">' + ''.join(f'<li><a href="/{p}">{e(n)}</a></li>' for n, p in teile[:-1]) + f'<li aria-current="page">{e(teile[-1][0])}</li></ol>'


def kartentabelle(karten):
    return ('<section class="set-karten"><h2 class="klein-titel">Kartenliste</h2><div class="sk-raster nur-text">' + ''.join(
        f'<div class="sk-zeile"><span class="sk-nr">{e(k[0])}</span><span class="sk-name">{e(k[1])}' + (f'<small>{e(k[2])}</small>' if k[2] else '') + f'</span><span class="sk-unter">{e(k[3])}</span></div>'
        for k in karten) + '</div></section>') if karten else ''


def je_karte(drucke):
    """Aus einzelnen Drucken eine Zeile je Karte mit allen Seltenheiten."""
    aus = {}
    for d in drucke:
        k = aus.setdefault(d.get('n') or d['e'], dict(d, s=[]))
        for s in (d.get('s') or '').split(', '):
            if s and s not in k['s']:
                k['s'].append(s)
    return [dict(k, s=', '.join(k['s'])) for k in aus.values()]


def seite(schale, kopfteil, inhalt, kuerzel):
    """Fertige Seite. kuerzel leer: Startseite. Sonst steht der Text schon da, bis das Skript die Ansicht zeichnet."""
    s = schale.replace('<!--KOPF-->', kopfteil, 1)
    if kuerzel:
        s = s.replace('<html lang="de">', '<html lang="de" class="in-ansicht">', 1).replace('id="start"', 'id="start" hidden', 1)
        s = s.replace('<div class="ansicht" id="ansicht" hidden></div>', f'<div class="ansicht" id="ansicht" data-fest="{e(kuerzel)}"><div class="innen">{inhalt}</div></div>', 1)
    return s


def teilen_bild(ziel, name, packung):
    """Vorschaubild für geteilte Links: die Packung auf dem Sarkophag des Friedhofs, Name darüber (teilen/grund.jpg aus bau.py)."""
    try:
        from PIL import Image, ImageFilter
        grund = Image.open(os.path.join(ziel, 'teilen', 'grund.jpg')).convert('RGB')
        p = Image.open(packung).convert('RGBA')
        p = p.crop(p.getbbox())
        f = min(430 / p.width, 372 / p.height)
        p = p.resize((round(p.width * f), round(p.height * f)), Image.LANCZOS)
        x, y = (1200 - p.width) // 2, 568 - p.height
        schatten = Image.new('RGBA', grund.size, (0, 0, 0, 0)); s = Image.new('RGBA', p.size, (6, 4, 9, 255)); s.putalpha(p.getchannel('A').point(lambda v: v * 7 // 10))
        schatten.paste(s, (x, y + 10), s); schatten = schatten.filter(ImageFilter.GaussianBlur(14))
        g = Image.alpha_composite(grund.convert('RGBA'), schatten); g.alpha_composite(p, (x, y))
        g.convert('RGB').save(os.path.join(ziel, 'teilen', name + '.jpg'), 'JPEG', quality=84, optimize=True)
        return f'teilen/{name}.jpg'
    except Exception as x:
        print('Vorschaubild', name, x, file=sys.stderr)
        return 'vorschau.jpg'


def release(schale, ziel, r, alle):
    n, w, wann = html.unescape(r['name']), weg(r), datum(r)
    vorbei = r['datum'] < datetime.date.today().isoformat()[:len(r['datum'])]
    info = html.unescape(r.get('info', ''))
    satz = f"{n} ({WELT[r['welt']]}) {'ist am ' + wann + ' erschienen' if vorbei and not r.get('ungefaehr') else 'erscheint ' + ('' if r.get('ungefaehr') else 'am ') + wann}."
    datei = os.path.join(ziel, 'karten', 'r-' + w + '.json')
    karten = je_karte(json.load(open(datei, encoding='utf-8'))['karten']) if r.get('karten') and os.path.exists(datei) else []
    titel = f"{n}{' (Japan)' if r['welt'] == 'ocg' else ''}: Release{', Kartenliste' if karten else ''} | Kartenfriedhof"
    text = ' '.join(x for x in (satz, info, (f'Kartenliste mit {len(karten)} Karten{", Bildern und Marktpreisen" if any(k.get("b") and k.get("c") for k in karten) else ""}.' if vorbei else f'{len(karten)} Karten sind schon bekannt.') if karten else '') if x)
    bild = teilen_bild(ziel, 'r-' + w, os.path.join(ziel, r['bild'])) if r.get('bild') and os.path.exists(os.path.join(ziel, r['bild'])) else 'vorschau.jpg'
    leiste = (('Start', ''), ('Release-Kalender', 'kalender/'), (n, f'release/{w}/'))
    inhalt = (pfadleiste(*leiste) + f'<h1 class="kauf-name">{e(n)}</h1><p class="kauf-unter">{e(r.get("art", ""))} · {WELT[r["welt"]]}</p><p class="rel-termin">{e(satz)}</p>'
              + (f'<p class="produkt-text">{e(info)}</p>' if info else '') + (f'<img src="/{r["bild"]}" alt="{e(n)}" width="300" loading="lazy">' if r.get('bild') else '')
              + kartentabelle([(k.get('n', ''), k['e'], k.get('d', ''), k.get('s', '')) for k in karten])
              + '<h2 class="klein-titel">Weitere Releases</h2><ul>' + ''.join(f'<li><a href="/release/{weg(x)}/">{e(x["name"])}, {WELT[x["welt"]]}, {datum(x)}</a></li>' for x in alle if weg(x) != weg(r) and (x.get('bild') or x.get('karten'))) + '</ul>')
    ordner = os.path.join(ziel, 'release', w)
    os.makedirs(ordner, exist_ok=True)
    neu = seite(schale, kopf(titel, text[:300], f'release/{w}/', bild, [krumen(*leiste)], bild_alt=n), inhalt, 'r-' + w)
    open(os.path.join(ordner, 'index.html'), 'w', encoding='utf-8').write(neu)


def kalender_inhalt(alle):
    return (pfadleiste(('Start', ''), ('Release-Kalender', 'kalender/')) + '<h1 class="marke-titel">Release-Kalender</h1><ul>'
            + ''.join(f'<li><a href="/{ziel_von(x)}">{e(x["name"])}</a>, {WELT[x["welt"]]}, {datum(x)}{". " + e(x["info"]) if x.get("info") else ""}</li>' for x in alle) + '</ul>')


def ziel_von(r):
    return r.get('ziel') or f'release/{weg(r)}/'


def sitemap(ziel, feste=None):
    pfad = os.path.join(ziel, 'sitemap.xml')
    if feste is None:                                # beim wöchentlichen Lauf: die Adressen aus bau.py behalten
        feste = [a for a in re.findall(re.escape(f'<loc>{URL}') + r'([^<]*)</loc>', open(pfad, encoding='utf-8').read() if os.path.exists(pfad) else '') if not a.startswith('release/')]
    basis = os.path.join(ziel, 'release')
    adressen = list(feste) + [f'release/{d}/' for d in sorted(os.listdir(basis) if os.path.isdir(basis) else [])]
    heute = datetime.date.today().isoformat()
    open(pfad, 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                            + ''.join(f'  <url><loc>{URL}{a}</loc><lastmod>{heute}</lastmod></url>\n' for a in adressen) + '</urlset>\n')
    return len(adressen)


def main(ziel, feste=None):
    schale = open(os.path.join(ziel, 'abgleich', 'schale.html'), encoding='utf-8').read()
    alle = [r for r in json.load(open(os.path.join(ziel, 'kalender.json'), encoding='utf-8'))['releases']]
    pfad = os.path.join(ziel, 'abgleich', 'archiv.json')
    archiv = json.load(open(pfad, encoding='utf-8')) if os.path.exists(pfad) else {}
    jetzt = {weg(r): r for r in alle if (r.get('bild') or r.get('karten')) and not r.get('ziel')}
    eigene = eigene_ware(ziel)
    archiv = {k: r for k, r in {**archiv, **jetzt}.items() if r.get('id') not in eigene}
    andere = [x for x in alle if not x.get('ziel')]
    for r in archiv.values():
        release(schale, ziel, r, andere)
    open(pfad, 'w', encoding='utf-8').write(json.dumps(archiv, ensure_ascii=False, indent=1) + '\n')
    n = len(archiv)
    print(n, 'Seiten für Releases,', sitemap(ziel, feste), 'Adressen in der Sitemap')


if __name__ == '__main__':
    main(sys.argv[1])
