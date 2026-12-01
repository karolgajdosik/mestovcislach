# over gestá na produkcii (PR #23)
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for url, subor in (('datove-studio/?o=582000&p=1', 'studio-povod'), ('datove-studio/', 'studio3d')):
        pg.goto('https://mestovcislach.sk/' + url, wait_until='networkidle')
        js = pg.evaluate("() => performance.getEntriesByType('resource').map(r => r.name).filter(n => n.includes('/_astro/') && n.endsWith('.js'))")
        n = 0
        for u in js:
            t = pg.evaluate("u => fetch(u).then(r => r.text())", u)
            if 'nakláňate' in t: n += 1
        print(url, 'skripty s náklonom:', n)
    b.close()
print('HOTOVO')
