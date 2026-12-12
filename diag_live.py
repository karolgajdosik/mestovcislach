# overenie produkcie – porovnanie v kvete (12. 12. 2026); len stavy a počty, názvy obcí sú verejné
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
r = urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/datove-studio/', headers={'User-Agent': UA}))
print('HTTP /datove-studio/', r.status)
JS = """() => ({
  navod: document.querySelector('.s3-navod')?.textContent?.trim() ?? '',
  por: document.querySelector('.s3-por')?.textContent?.trim() ?? '',
  stitky_s_dvoma: document.querySelectorAll('.s3-stitok .s3-st-b').length,
  stitok: document.querySelector('.s3-stitok')?.textContent ?? '',
})"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for u in ['/datove-studio/?o=504025&s=508101', '/datove-studio/?o=504025']:
        for w in [1536, 390]:
            pg = b.new_page(viewport={'width': w, 'height': 900}, user_agent=UA); ch = []
            pg.on('pageerror', lambda e: ch.append(str(e)[:120]))
            pg.goto('https://mestovcislach.sk' + u, wait_until='load'); pg.wait_for_timeout(9000)
            print(u, w, pg.evaluate(JS), 'chyby:', ch)
            pg.close()
    b.close()
print('HOTOVO')
