# produkcia: klik na záložku 3D obec bez vybranej obce – Firefox, Chromium, Chromium bez WebGL, WebKit
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'firefox', 'chromium', 'webkit'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for meno, br, args in [('firefox', p.firefox, []), ('chrome', p.chromium, []), ('chrome-bez-webgl', p.chromium, ['--disable-webgl', '--disable-3d-apis']), ('safari', p.webkit, [])]:
        b = br.launch(args=args); pg = b.new_page(viewport={'width': 1783, 'height': 1016}); ch = []
        pg.on('pageerror', lambda e: ch.append(str(e)[:100]))
        pg.goto('https://mestovcislach.sk/datove-studio/', wait_until='load', timeout=60000); pg.wait_for_timeout(3000)
        pg.click('.ds-zalozky button[data-v=obec3d]'); pg.wait_for_timeout(9000)
        print('VYSLEDOK', meno, pg.evaluate("({ zoznam: document.querySelectorAll('.s3-zoznam li').length, obec: document.querySelector('.s3-obec b')?.textContent, navod: document.querySelector('.s3-navod')?.textContent.slice(0,30) })"), 'chyby:', [c for c in ch if 'WebGL' not in c])
        b.close()
print('HOTOVO')
