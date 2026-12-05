# over náhľad vetvy reorganizacia-menu (PR #28)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
W = 'https://reorganizacia-menu.mestovcislach.pages.dev'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
with sync_playwright() as p:
    b = p.chromium.launch()
    for nazov, kw in (('desktop', dict(viewport={'width': 1366, 'height': 900}, user_agent=UA)), ('mobil', dict(**p.devices['iPhone 13']))):
        ctx = b.new_context(**kw); pg = ctx.new_page(); chyby = []
        pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
        for c in ['/', '/hry/', '/o-datach/', '/trnava/', '/bratislava/', '/trnavsky-kraj/galanta/cierny-brod/', '/trnavsky-kraj/galanta/', '/trnavsky-kraj/', '/rebricky/deti/', '/datove-studio/?o=508217']:
            pg.goto(W + c, wait_until='load', timeout=60000); pg.wait_for_timeout(2500)
            print(nazov, c, 'presah', pg.evaluate('document.documentElement.scrollWidth - innerWidth'))
        for c in ['/porovnaj-obce/?a=508217&b=503011', '/porovnaj/?a=trnava&b=nitra']:
            pg.goto(W + c, wait_until='load', timeout=60000); pg.wait_for_timeout(4000); print(' ', c, '->', pg.url.replace(W, ''))
        pg.goto(W + '/trnava/', wait_until='load'); print(' trnava odkazy do studia', pg.locator('a[href^="/datove-studio/?o=506745"]').count())
        print(' chyby', chyby); ctx.close()
    b.close()
print('overenie reorganizacie 1b')
print('HOTOVO')
