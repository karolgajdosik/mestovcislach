# Týždenná kontrola živého webu (Playwright) – výstup len počty, adresy stránok, chybové hlášky a snímky webu, žiadne osobné údaje.
import json, random, subprocess, sys, time, urllib.request, urllib.error
from urllib.parse import urlparse

subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, stdout=subprocess.DEVNULL)
from playwright.sync_api import sync_playwright

B = 'https://mestovcislach.sk'
UA_POZN = 'mestovcislach.sk-kontrola (github.com/karolgajdosik/mestovcislach)'
OUT = 'diag/'
IBA_VZ = False  # True = opakovať len videozónu
vysl = {'cas': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), 'stranky': [], 'videozona': {}, 'odkazy': {}, 'rychlost': {}}

def get(u, metoda='GET'):
    r = urllib.request.Request(u, method=metoda, headers={'User-Agent': UA_POZN})
    try:
        with urllib.request.urlopen(r, timeout=40) as x:
            return x.status, (x.read() if metoda == 'GET' else b'')
    except urllib.error.HTTPError as e:
        return e.code, b''
    except Exception as e:
        return str(e)[:80], b''

obce = json.loads(get(B + '/data/obce.json')[1])
vz = json.loads(get(B + '/data/videozona.json')[1])
random.seed(int(time.time()) // 86400)
vzorka_obci = [o[2] for o in random.sample(obce['obce'], 10)]
vzorka_mc = [r[2] for r in random.sample([r for r in vz if r[1] == 2], 3)]
krajske = ['/bratislava/', '/kosice/', '/presov/', '/zilina/', '/banska-bystrica/', '/nitra/', '/trnava/', '/trencin/']
STRANKY = ['/'] + krajske + vzorka_obci + vzorka_mc + ['/videozona/', '/mapa-obci/', '/rebricky/', '/stav-dat/']

INIT = """window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+(e.blockedURI||'')));"""

def nova_stranka(ctx, z):
    p = ctx.new_page()
    p.add_init_script(INIT)
    p.on('pageerror', lambda e: z['js'].append(str(e)[:300]))
    p.on('console', lambda m: z['konzola'].append(m.text[:300]) if m.type == 'error' else None)
    p.on('requestfailed', lambda r: z['zlyhane'].append(f"{r.resource_type} {r.url[:150]} {r.failure}"))
    p.on('response', lambda r: z['zlyhane'].append(f"{r.request.resource_type} {r.url[:150]} HTTP {r.status}") if r.status >= 400 else None)
    return p

def skontroluj(ctx, cesta, odkazy):
    z = {'url': cesta, 'js': [], 'konzola': [], 'zlyhane': [], 'csp': [], 'obrazky': []}
    p = nova_stranka(ctx, z)
    try:
        r = p.goto(B + cesta, wait_until='load', timeout=60000)
        z['http'] = r.status if r else None
        z['title'] = p.title()[:120]
        p.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}}")
        p.wait_for_timeout(2500)
        z['obrazky'] = p.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.currentSrc).map(i=>i.currentSrc.slice(0,150))")
        z['csp'] = p.evaluate('window.__csp')
        for h in p.evaluate("[...document.querySelectorAll('a[href]')].map(a=>a.href)"):
            u = urlparse(h)
            if u.netloc == 'mestovcislach.sk' and u.scheme.startswith('http'):
                odkazy.setdefault(u._replace(fragment='', query='').geturl(), cesta)
        if cesta == '/': p.screenshot(path=OUT + 'web-uvod.png')
    except Exception as e:
        z['chyba'] = str(e)[:300]
    p.close()
    return z

