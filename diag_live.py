# produkcia po zlúčení #16 – podstránky v novom dizajne (overenie štýlov, bez osobných údajov)
import subprocess, sys, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
os.makedirs('diag', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for u in ['/bratislava/doprava/', '/trnava/', '/bratislavsky-kraj/pezinok/pezinok/', '/rebricky/']:
        pg = b.new_page(viewport={'width': 1440, 'height': 1000}); ch = []
        pg.on('pageerror', lambda e: ch.append(str(e)[:60]))
        pg.goto('https://mestovcislach.sk' + u, wait_until='load', timeout=60000); pg.wait_for_timeout(2000)
        r = pg.evaluate("""() => { const k = document.querySelector('main .kicker, .ob-cesta'); const t = document.querySelector('.ob-hlavne');
          return [k ? getComputedStyle(k).fontFamily.slice(0, 22) : '-', t ? 'pas dlazdic' : '', document.documentElement.dataset.tema] }""")
        print(u, r, 'chyby:', len(ch))
        pg.close()
    b.close()
print('HOTOVO')
