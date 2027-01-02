// Krátke videá (reels) 1080 × 1920. Načíta sa do karusel.html, vyrob-reels.mjs potom kreslí snímku po snímke podľa času.
// Každé video: dlzka (s), nahlad (s, snímka na obal), text prvkov cez priprav(D) a kresli(g, t). Všetky čísla sa počítajú z dát.
const fmt=(v,d=0)=>v.toLocaleString('sk-SK',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/\s/g,'\u00a0');
const os=(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
const bod=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),z=g.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,`rgba(${f},1)`);z.addColorStop(.25,`rgba(${f},.45)`);z.addColorStop(1,`rgba(${f},0)`);g.fillStyle=z;g.fillRect(0,0,64,64);return c};
const ukaz=(id,v)=>{const e=document.getElementById(id);e.style.opacity=v;e.style.translate=`0 ${(1-v)*30}px`};
const text=(id,v)=>{const e=document.getElementById(id);if(e.textContent!==v)e.textContent=v};
function podklad(D,oy){const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');g.lineJoin='round';
  D.kraje.forEach(k=>k.r.forEach(r=>{g.beginPath();r.forEach(([x,y])=>g.lineTo(24+mx(x)*1.045,oy+my(y)*1.045));g.closePath();g.fillStyle='#0c1420';g.fill();g.strokeStyle='#2a3c58';g.lineWidth=1.5;g.stroke()}));return c}
const poloha=(o,oy)=>[24+mx(o.p[1])*1.045,oy+my(o.p[0])*1.045];
// Číslo sa nikdy nedopočítava od nuly: Facebook si náhľad videa vyberie sám a medzistav by vyzeral ako hotové nesprávne číslo. Namiesto toho sa pri príchode rozžiari.
const zableskni=(id,t)=>{const p=Math.sin(Math.PI*os(t,1.1,2.9)),e=document.getElementById(id);e.style.filter=p>.01?`brightness(${1+.6*p}) drop-shadow(0 0 ${46*p}px var(--akc))`:'none';e.style.transformOrigin='0 50%';e.style.scale=1+.06*p};
const ziar=(g,s,x,y,r,a)=>{g.globalAlpha=a;g.drawImage(s,x-r,y-r,2*r,2*r)};

window.REELS={
 // Mapa obcí rok po roku od roku 1993
 'mesto/obce-od-1993':D=>{
  const n=D.roky.length-1,OY=745,map=podklad(D,OY),hore=bod('80,225,255'),dole=bod('255,80,100');
  const obce=D.historia.filter(o=>o.r[0]&&o.r[n]).map(o=>({r:o.r,b:poloha(o,OY)})),konc=[1,-1].map(s=>obce.filter(o=>Math.sign(o.r[n]-o.r[0])===s).length);
  return{dlzka:13,nahlad:9,zdroj:`Zdroj: ŠÚ SR, 1993 – ${D.roky[n]}`,pozadie:'b',
   html:`<h1 id="n">Kde na Slovensku pribúda a ubúda ľudí</h1><div id="r" style="left:66px;top:580px;font:700 170px JB;letter-spacing:-10px"></div>
    <div id="p" style="left:72px;top:1295px;width:460px"><b style="font:700 84px JB;letter-spacing:-5px;color:#7eeaff;line-height:1" id="p1"></b><div style="font-size:36px">obcí s prírastkom</div></div>
    <div id="u" style="left:560px;top:1295px;width:460px"><b style="font:700 84px JB;letter-spacing:-5px;color:#ff6a78;line-height:1" id="u1"></b><div style="font-size:36px">obcí s úbytkom</div></div>
    <h2 id="z" style="top:380px;font-size:72px">V ${fmt(konc[1])} obciach žije menej ľudí ako v roku 1993. Ako je na tom tvoja?</h2>`,
   kresli(g,t){const q=Math.max(0,Math.min(1,(t-1.4)/7.6))*n,i=Math.min(n-1,Math.floor(q)),f=q-i;g.drawImage(map,0,0);g.globalCompositeOperation='lighter';let a=0,b=0;
    for(const o of obce){const x=o.r[i]??o.r[0],y=o.r[i+1]??x,z=(x+(y-x)*f)/o.r[0]-1;if(z>0)a++;else if(z<0)b++;const v=Math.min(1,Math.abs(z)/.6);if(Math.abs(z)>.004)ziar(g,z>0?hore:dole,...o.b,7+v*17,.16+v*.7)}
    if(q===n){a=konc[0];b=konc[1]}
    text('r',D.roky[Math.round(q)]);text('p1',fmt(a));text('u1',fmt(b));const k=os(t,9.6,10.2);ukaz('n',(1-k));ukaz('r',os(t,.8,1.3));ukaz('p',os(t,1.2,1.7));ukaz('u',os(t,1.2,1.7));ukaz('z',k)}}},
 // Okruh okolo lekární sa rozširuje a obce sa postupne rozsvecujú
 'doplatky/cesta-do-lekarne':D=>{
  const OY=790,map=podklad(D,OY),zel=bod('61,245,176'),or=bod('255,150,50'),obce=D.obce.map(o=>({km:o.km,b:poloha(o,OY)})),max=Math.max(...obce.map(o=>o.km)),naj=D.obce.find(o=>o.km===max),nad=obce.filter(o=>o.km>5).length;
  return{dlzka:13,nahlad:6,zdroj:`Zdroj: e-VÚC, ${D.lekarneDen}, vzdušná vzdialenosť`,pozadie:'b',
   html:`<h1 id="n">Ako ďaleko je to do\u00a0lekárne?</h1><div id="r" style="left:66px;top:600px;font:700 160px JB;letter-spacing:-9px;color:var(--akc)"></div>
    <div id="p" style="left:72px;top:1300px;width:930px;font-size:44px;font-weight:700"><b style="font:700 84px JB;letter-spacing:-5px;margin-right:22px" id="p1"></b>obcí má lekáreň bližšie</div>
    <h2 id="z" style="top:380px;font-size:72px">${fmt(nad)} obcí to má ďalej ako 5\u00a0km. Najviac ${naj.n}, ${fmt(max,1)}\u00a0km. A čo ty?</h2>`,
   kresli(g,t){const km=t<5?5*os(t,1.4,4.6):5+(max-5)*(os(t,6,9.2)-os(t,9.6,10.6));g.drawImage(map,0,0);g.globalCompositeOperation='lighter';let a=0;
    for(const o of obce){const v=Math.max(0,Math.min(1,(km-o.km)*2+.5));if(o.km<=km)a++;if(t>1.2&&v>0)ziar(g,zel,...o.b,11,.55*v);if(v<1)ziar(g,or,...o.b,10+Math.min(12,o.km),(.14+Math.min(.5,o.km/22))*(1-v)*os(t,.4,1.2))}
    text('r',`${fmt(km,1)} km`);text('p1',`${fmt(Math.round(100*a/obce.length))} %`);const k=os(t,9.6,10.2);ukaz('n',(1-k));ukaz('r',os(t,.8,1.3));ukaz('p',os(t,1.2,1.7));ukaz('z',k)}}},
 // Sála so 150 kreslami, zapĺňa sa podľa potrebného počtu hlasov. Jedna farba, žiadne strany.
 'fakticka/kolko-hlasov-treba':()=>{
  const rady=[[190,17],[262,23],[334,28],[406,36],[478,46]],K=[];rady.forEach(([r,p])=>{for(let i=0;i<p;i++){const u=Math.PI*(1-i/(p-1));K.push([540+r*Math.cos(u),1290-r*Math.sin(u),u])}});K.sort((a,b)=>b[2]-a[2]);
  const kroky=[[39,'Bežný zákon','Najmenej toľko hlasov, keď je prítomných 76 poslancov.'],[76,'Zákon, ktorý vrátil prezident','Nadpolovičná väčšina všetkých poslancov.'],[90,'Zmena ústavy','Tri pätiny všetkých poslancov.']],Z=[2.4,5.6,8.8,12];
  const svetlo=bod('138,180,255');
  return{dlzka:15.5,nahlad:11.2,zdroj:'Zdroj: Ústava SR, čl. 84',pozadie:'a',
   html:`<h1 id="n">Koľko hlasov treba v\u00a0parlamente?</h1><div id="r" style="left:0;width:1080px;top:1165px;text-align:center;font:700 170px JB;letter-spacing:-10px"></div>`+kroky.map((k,i)=>`<div id="k${i}" style="left:72px;top:380px;width:936px"><strong style="display:block;font-size:80px;line-height:1.05;letter-spacing:-2px">${k[1]}</strong><div style="font-size:46px;line-height:1.25;margin-top:22px;opacity:.9">${k[2]}</div></div>`).join('')+`<h2 id="z" style="top:380px;font-size:72px">Ako hlasoval váš poslanec? Nájdete to na našom webe.</h2>`,
   kresli(g,t){let pocet=0;kroky.forEach((k,i)=>{pocet+=(k[0]-(kroky[i-1]?.[0]??0))*os(t,Z[i],Z[i]+1.5);ukaz('k'+i,os(t,Z[i]-.1,Z[i]+.4)*(1-os(t,Z[i+1]-.6,Z[i+1]-.15)))});
    K.forEach(([x,y],i)=>{const v=Math.max(0,Math.min(1,pocet-i)),a=os(t,.2+i/300,.6+i/300);g.globalAlpha=a;if(v>0)ziar(g,svetlo,x,y,34,.5*v*a);g.globalAlpha=a;g.fillStyle=v>.5?'#a9c8ff':'#33415f';g.beginPath();g.arc(x,y,13+v*2,0,7);g.fill()});
    text('r',fmt(Math.round(pocet)));ukaz('r',os(t,2.2,2.6));ukaz('n',(1-os(t,1.95,2.25)));ukaz('z',os(t,Z[3],Z[3]+.5))}}},
};
// Všeobecné šablóny pre denné videá. Dostanú hotové údaje z temy-reels.mjs (pole obraz), nič nepočítajú.
// Každá má pozadie, nadpis a záverečnú vetu; spodných 340 px a horných 260 px prekrýva rozhranie siete.
const pevne=s=>s.replace(/(^|[\s\u00a0])([ksvzouaiKSVZOUAI]) /g,'$1$2\u00a0').replace(/ (€|%|km\b)/g,'\u00a0$1');
// Obrázok scény; keď ho posun odsunie od okraja, medzeru vyplní krajný riadok
const scenaObr=(g,i,x,y,w,h)=>{g.drawImage(i,x,y,w,h);const W=i.naturalWidth,H=i.naturalHeight;if(y>0)g.drawImage(i,0,0,W,2,x,0,w,y+1);if(y+h<1920)g.drawImage(i,0,H-2,W,2,x,y+h-1,w,1921-y-h)};
// Živá kamera (pole zivo = [x, y] detailu v obrázku): celok, strih na detail, prejazd a späť, aby obraz nestál. Vráti [zväčšenie, x, y].
const kamera=(t,o,Z)=>{const[dx,dy]=o.zivo,P=o.posun??0,cel=(m)=>[m,540*(1-m),840*(1-m)+P],det=(m,u=0)=>[m,Math.min(0,Math.max(1080*(1-m),540-dx*m+u)),Math.min(0,Math.max(1920*(1-m),800-dy*m))];
 for(const[od,po,typ]of Z)if(t>=od&&t<po){const q=(t-od)/(po-od);return typ==='detail'?det(1.55+.14*q,30-60*q):typ==='prejazd'?[1.24,-259*(.5-Math.cos(Math.PI*q)/2),840*(1-1.24)+P]:cel(1+.05*q)}return cel(1+.05*Math.min(1,(t-Z.at(-1)[1])/6))};
