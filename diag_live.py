# over náhľad vetvy studio-vylepsenia (PR #24)
import subprocess, sys, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
U = 'https://studio-vylepsenia.mestovcislach.pages.dev/datove-studio/'
r = urllib.request.urlopen(urllib.request.Request(U, headers={'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'}))
print('Link hlavicka:', (r.headers.get('Link') or 'ziadna')[:120])
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader']); pg = b.new_page(viewport={'width': 1400, 'height': 900})
    chyby = []; pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
    pg.goto(U + '?o=508217&u=kg', wait_until='networkidle'); pg.wait_for_timeout(3000)
    print('podobne', pg.locator('#s3-podobne .s3-chip').count(), 'okolie', pg.locator('#s3-okolie button').count(), 'rebricek', pg.locator('.s3-rebricek li').count())
    pg.click('#s3-tabulka'); pg.wait_for_timeout(800); print('tabulka riadkov', pg.locator('.s3-tab tr[data-k]').count())
    pg.click('#s3-povod'); pg.wait_for_timeout(1500); print('legenda', pg.locator('.p3-legenda span').count(), 'chyby', chyby)
    b.close()
print('HOTOVO')
