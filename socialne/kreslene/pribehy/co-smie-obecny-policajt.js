import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek,lavicka}from'../svet-mesto.js';
const ZL='#ffd23e',MO='#9fd4ff',V=new T.Vector3();
const ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820);
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const okolie=(s,hl=true)=>{for(const[x,z,v]of[[-4.6,-3.5,1.1],[4.7,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(hl){domcek(s,-4.9,-7.2,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5,-7.6,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const drz=(p,i=1,v=new T.Vector3())=>{p.g.updateMatrixWorld(true);v.set(0,-.33,0);return p.ru[i].b.localToWorld(v)};
const vyskoc=(o,t,a,m=1)=>o.scale.setScalar(Math.max(.001,m*pruz(t,a,.4)));
/** Chôdza z bodu a do bodu b podľa k (0..1). */
const chod=(p,t,k,a,b,i=0,y=.06)=>{const ide=k>0&&k<.98?1:0;p.g.position.set(mix(a[0],b[0],k),y+.05*Math.abs(Math.sin(t*9+i))*ide,mix(a[1],b[1],k));p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+i+j*PI)*ide);return ide};
/** Záver: úrad, námestie, maskot a dvaja susedia. */
const zaver=(extra)=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.6,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);for(const x of[-2.4,2.4]){const l=lavicka();l.scale.setScalar(.6);l.position.set(x,.06,-1.6);l.rotation.y=x<0?.4:-.4;s.add(l)}
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.25);s.add(m.g);const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));const x=extra(s);return{s,m,hv,x}};
const zaverKres=(z,k,t,d,f)=>{const u=t/d,w=Math.sin(t*2.4);z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.hv.forEach((h,i)=>{const q=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*q,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(q*PI)});f(u);
 pohlad(k,[mix(1.4,-1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.6,u)],[0,2,0],-50);return[z.s,k]};
const Z='Zákon č. 564/1991 Zb. o obecnej polícii';
/** Policajt: st = štátny (tmavšia uniforma a nápis POLÍCIA), inak obecný. Bez akéhokoľvek znaku. */
const policajt=(s,{st=false,s:m=1.2}={})=>{const p=clovek({tr:st?0x232a38:0x1b3272,no:st?0x161b26:0x121f48,vl:st?0x1f1814:0x5a3418,typ:'kratke'});
 const c=lesk(st?0x20283a:0x14245a),lem=lesk(st?0xc9ccd2:0xe9f23a);
 kus(p.h,va(.315,.305,.13,32),c,0,.33,-.01,-.06);kus(p.h,va(.39,.32,.11,32),c,0,.44,-.02,-.06);kus(p.h,va(.318,.318,.045,32),lem,0,.285,-.01,-.06);kus(p.h,new T.CylinderGeometry(.21,.21,.035,28,1,false,-PI/2,PI),lesk(0x0c1020),0,.262,.19,.16,0,0,[1.25,1,1]);
 for(const[y,r]of[[.13,.256],[.25,.253]])kus(p.te,va(r,r,.05,36),lem,0,y,0,0,0,0,[1,1,.81]);
 for(const x of[-.14,.14])kus(p.te,kv(.05,.2,.02,.008),lem,x,.39,.185,-.22);
 kus(p.te,kv(.08,.11,.05,.015),mat(0x10131a),.16,.44,.17,-.2);kus(p.te,va(.008,.008,.09,6),mat(0x10131a),.18,.53,.16);
 if(st)napis(p.te,'POLÍCIA',0,.315,.222,.34,{v:110,bg:'#0c1020',pomer:3.2});
 p.g.scale.setScalar(m);s.add(p.g);return p};
