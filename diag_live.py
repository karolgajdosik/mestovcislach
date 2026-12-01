# produkcia: je v HTML Dátového štúdia záložka 3D obec? hlavičky cache, service worker
import urllib.request, re
for u in ['https://mestovcislach.sk/datove-studio/', 'https://mestovcislach.sk/datove-studio', 'https://www.mestovcislach.sk/datove-studio/', 'https://mestovcislach.sk/sw.js']:
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'}), timeout=30)
        t = r.read().decode('utf-8', 'replace')
        print(u, r.status, r.geturl(), 'cache:', r.headers.get('cache-control'), 'cf:', r.headers.get('cf-cache-status'), 'obec3d:', t.count('data-v="obec3d"'), 'verzia:', re.findall(r'VERZIA[^,;]{0,40}|data-verzia="[^"]+"', t)[:1])
        if u.endswith('sw.js'): print(t[:900])
    except Exception as e:
        print(u, 'CHYBA', e)
print('HOTOVO')
