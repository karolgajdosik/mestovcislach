# odkiaľ je chyba o.href.indexOf na úvode produkcie (len typy a skripty, žiadne osobné údaje)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.on('pageerror', lambda e: print('CHYBA', str(e)[:80], '|', (e.stack or '')[:400].replace('\n', ' / ')))
    pg.goto('https://mestovcislach.sk/', wait_until='load', timeout=60000); pg.wait_for_timeout(3000)
    print('SKRIPTY', [s for s in pg.evaluate("[...document.scripts].map(s => s.src).filter(Boolean)")])
    print('SVG_A', pg.evaluate("document.querySelectorAll('svg a').length"))
    b.close()
print('HOTOVO')
