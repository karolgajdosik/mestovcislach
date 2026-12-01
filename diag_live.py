# produkcia: 3D obec – Firefox a Chromium bez WebGL (firemné PC), klik na záložku bez vybranej obce
import subprocess, sys, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'firefox', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
os.makedirs('diag', exist_ok=True)
with sync_playwright() as p:
    for meno, br, args in [('firefox', p.firefox, []), ('chrome-bez-webgl', p.chromium, ['--disable-webgl', '--disable-3d-apis'])]:
        b = br.launch(args=args); pg = b.new_page(viewport={'width': 1700, 'height': 950}); ch = []
        pg.on('pageerror', lambda e: ch.append('PAGEERROR ' + str(e)[:200]))
        pg.on('console', lambda m: ch.append(m.type + ' ' + m.text[:160]) if m.type == 'error' else None)
        pg.goto('https://mestovcislach.sk/datove-studio/', wait_until='load', timeout=60000); pg.wait_for_timeout(2500)
        pg.click('.ds-zalozky button[data-v=obec3d]'); pg.wait_for_timeout(1500)
        t1 = pg.evaluate("document.getElementById('ds-3d').innerText.slice(0,100)")
        pg.click('.s3-prazdne button[data-n=Pezinok]'); pg.wait_for_timeout(9000)
        st = pg.evaluate("({ zoznam: document.querySelectorAll('.s3-zoznam li').length, text: document.getElementById('ds-3d').innerText.slice(0,80) })")
        print('VYSLEDOK', meno, repr(t1[:60]), st); [print('  ', x) for x in ch[:8]]
        b.close()
print('HOTOVO')
