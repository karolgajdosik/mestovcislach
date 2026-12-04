# over náhľad vetvy studio-vylepsenia-2 (PR #26)
import subprocess, sys, json, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
W = 'https://studio-vylepsenia-2.mestovcislach.pages.dev'
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(W + u, headers={'User-Agent': 'Mozilla/5.0 mestovcislach-test'}), timeout=30); return r.status, r.read()[:300].decode()
    except urllib.error.HTTPError as e: return e.code, e.read()[:200].decode()
print('GET nahlasit', get('/api/nahlasit?mesiace=1'))
print('GET studio', get('/api/studio?mesiace=1'))
print('GET vlozit', get('/vlozit/datove-studio?g=studio&o=508217')[0])
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader']); pg = b.new_page(viewport={'width': 1400, 'height': 900})
    chyby = []; pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
    pg.goto(W + '/datove-studio/?o=kraj:Test&v=tabulka', wait_until='networkidle'); pg.wait_for_timeout(2500)
    # test hlásenia na neexistujúcom kraji „kraj:Test…“ (prehľad ho filtruje)
    r = pg.evaluate("""() => fetch('/api/nahlasit', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({o:'kraj:Test kraj', k:'kg', d:1})}).then(r => r.status + ' ' + r.statusText)""")
    print('POST nahlasit', r)
    r = pg.evaluate("""() => fetch('/api/studio', {method:'POST', body: JSON.stringify({u:['akcia:test']})}).then(r => r.status)""")
    print('POST studio', r)
    pg.goto(W + '/datove-studio/?o=508217&v=susedia&l=rodiny', wait_until='networkidle'); pg.wait_for_timeout(2500)
    print('susedia', pg.locator('.su-zoz li').count(), 'sosovka', pg.locator('.s3-sosovky [aria-pressed=true]').inner_text())
    pg.goto(W + '/vlozit/datove-studio?g=studio&o=508217&v=tabulka', wait_until='networkidle'); pg.wait_for_timeout(2500)
    print('vlozene: riadkov', pg.locator('.s3-tab tr[data-k]').count(), 'hlavicka viditelna', pg.locator('.s3-sosovky').is_visible(), 'zdroj odkaz', pg.locator('.vlozit-zdroj').count())
    print('chyby', chyby)
    b.close()
print('overenie 2')
print('HOTOVO')