/** Auto otočené nosom doprava (+x). txt = nápis na boku. */
const auticko=({c=0xf6f4ee,pas,txt,maj,bg='#1b3f9a'}={})=>{const g=new T.Group(),b=lesk(c),sk=new T.MeshPhysicalMaterial({color:0x6fb4dc,roughness:.08,envMapIntensity:1.4}),K=[],S=[],BR=[];
 kus(g,kv(2.8,.62,1.2,.22),b,0,.66,0);kus(g,kv(1.55,.58,1.12,.22),b,-.2,1.14,0);
 for(const q of[-1,1]){kus(g,kv(.6,.33,.02,.08),sk,-.54,1.16,q*.562);kus(g,kv(.56,.33,.02,.08),sk,.14,1.16,q*.562);kus(g,kv(.2,.05,.03,.01),mat(0x222a38),-.3,.88,q*.605);
  if(pas)kus(g,kv(2.6,.1,.02,.005),lesk(pas),0,.91,q*.6);
  if(txt)napis(g,txt,0,.67,q*.612,1.62,{v:76,bg,pomer:5.4,ry:q>0?0:PI});
  for(const x of[-.9,.9]){const k=new T.Group();k.position.set(x,.34,q*.57);kus(k,va(.34,.34,.2,28),mat(0x14181f),0,0,0,PI/2);kus(k,va(.18,.18,.22,20),lesk(0xc9ccd2),0,0,0,PI/2);for(let i=0;i<5;i++)kus(k,va(.028,.028,.23,8),mat(0x59657a),Math.cos(i*1.257)*.1,Math.sin(i*1.257)*.1,0,PI/2);K.push(k);g.add(k)}
  kus(g,gu(.1,16),sv(0xfff0b8),1.39,.72,q*.38,0,0,0,[.45,1,1]);BR.push(kus(g,kv(.04,.14,.24,.015),mat(0xa01820),-1.4,.74,q*.38))}
 kus(g,kv(.02,.42,.92,.008),sk,.585,1.16,0,0,0,.02);kus(g,kv(.12,.16,1.22,.04),mat(0x2b3550),1.38,.45,0);kus(g,kv(.12,.16,1.22,.04),mat(0x2b3550),-1.38,.45,0);
 if(maj){kus(g,kv(.5,.06,.9,.02),mat(0x222a38),-.2,1.46,0);for(const[z,f]of[[-.27,0x2a62ff],[.27,maj]]){const e=kus(g,kv(.34,.14,.36,.05),sv(f),-.2,1.55,z);S.push([e,svit(g,f,-.2,1.6,z,1.3,.6)])}}
 return{g,K,BR,z(t){S.forEach(([e,v],i)=>{const on=Math.sin(t*11+i*PI)>0;v.material.opacity=on?.8:.1;e.scale.setScalar(on?1.08:.95)})},brzdi(k){BR.forEach(e=>e.material=k?sv(0xff2a2a):mat(0xa01820))}}};
const fontana=(s,x,z)=>{const g=new T.Group(),k=mat(0xd9cdbc,{roughness:.8});kus(g,va(1,1.08,.36,36),k,0,.18,0);kus(g,va(.86,.86,.06,36),lesk(0x4fb8f0),0,.37,0);kus(g,va(.13,.18,.7,16),k,0,.7,0);kus(g,va(.4,.2,.14,24),k,0,1.1,0);const kv_=[...Array(16)].map(()=>kus(g,gu(.045,8),lesk(0x9fdcff),0,1.2,0));g.position.set(x,0,z);s.add(g);return t=>kv_.forEach((e,i)=>{const q=(t*.8+i/16)%1,a=i*2.4;e.position.set(Math.cos(a)*q*.62,1.18+1.1*q-1.9*q*q,Math.sin(a)*q*.62)})};
const znacka=(s,x,z,druh)=>{const g=new T.Group();kus(g,va(.04,.05,2.2,10),mat(0xaab2bd),0,1.1,0);if(druh==='prechod'){kus(g,kv(.82,.82,.08,.06),lesk(0x1f55c0),0,2.35,0);kus(g,new T.CylinderGeometry(.38,.38,.02,3),sv(0xffffff),0,2.3,.05,PI/2,PI,0);const c=mat(0x10131a);kus(g,gu(.055,12),c,.02,2.5,.08);kus(g,ka(.03,.17),c,0,2.34,.08,0,0,-.2);kus(g,ka(.026,.17),c,-.07,2.18,.08,0,0,-.55);kus(g,ka(.026,.17),c,.07,2.18,.08,0,0,.5)}
 else{kus(g,va(.46,.46,.07,36),lesk(0xd8152f),0,2.35,0,PI/2);kus(g,kv(.6,.15,.03,.02),sv(0xffffff),0,2.35,.05)}g.position.set(x,0,z);s.add(g);return g};
