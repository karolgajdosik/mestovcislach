# produkcia: AI vysvetlenie veže v štúdiu a porovnanie (výpis v jednom riadku)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 1000})
    pg.goto('https://mestovcislach.sk/datove-studio/?o=508179&s=582000', wait_until='load', timeout=60000); pg.wait_for_timeout(9000)
    print('POROVNANIE', repr(pg.evaluate("document.querySelector('.s3-por')?.innerText")), pg.locator('.s3-zoznam .s3-p2').count())
    pg.locator('.s3-zoznam li').nth(1).click(); pg.wait_for_timeout(20000)
    print('AI', repr(pg.evaluate("document.querySelector('.s3-ai')?.innerText.slice(0, 400)")))
    b.close()
print('HOTOVO')
