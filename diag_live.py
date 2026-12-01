# produkcia po PR #19: štúdio (porovnanie, okres, vývoj, AI), kvíz /hadaj-obec/, Videozóna – Dátové mesto
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
B = 'https://mestovcislach.sk'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader']); pg = b.new_page(viewport={'width': 1600, 'height': 1000}); ch = []
    pg.on('pageerror', lambda e: ch.append(str(e)[:100]))
    pg.goto(B + '/datove-studio/?o=508179&s=582000', wait_until='load', timeout=60000); pg.wait_for_timeout(9000)
    print('POROVNANIE', pg.evaluate("document.querySelector('.s3-por')?.innerText"), pg.locator('.s3-zoznam .s3-p2').count())
    pg.locator('.s3-zoznam li').first.click(); pg.wait_for_timeout(15000)
    print('AI', pg.evaluate("document.querySelector('.s3-ai')?.innerText.slice(0, 300)"))
    pg.goto(B + '/datove-studio/?o=kraj:Prešovský kraj', wait_until='load'); pg.wait_for_timeout(8000)
    print('KRAJ', pg.evaluate("document.querySelector('.s3-obec')?.innerText.slice(0,120)"))
    pg.goto(B + '/datove-studio/?o=508454&rok=2019', wait_until='load'); pg.wait_for_timeout(10000)
    print('VYVOJ', pg.evaluate("[document.getElementById('s3-rok-text').textContent, document.querySelectorAll('.s3-zoznam li').length]"))
    pg.goto(B + '/hadaj-obec/', wait_until='load'); pg.wait_for_timeout(8000)
    print('KVIZ', pg.locator('#ho-moznosti button').count(), pg.evaluate("document.querySelector('.s3-obec b')?.textContent"))
    pg.goto(B + '/videozona/?m=%2Fkosice%2F', wait_until='load'); pg.wait_for_timeout(5000)
    pg.click('#vz-dm-hraj'); pg.wait_for_timeout(8000)
    print('VIDEOZONA', pg.evaluate("[document.getElementById('vz-dm-stav').textContent, document.querySelectorAll('#vz-dm-model .s3-zoznam li').length]"))
    print('CHYBY', ch)
    b.close()
print('HOTOVO')
