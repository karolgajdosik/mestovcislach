# týždenná kontrola živého webu (14. 12. 2026) – len stavy, počty, cesty stránok a chybové hlášky; žiadne osobné údaje
import subprocess, sys, json, random, time, re, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'playwright'], check=True)
subprocess.run([sys.executable, '-m', 'playwright', 'install', '--with-deps', 'chromium'], check=True, capture_output=True)
from playwright.sync_api import sync_playwright

W = 'https://mestovcislach.sk'
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 mestovcislach-kontrola'

def get_json(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(W + u, headers={'User-Agent': UA}), timeout=60))

rnd = random.Random(time.strftime('%Y-%m-%d'))
obce = get_json('/data/obce.json')['obce']
vz = get_json('/data/videozona.json')
casti = [r[2] for r in vz if r[1] == 2]
stranky = ['/', '/bratislava/', '/kosice/', '/presov/', '/zilina/', '/banska-bystrica/', '/nitra/', '/trnava/', '/trencin/']
stranky += [o[2] if o[2].endswith('/') else o[2] + '/' for o in rnd.sample(obce, 10)]
stranky += rnd.sample(casti, 3)
stranky += ['/videozona/', '/mapa-obci/', '/rebricky/', '/stav-dat/']
stranky = ['/']  # opakovanie len úvodu (pri prvom behu chyba v skripte pri SVG odkazoch)
print('obce v indexe:', len(obce), '| mestské časti vo videozóne:', len(casti))

INIT = """window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+(e.blockedURI||'')));"""
vysledky = {}
odkazy = {}

