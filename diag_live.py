# overenie nasadenia PR 60 (15. 12. 2026) – len počty a príznaky; žiadne osobné údaje
import json, re, hashlib, urllib.request
W = 'https://mestovcislach.sk'
UA = 'mestovcislach.sk (info@mestovcislach.sk)'
u = W + '/data/tabulky/81abdb9566e84d00aaad5ffd953d791a.json'
raw = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Cache-Control': 'no-cache'}), timeout=60).read()
d = json.loads(raw); s = json.dumps(d, ensure_ascii=False)
kluce = [c['k'] for c in d['stlpce']]
print('sha256', hashlib.sha256(raw).hexdigest())
print('riadkov', len(d['riadky']), 'stlpcov', len(kluce))
print('stlpec_adresa', 'Dodávateľ__adresa_sídlo' in kluce, 'stlpec_podpisal', 'Za_objednávateľa_podpísal_meno_' in kluce)
print('rodne_cisla', len(re.findall(r'\b\d{6}\s*/\s*\d{3,4}\b', s)))
ico = [str(r.get('Dodávateľ__IČO') or '') for r in d['riadky']] if isinstance(d['riadky'][0], dict) else None
print('riadky_typ', type(d['riadky'][0]).__name__)
print('odstranene_stlpce', len(d.get('odstranene_stlpce', [])), 'vynechane_riadky', d.get('vynechane_riadky'))
