# náhľad vetvy dizajn-obce – profily obcí (PC a mobil), 2. kolo
import subprocess, sys, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
B = 'https://dizajn-obce.mestovcislach.pages.dev'
os.makedirs('diag', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for u, n in [('/bratislavsky-kraj/pezinok/pezinok/', 'pez'), ('/banskobystricky-kraj/banska-bystrica/badin/', 'bad')]:
        for typ, kw in [('pc', dict(viewport={'width': 1440, 'height': 1000})), ('mob', dict(**p.devices['iPhone 13']))]:
            pg = b.new_page(**kw); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)[:80]))
            pg.goto(B + u, wait_until='load', timeout=60000); pg.wait_for_timeout(2500)
            sir = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            pg.screenshot(path=f'diag/obec-{typ}-{n}.jpg', quality=70)
            print(typ, n, 'pretecenie:', sir, 'chyby JS:', ch)
            pg.close()
    b.close()
print('HOTOVO')