// Kužeľ svetla, ktorý pred odpoveďou prechádza po zhasnutej scéne
const kuzel=(g,i,K,sx,sy,r,a)=>{const c=kuzel.c??=Object.assign(document.createElement('canvas'),{width:1080,height:1920}),h=c.getContext('2d');h.globalCompositeOperation='copy';h.globalAlpha=1;h.drawImage(i,K[1],K[2],1080*K[0],1920*K[0]);h.globalCompositeOperation='destination-in';const z=h.createRadialGradient(sx,sy,0,sx,sy,r);z.addColorStop(0,'#000f');z.addColorStop(.55,'#000b');z.addColorStop(1,'#0000');h.fillStyle=z;h.fillRect(0,0,1080,1920);g.globalAlpha=a;g.drawImage(c,0,0);g.globalAlpha=1};
// Drobné svetielka vo vzduchu
const svetielka=(g,t,n=34)=>{const s=svetielka.s??=bod('255,220,150');g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=i*2.39996,x=(i*397+60*Math.sin(t*.7+a)+t*(14+i%5*6))%1120-20,y=560+((i*263-t*(26+i%7*7))%760+760)%760;ziar(g,s,x,y,9+i%4*4,.35+.3*Math.sin(t*2.2+a))}g.globalCompositeOperation='source-over';g.globalAlpha=1};
const hlava=o=>`<h1 id="n" style="font-size:${o.velkostNadpisu??88}px">${pevne(o.nadpis)}</h1><h2 id="z" style="top:380px;font-size:64px">${pevne(o.zaver)}</h2>`;
const strih=(t,k)=>{const v=os(t,k,k+.6);ukaz('n',(1-os(t,k-.35,k)));ukaz('z',v)};
const hodnota=(v,o)=>`${o.znak??''}${fmt(v,o.miesta??0)}${o.jednotka?'\u00a0'+o.jednotka:''}`;
// Strihy v hotovej scéne: zabery = [[od v s, x, y, priblíženie], …], x a y je stred záberu v obrázku scény, [od] = celok. Každý záber sa pomaly pohybuje.
const zaber=(o,t,[m,x,y],ys)=>{const i=(o.zabery??[]).findLastIndex(z=>z[0]<=t),z=o.zabery?.[i];if(!z)return[m,x,y];
 const d=t-z[0];if(z.length<2){const k=1+.045*d;return[m*k,540-(540-x)*k,960-(960-y)*k]}
 const q=z[3]*(1+.055*d),s=(i%2?1:-1)*36*d;return[q,Math.min(0,Math.max(1080*(1-q),540+s-z[1]*q)),Math.min(0,ys-z[2]*q)]};
