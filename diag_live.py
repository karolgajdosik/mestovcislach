# overenie produkcie bez ľavého panela (06:40)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
with sync_playwright() as p:
    b = p.chromium.launch()
    for u in ['/', '/bratislavsky-kraj/senec/senec/', '/hry/', '/datove-studio/', '/o-datach/', '/trnava']:
        for w in [1440, 390]:
            pg = b.new_page(viewport={'width': w, 'height': 900}, user_agent=UA); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)[:100]))
            pg.goto('https://mestovcislach.sk' + u, wait_until='load'); pg.wait_for_timeout(2500)
            r = pg.evaluate("() => ({b: !!document.querySelector('.bocne') && getComputedStyle(document.querySelector('.bocne')).display !== 'none', m: Math.round(document.querySelector('main').getBoundingClientRect().width), s: document.documentElement.scrollWidth, sez: document.querySelectorAll('.skuste-sezona').length})")
            print(u, w, r, ch)
            pg.close()
    b.close()
print('HOTOVO')
