# over náhľad vetvy karty-obce (PR #29)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
W = 'https://karty-obce.mestovcislach.pages.dev'
with sync_playwright() as p:
    b = p.chromium.launch()
    for nazov, kw in (('desktop', dict(viewport={'width': 1366, 'height': 900})), ('mobil', dict(**p.devices['iPhone 13']))):
        ctx = b.new_context(**kw); pg = ctx.new_page(); chyby = []
        pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
        for c in ['/trnavsky-kraj/galanta/cierny-brod/', '/banskobystricky-kraj/krupina/krupina/#skoly', '/kosicky-kraj/kosice-okolie/jasov/#k-peniaze', '/nitriansky-kraj/nitra/jelenec/#volby']:
            pg.goto(W + c, wait_until='load', timeout=60000); pg.wait_for_timeout(2500)
            akt = pg.eval_on_selector('.ob-karty [aria-selected=true]', 'b => b.textContent')
            n = pg.eval_on_selector_all('.ob-karty [role=tab]', 'x => x.length')
            vid = pg.eval_on_selector_all('main section.card[id], main .ob-dva[id]', 'xs => xs.filter(x => x.offsetParent !== null).length')
            print(nazov, c, '| kariet', n, '| aktívna', akt, '| viditeľných sekcií', vid, '| 3D', pg.eval_on_selector('.ob-karty-3d', 'a => a.getAttribute("href")'), '| presah', pg.evaluate('document.documentElement.scrollWidth - innerWidth'))
        print(' chyby', chyby); ctx.close()
    b.close()
print('overenie kariet')
print('HOTOVO')