window.SABLONY={
 // Rebríček od posledného po prvého, pruhy rastú podľa hodnoty
 rebricek:o=>{
  const n=o.riadky.length,max=Math.max(...o.riadky.map(r=>r[2])),kedy=i=>1.7+(n-1-i)*1.25,kon=kedy(0)+2.4;
  return{dlzka:kon+3.4,nahlad:kon-.3,zdroj:o.zdroj,pozadie:o.pozadie??'a',
   html:hlava(o)+o.riadky.map((r,i)=>`<div id="r${i}" class="rr" style="top:${652+i*156}px"><div id="v${i}" class="rv"></div><em>${o.bezPoradia?'':i+1}</em><div><strong>${r[0]}</strong><small>${r[1]}</small></div><b id="h${i}"></b></div>`).join(''),
   kresli(g,t){o.riadky.forEach((r,i)=>{const k=kedy(i),v=os(t,k,k+.4),h=os(t,k+.1,k+1);ukaz('r'+i,v);document.getElementById('v'+i).style.width=`${h*(12+88*r[2]/max)}%`;text('h'+i,hodnota(r[2],o))});strih(t,kon)}}},
 // posun = o koľko px posunúť obrázok scény nižšie (záporné vyššie), platí aj pre kviz3d; zivo = [x, y] detailu zapne živú kameru so strihmi
 // Číslo nad 3D scénou: zhasnutá scéna sa zľava doprava rozsvieti a kamera sa pomaly blíži. scena = [zhasnutá, rozsvietená, (záverečná)]
 // cislo = konečná hodnota, alebo rada {popisy, hodnoty} = počítadlo v čase; viac = [{nazov, v, farba}] vypíše pod popisom roka viac hodnôt; vy = výška vety, vx = ľavý okraj vety (veta vedľa čísla); body = [[text, x, y, farba, [x, y] bodu pre vodiacu čiaru]] sú popisy, ktoré sa ukážu, keď k nim dôjde svetlo
 scena:o=>{
  const[a,b,c]=o.scena.map(f=>{const i=new Image;i.src=`grafika/${f}.jpg`;return i}),body=o.body??[],kon=o.kon??8.2;
  return{dlzka:o.dlzka??12,nahlad:7.5,zdroj:o.zdroj,pozadie:'g',cakaj:()=>Promise.all([a,b,c].filter(Boolean).map(i=>i.decode())),
   html:hlava(o)+`<div id="r" style="left:66px;top:640px;font:700 ${o.velkost??170}px/1 JB;letter-spacing:-.06em;word-spacing:-.35em;color:var(--akc);white-space:nowrap;text-shadow:0 0 40px #030509"></div><div id="p" style="left:${o.vx??72}px;top:${o.vy??1310}px;width:${1008-(o.vx??72)}px;font-size:42px;line-height:1.18;font-weight:700;text-shadow:0 0 20px #030509,0 0 20px #030509">${o.viac?o.viac.map((x,i)=>`<span style="position:static;color:${x.farba};margin-right:44px">${x.nazov} <b id="q${i}" style="position:static;font:700 1.15em JB;letter-spacing:-.05em"></b></span>`).join(''):pevne(o.veta)}</div>`
    +body.map(([t,,,f],i)=>`<div id="b${i}" class="p b" style="translate:0 0;font-size:30px;line-height:1.15;text-align:center;color:${f??'#fff'};--f:${f??'#ffffff'}77">${t}</div>`).join(''),
   kresli(g,t){const Z_=o.zivo&&kamera(t,o,[[0,1.5,'detail'],[1.5,8,'celok']]),M=1+.07*t/12,[m,x,y]=Z_||zaber(o,t,[M,1080*(1-M)/2,1920*(1-M)/2+(o.posun??0)],985),k=o.zabery?2.5:o.naraz?2.4:o.rada?6.6:5.2,u=(t-1.4)/(k-1.4),q=o.rada?Math.max(0,Math.min(1,u)):os(t,o.zabery?.3:1.4,k),z3=c?os(t,kon,kon+.8):0;scenaObr(g,a,x,y,1080*m,1920*m);
    if(o.naraz){g.globalAlpha=q;scenaObr(g,b,x,y,1080*m,1920*m)}else if(q>0){g.save();g.beginPath();g.rect(0,0,1080*q,1920);g.clip();scenaObr(g,b,x,y,1080*m,1920*m);g.restore()}
    if(Z_){if(t<1.5)kuzel(g,b,Z_,300+330*t,820,470,1-os(t,1.3,1.5));g.globalAlpha=1;svetielka(g,t)}
    if(z3){g.globalAlpha=z3;scenaObr(g,c,x,y,1080*m,1920*m)}
    g.globalAlpha=1;let z=g.createLinearGradient(0,0,0,820);z.addColorStop(0,'#030509f0');z.addColorStop(.6,'#030509b0');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,820);
    z=g.createLinearGradient(0,1200,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.25,'#030509c0');g.fillStyle=z;g.fillRect(0,1200,1080,720);
    body.forEach(([,bx,by],i)=>{const e=document.getElementById('b'+i),X=x+bx*m,v=(o.naraz?os(t,1.8+i*.35,2.2+i*.35):os(t,1.4+(k-1.4)*Math.max(.12,bx/1080)-.1,1.4+(k-1.4)*Math.max(.12,bx/1080)+.4))*(1-z3);e.style.left=X+'px';e.style.top=y+by*m+'px';e.style.opacity=v;e.style.scale=.8+.2*v;const K=body[i][4];if(K&&v){g.globalAlpha=v*.8;g.strokeStyle=body[i][3]??'#fff';g.lineWidth=3;g.beginPath();g.moveTo(x+K[0]*m,y+K[1]*m);g.lineTo(X,y+by*m);g.stroke();g.globalAlpha=1}});
    if(o.rada){const n=o.rada.popisy.length-1,j=Math.round(q*n);text('r',o.rada.hodnoty?hodnota(o.rada.hodnoty[j],o).replace(/\u00a0/g,'\u2009'):o.rada.popisy[j]);if(o.viac)o.viac.forEach((x,i)=>text('q'+i,fmt(x.v[j])))}
    else if(o.cislo!=null){text('r',hodnota(o.cislo,o).replace(/\u00a0/g,'\u2009'));zableskni('r',t)}
    ukaz('r',os(t,1.1,1.5)*(1-z3));ukaz('p',os(t,o.viac?1.3:2,o.viac?1.7:2.6)*(1-z3));strih(t,kon)}}},
 // Text nad hotovým filmom z 3D scény: film = {dir, n}, snímky NNN.jpg po 30 za sekundu (nie sú v repozitári, vyrobí ich skript v grafika/sceny)
 film:o=>{const kon=o.kon??8.6;let im;
  return{dlzka:o.film.n/30,nahlad:o.nahlad??2.6,zdroj:o.zdroj,pozadie:'g',cakaj:async t=>{im=new Image;im.src=`file://${o.film.dir}/${String(Math.min(o.film.n-1,Math.round((t??0)*30))).padStart(3,'0')}.jpg`;await im.decode()},
   html:'<style>.zd{line-height:1.25}#web{bottom:440px}</style>'+hlava(o)+`<div id="r" style="left:66px;top:${o.cy??590}px;font:700 ${o.velkost??170}px/1 JB;letter-spacing:-.06em;color:var(--akc);white-space:nowrap;text-shadow:0 0 40px #030509,0 0 14px #030509"></div><div id="p" style="left:72px;top:${o.vy??1290}px;width:936px;font-size:46px;line-height:1.18;font-weight:700;text-shadow:0 0 20px #030509,0 0 20px #030509">${pevne(o.veta)}</div>`,
   kresli(g,t){g.drawImage(im,0,0,1080,1920);let z=g.createLinearGradient(0,0,0,900);z.addColorStop(0,'#030509'+(o.tien??'d0'));z.addColorStop(.55,'#030509'+(o.tien??'90'));z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,900);
    z=g.createLinearGradient(0,1180,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.3,'#030509b8');z.addColorStop(1,'#030509e0');g.fillStyle=z;g.fillRect(0,1180,1080,740);
    text('r',hodnota(o.cislo,o));zableskni('r',t);ukaz('r',1-os(t,kon-.35,kon));ukaz('p',os(t,.5,1)*(1-os(t,kon-.35,kon)));strih(t,kon);ukaz('n',1-os(t,kon-.35,kon))}}},
 // Jedno veľké číslo, voliteľne sto bodiek ako percentá
 cislo:o=>{
  return{dlzka:12,nahlad:7.5,zdroj:o.zdroj,pozadie:o.pozadie??'c0',
   html:hlava(o)+`<div id="r" class="d" style="left:0;width:1080px;text-align:center;top:${o.podiel==null?800:730}px;font-size:${o.velkost??300}px;${h3d(TIEN[+(o.pozadie??'c0')[1]],36)}"></div><h2 id="p" style="top:${o.podiel==null?Math.round(870+(o.velkost??300)*.9):1275}px;font-size:50px;text-align:center">${pevne(o.veta)}</h2>`,
   kresli(g,t){const v=os(t,1.4,4.2);text('r',hodnota(o.cislo,o));ukaz('r',os(t,1.1,1.5));ukaz('p',os(t,4.4,5));strih(t,8.2);
    if(o.podiel!=null)for(let i=0;i<100;i++){const a=os(t,1.1+i*.004,1.5+i*.004),x=150+(i%25)*32.5,y=1075+(i/25|0)*46;g.globalAlpha=a*(i<Math.round(o.podiel*v)?1:.25);g.fillStyle='#fff';g.beginPath();g.arc(x,y,11,0,7);g.fill()}}}},
 // Čiara rastúca v čase, jeden alebo dva rady
 graf:o=>{
  const F=['126,234,255','255,142,153'],X0=92,X1=1000,Y0=1290,Y1=800,n=o.roky.length-1,vs=o.rady.flatMap(r=>r.v),mi=o.od??Math.min(...vs),ma=Math.max(...vs),x=i=>X0+(X1-X0)*i/n,y=v=>Y0-(Y0-Y1)*(v-mi)/(ma-mi)*.94-14,svetlo=F.map(bod);
  return{dlzka:13,nahlad:8.4,zdroj:o.zdroj,pozadie:o.pozadie??'b',
   html:hlava(o)+`<div id="r" style="left:72px;top:628px;font:700 76px JB;letter-spacing:-4px;white-space:nowrap"></div>`+o.rady.map((r,i)=>`<div id="p${i}" style="left:${o.rady.length>1?470+i*290:470}px;top:${620}px;color:rgb(${F[i]});white-space:nowrap"><b style="font:700 64px JB;letter-spacing:-4px" id="q${i}"></b><div style="font-size:32px;color:#f3f6fa">${r.nazov}</div></div>`).join(''),
   kresli(g,t){const q=Math.max(0,Math.min(1,(t-1.6)/6.4))*n,i=Math.min(n-1,Math.floor(q)),f=q-i,a=os(t,.8,1.4);g.globalAlpha=a*.35;g.strokeStyle='#8fa3c4';g.lineWidth=2;[0,.5,1].forEach(k=>{const yy=y(mi+(ma-mi)*k);g.beginPath();g.moveTo(X0,yy);g.lineTo(X1,yy);g.stroke()});
    o.rady.forEach((r,j)=>{const cur=r.v[i]+(r.v[i+1]-r.v[i])*f,cx=x(q),cy=y(cur),cesta=()=>{g.beginPath();g.moveTo(x(0),y(r.v[0]));for(let k=1;k<=i;k++)g.lineTo(x(k),y(r.v[k]));g.lineTo(cx,cy)};
     g.globalAlpha=a;if(o.rady.length===1){cesta();g.lineTo(cx,Y0);g.lineTo(X0,Y0);g.closePath();const z=g.createLinearGradient(0,Y1,0,Y0);z.addColorStop(0,`rgba(${F[j]},.35)`);z.addColorStop(1,`rgba(${F[j]},0)`);g.fillStyle=z;g.fill()}
     g.lineJoin=g.lineCap='round';cesta();g.strokeStyle=`rgba(${F[j]},.25)`;g.lineWidth=22;g.stroke();cesta();g.strokeStyle=`rgb(${F[j]})`;g.lineWidth=8;g.stroke();ziar(g,svetlo[j],cx,cy,46,a);
     text('q'+j,hodnota(r.v[Math.round(q)],o));ukaz('p'+j,a)});
    text('r',o.roky[Math.round(q)]);ukaz('r',a);strih(t,9)}}},
 // Kvíz s 3D predmetom medzi nadpisom a možnosťami, po odpovedi sa scéna rozsvieti
 kviz3d:o=>{if(o.pohyb)return window.SABLONY.kvizPohyb(o);const[a,b]=o.scena.map(f=>{const i=new Image;i.src=`grafika/${f}.jpg`;return i}),K=window.SABLONY.kviz(o),T0=1055;
  return{...K,pozadie:'g',cakaj:()=>Promise.all([a.decode(),b.decode()]),
   html:K.html.replace(/top:(815|995|1175)px/g,(_,y)=>`height:112px;font-size:48px;border-radius:34px;background:#0b1424d9;top:${T0+(y-815)/180*128}px`).replace('top:690px','top:1026px').replace('height:26px','height:14px'),
   kresli(g,t){const Z_=o.zivo&&kamera(t,o,[[0,2.3,'celok'],[2.3,4.4,'detail'],[4.4,6.4,'prejazd']]),M=1+.06*t/12,[m,x,y]=Z_||zaber(o,t,[M,1080*(1-M)/2,840*(1-M)+(o.posun??0)],720),q=o.zabery?.6+.4*os(t,6.4,7):os(t,6.4,7);scenaObr(g,a,x,y,1080*m,1920*m);
    if(Z_&&t<7){g.globalAlpha=.42;scenaObr(g,b,x,y,1080*m,1920*m);g.globalAlpha=1}
    if(Z_){if(t<6.5)kuzel(g,b,Z_,540+390*Math.sin(t*1.5-1.1),790+70*Math.cos(t*2.1),500,.95*(1-os(t,6.3,6.5)));svetielka(g,t)}
    if(q){g.globalAlpha=q;scenaObr(g,b,x,y,1080*m,1920*m);g.globalAlpha=1}
    let z=g.createLinearGradient(0,0,0,700);z.addColorStop(0,'#030509f0');z.addColorStop(.7,'#030509a0');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,700);
    z=g.createLinearGradient(0,1000,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.1,'#030509b0');g.fillStyle=z;g.fillRect(0,1000,1080,920);K.kresli(g,t)}}},
 // Otázka, tri možnosti, odpočet a odpoveď
 kviz:o=>({dlzka:12.5,nahlad:2.6,zdroj:o.zdroj,pozadie:o.pozadie??'a',
   html:`<h1 id="n" style="font-size:${o.velkostNadpisu??88}px">${pevne(o.nadpis)}</h1><h2 id="z" style="top:380px;font-size:60px">${pevne(o.vysvetlenie)}</h2>`+o.moznosti.map((m,i)=>`<div id="o${i}" class="k o" style="top:${815+i*180}px"><em>${'ABC'[i]}</em>${m}</div>`).join('')+`<div id="r" style="left:72px;top:690px;width:936px;height:26px;border-radius:13px;background:#ffffff2b;overflow:hidden"><i id="cas" style="display:block;height:100%;border-radius:13px;background:var(--akc)"></i></div>`,
   kresli(g,t){o.moznosti.forEach((m,i)=>{const e=document.getElementById('o'+i),k=os(t,6.4,6.8),dobra=i===o.spravna;ukaz('o'+i,os(t,.7+i*.25,1.1+i*.25)*(dobra?1:1-.72*k));e.style.background=dobra&&t>6.4?'var(--akc)':'';e.style.color=dobra&&t>6.4?'#06101c':'';e.firstChild.style.color=dobra&&t>6.4?'#06101c':'';e.style.scale=dobra?1+.05*Math.sin(Math.PI*os(t,6.4,7)):1});
    document.getElementById('cas').style.width=`${100*(1-Math.max(0,Math.min(1,(t-2)/4.4)))}%`;ukaz('r',os(t,1.6,2)*(1-os(t,6.3,6.6)));ukaz('n',(1-os(t,6.6,7)));ukaz('z',os(t,7,7.6))}}),
 // Mapa Slovenska, body sa rozsvecujú od západu na východ
 mapa:(o,D)=>{
  const OY=790,map=podklad(D,OY),sv=bod(o.farba??'80,225,255'),body=o.body.map(b=>({b:poloha({p:b},OY),v:b[2]??1})).sort((a,b)=>a.b[0]-b.b[0]),n=body.length;
  return{dlzka:12,nahlad:7.8,zdroj:o.zdroj,pozadie:'b',
   html:hlava(o)+`<div id="r" style="left:66px;top:610px;font:700 150px JB;letter-spacing:-9px;color:var(--akc);white-space:nowrap"></div><div id="p" style="left:72px;top:1322px;width:936px;font-size:40px;line-height:1.15;font-weight:700">${pevne(o.veta)}</div>`,
   kresli(g,t){const q=os(t,1.4,6.4),x0=-20+1110*q;g.drawImage(map,0,0);g.globalCompositeOperation='lighter';
    for(const c of body){const v=Math.max(0,Math.min(1,(x0-c.b[0])/70));if(v>0)ziar(g,sv,...c.b,(o.bod??11)*(1+1.2*(v<1?1-v:0)),(.35+.5*c.v)*v)}
    if(q>0&&q<1){g.globalAlpha=.5;const z=g.createLinearGradient(x0-90,0,x0,0);z.addColorStop(0,'#0000');z.addColorStop(1,`rgba(${o.farba??'80,225,255'},.4)`);g.fillStyle=z;g.fillRect(x0-90,OY-20,90,560)}
    text('r',fmt(o.cislo??n));zableskni('r',t);ukaz('r',os(t,1,1.4));ukaz('p',os(t,1.3,1.8));strih(t,8.4)}}},
};
// Pohyb od prvej snímky: z-<názov>-<poloha>.jpg sú vykreslené polohy toho, čo sa hýbe (grafika/sceny/zaciatky.py), zvyšok kreslí plátno
const nahoda=s=>()=>(s=(s*16807)%2147483647)/2147483647,PESTRE=['#5f8dff','#ffc04d','#49d9b4','#ff8a6a','#a98bff','#ff6fa5'];
const obr=f=>{const i=new Image;i.src=`grafika/${f}`;return i},cast=(t,a,b)=>os(t,a,a+.3)*(1-os(t,b-.25,b));
const POHYB={
 potlesk(){const I=[0,1,2,3,4,5,6].map(i=>obr(`z-pot-${i}.jpg`)),sv=bod('255,225,150'),K=[.3,.72,1.14,1.56,2.1,3,3.9,4.8,5.7,6.6,7,7.4,7.8,8.2,8.6,9.5,10.4,11.3],rn=nahoda(7);
  const P=[.3,1.14,6.6,7.4,8.2].flatMap(k=>Array.from({length:55},()=>({k,a:-Math.PI*(.08+.84*rn()),v:420+rn()*720,r:rn()*6,w:(rn()-.5)*14,c:PESTRE[rn()*6|0],s:9+rn()*9})));
  const uder=t=>K.reduce((v,k)=>t>=k?Math.max(v,Math.exp(-(t-k)*9)):v,0);
  return{obr:I,posun:130,uder,kresli(g,t,x,y,m){const u=uder(t),i=I[Math.round(6*(1-os(Math.min(...K.map(k=>Math.abs(t-k))),0,.2)))];scenaObr(g,i,x,y,1080*m,1920*m);
   g.globalCompositeOperation='lighter';g.globalAlpha=.45*u;g.drawImage(i,x,y,1080*m,1920*m);ziar(g,sv,540,y+660*m,330,.75*u);g.globalCompositeOperation='source-over';
   for(const q of P){const s=t-q.k;if(s<0||s>2)continue;g.save();g.globalAlpha=Math.min(1,(2-s)*1.6);g.translate(540+Math.cos(q.a)*q.v*s*(1-.18*s),y+680*m+Math.sin(q.a)*q.v*s+520*s*s);g.rotate(q.r+q.w*s);g.scale(1,Math.abs(Math.cos(q.w*s*1.3))*.8+.2);g.fillStyle=q.c;g.fillRect(-q.s/2,-q.s*1.2,q.s,q.s*2.4);g.restore()}}}},
 // Poslanci vstávajú vo vlne, svetlo ide s ňou
 sala(){const I=Array.from({length:10},(_,i)=>obr(`z-sal-${i}.jpg`)),sv=bod('120,255,200');
  return{obr:I,posun:95,uder:t=>t<2.4?Math.exp(-(t%1.2)*5):0,kresli(g,t,x,y,m){const q=((t+.3)%1.5)/.95;scenaObr(g,I[q<1?Math.floor(q*10):0],x,y,1080*m,1920*m);
   g.globalCompositeOperation='lighter';if(q<1)ziar(g,sv,-100+1280*q,y+1010*m,360,.28);ziar(g,sv,x+490*m,y+550*m,420,.12+.1*Math.sin(t*5));g.globalCompositeOperation='source-over'}}},
 // Sova krúti hlavou a žmurká, nad domami stúpajú písmená z, okná parlamentu dýchajú
 noc(){const I=[0,1,2,3,4,5].map(i=>obr(`z-noc-${i}.jpg`)),sv=bod('255,215,120'),Z=[[405,1085],[789,1044],[685,1100]];
  return{obr:I,posun:45,uder:t=>Math.exp(-(t%1.5)*5)*(t<3?1:0),kresli(g,t,x,y,m){const zm=t%1.9,i=zm>.05&&zm<.17?5:Math.round(2+2*Math.max(-1,Math.min(1,1.5*Math.sin(t*3.3-1.2))));scenaObr(g,I[i],x,y,1080*m,1920*m);
   g.globalCompositeOperation='lighter';ziar(g,sv,x+540*m,y+720*m,430,.22+.16*Math.sin(t*4.2));const s=(t-.35)%4;if(s>=0&&s<.8){const a=x+(150+760*s)*m,b=y+(40+300*s)*m,z=g.createLinearGradient(a-190,b-75,a,b);z.addColorStop(0,'#fff0');z.addColorStop(1,'#fff');g.globalAlpha=Math.sin(Math.PI*s/.8);g.strokeStyle=z;g.lineWidth=5;g.beginPath();g.moveTo(a-190,b-75);g.lineTo(a,b);g.stroke()}
   g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.textAlign='center';
   Z.forEach(([a,b],j)=>{for(let k=0;k<3;k++){const s=((t+j*.37+k*.7)/2.1)%1;g.globalAlpha=Math.sin(Math.PI*s);g.font=`700 ${30+52*s}px SG`;g.fillText('z',x+(a+26*Math.sin(s*7+j)+46*s)*m,y+(b-150*s)*m)}})}}},
 // Ručička dobehne na nulu, časomer zazvoní a zatrasie sa
 casomer(){const I=[obr('z-cas-0.jpg')],sv=bod('255,80,70'),C=[540,688.3],L=130,N=1.25;
  return{obr:I,posun:105,uder:t=>t<N?0:Math.exp(-((t-N)%3.2)*2.2),kresli(g,t,x,y,m){const c=(t-N+32)%3.2,zv=t>=N?Math.exp(-c*2.2):0,zost=t<N?N-t:Math.max(0,3.2-c),tr=zv>.12?Math.sin(t*95)*9*zv:0;x+=tr;
   scenaObr(g,I[0],x,y,1080*m,1920*m);g.globalCompositeOperation='lighter';g.globalAlpha=.4*zv;g.drawImage(I[0],x,y,1080*m,1920*m);ziar(g,sv,x+C[0]*m,y+C[1]*m,420,.5*zv);g.globalCompositeOperation='source-over';
   const X=x+C[0]*m,Y=y+C[1]*m,nula=zv>.25,a=nula?0:-2*Math.PI*zost/3.2;
   for(let k=0;k<3;k++){const s=(c*1.6+k/3)%1,v=zv*(1-s);g.globalAlpha=v;g.strokeStyle='#ff8a6a';g.lineWidth=9;for(const q of[0,Math.PI]){g.beginPath();g.arc(X,Y,(225+190*s)*m,q-.42,q+.42);g.stroke()}}
   g.globalAlpha=1;
   g.save();g.translate(X,Y);g.rotate(a);g.shadowColor='#0006';g.shadowBlur=12;g.shadowOffsetY=7;g.fillStyle='#d0202e';g.beginPath();g.roundRect(-5*m,-L*m,10*m,(L+28)*m,5);g.fill();g.beginPath();g.arc(0,0,14*m,0,7);g.fill();g.restore();
   g.fillStyle='#14181f';g.beginPath();g.roundRect(X-72*m,y+726*m,144*m,62*m,8);g.fill();g.font=`700 ${42*m}px JB`;g.textAlign='center';g.fillStyle=nula?'#ff5a4a':'#ffd0c8';g.fillText(`0:0${nula?0:Math.ceil(zost)}`,X,y+(756.8+15)*m);}}},
 // Z knihy vyletujú otázniky
 otazniky(){const I=[obr('z-ota-0.jpg'),obr('z-otazniky.png')],rn=nahoda(11),N=90,P=Array.from({length:N},(_,i)=>({o:i/N,a:(rn()-.5)*2,c:i%6,w:rn()*6,s:.55+.75*rn(),r:(rn()-.5)*.9}));
  return{obr:I,uder:()=>0,kresli(g,t,x,y,m){scenaObr(g,I[0],x,y,1080*m,1920*m);const sv=this.sv??=bod('255,230,160');g.globalCompositeOperation='lighter';ziar(g,sv,x+540*m,y+1080*m,330,.3+.12*Math.sin(t*5));g.globalCompositeOperation='source-over';
   const w=I[1].naturalWidth/6,h=I[1].naturalHeight/4,S=P.map(p=>({p,s:(p.o+t/3.4)%1})).sort((a,b)=>b.s-a.s);
   for(const{p,s}of S){const k=p.s*(.35+.9*s)*118*m,X=x+(540+p.a*(50+470*s**.8)+22*Math.sin(t*2+p.w))*m,Y=y+(1085-740*s)*m,n=Math.floor((Math.sin(t*2.6+p.w)+1)*1.999);g.save();g.globalAlpha=Math.min(1,s*9)*Math.min(1,(1-s)*4);g.translate(X,Y);g.rotate(p.r+.25*Math.sin(t*2+p.w));g.drawImage(I[1],p.c*w,n*h,w,h,-k/2,-k*h/w/2,k,k*h/w);g.restore()}}}},
 // Všeobecný pohyb z vykreslených polôh (ziv() v grafika/sceny/fm1.py, medzipolohy dopočíta plynulo.py): o.ziv = {f, n polôh, v:[x,y,š,v] výrez, r riadkov v páse, sv svetlá}; o.beh = trvanie jedného obehu v s, o.krok = polohy bez prelínania (ručičky)
 polohy(o){const A=o.ziv,K=o.krok?1:4,Z={...A,n:A.n*K},I=[obr(`fm-${Z.f}.jpg`),obr(`fm-${Z.f}-${o.krok?'p':'i'}.jpg`)],[bx,by,bw,bh]=Z.v,T=o.beh??2.4,rn=nahoda(5),P=Array.from({length:34},()=>({x:rn(),y:rn(),r:2+rn()*4,v:.03+rn()*.05,w:rn()*6})),SV=Z.sv.map(s=>bod(s[3]));
  const c=document.createElement('canvas');c.width=bw;c.height=bh;const h=c.getContext('2d'),poloz=(i,a)=>{Z.r=Math.round(I[1].naturalHeight/bh);h.globalAlpha=a;h.drawImage(I[1],(i/Z.r|0)*bw,(i%Z.r)*bh,bw,bh,0,0,bw,bh)};
  return{obr:I,posun:o.posun??0,uder:t=>t<1.2?Math.sin(Math.PI*os(t,0,1.2)):0,kresli(g,t,x,y,m){const q=((t/T)%1)*Z.n,i=Math.floor(q)%Z.n,f=o.krok?0:q-Math.floor(q);scenaObr(g,I[0],x,y,1080*m,1920*m);
   h.globalCompositeOperation='copy';poloz(i,1);h.globalCompositeOperation='source-over';if(f)poloz((i+1)%Z.n,f);g.globalAlpha=1;g.drawImage(c,x+bx*m,y+by*m,bw*m,bh*m);
   g.globalCompositeOperation='lighter';SV.forEach((s,j)=>{const[a,b,r]=Z.sv[j];ziar(g,s,x+a*m,y+b*m,r*m,.16+.12*Math.sin(t*3.4+j))});
   for(const p of P){const Y=(p.y-p.v*t+9)%1;ziar(g,SV[0]??(this.b??=bod('255,225,170')),1080*p.x+18*Math.sin(t*1.3+p.w),560+760*Y,p.r*3,.5*Math.sin(Math.PI*Y))}g.globalCompositeOperation='source-over'}}},
};
// plav = pomalé plávanie kamery tam, kde sa v scéne hýbe málo (0.03).
// Strih: zabery = [[začiatok v s, priblíženie, (stred x, y vo výreze 0 až 1)], …], priblíženie 1 = celok, inak detail na pohyblivú časť scény. Vráti [m, x, y].
const zaberZiv=(o,t,Y,zakl)=>{const L=o.zabery??zakl,i=L.findLastIndex(z=>t>=z[0]),z=L[i],kon=L[i+1]?.[0]??13,u=(t-z[0])/(kon-z[0]),V=o.ziv.v,k=z[1]*(1+(i%2?-.045:.06)*u+(i%2?.045:0))*(1+(o.plav??0)*(1-Math.cos(t*1.7)));
 if(z[1]===1){const m=k;return[m,540*(1-m),(o.posun??0)+Y*(1-m)]}
 const cx=V[0]+V[2]*(z[2]??.5),cy=V[1]+V[3]*(z[3]??.5);return[k,Math.max(1080*(1-k),Math.min(0,540-cx*k)),Y-cy*k]};