with sync_playwright() as pw:
    br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
    ctx = br.new_context(viewport={'width': 1366, 'height': 900}, locale='sk-SK')
    odkazy = {}
    for c in (STRANKY if not IBA_VZ else []):
        z = skontroluj(ctx, c, odkazy)
        vysl['stranky'].append(z)
        print(c, z.get('http'), 'js', len(z['js']), 'kons', len(z['konzola']), 'csp', len(z['csp']), 'img', len(z['obrazky']), 'req', len(z['zlyhane']), z.get('chyba', ''), flush=True)
    ctx.close()

    # 2. Videozóna: vyhľadanie, video, 3D prelet, dátové mesto
    v = {'js': [], 'konzola': [], 'zlyhane': [], 'kroky': []}
    ctx = br.new_context(viewport={'width': 1366, 'height': 900}, locale='sk-SK')
    p = nova_stranka(ctx, v)
    try:
        p.goto(B + '/videozona/', wait_until='load', timeout=60000)
        p.click('#vz-q'); p.keyboard.type('Banská Štiavnica', delay=40)
        p.wait_for_selector('#vz-navrhy li[data-i]', timeout=20000)
        v['kroky'].append('návrhy: ' + str(p.locator('#vz-navrhy li[data-i]').count()))
        p.click('#vz-navrhy li[data-i] >> nth=0')
        for _ in range(60):
            if p.evaluate("document.querySelector('#video .pv-mriezka')?.children.length>0 && !document.querySelector('#video').hidden"): break
            p.wait_for_timeout(500)
        else: raise RuntimeError('obec sa vo videozóne nenačítala: ' + p.inner_text('#vz-stav')[:120])
        v['kroky'].append('obec načítaná: ' + p.title()[:80])
        if p.locator('#video .pv-hraj').count():
            p.locator('#video .pv-hraj').first.click(); p.wait_for_timeout(8000)
            v['kroky'].append('video spustené')
            p.screenshot(path=OUT + 'web-videozona-video.png')
        else:
            v['kroky'].append('tlačidlo videa chýba')
        if p.locator('#video .pr-start').count():
            p.locator('#video .pr-start').first.click(); p.wait_for_timeout(20000)
            v['kroky'].append('prelet: canvas=' + str(p.evaluate("document.querySelectorAll('#video .pr canvas').length")) + ', titulok=' + (p.evaluate("document.querySelector('#video .pr-titulok b')?.textContent||''")[:80]))
            p.screenshot(path=OUT + 'web-videozona-prelet.png')
            try: p.locator('#video .pr-okno:not([hidden]) [data-pr="zavriet"]').first.click(timeout=5000)
            except Exception as e: v['kroky'].append('zatvorenie preletu: ' + str(e)[:80])
        else:
            v['kroky'].append('tlačidlo preletu chýba')
        if p.locator('#vz-dm-hraj').is_visible():
            p.click('#vz-dm-hraj'); p.wait_for_timeout(25000)
            v['kroky'].append('dátové mesto: ' + p.inner_text('#vz-dm-stav')[:120] + ', canvas=' + str(p.evaluate("document.querySelectorAll('#vz-dm-model canvas').length")))
            p.screenshot(path=OUT + 'web-videozona-datove-mesto.png')
        v['csp'] = p.evaluate('window.__csp')
    except Exception as e:
        v['chyba'] = str(e)[:300]
        try: p.screenshot(path=OUT + 'web-videozona-chyba.png')
        except Exception: pass
    vysl['videozona'] = v
    print('VIDEOZONA', json.dumps(v, ensure_ascii=False)[:2000], flush=True)
    ctx.close()

    # 4. Rýchlosť na mobile (390×844), studená cache, 2 merania
    for nazov, cesta in ([] if IBA_VZ else [('uvod', '/'), ('obec', vzorka_obci[0])]):
        merania = []
        for i in range(2):
            ctx = br.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=3, locale='sk-SK')
            p = ctx.new_page()
            p.add_init_script("window.__lcp=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});")
            t = time.time(); p.goto(B + cesta, wait_until='load', timeout=90000); celk = time.time() - t
            p.wait_for_timeout(1500)
            n = p.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0];const r=performance.getEntriesByType('resource');return {ttfb:Math.round(n.responseStart),dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),lcp:Math.round(window.__lcp),poziadavky:r.length+1,kb:Math.round((n.transferSize+r.reduce((s,x)=>s+(x.transferSize||0),0))/1024)}})()")
            n['celkom_s'] = round(celk, 2); merania.append(n)
            if i == 0: p.screenshot(path=OUT + f'web-mobil-{nazov}.png')
            ctx.close()
        vysl['rychlost'][nazov] = {'url': cesta, 'merania': merania}
    br.close()

# 3. Interné odkazy (HEAD, pri 403/405 GET)
zle = []
zoznam = list(odkazy.items())[:700]
for u, zdroj in zoznam:
    s, _ = get(u, 'HEAD')
    if s in (403, 405): s, _ = get(u)
    if s != 200: zle.append({'url': u, 'stav': s, 'na_stranke': zdroj})
vysl['odkazy'] = {'skontrolovane': len(zoznam), 'najdene': len(odkazy), 'nefunkcne': zle}
json.dump(vysl, open(OUT + 'web-kontrola.json', 'w'), ensure_ascii=False, indent=1)
print('ODKAZY', len(zoznam), 'z', len(odkazy), 'zlych', len(zle), json.dumps(zle[:30], ensure_ascii=False))
print('RYCHLOST', json.dumps(vysl['rychlost'], ensure_ascii=False))
print('HOTOVO')
