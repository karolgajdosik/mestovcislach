# over povod-dat na produkcii (1. 12. 2026, PR #22)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for args in (['--use-gl=swiftshader', '--enable-unsafe-swiftshader'], ['--disable-webgl', '--disable-3d-apis']):
        b = p.chromium.launch(args=args); pg = b.new_page(viewport={'width': 1400, 'height': 900})
        chyby = []; pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
        pg.goto('https://mestovcislach.sk/datove-studio/?o=582000&p=1', wait_until='networkidle'); pg.wait_for_timeout(3000)
        print(args[0], 'tlacidlo', pg.locator('#s3-povod').count(), 'pressed', pg.locator('#s3-povod').get_attribute('aria-pressed'),
              'zdroje', pg.locator('.p3-zdroje button').count(), 'stitky', pg.locator('.p3-uzol').count(), 'chyby', chyby)
        b.close()
print('HOTOVO')