// Kvíz, v ktorom sa scéna hýbe a možnosti svietia od prvej snímky
window.SABLONY.kvizPohyb=o=>{const M=POHYB[o.pohyb](o),K=window.SABLONY.kviz(o),T0=1055;
 return{...K,pozadie:'g',cakaj:()=>Promise.all(M.obr.map(i=>i.decode())),
  html:K.html.replace(/top:(815|995|1175)px/g,(_,y)=>`height:112px;font-size:48px;border-radius:34px;background:#0b1424d9;top:${T0+(y-815)/180*128}px`).replace('top:690px','top:1026px').replace('height:26px','height:14px'),
  kresli(g,t){let m=1.08-.08*os(t,0,2.2)+.05*os(t,2.2,12),x=540*(1-m),y=840*(1-m)+(o.posun??0);if(o.ziv)[m,x,y]=zaberZiv(o,t,830,[[0,1.45],[2.5,1],[6.4,1.45],[9.6,1]]);M.kresli(g,t,x,y,m);g.globalAlpha=1;
   let z=g.createLinearGradient(0,0,0,760);z.addColorStop(0,'#030509e0');z.addColorStop(.75,'#030509a0');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,760);
   z=g.createLinearGradient(0,1000,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.1,'#03050990');z.addColorStop(1,'#030509f0');g.fillStyle=z;g.fillRect(0,1000,1080,920);K.kresli(g,t);o.moznosti.forEach((_,i)=>{if(t<2){const e=document.getElementById('o'+i);ukaz('o'+i,1);e.style.scale=1+.04*Math.max(0,Math.sin(Math.PI*os(t,.15+i*.25,.6+i*.25)))}})}}};