const cesta=(s,z,w)=>{kus(s,new T.BoxGeometry(40,.1,w),mat(0x55586a,{roughness:.95}),0,.02,z).castShadow=false;for(const q of[-1,1])kus(s,new T.BoxGeometry(40,.14,.16),mat(0xd9d2c4),0,.05,z+q*(w/2+.06))};
const namestie=({bezUradu,ux=0,...o}={})=>{const s=svet({sl:[-6,10,9],R0:10,n:['#1c2c70','#6a7ac0','#ffc090'],hm:0xc8a8a0,si:2.7,...o});if(bezUradu){for(const[x,z,c,k,r]of[[-2.6,-6.2,0xf6e6c2,0xb8442f,.25],[0,-7.4,0xc7d6e8,0x8a3b2d,0],[2.7,-6,0xf4d9a8,0xa65a42,-.25]])domcek(s,x,z,c,k,r,1.45);strom(s,-1.3,-5.2,.8,2);strom(s,1.45,-5,.7,5)}else urad(s,ux,-6.4,.95);okolie(s);trava(s,900,-7,7,5.2,9);return s};
// ========== 0: kto je obecný policajt ==========
const z0=(()=>{const s=namestie({ux:.95});chodnik(s,.8,8,30);const a=auticko({pas:0x1b3f9a,txt:'OBECNÁ POLÍCIA',maj:0x2a62ff});a.g.position.set(.6,.06,-.2);a.g.rotation.y=-.2;s.add(a.g);const f=fontana(s,-2.1,-2.3);lampa(s,3.1,-1.2,PI);lampa(s,-3.2,-1);
 const p=policajt(s,{s:1.45});const ot=new T.Group();s.add(ot);kus(ot,va(.48,.48,.14,36),sv(0xd8152f),0,0,0,PI/2);kus(ot,new T.ConeGeometry(.16,.36,3),sv(0xd8152f),-.28,-.5,0,PI,0,-.5,[1,1,.3]);napis(ot,'?',0,0,.09,1.7,{v:330,pomer:1.1});const hol=[0,1,2,3,4].map(()=>{const g=new T.Group();kus(g,gu(.12,12),mat(0xdfe4ee),0,0,0,0,0,0,[1.4,1,1]);kus(g,gu(.08,10),mat(0xdfe4ee),.16,.07,0);kus(g,new T.ConeGeometry(.03,.09,8),mat(0xe8a030),.26,.06,0,0,0,-PI/2);const k=[-1,1].map(q=>kus(g,kv(.14,.02,.3,.01),mat(0xaab4c8),0,.04,q*.16));s.add(g);return{g,k}});
 return{s,a,f,p,ot,hol}})(),k0=kam(35);
