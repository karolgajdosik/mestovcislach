# overenie produkcie – Rieky dát a Lúka susedov v Dátovom štúdiu (12. 12. 2026); len počty a stavy
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
r = urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/datove-studio/', headers={'User-Agent': UA}))
print('HTTP /datove-studio/', r.status)
JS = """() => ({
  rk_zdroje: document.querySelectorAll('.rk-zdroje li').length,
  rk_vek: document.querySelectorAll('.rk-vek button').length,
  rk_scena: !!document.querySelector('.rk-scena canvas'),
  lk_riadky: document.querySelectorAll('.lk-zoz li').length,
  lk_oblasti: document.querySelectorAll('.lk-obl button').length,
  lk_scena: !!document.querySelector('.lk-scena canvas'),
  stare_veze: document.querySelectorAll('.su-stitok, .p3-vrstva').length,
  akcie: document.querySelector('.su-akcie')?.hidden === false,
  detail: document.querySelector('.p3-typ')?.textContent?.trim() ?? '',
})"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for v in ['povod', 'susedia']:
        for w in [1440, 390]:
            pg = b.new_page(viewport={'width': w, 'height': 900}, user_agent=UA); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)[:120]))
            pg.goto(f'https://mestovcislach.sk/datove-studio/?o=517402&v={v}', wait_until='load'); pg.wait_for_timeout(8000)
            if v == 'povod' and w == 1440:
                pg.click('.rk-zdroje button[data-i="1"]'); pg.wait_for_timeout(500)
            if v == 'susedia' and w == 1440:
                pg.click('.lk-obl button[data-o="4"]'); pg.click('.lk-zoz li:nth-child(3)'); pg.wait_for_timeout(500)
            print(v, w, pg.evaluate(JS), 'chyby:', ch)
            pg.close()
    b.close()
print('HOTOVO')