// Hotové číslo a pohyb hneď v prvej snímke. cislo = [číslo slovom na obrazovke, pod ním], veta = obdobie, zaver a otazka prídu v časoch casy
window.SABLONY.zaciatok=o=>{const M=POHYB[o.pohyb](o),[c1,c2]=o.casy??[6.6,9.05];
 return{dlzka:12,nahlad:.55,zdroj:o.zdroj,pozadie:'g',cakaj:()=>Promise.all(M.obr.map(i=>i.decode())),
  html:`<div id="r" style="left:64px;top:356px;word-spacing:-.32em;font:700 ${o.velkost??166}px/1 JB;letter-spacing:-.07em;color:var(--akc2);white-space:nowrap;text-shadow:0 0 40px #030509">${o.cislo[0]}</div><h2 id="a" style="top:${354+(o.velkost??166)}px;font-size:${o.velkostVety??62}px;white-space:nowrap">${pevne(o.cislo[1])}</h2>
   <h2 id="b" style="top:376px;font-size:80px">${pevne(o.zaver)}</h2><h2 id="c" style="top:376px;font-size:80px">${pevne(o.otazka)}</h2><div id="p" style="left:72px;top:1378px;font-size:44px;font-weight:700;text-shadow:0 0 20px #030509,0 0 20px #030509">${pevne(o.veta)}</div>`,
  kresli(g,t){const u=M.uder(t),m=1.08-.08*os(t,0,2.2)+.05*os(t,2.2,12)+.018*u,x=540*(1-m),y=(o.posun??M.posun??0)+450*(1-m);g.globalAlpha=1;M.kresli(g,t,x,y,m);g.globalAlpha=1;g.globalCompositeOperation='source-over';
   let z=g.createLinearGradient(0,0,0,680);z.addColorStop(0,'#030509d0');z.addColorStop(.8,'#03050999');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,680);
   z=g.createLinearGradient(0,1290,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.17,'#030509e0');z.addColorStop(1,'#030509f0');g.fillStyle=z;g.fillRect(0,1290,1080,630);
   const v=1-os(t,c1-.3,c1),r=document.getElementById('r');r.style.opacity=document.getElementById('a').style.opacity=v;r.style.transformOrigin='0 50%';r.style.scale=1+(t<2.4?.035*u:0);
   ukaz('b',cast(t,c1,c2));ukaz('c',os(t,c2,c2+.35));ukaz('p',os(t,2.3,2.7)*v)}}};