// ========== 1: pokuta za parkovanie ==========
const blok=()=>{const g=new T.Group();kus(g,kv(.3,.4,.05,.02),lesk(0x2b3550));kus(g,kv(.26,.35,.02,.005),mat(0xfffaf0,{emissive:0x333333}),0,-.01,.032);for(let i=0;i<4;i++)kus(g,kv(.18,.018,.005,.002),mat(0x6a7698),0,.09-i*.06,.045);return g};
const listok=()=>{const g=new T.Group();kus(g,kv(.62,.44,.03,.02),mat(0xfff2a8,{emissive:0x443a10}));napis(g,'POKUTA',0,.08,.025,.54,{v:110,f:'#c8102e',pomer:3.2});for(let i=0;i<2;i++)kus(g,kv(.42,.025,.005,.002),mat(0x6a7698),0,-.07-i*.07,.02);return g};
const papuca=()=>{const g=new T.Group(),m=lesk(0xffc814),c=mat(0x1a1d26);for(const a of[-.75,.75]){const r=new T.Group();r.rotation.z=a;kus(r,kv(.13,.66,.09,.03),m,0,-.1,0);kus(r,kv(.135,.09,.095,.01),c,0,-.24,0);g.add(r)}kus(g,va(.14,.14,.12,24),m,0,0,.03,PI/2);kus(g,va(.05,.05,.14,16),lesk(0xd8152f),0,0,.05,PI/2);kus(g,kv(.66,.09,.22,.03),m,0,-.36,.02);return g};
const z1=(()=>{const s=namestie();cesta(s,.3,4.2);chodnik(s,-3.4,2.6,30);chodnik(s,4.3,3.4,30);
 for(let i=0;i<8;i++)kus(s,new T.BoxGeometry(2.9,.02,.26),mat(0xf4f4f0),.55,.085,-1.55+i*.53).castShadow=false;znacka(s,2.35,-2.35,'prechod');lampa(s,-3.3,-2.6);
 const a=auticko({c:0xe8433f});a.g.position.set(.6,.06,.2);a.g.rotation.y=-.12;s.add(a.g);const pa=papuca();pa.position.set(.93,.45,.82);a.g.add(pa);const li=listok();s.add(li);
 const p=policajt(s,{s:1.3});const bl=blok();s.add(bl);const pero=new T.Group();kus(pero,va(.022,.022,.28,8),lesk(0xd8152f));kus(pero,new T.ConeGeometry(.022,.06,8),mat(0x222a38),0,-.17,0,PI);s.add(pero);return{s,a,pa,li,p,bl,pero}})(),k1=kam(35);
// ========== 2: doklad totožnosti ==========
const doklad=()=>{const g=new T.Group();kus(g,kv(1.5,.98,.06,.07),lesk(0xbfe0f6));kus(g,kv(1.5,.2,.065,.02),lesk(0x1b4f9a),0,.36,.002);napis(g,'DOKLAD TOTOŽNOSTI',0,.36,.04,1.36,{v:52,pomer:8});kus(g,kv(.44,.56,.02,.04),mat(0xfffaf0,{emissive:0x222222}),-.45,-.11,.035);kus(g,gu(.11,16),mat(0x6a7698),-.45,-.04,.05,0,0,0,[1,1.1,.3]);kus(g,gu(.17,16),mat(0x6a7698),-.45,-.3,.04,0,0,0,[1,.75,.25]);for(let i=0;i<5;i++)kus(g,kv(i%2?.5:.68,.045,.005,.002),mat(0x34406a),i%2?.14:.23,.13-i*.12,.035);return g};
const smeti=(s,x,z)=>{for(let i=0;i<16;i++){const a=x+(R(i)-.5)*1.5,b=z+(R(i+20)-.5)*.8;if(i%3===0)kus(s,va(.07,.07,.22,12),lesk([0xd8152f,0x2f6fd6,0x3fae8a][i%3+(i>6?1:0)]),a,.12,b,PI/2,0,R(i+3)*3);else kus(s,new T.IcosahedronGeometry(.07+.04*R(i+7),0),mat(0xf4f1ea),a,.12,b,R(i)*3,R(i+1)*3)}};
const kos=(s,x,z)=>{const g=new T.Group();kus(g,va(.3,.24,.75,20),mat(0x2f7a4a,{roughness:.5}),0,.45,0);kus(g,new T.TorusGeometry(.3,.045,10,28),mat(0x1f5434),0,.83,0,PI/2);g.position.set(x,0,z);s.add(g)};
const z2=(()=>{const s=namestie({bezUradu:true});chodnik(s,.8,8,30);lampa(s,-3.1,-1.4);strom(s,3,-2,.85,4);const l=lavicka();l.scale.setScalar(.6);l.position.set(-1.9,.06,-2.1);l.rotation.y=.35;s.add(l);kos(s,2.15,-.3);smeti(s,1.55,1.7);
 const p=policajt(s,{s:1.35});p.g.position.set(-1.3,.06,.5);p.g.rotation.y=.62;const q=osoba(s,3,{sukna:false});q.g.position.set(1.25,.06,.5);q.g.rotation.y=-.62;q.g.scale.setScalar(1.25);const d=doklad();s.add(d);
 const hv=[...Array(8)].map(()=>svit(s,0xffd860,0,0,0,.25,.9));return{s,p,q,d,hv}})(),k2=kam(35);
