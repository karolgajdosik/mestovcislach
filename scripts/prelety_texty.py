"""Texty preletov: úradný register nehnuteľných pamiatok (vznik, prevládajúci sloh) + súradnice z data/obce/pamiatky-body.json -> data/prelety-obce.json

Wikidata má pri storočiach zapísaný len posledný rok („z roku 1900“ znamená 19. storočie), preto sa čas vzniku berie výhradne z registra
(Ministerstvo kultúry SR, stav 19. 12. 2019). Neistý alebo nečitateľný údaj sa vynechá. „h“ je znenie pre hlas (čísla slovom), „t“ popisok.
Použitie: python scripts/prelety_texty.py
"""
import collections
import csv
import difflib
import io
import json
import math
import re
import unicodedata
from concurrent.futures import ThreadPoolExecutor

from pamiatky_register import KRAJE, s as _s
from prelety_doplnok import HLAVNE, HRADY
from prelety_hlas_kody import MESTSKE_CASTI
from spolocne import DATA


def _kraj(it):
    r = _s.get(f"https://data.slovensko.sk/download?id={it[1]}", timeout=300)
    r.raise_for_status()
    v = list(csv.DictReader(io.StringIO(r.content.decode("utf-8-sig"))))
    if len(v) < 1000:
        raise RuntimeError(f"Register pamiatok, {it[0]} kraj: len {len(v)} riadkov")
    return [{**x, "kraj": it[0]} for x in v]


def register():
    with ThreadPoolExecutor(8) as p:
        return [x for v in p.map(_kraj, KRAJE.items()) for x in v]


norm=lambda x: re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",x.lower()).encode("ascii","ignore").decode())
D=str(DATA/'obce')+'/'
R=register()
Z=json.load(open(D+'zoznam.json'))['obce']; B=json.load(open(D+'pamiatky-body.json'))['obce']
pod={(norm(o['okres']),norm(o['nazov'])):o['kod'] for o in Z}; men={o['kod']:o for o in Z}
G=collections.defaultdict(list)
# mestské časti Bratislavy a Košíc majú vlastné kódy
MC={(c['mesto'],c['nazov']):c['kod'] for c in MESTSKE_CASTI}
men.update({c['kod']:c for c in MESTSKE_CASTI})
for x in R:
    ok,ob=x['Okres'].strip(),x['Obec'].strip(); m=re.fullmatch(r'(Bratislava|Košice)( [IV]+)?',ok)
    k={'Bratislava':'582000','Košice':'599981'}[m[1]] if m else pod.get((norm(ok),norm(ob))) or pod.get((norm(ok),norm(ob.split('-')[0]))); G[k].append(x)
    if m and (c:=MC.get((m[1],ob.split('-',1)[-1]))): G[c].append(x)
TOK=lambda s:set(w[:5] for w in re.findall(r'[a-z0-9]+',unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode()) if len(w)>2 and w not in('svateho','svatej','drevena','areal'))
def naj(k,x):
    c=[]
    for r in G.get(k,[]):
        z=r['Zaužívaný názov NNKP'] or ''; u=r['Unifikovaný názov PO']; bl=r['Bližšie určenie PO']
        s=1.0 if norm(z)==norm(x['n']) and norm(z) else difflib.SequenceMatcher(None,norm(x['n']),norm(z)).ratio()*.95
        s2=difflib.SequenceMatcher(None,norm(x['n']),norm(u+bl.replace('r.k.','').replace('ev.a.v.','evanjelicky'))).ratio()*.9
        s3=1.0 if norm(re.sub(r'.*,\s*','',x['n']))==norm(u) and norm(x['n']).startswith(norm(z)) and norm(z) else 0
        c.append((max(s,s2,s3)-(int(r['Index PO'] or 9) if (r['Index PO'] or '9').isdigit() else 9)*.002,r))
    return max(c,key=lambda q:q[0]) if c else (0,None)