// Scéna v pohybe a nadpis od prvej snímky (bez stmavenia). cislo sa ukáže v čase kedy, popisy body = [[text, x, y, farba, [x, y] vodiacej čiary]] jeden po druhom od kedyBody, veta v čase kedyVeta, zaver v čase kon
window.SABLONY.ziva=o=>{const M=POHYB.polohy(o),body=o.body??[],kon=o.kon??8.2,k0=o.kedy??1.6,kb=o.kedyBody??2.7,kr=o.krokBody??.55,kv=o.kedyVeta??kb+body.length*kr+.3;
 return{dlzka:o.dlzka??12,nahlad:7.5,zdroj:o.zdroj,pozadie:'g',cakaj:()=>Promise.all(M.obr.map(i=>i.decode())),
  html:hlava(o)+(o.cislo==null?'':`<div id="r" style="left:66px;top:${o.cy??600}px;font:700 ${o.velkost??160}px/1 JB;letter-spacing:-.06em;word-spacing:-.35em;color:var(--akc);white-space:nowrap;text-shadow:0 0 40px #030509">${o.cislo}</div>`)+`<div id="p" style="left:${o.vx??72}px;top:${o.vy??1306}px;width:${1008-(o.vx??72)}px;font-size:${o.velkostVety??44}px;line-height:1.18;font-weight:700;text-shadow:0 0 20px #030509,0 0 20px #030509">${pevne(o.veta)}</div>`
   +body.map(([t,,,f],i)=>`<div id="b${i}" class="p b" style="translate:0 0;font-size:${o.velkostBodov??32}px;line-height:1.12;text-align:center;color:${f??'#fff'};--f:${f??'#ffffff'}77">${t}</div>`).join(''),
  kresli(g,t){const[m,x,y]=zaberZiv(o,t,930,[[0,1.4],[2.4,1],[o.kon??8.2,1.4]]);M.kresli(g,t,x,y,m);g.globalAlpha=1;
   let z=g.createLinearGradient(0,0,0,780);z.addColorStop(0,'#030509a0');z.addColorStop(.6,'#03050980');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,780);
   z=g.createLinearGradient(0,1230,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.2,'#030509c8');z.addColorStop(1,'#030509f0');g.fillStyle=z;g.fillRect(0,1230,1080,690);
   body.forEach((b,i)=>{const e=document.getElementById('b'+i),v=os(t,kb+i*kr,kb+i*kr+.35)*(t<kon?1:0),X=x+b[1]*m,Y=y+b[2]*m,K=b[4];e.style.left=X+'px';e.style.top=Y+'px';e.style.opacity=v;e.style.scale=.75+.25*v+.06*Math.sin(Math.PI*v);if(K&&v){g.globalAlpha=v*.8;g.strokeStyle=b[3]??'#fff';g.lineWidth=3;g.beginPath();g.moveTo(x+K[0]*m,y+K[1]*m);g.lineTo(X,Y);g.stroke();g.globalAlpha=1}});
   if(o.cislo!=null){ukaz('r',os(t,k0,k0+.35));const e=document.getElementById('r');e.style.transformOrigin='0 50%';e.style.scale=1+.08*Math.sin(Math.PI*os(t,k0,k0+.7))}
   ukaz('p',os(t,kv,kv+.45));strih(t,kon)}}};