// ========== 3: zastavenie auta ==========
const tercik=()=>{const g=new T.Group();kus(g,va(.035,.035,.62,10),lesk(0xf6f4ee),0,.28,0);kus(g,va(.038,.038,.2,10),lesk(0x10131a),0,.05,0);const h=new T.Group();h.position.y=.95;kus(h,va(.44,.44,.07,36),sv(0xffffff),0,0,0,PI/2);kus(h,va(.38,.38,.085,36),sv(0xd8152f),0,0,0,PI/2);napis(h,'STOP',0,0,.05,.68,{v:200,pomer:2.2});g.add(h);svit(g,0xff4040,0,.95,.1,1.6,.35);return g};
const z3=(()=>{const s=namestie({n:['#18245c','#7a5a9a','#ffa870'],bezUradu:true});cesta(s,.2,3.8);chodnik(s,-3.1,2.4,30);chodnik(s,4,3.4,30);znacka(s,2.15,-2.3,'zakaz');lampa(s,-3.1,-2.4);for(let x=-9;x<10;x+=1.6)kus(s,new T.BoxGeometry(.8,.02,.12),mat(0xf4f4f0),x,.085,-.75).castShadow=false;
 const a=auticko({c:0x2fae9a});a.g.rotation.y=PI;a.g.scale.setScalar(.94);s.add(a.g);const vod=osoba(s,1,{sukna:false});vod.g.visible=false;
 const p=policajt(s,{s:1.35});const t_=tercik();s.add(t_);const prach=[...Array(8)].map(()=>svit(s,0xd8d0d0,0,0,0,.6,0));return{s,a,p,t_,prach}})(),k3=kam(35);