VID=[('KOSTOL',1),('HRAD',0),('PALÁC',1),('KAŠTIEĽ',1),('LETOHRÁDOK',1),('KLÁŠTOR',2),('SYNAGÓGA',2),('RADNICA',2),('KAPLNKA',3),('ZVONICA',3),('KÚRIA',3),('VEŽA',3),('MAUZÓLEUM',3),('DIVADLO',3),('MÚZEUM',3),('MLYN',4),('MOST',4),('SÝPKA',4),('FARA',4),('ŠKOLA',4),('BUDOVA',4),('VILA',4),('DOM',5),('ROTUNDA',1),('OPEVNENIE',5),('PARK',6),('KALVÁRIA',3)]
def druh(r):
    u=r['Unifikovaný názov PO']
    if re.search(r'\b(HRAD|HRÁDOK)\b',r['Unifikovaný názov NNKP']): return 'HRAD',0
    for d,p in VID:
        if u.startswith(d): return d,p
    return u.split()[0] if u else '',9
V={}
for k,v in B.items():
    L=[]
    for i,x in enumerate(v):
        s,r=naj(k,x); 
        if s<.97 and re.match(r'(?i)(?!.*(evanj|reform))(kostol|chrám|farský|filiálny|kated|konkat|gréck|drev)',x['n']):
            # kostoly sa volajú všelijako, rozhoduje zasvätenie: „farský kostol sv.Trojice“ = „Kostol Najsvätejšej Trojice“
            zas=lambda t: norm(re.sub(r'(?i)svät\w+|najsvät\w+|sv\.|farský|filiálny|drevený|gréckokat\w+|katedrál\w+|konkatedr\w+|kostol|chrám|cerkev|r\.k\.|gr\.k\.|prav\.|ruina|\([^)]*\)|archanjela|apoštol\w*|biskupa|kráľa|staršieho|uhorsk\w+|z tours|evanjelist\w+|umučeni\w|presv\w*','',t.split(', ')[0])).replace('bohorodicky','pannymarie')
            c=[(difflib.SequenceMatcher(None,zas(x['n']),zas(q['Bližšie určenie PO'])).ratio(),q) for q in G.get(k,[]) if q['Unifikovaný názov PO'].startswith(('KOSTOL','CHRÁM','KATEDR'))]
            if c and zas(x['n']) and (m:=max(c,key=lambda q:q[0]))[0]>.82: s,r=.95,m[1]
        if s<.8:
            # jediny kostol/kastiel daneho druhu v obci
            t=norm(x['n']+x['t'][:25]); 
            for kl in('kostol','kastiel','synagog','radnic','zvonic'):
                if kl in t or (kl=='kostol' and re.search('chram|cerk',t)):
                    c=[q for q in G.get(k,[]) if norm(q['Unifikovaný názov PO']).startswith(kl)]
                    if kl=='kostol' and re.search('evanj',t): c=[q for q in c if 'ev.' in q['Bližšie určenie PO']]
                    elif kl=='kostol' and re.search('reform|kalvin',t): c=[q for q in c if 'ref' in q['Bližšie určenie PO']]
                    elif kl=='kostol' and re.search('greck|drevenacerk',t): c=[q for q in c if 'gr' in q['Bližšie určenie PO']]
                    if len(c)==1: s,r=.9,c[0]
                    break
        if s>=.8: L.append((druh(r)[1],i,x,r,s))
    L.sort(key=lambda a:(a[0]>5,a[0]>=4,a[1])); w=[a for a in L if a[0]<9][:3] or L[:1]; seen=set(); V[k]=[a for a in w if not(a[3]['_id']+a[3]['kraj'] in seen or seen.add(a[3]['_id']+a[3]['kraj']))]
