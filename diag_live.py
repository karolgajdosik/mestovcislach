# produkcia: dolná lišta a hlavička na mobile (360 a 390 px) na rôznych podstránkach
import subprocess, sys
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
U = ['/', '/kosice/', '/kosice/kviz/', '/kosicky-kraj/kosice-okolie/cana/', '/rebricky/', '/datove-studio/', '/videozona/', '/volby-2026/']
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (360, 390):
        c = b.new_context(viewport={'width': w, 'height': 800}, is_mobile=True, has_touch=True)
        for u in U:
            pg = c.new_page(); pg.goto('https://mestovcislach.sk' + u, wait_until='load', timeout=60000); pg.wait_for_timeout(1200)
            r = pg.evaluate("""() => ({ lista: [...document.querySelectorAll('.dolna-lista [aria-current]')].map(a => a.textContent.trim()).join(','),
              pretec: document.documentElement.scrollWidth - innerWidth, sirka: innerWidth,
              mono: getComputedStyle(document.querySelector('.logo')).paddingLeft })""")
            print(w, u, r)
            pg.close()
        c.close()
    b.close()
print('HOTOVO')
