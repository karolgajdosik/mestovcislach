# overenie /stav-dat/ – ktorá požiadavka vracia 4xx (21. 12. 2026); len URL a stavy
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 mestovcislach-kontrola'
with sync_playwright() as p:
    b = p.chromium.launch()
    for k in range(2):
        pg = b.new_page(user_agent=UA)
        pg.on('response', lambda r: r.status >= 400 and print(' ', r.status, r.url[:160], r.headers.get('x-ratelimit-remaining'), r.headers.get('content-type')))
        pg.on('console', lambda m: m.type == 'error' and print('  console:', m.text[:160]))
        pg.goto('https://mestovcislach.sk/stav-dat/', wait_until='load'); pg.wait_for_timeout(6000)
        print('beh', k, {i: pg.inner_text('#' + i)[:80] for i in ['st-stav', 'nh-stav', 'kz-stav', 'sd-stav']})
        pg.close()
    b.close()
print('HOTOVO')
