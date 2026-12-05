# kontrola živého webu po PR #27 (5. 12. 2026): chyby JS, zlyhané požiadavky, šírka na mobile, Dátové štúdio vo všetkých pohľadoch
# (výstup bez osobných údajov – stránky poslancov sa netestujú, vypisujú sa len cesty a počty)
import subprocess, sys, time, re
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright
W = 'https://mestovcislach.sk'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 mestovcislach-kontrola'
STRANKY = ['/', '/sukromie/', '/pristupnost/', '/bratislava/', '/kosice/', '/banska-bystrica/dane/', '/trnavsky-kraj/galanta/cierny-brod/', '/nitriansky-kraj/nitra/jelenec/',
           '/banskobystricky-kraj/krupina/krupina/', '/kosicky-kraj/kosice-okolie/jasov/', '/sutaz/', '/stav-dat/', '/hadaj-obec/', '/videozona/',
           '/porovnanie/', '/bratislava/kviz/', '/bratislava/mapa/', '/datove-studio/']
STUDIO = ['?o=508217&v=susedia&l=turisti', '?o=508217', '?o=508217&v=povod', '?o=508217&v=susedia', '?o=508217&v=rebricek', '?o=508217&v=tabulka', '?o=508217&s=503011',
          '?o=okres:Senec&v=susedia', '?o=kraj:Žilinský kraj', '?o=582000&l=seniori', '?o=508217&rok=2020', '?o=508217&u=kg&l=rodiny']
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    for nazov, kw in (('desktop', dict(viewport={'width': 1366, 'height': 900}, user_agent=UA)), ('mobil', dict(**p.devices['iPhone 13'], ))):
        ctx = b.new_context(**kw)
        def over(cesta, cakaj=1500, akcia=None):
            pg = ctx.new_page(); chyby, zle = [], []
            pg.on('pageerror', lambda e: chyby.append(str(e)[:140]))
            pg.on('console', lambda m: m.type == 'error' and chyby.append('console: ' + m.text[:140]))
            pg.on('response', lambda r: r.status >= 400 and 'mestovcislach' in r.url and zle.append(f'{r.status} {r.url.replace(W, "")[:90]}'))
            t = time.time()
            try:
                pg.goto(W + cesta, wait_until='networkidle', timeout=60000); pg.wait_for_timeout(cakaj)
                if akcia: akcia(pg)
                sw = pg.evaluate('document.documentElement.scrollWidth - innerWidth')
            except Exception as e:
                chyby.append('NAČÍTANIE: ' + str(e)[:120]); sw = 0
            stav = 'OK ' if not chyby and not zle and sw <= 1 else 'POZOR'
            print(f'{stav} {nazov:7} {cesta[:70]:70} {time.time()-t:5.1f}s' + (f' | presah {sw}px' if sw > 1 else '') + ''.join(f'\n      ! {c}' for c in chyby[:4]) + ''.join(f'\n      x {z}' for z in zle[:4]))
            pg.close()
        for c in STRANKY: over(c)
        for c in STUDIO: over('/datove-studio/' + c, 2500)
        # interakcie v štúdiu
        def interakcie(pg):
            pg.click('.s3-sosovky [data-l="turisti"]'); pg.wait_for_timeout(1200)
            pg.click('[data-v="susedia"]'); pg.wait_for_timeout(1500)
            pg.click('.su-zoz li:not(.ja) >> nth=0'); pg.wait_for_timeout(300); pg.click('.su-akcie [data-a="porovnaj"]'); pg.wait_for_timeout(2500)
            print('      interakcie: po porovnaní', pg.url.split('?')[1], '| veží', pg.locator('.s3-zoznam li').count())
            pg.click('[data-v="rebricek"]'); pg.wait_for_timeout(1000); print('      rebríček riadkov', pg.locator('.rb-tab tbody tr').count())
            pg.click('[data-v="povod"]'); pg.wait_for_timeout(1500); print('      pôvod zdrojov', pg.locator('.p3-zdroje button').count())
            pg.click('[data-v="tabulka"]'); pg.wait_for_timeout(800); pg.locator('.s3-tab .s3-nahlas').first.click(); pg.wait_for_timeout(300)
            print('      dialóg hlásenia otvorený', pg.eval_on_selector('#s3-nahlas', 'e => e.open')); pg.click('#s3-nh-zavriet')
        over('/datove-studio/?o=503011', 2500, interakcie)
        ctx.close()
    b.close()
print('kontrola po oprave')
import urllib.request
h=urllib.request.urlopen(urllib.request.Request(W+'/',headers={'User-Agent':UA})).read().decode()
print('email-decode skript na úvodnej stránke:', 'email-decode' in h, '| email_off v HTML:', h.count('email_off'))
print('HOTOVO')
