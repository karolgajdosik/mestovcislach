# test povelov na produkcii (19:40) – bez osobných údajov
import json, subprocess, urllib.request, time
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
B = 'https://mestovcislach.sk'
def post(p, data, ct):
    r = urllib.request.Request(B + p, data=data, headers={'Content-Type': ct, 'User-Agent': UA, 'Origin': B}, method='POST')
    t = time.time()
    try:
        with urllib.request.urlopen(r, timeout=60) as x: return x.status, json.loads(x.read()), round(time.time() - t, 1)
    except urllib.error.HTTPError as e: return e.code, e.read().decode()[:200], round(time.time() - t, 1)
VETY = ['porovnaj Senec a Pezinok škôlky', 'ukáž mi ako sa žije v Krupine', 'kde v okrese Galanta je najmenej nezamestnaných',
 'aké sú školy v Šali', 'chcem si zahrať kvíz o Trnave', 'koľko obyvateľov má Martin', 'ktorá obec v Žilinskom kraji triedi najviac odpadu',
 'susedia Pezinka na mape', 'porovnaj Bratislavský a Košický kraj', 'aké bude zajtra počasie v Nitre', 'najteplejšie obce na Slovensku', 'otvor hry',
 'kde je najviac lekární v okrese Poprad', 'porovnaj Ružomberok s Liptovským Mikulášom podľa priemerného veku']
for v in VETY:
    print(v, '→', post('/api/povel', json.dumps({'text': v}).encode(), 'application/json'))
# hlas: syntetická slovenská reč (espeak-ng) → 16 kHz WAV → /api/prepis
subprocess.run('sudo apt-get install -y -qq espeak-ng >/dev/null 2>&1', shell=True)
for v in ['porovnaj Senec a Pezinok', 'ukáž mi Krupinu v trojde']:
    subprocess.run(['espeak-ng', '-v', 'sk', '-s', '140', '-w', '/tmp/a.wav', v])
    subprocess.run('ffmpeg -loglevel error -y -i /tmp/a.wav -ac 1 -ar 16000 /tmp/b.wav', shell=True)
    print('HLAS', v, '→', post('/api/prepis', open('/tmp/b.wav', 'rb').read(), 'audio/wav'))
h = urllib.request.urlopen(urllib.request.Request(B + '/', headers={'User-Agent': UA})).read().decode()
print('mic v HTML:', 'hladanie-mic' in h)
print('HOTOVO')
