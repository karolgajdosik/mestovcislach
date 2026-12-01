# produkcia: záložka 3D obec v Dátovom štúdiu (načítanie three.js, CSP, chyby)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1440, 'height': 1000}); ch = []
    pg.on('pageerror', lambda e: ch.append(str(e)[:80]))
    pg.on('console', lambda m: ch.append(m.text[:80]) if m.type == 'error' else None)
    pg.goto('https://mestovcislach.sk/datove-studio/?v=obec3d&o=508179', wait_until='load', timeout=60000); pg.wait_for_timeout(8000)
    print('VYSLEDOK', pg.evaluate("({ zoznam: document.querySelectorAll('.s3-zoznam li').length, stitky: document.querySelectorAll('.s3-stitok').length, canvas: !!document.querySelector('.s3-scena canvas'), nadpis: document.getElementById('ds-nadpis').textContent })"), 'chyby:', ch)
    b.close()
print('HOTOVO')
