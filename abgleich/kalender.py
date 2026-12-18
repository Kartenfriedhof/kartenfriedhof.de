#!/usr/bin/env python3
"""Wöchentlicher Abgleich des Release-Kalenders (läuft als GitHub Action im Repo der Website, nur Standardbibliothek).

Quellen: offizielle Seiten von Konami, für Displays von TCG-Booster-Sets dazu Yugipedia (Konami zeigt dort nur Packs):
  TCG Europa: https://www.yugioh-card.com/eu/de/products/latest-releases/ und je Produkt die Seite mit „Release Date“
  OCG Japan:  https://www.yugioh-card.com/japan/products/ (Liste mit Titel, Art, Preis, Erscheinungstag)
  Displays:   https://yugipedia.com/api.php (Datei <Kürzel>-BoxDE.png oder -BoxEN.png, nur Bilder von img.yugipedia.com)
Schreibt kalender.json (Format wie RELEASES in bau.py) und die Packungsbilder nach bilder/. Bricht ohne zu schreiben ab,
wenn eine Quelle nichts Brauchbares liefert, dann bleibt der alte Kalender stehen.

  python3 kalender.py <zielordner>
"""
import datetime, html, json, os, re, subprocess, sys, time, urllib.request

UA = 'Kartenfriedhof-Kalender/1.0 (+https://kartenfriedhof.de; info@kartenfriedhof.de)'
EU = 'https://www.yugioh-card.com'
HEUTE = datetime.date.today()
VON, BIS = HEUTE - datetime.timedelta(days=45), HEUTE + datetime.timedelta(days=240)
MONATE_EN = {m: i + 1 for i, m in enumerate(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'])}
MONATE_DE = {m: i + 1 for i, m in enumerate(['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'])}
MONAT_DE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
ART_EU = {'Booster Packs': 'Booster', 'Structure Decks': 'Structure Deck', 'Tins': 'Tin', 'Starter Decks': 'Starter Deck', 'Andere': 'Set'}
ART_JP = {'basic': 'Booster', 'concept': 'Konzept-Pack', 'special': 'Special Pack', 'structure': 'Structure Deck', 'starter': 'Starter Deck'}
NUR_JP = {'jumpfesta': 'Nur auf der Jump Festa und im Versandhandel', 'konamistyle': 'Nur bei Konami Style', 'konamistyle-satellite': 'Nur bei Konami Style'}


def holen(url, roh=False):
    if url.startswith(('https://yugipedia.com/', 'https://img.yugipedia.com/')):   # Yugipedia lehnt Python ab (403), curl nimmt es an
        d = subprocess.run(['curl', '-sSfL', '--max-time', '30', '-A', UA, url], capture_output=True, check=True).stdout
        return d if roh else d.decode('utf-8', 'replace')
    for versuch in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=30) as r:
                d = r.read()
                return d if roh else d.decode('utf-8', 'replace')
        except Exception as e:                       # einmal kurz warten, dann aufgeben
            if versuch == 2:
                raise
            time.sleep(4)


def text(s):
    s = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    return [l.strip() for l in html.unescape(re.sub(r'<[^>]+>', '\n', s)).split('\n') if l.strip()]


def tag_en(t):
    m = re.search(r'(\d{1,2})\.?\s+([A-Za-zäÄ]+)\s+(\d{4})', t)
    if not m:
        return None
    mon = MONATE_EN.get(m.group(2).lower()) or MONATE_DE.get(m.group(2).lower())
    return datetime.date(int(m.group(3)), mon, int(m.group(1))) if mon else None


def bild(ziel, url, name):
    """Packungsbild in den eigenen Ordner (die Seite lädt nichts von fremden Servern)."""
    endung = os.path.splitext(url.split('?')[0])[1].lower()
    if endung not in ('.webp', '.png', '.jpg'):
        return None
    n = name.lower().translate(str.maketrans({'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}))
    datei = re.sub(r'[^a-z0-9-]+', '-', n).strip('-')[:60] + endung
    pfad = os.path.join(ziel, 'bilder', datei)
    stamm = os.path.splitext(datei)[0]
    for e in ('.webp', '.png', '.jpg'):              # liegt schon ein Bild mit diesem Namen da (etwa von Hand freigestellt), bleibt es
        if os.path.exists(os.path.join(ziel, 'bilder', stamm + e)):
            return 'bilder/' + stamm + e
    if not os.path.exists(pfad):
        daten = holen(url, roh=True)
        if len(daten) > 400_000:                     # zu groß für die Seite
            return None
        os.makedirs(os.path.dirname(pfad), exist_ok=True)
        open(pfad, 'wb').write(daten)
        try:                                         # durchsichtigen Rand abschneiden, damit alle Packungen gleich groß wirken (nur mit Pillow)
            from PIL import Image
            im = Image.open(pfad)
            if im.mode == 'RGBA':
                kasten = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
                if kasten and kasten != (0, 0) + im.size:
                    im.crop(kasten).save(pfad)
        except Exception:
            pass
        time.sleep(1)
    return 'bilder/' + datei


def display(ziel, code, name):
    """Freigestelltes Display eines TCG-Sets von Yugipedia (Konami hat dort nur Packs). Deutsch vor Englisch."""
    dateien = [f'File:{code}-Box{s}.png' for s in ('DE', 'EN', 'EU')]
    try:
        d = json.loads(holen('https://yugipedia.com/api.php?action=query&format=json&prop=imageinfo&iiprop=url%7Csize&titles=' + '%7C'.join(dateien)))
    except Exception:
        return None
    gefunden = {p['title']: p['imageinfo'][0] for p in d.get('query', {}).get('pages', {}).values() if p.get('imageinfo')}
    for datei in dateien:
        info = gefunden.get(datei.replace('_', ' '))
        if not (info and info['url'].startswith('https://img.yugipedia.com/') and info.get('size', 0) < 3_000_000):
            continue
        n = re.sub(r'[^a-z0-9-]+', '-', name.lower().translate(str.maketrans({'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss'}))).strip('-')[:50]
        for endung in ('webp', 'png'):                  # schon da: nicht jede Woche neu schreiben
            if os.path.exists(os.path.join(ziel, 'bilder', f'tcg-{n}-display.{endung}')):
                return f'bilder/tcg-{n}-display.{endung}'
        try:
            daten = holen(info['url'], roh=True)
            try:                                       # verkleinern (das Original hat oft 400 KB und mehr), wenn Pillow da ist
                import io
                from PIL import Image
                im = Image.open(io.BytesIO(daten)).convert('RGBA')
                im.thumbnail((440, 440))
                datei = f'tcg-{n}-display.webp'
                os.makedirs(os.path.join(ziel, 'bilder'), exist_ok=True)
                im.save(os.path.join(ziel, 'bilder', datei), 'WEBP', quality=86, method=6)
            except ImportError:
                if len(daten) > 1_000_000:
                    return None
                datei = f'tcg-{n}-display.png'
                os.makedirs(os.path.join(ziel, 'bilder'), exist_ok=True)
                open(os.path.join(ziel, 'bilder', datei), 'wb').write(daten)
            return 'bilder/' + datei
        except Exception:
            return None
    return None


def tcg(ziel):
    aus = []
    for seite in ('/eu/de/products/latest-releases/', '/eu/de/products/latest-releases/page/2/'):
        s = holen(EU + seite)
        frei = dict(re.findall(r'href="(/eu/de/product/[^"]+)" data-img="([^"]+)"', s))   # freigestellte Packungen aus dem Menü
        for kachel in re.findall(r'<article[^>]*class="product-tile".*?</article>', s, flags=re.S):
            link = re.search(r'href="(/eu/de/product/[^"]+)"', kachel)
            name = re.search(r'product-tile__heading">\s*(.*?)\s*</h2>', kachel, flags=re.S)
            art = re.search(r'product-tile__category">\s*(.*?)\s*</p>', kachel, flags=re.S)
            if not (link and name and art) or html.unescape(art.group(1)) not in ART_EU:
                continue
            name = schoen(html.unescape(name.group(1)).strip())
            p = holen(EU + link.group(1)); time.sleep(1)
            z = text(p)
            tag = next((tag_en(z[i + 1]) for i, l in enumerate(z[:-1]) if l.rstrip(':').lower() in ('release date', 'erscheinungsdatum')), None)
            if not tag or not (VON <= tag <= BIS):
                continue
            r = {'datum': tag.isoformat(), 'name': name, 'welt': 'tcg', 'art': ART_EU[html.unescape(art.group(1))]}
            alles = ' '.join(z)
            # Nur Zahlen, die so auf der Seite stehen (deutsch oder englisch), keine eigenen Sätze
            ist_deck = r['art'] == 'Structure Deck'
            satz = None if ist_deck else re.search(r'(?i)set contains (\d+) cards|(\d+)[- ]card set|enthält (\d+) Karten:|(\d+)-Karten-[\w-]*Set|(?<!pack )contains (\d+) cards:', alles)
            karten = re.search(r'(?i)(?:booster pack|pack) contains (\d+) cards|jedes Pack enthält (\d+) Karten', alles)
            packs = re.search(r'(\d+)\s+Packs\s+mit\s+je\s+(\d+)\s+Karten', alles)
            deck = re.search(r'(?i)(\d+) (?:Karten pro Deck|cards per deck)|contains (\d+) cards', alles) if ist_deck else None
            info = ([f'{packs.group(1)} Packs mit je {packs.group(2)} Karten'] if packs else []) \
                + ([f'{next(g for g in satz.groups() if g)} Karten im Set'] if satz else []) \
                + ([f'{next(g for g in karten.groups() if g)} Karten je Pack'] if karten and not packs else []) \
                + ([f'{next(g for g in deck.groups() if g)} Karten je Deck'] if deck else [])
            if info:
                r['info'] = '. '.join(info) + '.'
            img = frei.get(link.group(1))                # nur freigestellte Bilder, die Kacheln haben weißen Grund
            if not img:                                  # nicht im Menü: die Bilder der Produktseite selbst, davon die freigestellte Fassung („-Cutout“)
                eigen = list(dict.fromkeys(re.findall(r'/eu/wp-content/uploads/\d{4}/\d{2}/[A-Z0-9]{3,5}-[\w-]+?(?:-\d+x\d+)?\.webp', kachel)))
                eigen = [re.sub(r'-\d+x\d+(\.webp)$', r'\1', e) for e in eigen]      # das Bild der Kachel (weißer Grund), ohne Größenangabe
                for roh in eigen:
                    if 'Cutout' in roh:
                        img = roh; break
                    stamm = roh[:-5]
                    for kandidat in dict.fromkeys([re.sub(r'-(EN|US)$', '-DE', stamm) + '-Cutout.webp', stamm + '-Cutout.webp']):
                        try:
                            if len(holen(EU + kandidat, roh=True)) > 5000:
                                img = kandidat; break
                        except Exception:
                            pass
                    if img:
                        break
            b = None
            if ART_EU[html.unescape(art.group(1))] == 'Booster' and img:
                # Konami zeigt bei Booster-Sets nur Packs, er will Displays (17.12.2026): erst das Display von Yugipedia, Kürzel aus dem Bild
                code = re.match(r'([A-Z0-9]{3,5})-', img.rsplit('/', 1)[-1])
                b = code and display(ziel, code.group(1), name)
            if img and not b:                            # sonst die Packungen von Konami, besser als gar kein Bild (sein Hinweis: „kein Bild“)
                try:
                    b = bild(ziel, EU + img, 'tcg-' + name)
                except Exception:
                    b = None
            if b:
                r['bild'] = b
                r['id'] = re.match(r'bilder/(?:tcg-)?(.*?)(?:-display)?\.\w+$', b).group(1)[:40]
            code = re.search(r'/([A-Z0-9]{3,5})-[\w-]+\.webp', kachel)
            if code:
                r['id'] = code.group(1).lower()            # Set-Kürzel (GLVI), wie auf den Bildern von Konami
            aus.append(r)
    return aus


def titel(t):
    """PRIDE AND SOUL -> Pride and Soul; japanische Teile bleiben für jp."""
    lat = re.sub(r'[^\x00-\x7f]+.*$', '', t).strip(' -－')
    jp = re.sub(r'^[\s\-－]+|[\s\-－]+$', '', t[len(lat):]) if lat else t
    lat = re.sub(r'\s+-\s*([A-Z])', r': \1', lat).rstrip(' -')          # RARITY COLLECTION -CLIMAX SCENE EDITION- -> „…: Climax Scene Edition“
    lat = re.sub(r'(?i)^yu-gi-oh!\s+(card game\s+)?', '', lat)          # „Yu-Gi-Oh!“ steht über jedem Eintrag, im Namen ist es doppelt
    w = [x if len(x) <= 2 or not x.isupper() else x.capitalize() for x in lat.split()]   # DX und OCG-Kürzel bleiben groß
    zusatz = re.search(r'[“"]([A-Za-z][\w .-]*)[”"]', jp)                 # ART EXPANSION BOX 鉄獣式撃滅兵装“Mouser” -> „…: Mouser“
    name = schoen(' '.join(w)) + (': ' + zusatz.group(1) if zusatz and lat else '')
    return (name or jp), (jp if lat and jp else '')


def schoen(name):
    """Kleine Wörter klein, außer am Anfang und nach „!“ oder „:“ (Maze Of Machines -> Maze of Machines)."""
    w = name.split()
    return ' '.join(x.lower() if i and x.lower() in ('and', 'of', 'the', 'from', 'in', 'to') and not w[i - 1].endswith(('!', ':')) else
                    (x.capitalize() if i and x.islower() and w[i - 1].endswith(('!', ':')) else x) for i, x in enumerate(w))


def ocg(ziel):
    s = holen(EU + '/japan/products/')
    aus = []
    for roh in re.findall(r'p\[\d+\]=(\{.*?\});', s):
        try:
            d = json.loads(re.sub(r":'([^']*)'", r':"\1"', roh))
        except ValueError:
            continue
        art = ART_JP.get(d.get('class-key'))
        if d.get('class-key') == 'item' and 'EXPANSION BOX' in d.get('title', '').upper():
            art = 'Box'                                  # Art Expansion Box: Zubehör mit Karte, sonst bleibt Zubehör draußen
        m = re.match(r'(\d{4})年(\d{1,2})月(?:(\d{1,2})日|(上旬|中旬|下旬))?', d.get('release-date', ''))
        if not art or not m:
            continue
        j, mo = int(m.group(1)), int(m.group(2))
        if m.group(3):
            tag = datetime.date(j, mo, int(m.group(3))); r = {'datum': tag.isoformat()}
        else:
            tag = datetime.date(j, mo, 28); r = {'datum': f'{j}-{mo:02d}'}
            r['ungefaehr'] = {'上旬': 'Anfang ', '中旬': 'Mitte ', '下旬': 'Ende '}.get(m.group(4) or '', '') + MONAT_DE[mo - 1]
        if not (VON <= tag <= BIS):
            continue
        name, jp = titel(re.sub(r'\s+', ' ', d.get('title', '')).strip())
        r.update(name=name, welt='ocg', art=art)
        if jp:
            r['jp'] = jp
        info = []
        seite = d.get('url', '')
        if re.fullmatch(r'[a-z0-9]{2,12}', seite):       # eigene Produktseite: Zahlen von dort („1パック：5枚入り“, „1ボックス：30パック入り“, „カード種類：全80種“)
            try:
                z = text(holen(f'{EU}/japan/products/{seite}/')); time.sleep(1)
                eins = lambda muster: next((int(m.group(1)) for l in z for m in [re.search(muster, l)] if m), None)
                packs, je, arten = eins(r'^1(?:ボックス|BOX)：(\d+)パック入り'), eins(r'^1パック：(\d+)枚入り'), eins(r'^カード種類：全(\d+)種')
                if packs and je:
                    info.append(f'{packs} Packs mit je {je} Karten')
                elif je:
                    info.append(f'{je} Karten je Pack')
                if arten:
                    info.append(f'{arten} Karten im Set')
                deck = eins(r'^構築済みデッキ：1個\(カード(\d+)枚')
                if deck:
                    info.append(f'{deck} Karten je Deck')
            except Exception:
                pass
        r['id'] = 'jp-' + (seite if re.fullmatch(r'[a-z0-9]{2,12}', seite) else d.get('id', name)[:20].lower())
        info += [NUR_JP[d['limited']]] if d.get('limited') in NUR_JP else []
        # Preise bewusst nicht (sein Wunsch, 17.12.2026)
        if info:
            r['info'] = '. '.join(info) + '.'
        if d.get('thumbnail') and 'nowprinting' not in d['thumbnail']:
            b = None                                   # lieber die Box als ein einzelnes Pack (sein Wunsch, 17.12.): „-box“ zuerst
            t = d['thumbnail']
            for kandidat in dict.fromkeys([t.replace('-pack.', '-box.'), re.sub(r'(\.png)$', r'-box\1', t) if '-' not in t.rsplit('/', 1)[-1] else t, t]):
                try:
                    b = bild(ziel, EU + '/japan/products/' + kandidat, 'ocg-' + name)
                except Exception:
                    b = None
                if b:
                    break
            if b:
                r['bild'] = b
        aus.append(r)
    return aus


def main():
    ziel = sys.argv[1] if len(sys.argv) > 1 else '.'
    l = tcg(ziel) + ocg(ziel)
    if sum(r['welt'] == 'tcg' for r in l) < 2 or sum(r['welt'] == 'ocg' for r in l) < 2:
        sys.exit(f'Zu wenig gefunden ({len(l)}), kalender.json bleibt wie sie ist')
    l.sort(key=lambda r: (r['datum'], r['welt'], r['name']))
    neu = {'stand': HEUTE.strftime('%d.%m.%Y'), 'quelle': 'yugioh-card.com (Konami)', 'releases': l}
    open(os.path.join(ziel, 'kalender.json'), 'w', encoding='utf-8').write(json.dumps(neu, ensure_ascii=False, indent=1) + '\n')
    print(f'{len(l)} Releases, {sum(r["welt"] == "tcg" for r in l)} TCG, {sum(r["welt"] == "ocg" for r in l)} OCG')


if __name__ == '__main__':
    main()
