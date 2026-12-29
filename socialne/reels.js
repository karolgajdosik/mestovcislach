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
    text('r',D.roky[Math.round(q)]);text('p1',fmt(a));text('u1',fmt(b));const k=os(t,9.6,10.2);ukaz('n',os(t,0,.5)*(1-k));ukaz('r',os(t,.8,1.3));ukaz('p',os(t,1.2,1.7));ukaz('u',os(t,1.2,1.7));ukaz('z',k)}}},
 // Okruh okolo lekární sa rozširuje a obce sa postupne rozsvecujú
 'doplatky/cesta-do-lekarne':D=>{
  const OY=790,map=podklad(D,OY),zel=bod('61,245,176'),or=bod('255,150,50'),obce=D.obce.map(o=>({km:o.km,b:poloha(o,OY)})),max=Math.max(...obce.map(o=>o.km)),naj=D.obce.find(o=>o.km===max),nad=obce.filter(o=>o.km>5).length;
  return{dlzka:13,nahlad:6,zdroj:`Zdroj: e-VÚC, ${D.lekarneDen}, vzdušná vzdialenosť`,pozadie:'b',
   html:`<h1 id="n">Ako ďaleko je to do\u00a0lekárne?</h1><div id="r" style="left:66px;top:600px;font:700 160px JB;letter-spacing:-9px;color:var(--akc)"></div>
    <div id="p" style="left:72px;top:1300px;width:930px;font-size:44px;font-weight:700"><b style="font:700 84px JB;letter-spacing:-5px;margin-right:22px" id="p1"></b>obcí má lekáreň bližšie</div>
    <h2 id="z" style="top:380px;font-size:72px">${fmt(nad)} obcí to má ďalej ako 5\u00a0km. Najviac ${naj.n}, ${fmt(max,1)}\u00a0km. A čo ty?</h2>`,
   kresli(g,t){const km=t<5?5*os(t,1.4,4.6):5+(max-5)*(os(t,6,9.2)-os(t,9.6,10.6));g.drawImage(map,0,0);g.globalCompositeOperation='lighter';let a=0;
    for(const o of obce){const v=Math.max(0,Math.min(1,(km-o.km)*2+.5));if(o.km<=km)a++;if(t>1.2&&v>0)ziar(g,zel,...o.b,11,.55*v);if(v<1)ziar(g,or,...o.b,10+Math.min(12,o.km),(.14+Math.min(.5,o.km/22))*(1-v)*os(t,.4,1.2))}
    text('r',`${fmt(km,1)} km`);text('p1',`${fmt(Math.round(100*a/obce.length))} %`);const k=os(t,9.6,10.2);ukaz('n',os(t,0,.5)*(1-k));ukaz('r',os(t,.8,1.3));ukaz('p',os(t,1.2,1.7));ukaz('z',k)}}},
 // Sála so 150 kreslami, zapĺňa sa podľa potrebného počtu hlasov. Jedna farba, žiadne strany.
 'fakticka/kolko-hlasov-treba':()=>{
  const rady=[[190,17],[262,23],[334,28],[406,36],[478,46]],K=[];rady.forEach(([r,p])=>{for(let i=0;i<p;i++){const u=Math.PI*(1-i/(p-1));K.push([540+r*Math.cos(u),1290-r*Math.sin(u),u])}});K.sort((a,b)=>b[2]-a[2]);
  const kroky=[[39,'Bežný zákon','Najmenej toľko hlasov, keď je prítomných 76 poslancov.'],[76,'Zákon, ktorý vrátil prezident','Nadpolovičná väčšina všetkých poslancov.'],[90,'Zmena ústavy','Tri pätiny všetkých poslancov.']],Z=[2.4,5.6,8.8,12];
  const svetlo=bod('138,180,255');
  return{dlzka:15.5,nahlad:11.2,zdroj:'Zdroj: Ústava SR, čl. 84',pozadie:'a',
   html:`<h1 id="n">Koľko hlasov treba v\u00a0parlamente?</h1><div id="r" style="left:0;width:1080px;top:1165px;text-align:center;font:700 170px JB;letter-spacing:-10px"></div>`+kroky.map((k,i)=>`<div id="k${i}" style="left:72px;top:380px;width:936px"><strong style="display:block;font-size:80px;line-height:1.05;letter-spacing:-2px">${k[1]}</strong><div style="font-size:46px;line-height:1.25;margin-top:22px;opacity:.9">${k[2]}</div></div>`).join('')+`<h2 id="z" style="top:380px;font-size:72px">Ako hlasoval váš poslanec? Nájdete to na našom webe.</h2>`,
   kresli(g,t){let pocet=0;kroky.forEach((k,i)=>{pocet+=(k[0]-(kroky[i-1]?.[0]??0))*os(t,Z[i],Z[i]+1.5);ukaz('k'+i,os(t,Z[i]-.1,Z[i]+.4)*(1-os(t,Z[i+1]-.6,Z[i+1]-.15)))});
    K.forEach(([x,y],i)=>{const v=Math.max(0,Math.min(1,pocet-i)),a=os(t,.2+i/300,.6+i/300);g.globalAlpha=a;if(v>0)ziar(g,svetlo,x,y,34,.5*v*a);g.globalAlpha=a;g.fillStyle=v>.5?'#a9c8ff':'#33415f';g.beginPath();g.arc(x,y,13+v*2,0,7);g.fill()});
    text('r',fmt(Math.round(pocet)));ukaz('r',os(t,2.2,2.6));ukaz('n',os(t,0,.5)*(1-os(t,1.95,2.25)));ukaz('z',os(t,Z[3],Z[3]+.5))}}},
};
// Všeobecné šablóny pre denné videá. Dostanú hotové údaje z temy-reels.mjs (pole obraz), nič nepočítajú.
// Každá má pozadie, nadpis a záverečnú vetu; spodných 340 px a horných 260 px prekrýva rozhranie siete.
const pevne=s=>s.replace(/(^|[\s\u00a0])([ksvzouaiKSVZOUAI]) /g,'$1$2\u00a0').replace(/ (€|%|km\b)/g,'\u00a0$1');
// Obrázok scény; keď ho posun odsunie od okraja, medzeru vyplní krajný riadok
const scenaObr=(g,i,x,y,w,h)=>{g.drawImage(i,x,y,w,h);const W=i.naturalWidth,H=i.naturalHeight;if(y>0)g.drawImage(i,0,0,W,2,x,0,w,y+1);if(y+h<1920)g.drawImage(i,0,H-2,W,2,x,y+h-1,w,1921-y-h)};
const hlava=o=>`<h1 id="n" style="font-size:${o.velkostNadpisu??88}px">${pevne(o.nadpis)}</h1><h2 id="z" style="top:380px;font-size:64px">${pevne(o.zaver)}</h2>`;
const strih=(t,k)=>{const v=os(t,k,k+.6);ukaz('n',os(t,0,.5)*(1-os(t,k-.35,k)));ukaz('z',v)};
const hodnota=(v,o)=>`${o.znak??''}${fmt(v,o.miesta??0)}${o.jednotka?'\u00a0'+o.jednotka:''}`;
window.SABLONY={
 // Rebríček od posledného po prvého, pruhy rastú podľa hodnoty
 rebricek:o=>{
  const n=o.riadky.length,max=Math.max(...o.riadky.map(r=>r[2])),kedy=i=>1.7+(n-1-i)*1.25,kon=kedy(0)+2.4;
  return{dlzka:kon+3.4,nahlad:kon-.3,zdroj:o.zdroj,pozadie:o.pozadie??'a',
   html:hlava(o)+o.riadky.map((r,i)=>`<div id="r${i}" class="rr" style="top:${652+i*156}px"><div id="v${i}" class="rv"></div><em>${o.bezPoradia?'':i+1}</em><div><strong>${r[0]}</strong><small>${r[1]}</small></div><b id="h${i}"></b></div>`).join(''),
   kresli(g,t){o.riadky.forEach((r,i)=>{const k=kedy(i),v=os(t,k,k+.4),h=os(t,k+.1,k+1);ukaz('r'+i,v);document.getElementById('v'+i).style.width=`${h*(12+88*r[2]/max)}%`;text('h'+i,hodnota(r[2],o))});strih(t,kon)}}},
 // posun = o koľko px posunúť obrázok scény nižšie (záporné vyššie), platí aj pre kviz3d
 // Číslo nad 3D scénou: zhasnutá scéna sa zľava doprava rozsvieti a kamera sa pomaly blíži. scena = [zhasnutá, rozsvietená, (záverečná)]
 // cislo = konečná hodnota, alebo rada {popisy, hodnoty} = počítadlo v čase; viac = [{nazov, v, farba}] vypíše pod popisom roka viac hodnôt; vy = výška vety, vx = ľavý okraj vety (veta vedľa čísla); body = [[text, x, y, farba, [x, y] bodu pre vodiacu čiaru]] sú popisy, ktoré sa ukážu, keď k nim dôjde svetlo
 scena:o=>{
  const[a,b,c]=o.scena.map(f=>{const i=new Image;i.src=`grafika/${f}.jpg`;return i}),body=o.body??[],kon=o.kon??8.2;
  return{dlzka:o.dlzka??12,nahlad:7.5,zdroj:o.zdroj,pozadie:'g',cakaj:()=>Promise.all([a,b,c].filter(Boolean).map(i=>i.decode())),
   html:hlava(o)+`<div id="r" style="left:66px;top:640px;font:700 ${o.velkost??170}px/1 JB;letter-spacing:-.06em;word-spacing:-.35em;color:var(--akc);white-space:nowrap;text-shadow:0 0 40px #030509"></div><div id="p" style="left:${o.vx??72}px;top:${o.vy??1310}px;width:${1008-(o.vx??72)}px;font-size:42px;line-height:1.18;font-weight:700;text-shadow:0 0 20px #030509,0 0 20px #030509">${o.viac?o.viac.map((x,i)=>`<span style="position:static;color:${x.farba};margin-right:44px">${x.nazov} <b id="q${i}" style="position:static;font:700 1.15em JB;letter-spacing:-.05em"></b></span>`).join(''):pevne(o.veta)}</div>`
    +body.map(([t,,,f],i)=>`<div id="b${i}" class="p b" style="translate:0 0;font-size:30px;line-height:1.15;text-align:center;color:${f??'#fff'};--f:${f??'#ffffff'}77">${t}</div>`).join(''),
   kresli(g,t){const m=1+.07*t/12,x=1080*(1-m)/2,y=1920*(1-m)/2+(o.posun??0),k=o.naraz?2.4:o.rada?6.6:5.2,u=(t-1.4)/(k-1.4),q=o.rada?Math.max(0,Math.min(1,u)):os(t,1.4,k),z3=c?os(t,kon,kon+.8):0;scenaObr(g,a,x,y,1080*m,1920*m);
    if(o.naraz){g.globalAlpha=q;scenaObr(g,b,x,y,1080*m,1920*m)}else if(q>0){g.save();g.beginPath();g.rect(0,0,1080*q,1920);g.clip();scenaObr(g,b,x,y,1080*m,1920*m);g.restore()}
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
 kviz3d:o=>{const[a,b]=o.scena.map(f=>{const i=new Image;i.src=`grafika/${f}.jpg`;return i}),K=window.SABLONY.kviz(o),T0=1055;
  return{...K,pozadie:'g',cakaj:()=>Promise.all([a.decode(),b.decode()]),
   html:K.html.replace(/top:(815|995|1175)px/g,(_,y)=>`height:112px;font-size:48px;border-radius:34px;background:#0b1424d9;top:${T0+(y-815)/180*128}px`).replace('top:690px','top:1026px').replace('height:26px','height:14px'),
   kresli(g,t){const m=1+.06*t/12,x=1080*(1-m)/2,y=840*(1-m)+(o.posun??0),q=os(t,6.4,7);scenaObr(g,a,x,y,1080*m,1920*m);if(q){g.globalAlpha=q;scenaObr(g,b,x,y,1080*m,1920*m);g.globalAlpha=1}
    let z=g.createLinearGradient(0,0,0,700);z.addColorStop(0,'#030509f0');z.addColorStop(.7,'#030509a0');z.addColorStop(1,'#03050900');g.fillStyle=z;g.fillRect(0,0,1080,700);
    z=g.createLinearGradient(0,1000,0,1920);z.addColorStop(0,'#03050900');z.addColorStop(.1,'#030509b0');g.fillStyle=z;g.fillRect(0,1000,1080,920);K.kresli(g,t)}}},
 // Otázka, tri možnosti, odpočet a odpoveď
 kviz:o=>({dlzka:12.5,nahlad:2.6,zdroj:o.zdroj,pozadie:o.pozadie??'a',
   html:`<h1 id="n" style="font-size:${o.velkostNadpisu??88}px">${pevne(o.nadpis)}</h1><h2 id="z" style="top:380px;font-size:60px">${pevne(o.vysvetlenie)}</h2>`+o.moznosti.map((m,i)=>`<div id="o${i}" class="k o" style="top:${815+i*180}px"><em>${'ABC'[i]}</em>${m}</div>`).join('')+`<div id="r" style="left:72px;top:690px;width:936px;height:26px;border-radius:13px;background:#ffffff2b;overflow:hidden"><i id="cas" style="display:block;height:100%;border-radius:13px;background:var(--akc)"></i></div>`,
   kresli(g,t){o.moznosti.forEach((m,i)=>{const e=document.getElementById('o'+i),k=os(t,6.4,6.8),dobra=i===o.spravna;ukaz('o'+i,os(t,.7+i*.25,1.1+i*.25)*(dobra?1:1-.72*k));e.style.background=dobra&&t>6.4?'var(--akc)':'';e.style.color=dobra&&t>6.4?'#06101c':'';e.firstChild.style.color=dobra&&t>6.4?'#06101c':'';e.style.scale=dobra?1+.05*Math.sin(Math.PI*os(t,6.4,7)):1});
    document.getElementById('cas').style.width=`${100*(1-Math.max(0,Math.min(1,(t-2)/4.4)))}%`;ukaz('r',os(t,1.6,2)*(1-os(t,6.3,6.6)));ukaz('n',os(t,0,.5)*(1-os(t,6.6,7)));ukaz('z',os(t,7,7.6))}}),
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
let R,PL;
window.priprav=async(kluc,D)=>{await Promise.all(['700 20px SG','500 20px SG','700 20px JB','500 20px JB'].map(f=>document.fonts.load(f,'ľščťžý0')));
  R=D.obraz?window.SABLONY[D.obraz.typ](D.obraz,D):window.REELS[kluc](D);await R.cakaj?.();const web=kluc.split('/')[0],Z=ZNACKY[web];
  document.body.innerHTML=`<div class="s ${R.pozadie} pr ${web}">${R.html}${window.znacka(Z)}<div class="zd">${R.zdroj}</div><div class="sip" id="web">${Z.web}</div></div>`;PL=platno(1920);
  return{dlzka:R.dlzka,nahlad:R.nahlad}};
window.snimka=async t=>{if(R.cakaj)await R.cakaj(t);PL.globalAlpha=1;PL.globalCompositeOperation='source-over';PL.clearRect(0,0,1080,1920);R.kresli(PL,t);
  const e=document.getElementById('web'),k=os(t,R.dlzka-3.2,R.dlzka-2.6);e.style.scale=1+.12*k;e.style.transformOrigin='left center'; // na konci sa adresa webu zvýrazní
  return[...document.querySelectorAll('.s>*:not(canvas)')].filter(e=>getComputedStyle(e).opacity>.5).map(e=>e.getBoundingClientRect()).filter(r=>r.left<0||r.right>1082||r.bottom>1610).length};