// Kvíz nad animovaným filmom zo scény (grafika/sceny/pohyb-kvizy.py): háčik dvoma až tromi slovami, otázka s možnosťami, odpoveď v strihu a jedna veta
window.SABLONY.kvizFilm=o=>{const[z1,z2,z3]=o.zabery??[2.4,6.8,9.8],kon=o.film.n/30;let im,pred;
 const zn=()=>document.querySelectorAll('.zd');
 return{dlzka:kon,nahlad:.9,zdroj:o.zdroj,pozadie:'g',cakaj:async t=>{const c=`file://${o.film.dir}/${String(Math.min(o.film.n-1,Math.round((t??0)*30))).padStart(3,'0')}.jpg`;if(c!==pred){pred=c;im=new Image;im.src=c;await im.decode()}},
  html:`<style>#web{bottom:440px}h1,h2{text-shadow:0 0 30px #030509,0 0 12px #030509}</style><h1 id="n" style="top:372px;font-size:${o.velkostHaku??128}px;line-height:1.02;transform-origin:0 50%">${pevne(o.hak)}</h1><h2 id="q" style="top:372px;font-size:${o.velkostNadpisu??74}px">${pevne(o.nadpis)}</h2><h2 id="s" style="top:372px;font-size:${o.velkostOdpovede??120}px;line-height:1.02;color:var(--akc);transform-origin:0 50%">${pevne(o.odpoved)}</h2><h2 id="z" style="top:372px;font-size:70px">${pevne(o.vysvetlenie)}</h2>`
   +o.moznosti.map((m,i)=>`<div id="o${i}" class="k o" style="height:118px;font-size:52px;border-radius:36px;background:#0b1424e0;top:${1120+i*136}px"><em>${'ABC'[i]}</em>${m}</div>`).join('')+`<div id="r" style="left:72px;top:1088px;width:936px;height:14px;border-radius:13px;background:#ffffff2b;overflow:hidden"><i id="cas" style="display:block;height:100%;border-radius:13px;background:var(--akc)"></i></div>`,
  kresli(g,t){g.imageSmoothingQuality='high';g.drawImage(im,0,0,1080,1920);let z=g.createLinearGradient(0,0,0,760);z.addColorStop(0,'#030509d0');z.addColorStop(.6,'#03050980');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,760);
   z=g.createLinearGradient(0,1080,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.35,'#030509a0');z.addColorStop(1,'#030509e0');g.fillStyle=z;g.globalAlpha=.35+.65*Math.max(os(t,z1,z1+.2)*(1-os(t,z2,z2+.2)),os(t,z3,z3+.3));g.fillRect(0,1080,1080,840);g.globalAlpha=1;
   const e=i=>document.getElementById(i),v=(a,b)=>os(t,a,a+.25)*(1-os(t,b-.2,b));
   ukaz('n',1-os(t,z1-.2,z1));e('n').style.scale=1+.05*Math.exp(-t*3)*Math.cos(t*9);ukaz('q',v(z1,z2));ukaz('s',v(z2+.35,z3));e('s').style.scale=1+.14*Math.exp(-Math.max(0,t-z2-.35)*4)*Math.cos(Math.max(0,t-z2-.35)*11);ukaz('z',os(t,z3,z3+.3));
   o.moznosti.forEach((_,i)=>{const a=z1+.15+i*.22;ukaz('o'+i,v(a,z2));e('o'+i).style.scale=1+.03*Math.max(0,Math.sin(Math.PI*os(t,a,a+.5)))});
   e('cas').style.width=`${100*(1-Math.max(0,Math.min(1,(t-z1-.7)/(z2-z1-.9))))}%`;ukaz('r',v(z1+.5,z2));e('web').style.opacity=os(t,z3,z3+.3);zn().forEach(x=>x.style.opacity=os(t,z3,z3+.3))}}};
