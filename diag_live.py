# náhľad nového dizajnu (vetva novy-dizajn) – snímky PC a mobil, kontrola písma a chýb
import subprocess, sys, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
B = 'https://novy-dizajn.mestovcislach.pages.dev'
os.makedirs('diag', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for u, n in [('/', 'uvod'), ('/bratislava/', 'ba'), ('/datove-studio/', 'studio')]:
        for typ, kw in [('pc', dict(viewport={'width': 1440, 'height': 1000})), ('mob', dict(**p.devices['iPhone 13']))]:
            pg = b.new_page(**kw); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)))
            pg.on('console', lambda m: ch.append(m.text) if m.type == 'error' else None)
            pg.goto(B + u, wait_until='load', timeout=60000); pg.wait_for_timeout(2500)
            pismo = pg.evaluate("document.fonts.check('16px \"Space Grotesk Variable\"') + ' ' + getComputedStyle(document.body).fontFamily.slice(0,40) + ' tema=' + document.documentElement.dataset.tema")
            pg.screenshot(path=f'diag/nahlad-{typ}-{n}.jpg', quality=70)
            print(typ, u, 'pismo:', pismo, 'chyby:', len(ch), ch[:2])
            pg.close()
    b.close()
print('HOTOVO')
