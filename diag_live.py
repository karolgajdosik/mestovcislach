# produkcia: nové Dátové štúdio (len 3D) – Firefox, Chrome, Chrome bez WebGL, Safari; staré súbory zmizli
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'firefox', 'chromium', 'webkit'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
for u in ['https://mestovcislach.sk/data/mestovcislach-obce.pbids', 'https://mestovcislach.sk/data/obce-ukazovatele.csv']:
    try: r = urllib.request.urlopen(urllib.request.Request(u, method='HEAD', headers={'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'}), timeout=30); print('SUBOR', u[-30:], r.status)
    except Exception as e: print('SUBOR', u[-30:], e)
with sync_playwright() as p:
    for meno, br, args in [('firefox', p.firefox, []), ('chrome', p.chromium, []), ('chrome-bez-webgl', p.chromium, ['--disable-webgl', '--disable-3d-apis']), ('safari', p.webkit, [])]:
        b = br.launch(args=args); pg = b.new_page(viewport={'width': 1783, 'height': 1016}); ch = []
        pg.on('pageerror', lambda e: ch.append(str(e)[:100]))
        pg.goto('https://mestovcislach.sk/datove-studio/', wait_until='load', timeout=60000); pg.wait_for_timeout(9000)
        print('VYSLEDOK', meno, pg.evaluate("({ obec: document.querySelector('.s3-obec b')?.textContent, zoznam: document.querySelectorAll('.s3-zoznam li').length, stareZalozky: !!document.querySelector('.ds-zalozky'), navod: document.querySelector('.s3-navod')?.textContent.slice(0,25) })"), 'chyby:', [c for c in ch if 'WebGL' not in c])
        b.close()
print('HOTOVO')