def zbieraj(pg, ch):
    pg.on('pageerror', lambda e: ch['pageerror'].append(str(e)[:200]))
    pg.on('console', lambda m: m.type == 'error' and ch['console'].append(m.text[:200]))
    pg.on('response', lambda r: r.request.resource_type == 'image' and r.status >= 400 and ch['obrazky'].append(f'{r.status} {r.url[:150]}'))
    pg.on('requestfailed', lambda r: ch['zlyhane'].append(f'{r.resource_type} {r.url[:150]} {r.failure}'))

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    ctx = b.new_context(viewport={'width': 1366, 'height': 900}, user_agent=UA)
    ctx.add_init_script(INIT)
    # 1. vzorka stránok
    for u in stranky:
        pg = ctx.new_page(); ch = {'pageerror': [], 'console': [], 'obrazky': [], 'zlyhane': []}; zbieraj(pg, ch)
        try:
            r = pg.goto(W + u, wait_until='load', timeout=60000)
            stav = r.status if r else None
            pg.evaluate('async()=>{for(let y=0;y<document.body.scrollHeight;y+=800){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}}')
            pg.wait_for_timeout(2500)
            zle_img = pg.evaluate("()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.src&&i.loading!=='lazy').map(i=>i.src.slice(0,150))")
            csp = pg.evaluate('()=>window.__csp')
            for h in pg.evaluate("()=>[...document.querySelectorAll('a[href]')].map(a=>new URL(a.getAttribute('href'),location.href).href)"):
                if h.startswith(W + '/'): odkazy.setdefault(h.split('#')[0], u)
            vysledky[u] = {'stav': stav, 'pageerror': ch['pageerror'], 'console': ch['console'][:10], 'csp': csp[:10],
                           'obrazky_http': ch['obrazky'], 'obrazky_dom': zle_img, 'zlyhane_poziadavky': [z for z in ch['zlyhane'] if 'ERR_ABORTED' not in z][:10]}
        except Exception as e:
            vysledky[u] = {'chyba': str(e)[:200]}
        pg.close()
        v = vysledky[u]; print(u, v.get('stav'), 'pageerror', len(v.get('pageerror', [])), 'console', len(v.get('console', [])), 'csp', len(v.get('csp', [])), 'img', len(v.get('obrazky_http', [])) + len(v.get('obrazky_dom', [])), v.get('chyba', ''))

    # 2. videozóna – vyhľadanie, video, 3D prelet, dátové mesto
    vzr = {}
    pg = ctx.new_page(); ch = {'pageerror': [], 'console': [], 'obrazky': [], 'zlyhane': []}; zbieraj(pg, ch)
    try:
        pg.goto(W + '/videozona/', wait_until='load')
        pg.click('#vz-q'); pg.fill('#vz-q', 'Bojnice'); pg.wait_for_selector('#vz-navrhy li[data-i]', timeout=15000)
        vzr['navrh'] = pg.inner_text('#vz-navrhy li[data-i]')[:80]
        pg.click('#vz-navrhy li[data-i]')
        pg.wait_for_selector('#video .pv-mriezka > *', timeout=30000)
        vzr['nadpis'] = pg.inner_text('#video h2')[:80]
        hraj = pg.query_selector('#video .pv-hraj') or pg.query_selector('#video [data-v="hraj"]')
        vzr['video_tlacidlo'] = bool(hraj)
        if hraj:
            hraj.click(); pg.wait_for_timeout(10000)
            vzr['video_stav'] = pg.evaluate("()=>document.querySelector('#video .pv-stav')?.textContent?.trim()?.slice(0,120)")
            vzr['video_canvas'] = pg.evaluate("()=>{const c=document.querySelector('#video .pv-video canvas');return c?c.width+'x'+c.height:null}")
            pg.screenshot(path='diag/vz-video.png')
        st = pg.query_selector('#video .pr-start')
        vzr['prelet_tlacidlo'] = bool(st)
        if st:
            st.click(); pg.wait_for_timeout(20000)
            vzr['prelet_okno'] = pg.evaluate("()=>!document.querySelector('#video .pr-okno')?.hidden")
            vzr['prelet_titulok'] = pg.evaluate("()=>document.querySelector('#video .pr-titulok')?.textContent?.trim()?.slice(0,120)")
            vzr['prelet_canvas'] = pg.evaluate("()=>document.querySelectorAll('#video .pr canvas').length")
            pg.screenshot(path='diag/vz-prelet.png')
            z = pg.query_selector('#video .pr-okno:not([hidden]) [data-pr="zavriet"]')
            if z: z.click()
        if pg.query_selector('#vz-dm-hraj'):
            pg.click('#vz-dm-hraj'); pg.wait_for_timeout(25000)
            vzr['datove_mesto'] = pg.inner_text('#vz-dm-stav')[:120]
            vzr['datove_mesto_canvas'] = pg.evaluate("()=>document.querySelectorAll('#vz-dm-model canvas').length")
            pg.screenshot(path='diag/vz-datove-mesto.png')
    except Exception as e:
        vzr['chyba'] = str(e)[:300]
        try: pg.screenshot(path='diag/vz-chyba.png')
        except Exception: pass
    vzr['pageerror'] = ch['pageerror']; vzr['console'] = ch['console'][:15]; vzr['csp'] = pg.evaluate('()=>window.__csp')[:10]
    pg.close()
    print('VIDEOZONA', json.dumps(vzr, ensure_ascii=False, indent=1))

    # 4. rýchlosť na mobile
    rych = {}
    mctx = b.new_context(viewport={'width': 390, 'height': 844}, user_agent=UA + ' Mobile', is_mobile=True, has_touch=True, device_scale_factor=3)
    for u in ['/', stranky[9]]:
        casy = []
        for k in range(3):
            pg = mctx.new_page(); t0 = time.time()
            pg.goto(W + u, wait_until='load', timeout=60000); t = time.time() - t0
            nav = pg.evaluate("()=>{const n=performance.getEntriesByType('navigation')[0];return {ttfb:Math.round(n.responseStart),dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),kb:Math.round(performance.getEntriesByType('resource').reduce((s,r)=>s+(r.transferSize||0),n.transferSize||0)/1024)}}")
            nav['wall_s'] = round(t, 2); casy.append(nav); pg.close()
        rych[u] = casy
    print('RYCHLOST', json.dumps(rych, ensure_ascii=False))
    b.close()

# 3. interné odkazy
def over(u):
    for m in ('HEAD', 'GET'):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, method=m, headers={'User-Agent': UA}), timeout=30)
            return u, r.status
        except urllib.error.HTTPError as e:
            if m == 'HEAD' and e.code in (405, 403): continue
            return u, e.code
        except Exception as e:
            if m == 'GET': return u, str(e)[:80]
    return u, 'nic'
odk = sorted(odkazy)
with ThreadPoolExecutor(8) as ex:
    stavy = list(ex.map(over, odk))
zle = [(u[len(W):], s, odkazy[u]) for u, s in stavy if s != 200]
print('ODKAZY overené:', len(odk), 'nefunkčné:', len(zle))
for u, s, z in zle: print('  ', s, u, '<- na', z)

json.dump({'stranky': vysledky, 'videozona': vzr, 'rychlost': rych, 'odkazy_overene': len(odk), 'odkazy_zle': zle}, open('diag/kontrola.json', 'w'), ensure_ascii=False, indent=1)
print('HOTOVO')