J=['','jeden','dva','tri','štyri','päť','šesť','sedem','osem','deväť','desať','jedenásť','dvanásť','trinásť','štrnásť','pätnásť','šestnásť','sedemnásť','osemnásť','devätnásť']
DS=['','','dvadsať','tridsať','štyridsať','päťdesiat','šesťdesiat','sedemdesiat','osemdesiat','deväťdesiat']
ST=['','sto','dvesto','tristo','štyristo','päťsto','šesťsto','sedemsto','osemsto','deväťsto']
def slovo(n):
    t=''
    if n>=1000: t+={1:'tisíc',2:'dvetisíc'}[n//1000]; n%=1000
    t+=ST[n//100]; n%=100
    return t+(J[n] if n<20 else DS[n//10]+J[n%10])
RAD=['','prvého','druhého','tretieho','štvrtého','piateho','šiesteho','siedmeho','ôsmeho','deviateho','desiateho','jedenásteho','dvanásteho','trinásteho','štrnásteho','pätnásteho','šestnásteho','sedemnásteho','osemnásteho','devätnásteho','dvadsiateho','dvadsiateho prvého']
DR={1:'prvej',2:'druhej',3:'tretej',4:'poslednej'}
ROKY={10:'desiatych',20:'dvadsiatych',30:'tridsiatych',40:'štyridsiatych',50:'päťdesiatych',60:'šesťdesiatych',70:'sedemdesiatych',80:'osemdesiatych',90:'deväťdesiatych'}
def vznik(v):
    """-> (za slovom „pochádza“ hovorene, pisane) alebo None"""
    v=re.sub(r'\s+',' ',v.strip()).replace('Zač.','zač.').replace('Začiatok','zač.').replace('začiatok','zač.').replace('Koniec','kon.').replace('koniec','kon.').replace('Pol.','pol.').replace('tretina','tret.').replace('treť.','tret.').replace('štvrtina','štvrt.').replace('štvrť.','štvrt.').replace('roky','r.').replace('ok.','okolo ').replace('okolo r.','okolo ').replace('po r.','po ').replace('Pred','pred').replace('  ',' ')
    if '?' in v or 'n.l' in v or 'nl' in v: return None
    c=lambda a:(RAD[int(a)]+' storočia',a+'. storočia'); r=lambda a:(slovo(int(a)),a); ok=lambda a:12<=len(a)*3 and 900<int(a)<2027
    S=r'\.? ?st\.?$'
    v=re.sub(r'^(\d\d)(\d\d) ?- ?(\d\d)$',r'\1\2-\1\3',v); v=re.sub(r'^([12])/2 ?\.?(\d)',r'\1.pol.\2',v); v=re.sub(r'^(\d0) ?r\.',r'\1.r.',v); v=re.sub(r'^([1-4])\./([34])\.? ?(\d)',r'\1/\2 \3',v)
    if m:=re.fullmatch(r'(\d{4})',v):
        a=r(m[1])
        if not 900<int(v)<2027: return None
        return (('približne ' if int(v)%50==0 else '')+'z roku '+a[0],('približne ' if int(v)%50==0 else '')+'z roku '+a[1])
    if (m:=re.fullmatch(r'(\d{4}) ?- ?(\d{4})',v)) and int(m[1])<int(m[2]): return f'z rokov {slovo(int(m[1]))} až {slovo(int(m[2]))}',f'z rokov {m[1]} až {m[2]}'
    if m:=re.fullmatch(r'okolo ?(\d{4})',v): return 'približne z roku '+slovo(int(m[1])),'približne z roku '+m[1]
    if m:=re.fullmatch(r'(pred|po) ?(\d{4})',v): return f'z obdobia {m[1]} rok'+('om ' if m[1]=='pred' else 'u ')+slovo(int(m[2])),f'z obdobia {m[1]} rok'+('om ' if m[1]=='pred' else 'u ')+m[2]
    if m:=re.fullmatch(r'z?\.?(\d{1,2})'+S,v): a=c(m[1]); z='zo ' if m[1] in('14','16','17','4','6','7') else 'z '; return z+a[0],z+a[1]
    if m:=re.fullmatch(r'([12])\. ?pol\. ?(\d{1,2})'+S,v): a=c(m[2]); return f'z {DR[int(m[1])]} polovice {a[0]}',f'z {DR[int(m[1])]} polovice {a[1]}'
    if m:=re.fullmatch(r'okolo ?pol\. ?(\d{1,2})'+S,v): a=c(m[1]); return f'približne z polovice {a[0]}',f'približne z polovice {a[1]}'
    if m:=re.fullmatch(r'pol\. ?(\d{1,2})'+S,v): a=c(m[1]); return f'z polovice {a[0]}',f'z polovice {a[1]}'
    if m:=re.fullmatch(r'zač\. ?(\d{1,2})'+S,v): a=c(m[1]); return f'zo začiatku {a[0]}',f'zo začiatku {a[1]}'
    if m:=re.fullmatch(r'kon?\. ?(\d{1,2})'+S,v): a=c(m[1]); return f'z konca {a[0]}',f'z konca {a[1]}'
    if m:=re.fullmatch(r'(\d0)\. ?r\. ?(\d{1,2})'+S,v):
        d=int(m[1]); 
        if d not in ROKY: return None
        a=c(m[2]); p='zo ' if d==60 or d==70 else 'z '; return f'{p}{ROKY[d]} rokov {a[0]}',f'{p}{d}. rokov {a[1]}'
    if (m:=re.fullmatch(r'([123])\. ?tret\. ?(\d{1,2})'+S,v)) or (m:=re.fullmatch(r'([123])/3 ?(\d{1,2})'+S,v)): a=c(m[2]); d={1:'prvej',2:'druhej',3:'poslednej'}[int(m[1])]; return f'z {d} tretiny {a[0]}',f'z {d} tretiny {a[1]}'
    if (m:=re.fullmatch(r'([1234])\. ?štvrt\. ?(\d{1,2})'+S,v)) or (m:=re.fullmatch(r'([1234])/4 ?(\d{1,2})'+S,v)): a=c(m[2]); d={1:'prvej',2:'druhej',3:'tretej',4:'poslednej'}[int(m[1])]; return f'z {d} štvrtiny {a[0]}',f'z {d} štvrtiny {a[1]}'
    if m:=(re.fullmatch(r'prelom (\d{1,2})\.? ?(?:a|-) ?(\d{1,2})'+S,v) or re.fullmatch(r'(\d{1,2})\./(\d{1,2})'+S,v) or re.fullmatch(r'kon\. ?(\d{1,2})\.-zač\. ?(\d{1,2})'+S,v)):
        if int(m[2])!=int(m[1])+1: return None
        return f'z prelomu {RAD[int(m[1])]} a {RAD[int(m[2])]} storočia',f'z prelomu {m[1]}. a {m[2]}. storočia'
    if m:=re.fullmatch(r'(\d{1,2})\.(?:st\.)?-(\d{1,2})'+S,v): return f'z obdobia od {RAD[int(m[1])]} do {RAD[int(m[2])]} storočia',f'z obdobia od {m[1]}. do {m[2]}. storočia'
    return None
SL={'klasicizmus':'klasicistickú','barok':'barokovú','gotika':'gotickú','renesancia':'renesančnú','barok neskorý':'neskorobarokovú','romanika':'románsku','novoklasicizmus':'novoklasicistickú','novogotika':'novogotickú','gotika raná':'ranogotickú','klasicizmus neskorý':'neskoroklasicistickú','renesancia neskorá':'neskororenesančnú','gotika neskorá':'neskorogotickú','novobarok':'novobarokovú','novoromanika':'novorománsku','empír':'empírovú','secesia':'secesnú','moderna':'modernistickú','klasicizmus raný':'ranoklasicistickú','novorenesancia':'novorenesančnú','funkcionalizmus':'funkcionalistickú','barok raný':'ranobarokovú','romanika neskorá':'neskororománsku','renesancia raná':'ranorenesančnú','rokoko':'rokokovú','romantizmus':'romantickú','novoromantizmus':'novoromantickú','barok klasicizujúci':'barokovo-klasicistickú','eklektizmus':'eklektickú','historizmus':'historizujúcu','barok vrcholný':'vrcholnobarokovú'}
def meno_obce(n): return n
ZENY='Kataríny|Barbory|Heleny|Anny|Margity|Alžbety|Terézie|Žofie|Márie Magdalény|Paraskevy|Uršule|Ľudmily|Doroty|Lucie|Rozálie|Apolónie|Agáty|Cecílie|Veroniky|Valburgy|Notburgy|Matky|Agnesy|Agneše|Brigity|Moniky|Gizely|Otílie|Hildegardy|Kunhuty'
def zasv(b):
    b=re.sub(r'\s+',' ',b.strip().rstrip(',')).replace('sv.','sv. ').replace('  ',' ').replace('P.M.','Panny Márie').replace('P.Márie','Panny Márie').replace('Antiochij.','Antiochijskej').replace('Prvomučen.','Prvomučeníka').replace('Jakuba ml.','Jakuba mladšieho').replace('Jakuba st.','Jakuba staršieho').replace('Joachyma','Joachima').replace('+',' a ').replace('sv. Helena','sv. Heleny').replace('sv. Michal','sv. Michal').replace('Božského srdca','Božského Srdca').replace('Ján Nepomucký','Jána Nepomuckého').strip()
    b={'sv. Vendelín':'sv. Vendelína','sv. Trojica':'sv. Trojice','sv. Jozef s dieťaťom':'sv. Jozefa','sv. Michal':'sv. Michala'}.get(b,b)
    b={'sv. Trojice':'Najsvätejšej Trojice','sv. Rodiny':'Svätej rodiny','sv. Ducha':'Svätého Ducha','sv. Kríža':'Svätého Kríža','sv. Salvátora':'Najsvätejšieho Salvátora'}.get(b,b)
    if b.startswith('sv. '):
        z=b[4:]; b=('svätých ' if re.search(r' a [A-ZÁČĎÉÍĽŇŠŤÚŽ]',z) else 'svätej ' if re.match(ZENY,z) else 'svätého ')+z
    return b.replace('sv. Kríža','svätého Kríža').replace('sv. ','svätého ')
VIERA=[('gr.k.','Gréckokatolícky chrám'),('r.k.',''),('prav.','Pravoslávny chrám'),('ev.a.v.','Evanjelický'),('ref.','Reformovaný')]
def kostol(r,x):
    b=r['Bližšie určenie PO'].strip(); u=r['Unifikovaný názov PO']; dr='drevený ' if 'DREVEN' in u else ''; ru='ruina' in b; b=re.sub(r'^ruina,?','',b)
    n=dr+'kostol'
    if m:=re.match(r'gr\.k\.(.*)',b): t='gréckokatolícky '+dr+'chrám'; z=zasv(m[1]) if m[1].strip() else ''
    elif m:=re.match(r'prav\.(.*)',b): t='pravoslávny '+dr+'chrám'; z=zasv(m[1]) if m[1].strip() else ''
    elif m:=re.match(r'r\.k\.(.*)',b): t=dr+'kostol'; z=zasv(m[1]) if m[1].strip() else ''
    elif 'ev.' in b: t=('evanjelický artikulárny ' if 'artik' in b else 'evanjelický tolerančný ' if 'toler' in b else 'evanjelický ')+dr+'kostol'; z=''
    elif 'ref' in b: t='reformovaný '+dr+'kostol'; z=''
    elif re.match(r'sv\.',b): t=dr+'kostol'; z=zasv(b)
    else: t=dr+'kostol'; z=''; 
    if not z and t.strip()=='kostol' and (m:=re.match(r'(?i)(kostol|chrám)\s+(sv\.|svät|Najsv|Panny|Naneb|Naroden|Všetk|Povýš)(.*)',re.sub(r' \(.*','',x['n']))): z=zasv((m[2]+m[3]).replace('svätého ','sv. ').replace('svätej ','sv. '))
    s=(t+' '+z).strip(); return s[0].upper()+s[1:],ru
PRID={'ĽUDOVÝ':'ľudový','MEŠTIANSKY':'meštiansky','VODNÝ':'vodný','BYTOVÝ':'bytový','PAMÄTNÝ':'pamätný','DREVENÝ':'drevený','DREVENÁ':'drevená','RODINNÝ':'rodinný','OBECNÝ':'obecný','MESTSKÝ':'mestský','ŠKOLSKÁ':'školská','ŽELEZNIČNÝ':'železničný','CESTNÝ':'cestný','ROĽNÍCKY':'roľnícky','REMESELNÍCKY':'remeselnícky','OBYTNÁ':'obytná','ZVONICOVÁ':'zvonicová','VINOHRADNÍCKY':'vinohradnícky','HRANOLOVÁ':'hranolová','ŽIDOVSKÝ':'židovský','VINÁRSKY':'vinársky','RODNÝ':'rodný','KAMENNÝ':'kamenný','BANÍCKY':'banícky','PIVOVARNÍCKY':'pivovarnícky','CECHOVÝ':'cechový','KULTÚRNY':'kultúrny','VODÁRENSKÁ':'vodárenská','ADMINISTRATÍVNA':'administratívna','ŽUPNÝ':'župný','KRÁĽOVSKÁ':'kráľovská','STRÁŽNA':'strážna'}
def cist(n):
    n=re.sub(r'\s*\([^)]*\)$','',n); n=n.split(', ')[0]; n=re.sub(r'(?i)býv\.\s*','bývalý ',n); n=n.replace('sv. ','sv.')
    m=re.search(r'sv\.(.*)$',n)
    if m: n=n[:m.start()]+zasv('sv.'+m[1])
    return n[0].upper()+n[1:]
OPR={'Evanjelický a. v. kostol':'Evanjelický kostol','Dom ľudový':'Ľudový dom','Meštianske domy':'Meštiansky dom','Park pri bývalý kaštieli':'Park pri bývalom kaštieli','Bývalý synagóga':'Bývalá synagóga','Synagogue in Spišské Podhradie':'Synagóga v Spišskom Podhradí','Esterházyovská panská sýpka+pi':'Panská sýpka','Malá Ratka - mohyla':'Mohyla Malá Ratka','Penzión Kaštieľ Bocian':'Kaštieľ Bocian','Pod Hrad - Hradová':'Hradová','Hrad Hrádek Kotrčina lúčk':'Hrádok','Hrádek Kotrčina lúčk':'Hrádok','Zámček Lehotský':'Lehotský zámoček','Branč':'Hrad Branč','Brekov':'Hrad Brekov','Košeca':'Hrad Košeca','Šebeš':'Hrad Šebeš','Hrad Liptovský hrádok':'Hrad Liptovský Hrádok','Mosty-súbor':'Súbor mostov','Dom ľudový a humno':'Ľudový dom','Drevenica-dvojdom':'Drevenica','Abaffyovský kaštieľ-druhý':'Abaffyovský kaštieľ','Sídlisko':'Archeologické sídlisko','Pohrebisko':'Archeologické pohrebisko','Hradisko výšinné':'Výšinné hradisko','Božia muka':'Božie muky'}
VON=re.compile(r'^(Podstavec|Miesto|Pamätné miesto|Pamätný priestor|Šachta|Portál|Expozícia|Maľba|Tabuľa|Pamätná tabuľa|Pilier|Aleja|Hrob|Spoločný hrob|Náhrobník|Klasicistický náhrobník|Súbor náhrobníkov|Zaniknutý|2\. česko|Hradbový múr|Pivnica zanik|Busta|Socha$|Súsošie$|Kríž|Budova$|Hrad Hrad)')
SKR=re.compile(r'\w\.(\s|$|\w)|["“”„]|\d')
def zast(k,a):
    _,i,x,r,s=a; d=druh(r)[0]; u=r['Unifikovaný názov PO'].split(); b=r['Bližšie určenie PO']; ru='ruina' in b or 'zrúcan' in x['t'].lower() or 'RUINA' in r['Unifikovaný názov PO']; g='m'; o=men[k]['nazov'] if k in men else ''
    if d=='KOSTOL': n,ru2=kostol(r,x); ru=ru or ru2
    elif d=='HRAD':
        n=cist(x['n']); 
        if SKR.search(n) or n.lower() in('hrad',): n='Hrad'
        if not re.search(r'(?i)hrad|zámok|hrádok|palác|veža|zámoc|kostol|kaplnka|brán|múr|bašt|park|kaštieľ|divadl|opevn|dom|vila|fara|pivnic|zámč|hrádek',n): n='Hrad '+n
    elif d=='KAŠTIEĽ':
        n=cist(x['n']); z=r['Zaužívaný názov NNKP']
        if not re.search('(?i)kaštieľ|zámok',n) or SKR.search(n) or n.lower().startswith('sýpka'): n='Kaštieľ'
        if n=='Kaštieľ' and re.match(r'(?i)kaštieľ [A-ZÁČĎÉÍĽŇŠŤÚŽ]\w+$',z): n='K'+z[1:]
        n=re.sub(r' v areáli.*| s (areálom|parkom)$| a (sýpka|park).*','',n)
    else:
        n=cist(x['n']); zak=(' '.join([PRID[u[1]],u[0].lower()]) if len(u)>1 and u[1] in PRID else u[0].lower())
        if d=='KAPLNKA' and (m:=re.match(r'(?:r\.k\.)?(sv\..*)',b)): n='Kaplnka '+zasv(m[1])
        elif SKR.search(n) or len(n)>46 or ',' in n or norm(u[0][:5]) not in norm(n): n=zak[0].upper()+zak[1:]
    w=vznik(r['Vznik']); sl=r['Prevládajúci sloh']; f=SL.get(sl); lud=sl=='ľudové staviteľstvo'
    n=re.sub(r' (a|s) (park(om)?|sýpka|areál(om)?)$','',n.replace('  ',' ').strip()); n=OPR.get(n,n); h=c=''
    if d in('KOSTOL','HRAD','KAŠTIEĽ','KAPLNKA','KÚRIA','ZVONICA','DOM','FARA','BUDOVA','SÝPKA','SYNAGÓGA','MAUZÓLEUM','MLYN','VILA','ŠKOLA','KLÁŠTOR','VEŽA','RADNICA','PALÁC','DIVADLO','MOST','HOSTINEC'):
        t=int(x['q'][1:])%2
        if ru: f=None
        if w and f: c=(f'pochádza {{}} a má prevažne {f} podobu' if t else f'má prevažne {f} podobu a pochádza {{}}')
        elif w: c='pochádza {}'+(' a je ukážkou ľudového staviteľstva' if lud and not ru else '')
        elif f: c=f'má prevažne {f} podobu'
        elif lud: c='je ukážkou ľudového staviteľstva'
        else: c='je národná kultúrna pamiatka'
        if ru: c+='. Dnes je z '+('nej' if re.search('veža|kaplnka|kúria',n) else 'neho')+' zrúcanina'
    elif w and d not in('PARK',): c='pochádza {}'
    elif d=='PARK' and w: c='pochádza {}'
    else: c='je národná kultúrna pamiatka'
    hl,pi=(c.format(w[0]),c.format(w[1])) if w else (c,c)
    return {'n':n,'p':x['p'],'q':x['q'],'d':d,'h':f'{n} {hl}.','t':pi[0].upper()+pi[1:]+'.',**({'ruina':1} if ru else {}),**({'drevo':1} if d in('KOSTOL','ZVONICA','KAPLNKA') and 'DREVEN' in r['Unifikovaný názov PO'] else {})}
O={}
for k,v in V.items():
    if k not in men: continue
    L=[zast(k,a) for a in v]
    if not L:
        for x in B[k][:2]:
            n=OPR.get(cist(x['n']),cist(x['n'])); L.append({'n':n,'p':x['p'],'q':x['q'],'d':'','h':f'{n} je národná kultúrna pamiatka.','t':'Národná kultúrna pamiatka.'})
    # rovnaky nazov dvakrat za sebou nehovorit
    m=set(); L=[a for a in L if not(a['n'] in m or m.add(a['n']) or VON.match(a['n']))]
    O[k]=L
# Košice a Prešov majú texty písané ručne (socialne/prelety-hlasy.json), šesť miest s vlastným filmom živý prelet nepotrebuje
_H = json.loads((DATA.parent / "socialne/prelety-hlasy.json").read_text(encoding="utf-8"))
for _k, _m in (("599981", "/kosice/"), ("524140", "/presov/")):
    _v = _H[_m]["vety"]
    O[_k] = [{"n": cist(x["n"]), "p": x["p"], "q": x["q"], "d": "KOSTOL" if re.search("Dóm|Kostol|chrám|Konkat", x["n"]) else "", "h": " ".join(v[0] for v in _v[x["n"]]), "t": " ".join(v[-1] for v in _v[x["n"]])}
             for x in B[_k] if x["n"] in _v and x["n"] not in ("Immaculata", "Mariánske súsošie", "Kaplnka svätej Rozálie")][:4]
O["598186"] = [dict(x) for x in O["599981"]]  # Košice-Staré Mesto: tie isté pamiatky ako mesto
O["529401"].insert(0, {"n": "Hrad Devín", "p": next(x["p"] for x in B["529401"] if x["n"] == "Devín"), "q": "devin", "d": "HRAD", "h": "Hrad Devín je dnes zrúcanina. Jeho citadela pochádza z trinásteho storočia.", "t": "Dnes je zrúcanina. Jeho citadela pochádza z 13. storočia.", "ruina": 1})


def _od(v):
    """Najskorší rok zápisu o vzniku, na zoradenie stavieb hradu."""
    if m := re.match(r"\D*(1\d{3}|9\d\d)(?!\d)", v):
        return int(m[1])
    c = re.search(r"(?<!\d)(9|1\d|20)(?=[./-])", re.sub(r"\d0\. ?r\S*?\.|\d/\d", "", v))
    if not c:
        return 9999
    return (int(c[1]) - 1) * 100 + (50 if re.match(r"2\. ?pol|3\.|4\.|kon|k\.|prelom", v) else 25 if "pol" in v else 0)


def hrad(k, zaciatok, n, p, ruina):
    cast = r"^(PALÁC|VEŽA|HRAD$|CITADELA|KAPLNKA|KRÍDLO|STAVBA OBYTNÁ|MÚR|KOSTOL$|BRÁNA)"
    v = [r for r in G[k] if r["Zaužívaný názov NNKP"].startswith(zaciatok) and r["Unifikovaný názov NNKP"].startswith("HRAD")]
    m = sorted((r for r in v if re.search(cast, r["Unifikovaný názov PO"]) and r["Vznik"].strip()), key=lambda r: _od(r["Vznik"]))
    t = re.sub(r"^k\.", "kon.", m[0]["Vznik"].strip()) if m else ""
    w = vznik(t) or vznik(re.split(r"(?<=st\.)[-,]|,|-zač", t)[0]) or (vznik(t.split("/")[0] + ".st.") if re.fullmatch(r"\d\d\./\d\d\.st\.", t) else vznik(re.sub(r"^\d0\.-\d0\. ?r\.", "", t)))
    x = next((x for x in B.get(k, []) if x["n"].lower().startswith(zaciatok.lower())), None)
    if not v or not (p or x):
        raise RuntimeError(f"Hrad {n}: chýba v registri alebo nemá polohu")
    if not w:
        print("Bez veku:", n, repr(t))
    z = " Dnes je z neho zrúcanina." if ruina else ""
    return {"n": n, "p": [round(c, 6) for c in (p or x["p"])], "q": "h" + v[0]["Č. ÚZPF NNKP"], "d": "HRAD",
            "h": (f"{n} má podľa registra pamiatok najstaršiu časť {w[0]}." if w else f"{n} je národná kultúrna pamiatka.") + z,
            "t": (f"Najstaršia časť je podľa registra pamiatok {w[1]}." if w else "Národná kultúrna pamiatka.") + z, **({"ruina": 1} if ruina else {})}


def _hlavna(k, c, n, p):
    r = next(r for r in G[k] if f"{r['Č. ÚZPF NNKP']}/{r['Index PO']}" == c)
    q = p if isinstance(p, str) else "u" + c.replace("/", "-")
    x = {"n": n, "q": "Q" + re.sub(r"\D", "", q), "t": "", "p": list(p) if not isinstance(p, str) else next(b["p"] for b in B[k] if b["q"] == p)}
    a = zast(k, (0, 0, x, r, 1))
    return {**a, "n": n, "q": q, "h": n + a["h"][len(a["n"]):]}


# známe pamiatky idú prvé, spolu najviac tri na obec
_D = collections.defaultdict(list)
for _h in HRADY:
    _D[_h[0]].append(hrad(*_h))
for _h in HLAVNE:
    _D[_h[0]].append(_hlavna(*_h))
for _k, _v in _D.items():
    def _ine(a, v=_v):
        blizko = lambda b: math.hypot((a["p"][0] - b["p"][0]) * 111320, (a["p"][1] - b["p"][1]) * 73000)
        return not any(a["q"] == b["q"] or a["n"] == b["n"] or blizko(b) < 45 or sorted(re.findall(r"\w+", a["t"].lower())) == sorted(re.findall(r"\w+", b["t"].lower())) or (a["d"] == b["d"] == "HRAD" and blizko(b) < 2500 and norm(a["n"])[:6] in (norm(b["n"])[:6], "hrad")) or (a["d"] == "HRAD" and norm(a["n"]).replace("hrad", "")[:5] == norm(b["n"]).replace("hrad", "")[:5]) for b in v)
    O[_k] = (_v + [a for a in O.get(_k, []) if _ine(a)])[:3]
for _k, _v in O.items():  # „Hrad je národná kultúrna pamiatka“ bez mena a veku nič nehovorí
    if len(_v) > 1:
        O[_k] = [a for a in _v if not (a["n"] in ("Hrad", "Hradisko", "Hradište") and "kultúrna pamiatka" in a["t"])] or _v
# Staré Mesto v Bratislave ukazuje film o Bratislave
for _k in ("508438", "582000", "500011", "505820", "506745", "517402", "528595"):
    O.pop(_k, None)
O = {k: v for k, v in O.items() if v}
if __name__ == "__main__":
    A = [a for v in O.values() for a in v]
    if len(A) < 2200:
        raise SystemExit(f"Len {len(O)} obcí")
    (DATA / "prelety-obce.json").write_text(json.dumps({"zdroj": "Register nehnuteľných národných kultúrnych pamiatok, Ministerstvo kultúry SR (stav 19. 12. 2019)", "obce": O}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Prelety: {len(A)} pamiatok v {len(O)} obciach")
