import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,maskot,poza,izba,svet,chodnik,strom,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{urna,sala,obcan,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 181/2014 Z. z., § 3 a 19',k0=t=>Math.max(.001,t),ZL=()=>lesk(0xf0bf45);
const plocha=(g,w,h,pw,ph,x,y,z,f)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;const q=c.getContext('2d');f?.(q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return fn=>{q.clearRect(0,0,pw,ph);fn(q);t.needsUpdate=true}};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const chod=(p,t,ide)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.6*Math.sin(t*10+i*PI):0);
const minca=(g,x,y,z,r=.13)=>{const m=new T.Group();kus(m,va(r,r,r*.36,24),ZL(),0,0,0);kus(m,new T.TorusGeometry(r*.68,r*.07,8,24),lesk(0xc48e1f),0,r*.19,0,PI/2);m.position.set(x,y,z);g.add(m);return m};
// ---------- A: strop a balón ----------
const A=izba({bg:['#1c2a66','#4a5ab8','#a0b4f0'],kon:0xffd0a0,R0:7,si:2.4,am:.5}),kA=kam();kus(A,va(3.4,3.4,.08,64),mat(0x34489a,{roughness:.8}),0,-.04,0).castShadow=false;kus(A,new T.TorusGeometry(3.2,.035,8,90),ZL(),0,.01,0,PI/2);
for(const s of[-1,1]){kus(A,va(.16,.19,2.5,24),mat(0xf4ede0),s*1.85,1.25,-.55);kus(A,kv(.5,.16,.5,.03),ZL(),s*1.85,.08,-.55)}
const strop=new T.Group();kus(strop,kv(4.3,.56,.7,.06),lesk(0xd8352f));for(let i=-10;i<=10;i++)kus(strop,kv(.11,.09,.72,.02),lesk(i%2?0xffd23e:0x20283a),i*.2,-.29,0);napis(strop,'3 000 000 €',0,.02,.36,2.9,{v:100,pomer:5.6});strop.position.set(0,2.74,-.4);A.add(strop);
const balon=new T.Group(),telo=kus(balon,gu(.62,40),new T.MeshPhysicalMaterial({color:0x2fae8a,roughness:.25,clearcoat:.8}),0,0,0,0,0,0,[1,1.08,1]);kus(balon,new T.ConeGeometry(.09,.14,12),mat(0x1f7a60),0,-.7,0);napis(balon,'€',0,0,.64,.62,{v:300,pomer:1.6});const snura=kus(balon,va(.008,.008,1,6),mat(0xffffff),0,-1.2,0);A.add(balon);
const kopaA=[];for(let i=0;i<60;i++){const v=Math.floor(i/15),a=i*2.4,q=(.52-.11*v)*Math.sqrt(R(i+3));kopaA.push(minca(A,.75+Math.cos(a)*q,.05+v*.085+.03*R(i),.55+Math.sin(a)*q))}
const lieta=[...Array(10)].map(()=>minca(A,0,0,0,.09));
const uA=urna();A.add(uA.g);
// ---------- B: ulica s reklamou ----------
const B=svet({R0:9,n:['#2b7ad0','#9ad4f4','#ffe6b8'],hm:0xd8e8f0,si:2.8,sl:[-6,10,8]}),kB=kam();chodnik(B,.9,6);
for(let i=0;i<9;i++){const h=1.8+1.6*R(i+5),x=(i-4)*1.5;kus(B,kv(1.4,h,1,.04),mat([0xf4a259,0x8ecae6,0xf2cc8f,0x81b29a,0xd4a5c9][i%5],{roughness:.9}),x,h/2,-6);for(let r=0;r<Math.floor(h/.55)-1;r++)for(const s of[-.3,.3])kus(B,kv(.26,.3,.03,.01),sv(0x6a8ac8),x+s,.6+r*.55,-5.48)}
const volte=(g,w,h,f,bg,x,y,z,ry=0)=>{const p=new T.Group();p.position.set(x,y,z);p.rotation.y=ry;kus(p,kv(w+.12,h+.12,.08,.03),mat(0xffffff));plocha(p,w,h,Math.round(w*300),Math.round(h*300),0,0,.046,q=>{const W=w*300,H=h*300;obd(q,0,0,W,H,0,bg);q.fillStyle='#ffffff30';for(let i=0;i<9;i++){q.beginPath();q.moveTo(W/2,H*.4);q.arc(W/2,H*.4,W,i*.7,i*.7+.3);q.fill()}pis(q,'VOĽTE',W/2,H*.5,W*.26,f);for(let i=0;i<2;i++)obd(q,W*(.2+i*.08),H*(.72+i*.09),W*(.6-i*.16),H*.04,4,f)});g.add(p);return p};
const bil=[volte(B,1.7,1.05,'#ffffff','#6a3fb8',-.95,2.45,-1.6,.18),volte(B,1.35,.9,'#1c2c55','#ffd23e',1,2.68,-1.1,-.22)];
for(const[x,y,z]of[[-1.35,1,-1.6],[-.55,1,-1.6],[1,1.12,-1.1]])kus(B,va(.06,.06,y*2,10),lesk(0x39456a),x,y,z-.12);
const stlp=new T.Group();kus(stlp,va(.42,.42,1.6,40),mat(0x2f9f98),0,.95,0);kus(stlp,va(.5,.5,.14,40),mat(0x1f4a55),0,.12,0);kus(stlp,new T.ConeGeometry(.56,.34,40),mat(0x1f4a55),0,1.92,0);kus(stlp,gu(.09),ZL(),0,2.15,0);for(let i=0;i<4;i++){const a=i*PI/2;volte(stlp,.46,.68,'#ffffff',['#e8433f','#2f78e0','#1fa58f','#ff7a45'][i],Math.sin(a)*.43,1,Math.cos(a)*.43,a)}stlp.position.set(1.4,0,.2);B.add(stlp);
const cenovky=[[-.2,2.95,-1.3],[1.55,3.25,-.8],[1.75,1.5,.75]].map(p=>{const g=new T.Group();kus(g,va(.25,.25,.08,32),lesk(0xffd23e),0,0,0,PI/2);napis(g,'€',0,0,.05,.5,{v:280,f:'#1c2c55',pomer:1.6});g.position.set(...p);B.add(g);return g});
const uB=urna();B.add(uB.g);
// ---------- C: priehľadný účet ----------
const C=izba({bg:['#0d3a5a','#1f7a9f','#80c8e0'],kon:0xffe0a0,R0:7,si:2.3,am:.6}),kC=kam();kus(C,va(3.4,3.4,.08,64),mat(0x2a6a8a,{roughness:.8}),0,-.04,0).castShadow=false;kus(C,new T.TorusGeometry(3.2,.035,8,90),ZL(),0,.01,0,PI/2);
const ucet=new T.Group();ucet.position.set(0,0,-.4);C.add(ucet);kus(ucet,kv(2.1,.5,1.1,.08),lesk(0x1c2c55),0,.3,0);kus(ucet,kv(2.14,.12,1.14,.04),ZL(),0,2.05,0);
const sklo=kus(ucet,kv(2,1.45,1,.08),new T.MeshPhysicalMaterial({color:0xcfefff,roughness:.05,transparent:true,opacity:.2,depthWrite:false}),0,1.28,0);sklo.castShadow=false;for(const x of[-.99,.99])for(const z of[-.49,.49])kus(ucet,va(.03,.03,1.46,10),lesk(0xffffff),x,1.28,z);
for(let i=0;i<46;i++){const st=i%6,v=Math.floor(i/6);minca(ucet,-.75+st*.3+.04*R(i),.6+v*.07,(R(i+9)-.5)*.6,.14)}
const padaju=[...Array(6)].map(()=>minca(ucet,0,0,0,.13));
napis(ucet,'OSOBITNÝ ÚČET',0,.3,.56,1.9,{v:92,f:'#ffd76a',pomer:6.4});
const lupa=()=>{const g=new T.Group();kus(g,new T.TorusGeometry(.23,.04,12,40),ZL());kus(g,new T.CircleGeometry(.22,32),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.35,depthWrite:false}),0,0,0).castShadow=false;kus(g,ka(.04,.28),mat(TD),-.23,-.27,0,0,0,-.72);return g};
const lC=[1,4].map(i=>obcan(i)),lu=lC.map((p,i)=>{p.g.position.set(i?1.35:-1.35,.02,.5);p.g.scale.setScalar(.85);p.g.rotation.y=i?-.75:.75;C.add(p.g);const l=lupa();C.add(l);return l});
const uC=urna();C.add(uC.g);
// ---------- D: 180 dní ----------
const D=svet({R0:9,n:['#141c58','#4a4a9e','#ff9a6a'],hm:0x8a6a9a,si:2.6,sl:[-5,8,8]}),kD=kam();chodnik(D,1,5);for(const[x,i]of[[-3.6,1],[3.7,0]])strom(D,x,-3,1.1,i);lampa(D,-2.4,-1.7);lampa(D,2.4,-1.7,PI);
const kal=new T.Group();kus(kal,kv(3.1,2.35,.12,.07),lesk(0x1a2450));const kalF=plocha(kal,2.96,2.21,1184,884,0,0,.066);kal.position.set(0,2.1,-1);D.add(kal);for(const x of[-1.1,1.1])kus(D,va(.07,.07,1,12),lesk(0x39456a),x,.5,-1.1);
const uD=urna();D.add(uD.g);
// ---------- E: prekročený strop a pokuta ----------
const E=izba({bg:['#2a0e1c','#6a2236','#b05a50'],kon:0xffc890,R0:7,si:2.4,am:.5,hem:[0xfff1dc,0x4a2a30]}),kE=kam();kus(E,va(3.4,3.4,.08,64),mat(0x5a2436,{roughness:.8}),0,-.04,0).castShadow=false;kus(E,new T.TorusGeometry(3.2,.035,8,90),ZL(),0,.01,0,PI/2);
for(let i=-5;i<=5;i++)kus(E,kv(.34,6,.12,.03),mat(i%2?0x6a2a3a:0x7a3444),i*.85,3,-2.4);
for(let i=0;i<12;i++)minca(E,-.85,.08+i*.125,0,.36);
const cara=new T.Group();for(let i=0;i<6;i++)kus(cara,kv(.16,.06,.06,.015),sv(0xffffff),-.62+i*.21,0,0);napis(cara,'STROP',.8,0,0,.55,{v:150,f:'#1c2250',bg:'#ffffff',pomer:2.8});cara.position.set(-.85,1.53,.42);E.add(cara);
const blok=()=>{const g=new T.Group();kus(g,va(.36,.36,.48,32),lesk(0xe8433f));for(const y of[-.12,0,.12])kus(g,new T.TorusGeometry(.362,.012,8,40),mat(0x9a1f24),0,y,0,PI/2);kus(g,va(.25,.25,.02,32),ZL(),0,.245,0);return g};
const nav=blok();E.add(nav);const pok=[blok(),blok()];pok.forEach(p=>E.add(p));
const vaha=new T.Group();kus(vaha,kv(1,.4,.9,.06),lesk(0x1c2c55),0,.2,0);napis(vaha,'POKUTA',0,.2,.46,.85,{v:120,f:'#ffd76a',pomer:3.4});vaha.position.set(.85,0,0);E.add(vaha);
const stitok=(s,bg,f,w)=>{const g=new T.Group();napis(g,s,0,0,0,w,{v:130,f,bg,pomer:3.2});E.add(g);return g},sN=stitok('navyše','#ffd76a','#1c2250',.8),s2=stitok('2 ×','#ffffff','#c8102e',.66);
const uE=urna();E.add(uE.g);
// ---------- F: záver ----------
const F=sala(.05),kF=kam(),mF=maskot(),uF=urna();F.s.add(mF.g,uF.g);
film('fakticka',[
{kres:(t,d)=>{const h=os(t,0,2.6),naraz=t-2.6,odr=naraz>0?Math.exp(-naraz*3)*Math.sin(naraz*11):0,y=mix(1.3,1.78,h)-.16*Math.abs(odr)+.02*Math.sin(t*3);balon.position.set(.75,y,.55);balon.scale.set(.9*(1+.14*odr),.9*(1-.14*odr),.9);balon.rotation.z=.07*Math.sin(t*2.2);snura.scale.y=Math.max(.1,y-1.02);snura.position.y=-.73-snura.scale.y/2;
 strop.position.y=2.74+.05*odr;lieta.forEach((m,i)=>{const u=((t*.8+i*.1)%1);m.position.set(.75+(R(i)-.5)*.9,mix(1.9,.3,u),.75+(R(i+4)-.5)*.4);m.rotation.set(t*5+i,0,t*3);m.visible=i<6&&t<2.6});
 uA.z(t,false);uA.g.position.set(-.8,.02+.05*Math.abs(Math.sin(t*4)),.85);uA.g.scale.setScalar(.9);uA.g.rotation.y=.28+.1*Math.sin(t*1.5);uA.te.rotation.x=-.1*os(t,.5,1.5);poza(uA,[.3,.5],[.5,mix(1,2.2,os(t,3.6,4.2))+.15*Math.sin(t*6),.3]);
 const u=t/d;pohlad(kA,[mix(-.8,.8,u),mix(2.2,2.8,u),mix(13,12,u)],[0,1.6,0],-245);return[A,kA]},text:t=>{titul(t+1,['Koľko môže strana','minúť na kampaň?'],440,88);riadok('Najviac 3 milióny eur.',64,668,66,'#ffd76a',700,os(t,4.4,4.7));riadok('pred voľbami do parlamentu',64,736,40,'#fff',500,os(t,.8,1.1));zdroj(Z)}},
{veta:1,kres:(t,d)=>{bil.forEach((b,i)=>b.scale.setScalar(.85+.15*pruz(t,.05+i*.25,.4)+(i===0?.05*Math.sin(clamp((t-4)/.4)*PI):0)));stlp.rotation.y=t*.9;cenovky.forEach((c,i)=>{const a=pruz(t,1.6+i*.35,.4);c.visible=a>0;c.scale.setScalar(k0(a));c.rotation.y=.4*Math.sin(t*3+i)});
 uB.z(t,true);uB.g.position.set(mix(-1.5,.05,os(t,0,4.5)),.06+.07*Math.abs(Math.sin(t*8))*(t<4.5?1:.3),1.15);uB.g.scale.setScalar(.75);uB.g.rotation.y=mix(.6,0,os(t,3.8,4.6));chod(uB,t,t<4.5);poza(uB,[.3,.5],t>4.4?[.3,2.3+.2*Math.sin(t*8),.3]:[.3,.6]);
 const u=t/d;pohlad(kB,[mix(1,-.8,u),2.8,mix(13,12.2,u)],[0,1.6,0],-200);return[B,kB]},text:t=>{titul(t,['Ráta sa platená','propagácia'],440,96);riadok('napríklad plagáty či reklama',64,668,54,'#ffd76a',700,os(t,3.6,3.9));zdroj(Z)}},
{veta:2,kres:(t,d)=>{padaju.forEach((m,i)=>{const u=(t*.85+i/6)%1;m.position.set((R(i*3)-.5)*1.4,mix(1.95,1.15,u*u),(R(i+2)-.5)*.5);m.rotation.set(t*4+i,0,t*3+i)});
 lC.forEach((p,i)=>{p.z(1,t,i);const k=os(t,1.6+i*.25,2.4+i*.25),x=(i?1:-1)*mix(3,1.35,k);p.g.position.set(x,.02+.06*Math.abs(Math.sin(t*9))*(k>0&&k<1?1:0),.5);chod(p,t+i,k>0&&k<1);poza(p,i?[1.3,.3,.4]:[.2,.2],i?[.2,.2]:[1.3,.3,.4]);lu[i].position.set(x+(i?-.45:.45),1.25+.08*Math.sin(t*3+i*2),.85);lu[i].rotation.y=(i?-.3:.3)+.15*Math.sin(t*2+i);lu[i].scale.x=i?-1:1});
 uC.z(t,true);uC.g.position.set(0,.02+.05*Math.abs(Math.sin(t*4)),1.2);uC.g.scale.setScalar(.6);uC.g.rotation.y=.2*Math.sin(t*1.4);poza(uC,[.3,.6],[.3,.6]);uC.g.visible=false;
 const u=t/d;pohlad(kC,[mix(-1.4,1.2,u),mix(3.2,2.8,u),mix(12,11.4,u)],[0,1.3,0],-190);return[C,kC]},text:t=>{titul(t,['Peniaze idú','z osobitného účtu'],440,92);riadok('Nazrieť môže každý.',64,668,64,'#ffd76a',700,os(t,2.8,3.1));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const vln=os(t,.2,3.4)*180;kalF(q=>{obd(q,0,0,1184,884,30,'#fffdf4');obd(q,0,0,1184,126,30,'#1f4fa8');pis(q,'180 DNÍ',592,68,92,'#fff');for(let i=0;i<180;i++){const x=32+(i%18)*62.4,y=148+Math.floor(i/18)*60;obd(q,x,y,54,52,10,i<vln?'#ffb23e':'#dde5f5')}
  const a=t>3.3;obd(q,32,762,1120,96,24,a?'#d8352f':'#9aa9c8');pis(q,'▶ VYHLÁSENIE VOLIEB',592,812,62,'#fff')});
 kal.scale.setScalar(.93+.07*pruz(t,0,.4)+.025*Math.sin(clamp((t-3.3)/.4)*PI));
 const pr=os(t,.1,3.6);uD.z(t,true);uD.g.position.set(mix(-1.35,1.05,pr),.06+.07*Math.abs(Math.sin(t*9))*(t<3.6?1:.3),1);uD.g.scale.setScalar(.6);uD.g.rotation.y=mix(.7,-.3,os(t,3.2,4));chod(uD,t,t<3.6);poza(uD,[.3,.5],t>3.6?[.3,2.3+.2*Math.sin(t*8),.3]:[.3,.6]);
 const u=t/d;pohlad(kD,[mix(-.8,.7,u),2.7,mix(13,12.3,u)],[0,1.6,0],-200);return[D,kD]},text:t=>{titul(t,['Ráta sa aj','posledných 180 dní'],440,92);riadok('pred vyhlásením volieb',64,668,62,'#ffd76a',700,os(t,1,1.3));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const rast=pruz(t,.4,.6);nav.position.set(-.85,mix(3.6,1.82,clamp(rast))+(rast>1?.0:0),0);nav.visible=t>.4;nav.rotation.y=t*.5;const a=pruz(t,1.1,.35);sN.visible=a>0;sN.scale.setScalar(k0(a));sN.position.set(-.85,2.4+.03*Math.sin(t*4),.3);
 pok.forEach((p,i)=>{const s=2.4+i*.55,k=clamp((t-s)/.45);p.visible=t>s;p.position.set(.85,mix(3.4,.65+i*.5,k*k),0);p.scale.y=1-.18*Math.sin(clamp((t-s-.45)/.25)*PI)});const b=pruz(t,3.5,.35);s2.visible=b>0;s2.scale.setScalar(k0(b)*(1+.05*Math.sin(t*6)));s2.position.set(.85,1.75,.3);
 uE.z(t<1?.2:-.6,t);uE.g.position.set(-.22,.02+.04*Math.abs(Math.sin(t*4)),1.35);uE.g.scale.setScalar(.55);uE.g.rotation.y=.25*Math.sin(t*1.6);poza(uE,[.3,.6+.3*os(t,2.4,2.8)],[.3,.6+.3*os(t,2.4,2.8)]);
 const u=t/d;pohlad(kE,[mix(.8,-.7,u),2.7,mix(12.2,11.4,u)],[0,1.45,0],-200);return[E,kE]},text:t=>{titul(t,['Prekročíš strop?','Príde pokuta.'],440,92);riadok('2 × suma, čo je navyše',64,668,60,'#ffd76a',700,os(t,2.6,2.9));riadok('ukážka',64,736,36,'#fff',500);zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);uF.z(t,true);mF.g.position.set(-.55,.02+.05*Math.abs(Math.sin(t*3.6)),1.2);mF.g.rotation.y=.12+.08*Math.sin(t*2);poza(mF,[.2,.5+.1*Math.sin(t*4)],[.25,2.85+.25*Math.sin(t*8),.2]);
 uF.g.position.set(.8,.02+.05*Math.abs(Math.sin(t*3.6+1)),1.15);uF.g.scale.setScalar(.82);uF.g.rotation.y=-.2+.08*Math.sin(t*2.5);poza(uF,[.3,.7+.2*Math.sin(t*5)],[.3,.7-.2*Math.sin(t*5)]);F.zap(i=>[.35+.65*Math.max(0,Math.sin(t*3-i*.12)),0x8ab4ff]);const u=t/d;pohlad(kF,[mix(.7,-.6,u),2.9,mix(12,11,u)],[0,1.35,0],30);return[F.s,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
