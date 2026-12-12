# overenie produkcie – kvet v Dátovom štúdiu a Odtlačok obce (12. 12. 2026)
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
for u in ['/datove-studio/', '/odtlacok-obce/']:
    r = urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk' + u, headers={'User-Agent': UA}))
    print('HTTP', u, r.status)
JS = """() => ({
  h1: document.querySelector('main h1')?.textContent?.trim() ?? '',
  tlacidlo: document.querySelector('[data-v="mesto"]')?.textContent?.trim() ?? '',
  navod: document.querySelector('.s3-navod')?.textContent?.trim()?.slice(0, 40) ?? '',
  median: document.querySelector('[data-a="median"]')?.textContent?.trim() ?? '',
  stitky: [...document.querySelectorAll('.s3-stitok')].map(b => b.textContent.trim()).slice(0, 3),
  krokyOdtlacok: document.querySelectorAll('.od-kroky button').length,
  oblastiOdtlacok: document.querySelectorAll('#od-obl li').length,
  nazov: document.querySelector('#od-nazov')?.textContent ?? '',
  platno: document.querySelectorAll('canvas').length,
})"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for u in ['/datove-studio/?o=582000', '/datove-studio/?o=582000&s=517402', '/odtlacok-obce/?o=517402']:
        for w in [1440, 390]:
            pg = b.new_page(viewport={'width': w, 'height': 900}, user_agent=UA); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)[:120]))
            pg.goto('https://mestovcislach.sk' + u, wait_until='load'); pg.wait_for_timeout(9000)
            print(u, w, pg.evaluate(JS), 'chyby:', ch)
            pg.close()
    b.close()
print('HOTOVO')
