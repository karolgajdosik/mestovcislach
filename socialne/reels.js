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
let R,PL;
window.priprav=async(kluc,D)=>{await Promise.all(['700 20px SG','500 20px SG','700 20px JB','500 20px JB'].map(f=>document.fonts.load(f,'ľščťžý0')));
  R=window.REELS[kluc](D);const web=kluc.split('/')[0],Z=ZNACKY[web];
  document.body.innerHTML=`<div class="s ${R.pozadie} pr ${web}">${R.html}<div class="zn">${Z.logo}<span>${Z.nazov}</span></div><div class="zd">${R.zdroj}</div><div class="sip">${Z.web}</div></div>`;PL=platno(1920);
  return{dlzka:R.dlzka,nahlad:R.nahlad}};
window.snimka=t=>{PL.globalAlpha=1;PL.globalCompositeOperation='source-over';PL.clearRect(0,0,1080,1920);R.kresli(PL,t);
  return[...document.querySelectorAll('.s>*:not(canvas)')].filter(e=>getComputedStyle(e).opacity>.5).map(e=>e.getBoundingClientRect()).filter(r=>r.left<0||r.right>1082||r.bottom>1610).length};
