# overenie produkcie – kompaktná hlavička Dátového štúdia (12. 12. 2026); len počty a polohy
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
r = urllib.request.urlopen(urllib.request.Request('https://mestovcislach.sk/datove-studio/', headers={'User-Agent': UA}))
print('HTTP /datove-studio/', r.status)
JS = """() => ({
  hlava: !!document.querySelector('.s3-hlava'),
  lista: !!document.querySelector('.s3-lista'),
  viac: !!document.querySelector('.s3-viac'),
  model_top: Math.round(document.querySelector('#s3-model').getBoundingClientRect().top),
  platno_top: Math.round(document.querySelector('#s3-model canvas')?.getBoundingClientRect().top ?? -1),
  okolie_pod_modelom: (document.querySelector('#s3-okolie').compareDocumentPosition(document.querySelector('#s3-model')) & 2) === 2,
})"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for w, h in [(1536, 900), (390, 844)]:
        pg = b.new_page(viewport={'width': w, 'height': h}, user_agent=UA); ch = []
        pg.on('pageerror', lambda e: ch.append(str(e)[:120]))
        pg.goto('https://mestovcislach.sk/datove-studio/?o=582000', wait_until='load'); pg.wait_for_timeout(8000)
        print(w, h, pg.evaluate(JS), 'chyby:', ch)
        pg.close()
    b.close()
print('HOTOVO')
