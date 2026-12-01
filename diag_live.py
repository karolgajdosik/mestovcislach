# produkcia: 3D obec v Safari (WebKit, iPhone) a Chromium (Android) – chyby a stav
import subprocess, sys, os
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'webkit', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
os.makedirs('diag', exist_ok=True)
with sync_playwright() as p:
    for meno, br, dev in [('safari', p.webkit, 'iPhone 13'), ('android', p.chromium, 'Pixel 7')]:
        b = br.launch(); c = b.new_context(**p.devices[dev]); pg = c.new_page(); ch = []
        pg.on('pageerror', lambda e: ch.append('PAGEERROR ' + str(e)[:160]))
        pg.on('console', lambda m: ch.append(m.type + ' ' + m.text[:160]) if m.type in ('error', 'warning') else None)
        pg.on('requestfailed', lambda r: ch.append('FAIL ' + r.url[-60:] + ' ' + (r.failure or '')))
        pg.goto('https://mestovcislach.sk/datove-studio/?v=obec3d&o=508179', wait_until='load', timeout=60000); pg.wait_for_timeout(10000)
        st = pg.evaluate("({ zoznam: document.querySelectorAll('.s3-zoznam li').length, canvas: !!document.querySelector('.s3-scena canvas'), text3d: (document.getElementById('ds-3d')||{}).innerText?.slice(0,120), tab: !!document.querySelector('[data-v=obec3d]'), webgl: !!document.createElement('canvas').getContext('webgl2') })")
        pg.locator('.ds-pohlad[data-pohlad=obec3d]').scroll_into_view_if_needed()
        pg.screenshot(path=f'diag/wk-{meno}.jpg', quality=60)
        print('VYSLEDOK', meno, st); [print('  ', x) for x in ch[:12]]
        b.close()
print('HOTOVO')
