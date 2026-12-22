#!/usr/bin/env python3
"""Preise zu den Kartenlisten: aus der täglichen Preisliste von Cardmarket nur die Karten der eigenen Ware.

Quelle: https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_3.json (Yu-Gi-Oh!, einmal am Tag neu, von Cardmarket
für alle zum Herunterladen bereitgestellt). Schreibt karten/preise.json: {"stand": "JJJJ-MM-TT", "p": {Produktnummer: [Trend, ab, Ø 30 Tage]}}
in Cent, null wo Cardmarket nichts nennt. Ändert nichts, wenn Cardmarket nicht antwortet oder die Datei unvollständig aussieht.

  python3 abgleich/preise.py [ordner mit karten/]
"""
import glob, json, os, subprocess, sys

W = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_3.json'


def main():
    nummern = set()
    for f in glob.glob(os.path.join(W, 'karten', '*.json')):
        if os.path.basename(f) == 'preise.json':
            continue
        for k in json.load(open(f, encoding='utf-8'))['karten']:
            nummern.update(k.get('cs', []) + ([k['c']] if k.get('c') else []))
    d = json.loads(subprocess.run(['curl', '-sSfL', '--max-time', '180', URL], capture_output=True, check=True).stdout)
    cent = lambda x: round(x * 100) if x else None
    p = {str(x['idProduct']): [cent(x.get('trend')), cent(x.get('low')), cent(x.get('avg30'))] for x in d['priceGuides'] if x['idProduct'] in nummern}
    if len(p) < len(nummern) * .8:
        sys.exit(f'Nur {len(p)} von {len(nummern)} Preisen gefunden, preise.json bleibt')
    ziel = os.path.join(W, 'karten', 'preise.json')
    text = json.dumps(dict(stand=d['createdAt'][:10], p=dict(sorted(p.items()))), separators=(',', ':')) + '\n'
    open(ziel, 'w', encoding='utf-8').write(text)
    print(len(p), 'Preise, Stand', d['createdAt'][:10], len(text) // 1024, 'KB')


if __name__ == '__main__':
    main()