// ========== 4: odovzdanie štátnej polícii ==========
const hodiny=()=>{const g=new T.Group();kus(g,va(.52,.52,.1,40),lesk(0x1b3272),0,0,0,PI/2);kus(g,va(.43,.43,.12,40),mat(0xfffaf0,{emissive:0x333333}),0,0,0,PI/2);for(let i=0;i<12;i++)kus(g,kv(.025,.07,.02,.005),mat(0x222a38),Math.sin(i*PI/6)*.35,Math.cos(i*PI/6)*.35,.065,0,0,-i*PI/6);const r=new T.Group();kus(r,kv(.04,.32,.02,.01),sv(0xd8152f),0,.14,0);r.position.z=.08;g.add(r);return{g,r}};
const z4=(()=>{const s=namestie({n:['#101a50','#5a4a98','#ff9a68'],si:2.5,bezUradu:true});cesta(s,-3.4,2.8);chodnik(s,1.05,6,30);lampa(s,-3.2,-.4);
 const a=auticko({pas:0xffd000,txt:'POLÍCIA',maj:0xff2a2a});a.g.position.set(.35,.06,-3.3);a.g.scale.setScalar(1.3);a.g.rotation.y=-.12;s.add(a.g);
 const ob=policajt(s,{s:1.25}),st=policajt(s,{st:true,s:1.25}),z_=clovek({tr:0x6a7080,no:0x3a3440,vl:0x2a1c14,typ:'strapate'});z_.g.scale.setScalar(1.18);s.add(z_.g);const h=hodiny();s.add(h.g);return{s,a,ob,st,z_,h}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=zaver(s=>{const p=policajt(s,{s:1.1});p.g.position.set(-1.65,.06,.6);p.g.rotation.y=.3;const q=osoba(s,4);q.g.position.set(1.65,.06,.6);q.g.rotation.y=-.3;return{p,q}}),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.a.z(t);z.f(t);z.p.g.position.set(-1.25,.06,1.5);z.p.g.rotation.y=.18+.08*Math.sin(t*1.7);z.p.z(1,t,0);const k=os(t,.3,.9)*(1-os(t,2,2.6));poza(z.p,[mix(.05,1.7,k),.2,mix(.1,1.9,k)],[.05,.18,.1]);z.p.h.rotation.y=.2*Math.sin(t*2);
  z.ot.position.set(.1,3.55+.12*Math.sin(t*3.5),.4);z.ot.rotation.z=.15*Math.sin(t*2.6);vyskoc(z.ot,t,.1);
  z.hol.forEach((h,i)=>{const q=(t*.11+i*.2+.1)%1;h.g.position.set(-4+8*q,3.6+.5*Math.sin(i*2+t*2)+i*.12,-3.5);h.k.forEach((e,j)=>e.rotation.x=(j?-1:1)*.7*Math.sin(t*12+i))});
  pohlad(k0,[mix(-2.4,.8,os(t,-.5,d)),mix(5,4.2,u),mix(15.6,14,u)],[0,1.6,0],-190);return[z.s,k0]},
 text:t=>{titul(t+1,['Čo smie','obecný policajt?'],440,104);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,k=os(t,2.1,2.8);z.p.g.position.set(-1.6,.08,1.45);z.p.g.rotation.y=.55;z.p.z(0,t,0);z.p.h.rotation.x=.22*(1-.6*k);z.p.h.rotation.y=.15*Math.sin(t*1.8);
  poza(z.p,[.55,.05,1.25],[.6+.04*Math.sin(t*16)*(1-k),-.12,1.35+.07*Math.sin(t*13)*(1-k)]);drz(z.p,0,z.bl.position);z.bl.position.y+=.08;z.bl.position.z+=.08;z.bl.rotation.set(-.35,.35,0);drz(z.p,1,z.pero.position);z.pero.position.y+=.07;z.pero.position.z+=.1;z.pero.rotation.z=.5+.12*Math.sin(t*16)*(1-k);
  const a=z.bl.position.clone(),b=new T.Vector3(.62,1.92,.95);z.li.position.copy(a).lerp(b,k);z.li.position.y+=.5*Math.sin(k*PI);z.li.scale.setScalar(Math.max(.001,os(t,2,2.3)*mix(.6,1.3,k)));z.li.rotation.set(0,-.1,.06*Math.sin(t*4)-.06);
  z.pa.scale.setScalar(Math.max(.001,pruz(t,.8,.45)*1.15));
  pohlad(k1,[mix(-1.8,.6,os(t,-.3,d)),mix(6,5.2,u),mix(15,13.8,u)],[0,1.15,0],-200);return[z.s,k1]},
 text:t=>{titul(t+.3,['Môže dať pokutu','na mieste'],430,92);riadok('napríklad za zlé parkovanie',64,650,54,ZL,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,k=os(t,1.5,2.4);z.p.z(1,t,0);z.q.z(-.5,t,1);z.p.h.rotation.y=.1*Math.sin(t*2);z.q.h.rotation.x=.08+.05*Math.sin(t*3);
  poza(z.p,[.1,.18],[mix(.2,1.15,os(t,.5,1.2)),-.1,.4]);poza(z.q,[mix(.15,1.2,os(t,1,1.7)),-.1,.45],[.1,.2]);
  const a=drz(z.q,0,new T.Vector3()),b=new T.Vector3(.12,3.12,.9);a.y+=.15;a.z+=.2;z.d.position.copy(a).lerp(b,k);z.d.scale.setScalar(Math.max(.001,os(t,1.1,1.4)*mix(.32,1.02,k)));z.d.rotation.set(0,.1*Math.sin(t*2),.04*Math.sin(t*3));
  z.hv.forEach((h,i)=>{const q=(t*.6+R(i))%1,an=i*.8;h.position.set(z.d.position.x+Math.cos(an)*(.9+.3*q),z.d.position.y+Math.sin(an)*(.6+.25*q),1);h.material.opacity=os(t,2.3,2.6)*Math.sin(q*PI)});
  pohlad(k2,[mix(1.4,-.8,os(t,-.5,d)),mix(4.8,4.2,u),mix(14.8,13.6,u)],[0,1.75,0],-190);return[z.s,k2]},
 text:t=>{titul(t+.2,['Pri priestupku'],430,96);riadok('môže žiadať',64,530,58,MO,700,os(t,.6,.9));riadok('doklad totožnosti',64,622,80,ZL,700,os(t,1.4,1.7));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,k=clamp(t/2.4),e=1-(1-k)*(1-k),x=mix(5.6,1.05,e);z.a.g.position.set(x,.06,.35);z.a.g.rotation.z=-.03*Math.sin(clamp((t-2.1)/.6)*PI*2);z.a.K.forEach(w=>w.rotation.z=(5.6-x)/.34);z.a.brzdi(t>1.3);
  z.p.g.position.set(-1.4,.08,.95);z.p.g.rotation.y=.5;z.p.z(0,t,0);z.p.h.rotation.y=.25;const h=os(t,.1,.7);poza(z.p,[.05,.2],[mix(.2,.5,h),mix(.2,2.25,h),mix(.1,.35,h)+.12*Math.sin(t*7)*(t<2.4?1:.3)]);
  drz(z.p,1,z.t_.position);z.t_.rotation.z=.08*Math.sin(t*7);z.t_.scale.setScalar(Math.max(.001,pruz(t,0,.4)));
  z.prach.forEach((s_,i)=>{const q=clamp((t-1.7-i*.08)/.9);s_.position.set(x+1+q*.6+i*.1,.2+q*.35,.9+.05*i);s_.scale.setScalar(.4+q*.7);s_.material.opacity=.45*Math.sin(q*PI)});
  pohlad(k3,[mix(-1.6,.6,os(t,-.3,d)),mix(5,4.4,u),mix(15.6,14.4,u)],[0,1.65,0],-190);return[z.s,k3]},
 text:t=>{titul(t+.2,['Smie zastaviť','aj auto'],430,96);riadok('ak vodič spáchal priestupok,',64,650,48,MO,700,os(t,1.2,1.5));riadok('za ktorý môže dať pokutu',64,712,48,ZL,700,os(t,2.2,2.5));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,k=os(t,.3,d*.75);z.a.z(t);
  const i1=chod(z.z_,t,k,[-1.15,1.5],[.25,1.1],1),i2=chod(z.ob,t,k,[-2.05,1.3],[-.75,.9],0);
  z.z_.g.rotation.y=.75;z.ob.g.rotation.y=.8;z.z_.z(-.6,t,1);z.z_.h.rotation.x=.25;poza(z.z_,[.35+.06*Math.sin(t*9)*i1,-.12,.5],[.35-.06*Math.sin(t*9)*i1,-.12,.5]);z.ob.z(0,t,0);poza(z.ob,[.3*Math.sin(t*9)*i2,.15],[1.05,.25,.35]);
  z.st.g.position.set(1.65,.06,.85);z.st.g.rotation.y=-.75;z.st.z(0,t,2);const w=os(t,1.2,1.9);z.st.h.rotation.y=.1*Math.sin(t*2);poza(z.st,[mix(.1,.85,w),.15,.5],[.1,.18,.1]);
  z.h.g.position.set(1.7,3.35,-.4);vyskoc(z.h.g,t,d*.55);z.h.r.rotation.z=-t*4;z.h.g.rotation.z=.08*Math.sin(t*5);
  pohlad(k4,[mix(-.9,.9,os(t,-.3,d)),mix(11,10.2,u),mix(14.8,13.8,u)],[0,1.3,-.4],-220);return[z.s,k4]},
 text:t=>{titul(t+.2,['Pri trestnom čine','môže zadržať'],430,88);riadok('no hneď odovzdá',64,645,58,MO,700,os(t,2,2.3));riadok('štátnej polícii',64,728,72,ZL,700,os(t,2.4,2.7));zdroj(Z)}},
{veta:5,kres:(t,d)=>zaverKres(z5,k5,t,d,()=>{const{p,q}=z5.x;p.z(1,t,0);q.z(1,t,1);poza(p,[.1,.15],[.3,2.3+.25*Math.sin(t*7),.1]);poza(q,[.3,.3],[.3,.3]);q.h.rotation.z=.08*Math.sin(t*3)}),
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-1.5,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