let R,PL;
window.priprav=async(kluc,D)=>{await Promise.all(['700 20px SG','500 20px SG','700 20px JB','500 20px JB'].map(f=>document.fonts.load(f,'ľščťžý0')));
  R=D.obraz?window.SABLONY[D.obraz.typ](D.obraz,D):window.REELS[kluc](D);await R.cakaj?.();const web=kluc.split('/')[0],Z=ZNACKY[web];
  document.body.innerHTML=`<div class="s ${R.pozadie} pr ${web}">${R.html}${window.znacka(Z)}<div class="zd">${R.zdroj}</div><div class="sip" id="web">${Z.web}</div></div>`;PL=platno(1920);
  return{dlzka:R.dlzka,nahlad:R.nahlad}};
window.snimka=async t=>{if(R.cakaj)await R.cakaj(t);PL.globalAlpha=1;PL.globalCompositeOperation='source-over';PL.clearRect(0,0,1080,1920);R.kresli(PL,t);
  const e=document.getElementById('web'),k=os(t,R.dlzka-3.2,R.dlzka-2.6);e.style.scale=1+.12*k;e.style.transformOrigin='left center'; // na konci sa adresa webu zvýrazní
  return[...document.querySelectorAll('.s>*:not(canvas)')].filter(e=>getComputedStyle(e).opacity>.5).map(e=>e.getBoundingClientRect()).filter(r=>r.left<0||r.right>1082||r.bottom>1610).length};
