# produkcia: porovnanie Zrkadlo v štúdiu (Chrome, Chrome bez WebGL, Firefox)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium', 'firefox'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for meno, br, args in [('chrome', p.chromium, ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']), ('bez-webgl', p.chromium, ['--disable-webgl', '--disable-3d-apis']), ('firefox', p.firefox, [])]:
        b = br.launch(args=args); pg = b.new_page(viewport={'width': 1600, 'height': 1000}); ch = []
        pg.on('pageerror', lambda e: ch.append(str(e)[:80]))
        pg.goto('https://mestovcislach.sk/datove-studio/?o=582000&s=501620', wait_until='load', timeout=60000); pg.wait_for_timeout(9000)
        print('VYSLEDOK', meno, pg.evaluate("({ legenda: document.querySelector('.s3-legenda')?.innerText.slice(0, 50), rezim: !!document.getElementById('s3-rezim'), zoznam: document.querySelectorAll('.s3-zoznam li').length })"), 'chyby:', ch)
        b.close()
print('HOTOVO')
