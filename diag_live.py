# over karty krajských miest (PR #30)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
W = sys.argv[1] if len(sys.argv) > 1 else 'https://karty-mesta.mestovcislach.pages.dev'
with sync_playwright() as p:
    b = p.chromium.launch()
    for nazov, kw in (('desktop', dict(viewport={'width': 1366, 'height': 900})), ('mobil', dict(**p.devices['iPhone 13']))):
        ctx = b.new_context(**kw); pg = ctx.new_page(); chyby = []
        pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
        for c in ['/trnava/', '/nitra/samosprava', '/zilina/zastupitelstvo', '/banska-bystrica/skoly', '/kosice/mestske-casti/', '/bratislava/financie', '/trencin/dane']:
            pg.goto(W + c, wait_until='load', timeout=60000); pg.wait_for_timeout(1500)
            akt = pg.eval_on_selector('.mesto-karty [aria-current]', 'a => a.textContent')
            print(nazov, c, '| aktívna', akt, '| kariet', pg.eval_on_selector_all('.mesto-karty li', 'x => x.length'), '|', pg.eval_on_selector('.mesto-karty-3d', 'a => a.getAttribute("href")'), '| presah', pg.evaluate('document.documentElement.scrollWidth - innerWidth'))
        print(' chyby', chyby); ctx.close()
    b.close()
print('overenie kariet miest')
print('HOTOVO')
