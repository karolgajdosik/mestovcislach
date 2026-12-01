# produkcia: výdavky Bratislavy na obyvateľa v dátach štúdia po oprave rozpočtov
import urllib.request, json
U = {'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'}
o = json.load(urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/data/studio/obce.json', headers=U)))
i = next(j for j, r in enumerate(o['obce']) if r[0] == '582000')
f = json.load(urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/data/studio/financie.json', headers=U)))
print('VYD', {k: f['h'][k][i] for k in ('vyd', 'inv', 'invp', 'mzdy') if k in f['h']})
print('HOTOVO')
