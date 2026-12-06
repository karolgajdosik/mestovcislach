# over prehľad synchronizácie (PR #32)
import subprocess, sys, json, urllib.request
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
W = 'https://synchronizacia.mestovcislach.pages.dev'
d = json.loads(urllib.request.urlopen(urllib.request.Request(W + '/api/zbery', headers={'User-Agent': 'mestovcislach.sk (info@mestovcislach.sk)'})).read())
print('api ok', d.get('ok'), 'workflowov', len(d.get('behy', {})), d.get('chyba', ''))
for k, v in sorted(d.get('behy', {}).items()): print('  ', k, v['cas'], 'OK' if v['ok'] else 'ZLYHAL')
with sync_playwright() as p:
    b = p.chromium.launch()
    for nazov, kw in (('desktop', dict(viewport={'width': 1366, 'height': 900})), ('mobil', dict(**p.devices['iPhone 13']))):
        ctx = b.new_context(**kw); pg = ctx.new_page(); chyby = []
        pg.on('pageerror', lambda e: chyby.append(str(e)[:120]))
        pg.goto(W + '/o-datach/', wait_until='load', timeout=60000); pg.wait_for_timeout(4000)
        print(nazov, 'stav:', pg.inner_text('#od-stav'), '| behov vyplnených', pg.eval_on_selector_all('.od-beh a', 'x => x.length'), '| presah', pg.evaluate('document.documentElement.scrollWidth - innerWidth'), '| chyby', chyby)
        ctx.close()
    b.close()
print('overenie sync 1')
print('HOTOVO')
