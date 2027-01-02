import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,strom,smrek,trava,chodnik,lampa,strecha,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zákon č. 314/2001 Z. z. o ochrane pred požiarmi',ZH='Zdroj: Hasičský a záchranný zbor',ZL='#ffd23e',V3=(x,y,z)=>new T.Vector3(x,y,z);
const urad=(s,x,z,m=1,ny=2.14)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,ny,ny>3?1.72:1.3,2.5,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};

/** Steblá trávy v inštanciách, farba c, výška m. */
const steblo=(s,n,x0,x1,z0,z1,c,m=1,sem=0)=>{const g=new T.ConeGeometry(.028,.3,4);g.translate(0,.15,0);const e=new T.InstancedMesh(g,mat(c,{roughness:1}),n),M=new T.Matrix4(),q=new T.Quaternion(),a=new T.Euler();for(let i=0;i<n;i++){a.set((R(i+sem+1)-.5)*.9,0,(R(i+sem+2)-.5)*.9);M.compose(V3(mix(x0,x1,R(i+sem)),0,mix(z0,z1,R(i+sem+9e3))),q.setFromEuler(a),V3(1,m*(.6+.8*R(i+sem+4)),1));e.setMatrixAt(i,M)}e.receiveShadow=true;s.add(e)};
const lukaSucha=(o={})=>{const s=svet({sl:[-6,10,9],R0:10,n:['#3a5aa0','#90b0dc','#ffd8a0'],hm:0xd0c0a8,si:2.8,...o});kus(s,new T.PlaneGeometry(60,30),mat(0xc2a45c,{roughness:1}),0,.012,-2,-PI/2).castShadow=false;steblo(s,3200,-7,7,-7,9,0xd8b860,1,11);steblo(s,1400,-7,7,-7,9,0xa88a48,.8,77);return s};
const okolie=(s,domy=true)=>{for(const[x,z,v]of[[-4.6,-3.5,1.1],[4.7,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(domy){domcek(s,-4.9,-7.2,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5,-7.6,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
/** Plameň; f(t,k) ho nechá mihotať, k = veľkosť 0..1. */
const ohen=(s,x,y,z,m=1)=>{const g=new T.Group();g.position.set(x,y,z);const J=[[0xff5a1e,.17,.52,0,0],[0xff8a1e,.12,.4,-.13,.04],[0xff8a1e,.11,.36,.13,.05],[0xffd23e,.09,.3,0,.12]].map(([c,r,h,dx,dz])=>{const j=new T.Group();j.position.set(dx,0,dz);const ge=new T.ConeGeometry(r,h,14);ge.translate(0,h/2+r*.5,0);kus(j,ge,sv(c)).castShadow=false;kus(j,gu(r,14),sv(c),0,r*.55,0).castShadow=false;g.add(j);return j});const ziar=svit(g,0xff8a30,0,.3,.15,1.3,.55);s.add(g);
 return{g,f(t,k=1){g.scale.setScalar(Math.max(.001,k*m));J.forEach((j,i)=>{j.scale.set(1,1+.22*Math.sin(t*13+i*2+x*5)+.1*Math.sin(t*23+i),1);j.rotation.z=.13*Math.sin(t*9+i*1.7+x)});ziar.material.opacity=(.45+.12*Math.sin(t*17+x))*Math.min(1,k)}}};
const ker=(s,x,z,m=1)=>{const g=new T.Group();for(let i=0;i<9;i++){const a=i*2.4,q=i?.38:0;kus(g,new T.IcosahedronGeometry(.28+.1*R(i),3),mat([0x8a7a3a,0x7a8a3a,0x9a8a48][i%3],{roughness:1}),Math.cos(a)*q,.3+.25*R(i+3),Math.sin(a)*q*.7)}g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
/** Zákaz: plameň v červenom kruhu s prečiarknutím. */
const zakaz=()=>{const g=new T.Group();kus(g,va(.78,.78,.1,48),lesk(0xfffdf6),0,0,0,PI/2);kus(g,new T.TorusGeometry(.76,.11,16,56),lesk(0xd8152f),0,0,.06);const p=(k,c,z)=>{const sh=new T.Shape();sh.moveTo(0,.5);sh.bezierCurveTo(.08,.25,.38,.12,.36,-.14);sh.bezierCurveTo(.34,-.52,-.34,-.52,-.36,-.14);sh.bezierCurveTo(-.37,.04,-.24,.14,-.2,.24);sh.bezierCurveTo(-.14,.08,-.06,.08,-.05,.1);sh.bezierCurveTo(-.12,.25,-.08,.38,0,.5);const e=kus(g,new T.ShapeGeometry(sh,20),sv(c),0,k<1?-.12:0,z,0,0,0,[k,k,1]);e.castShadow=false};p(1,0xff6a1e,.06);p(.55,0xffd23e,.062);kus(g,kv(1.5,.17,.05,.03),lesk(0xd8152f),0,0,.1,0,0,-PI/4);return g};
const zapalka=()=>{const g=new T.Group();kus(g,va(.018,.018,.34,8),mat(0xe8c890),0,.14,0);kus(g,gu(.036,10),mat(0x8a1a1a),0,.31,0,0,0,0,[1,1.3,1]);return g};
// ========== 0: postava so zápalkou na suchej lúke ==========
const z0=(()=>{const s=lukaSucha();okolie(s);ker(s,-2,-1.8,1.1);ker(s,2.3,-2.4,1.3);const p=clovek({tr:0x3f7fd0,typ:'strapate',vl:0x5a3418});p.g.scale.setScalar(1.4);p.g.position.set(-.55,.02,.4);p.g.rotation.y=.35;s.add(p.g);const za=zapalka();za.scale.setScalar(1.5);s.add(za);const fz=ohen(s,0,0,0,.34),o=ohen(s,1.15,0,.9,.75);return{s,p,za,fz,o}})(),k0=kam(35);
// ========== 1: zákaz ==========
const z1=(()=>{const s=lukaSucha({n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0});okolie(s);strom(s,1.25,-1.3,1.05,4);ker(s,-1.35,-.3,1.15);ker(s,-.4,-1.6,.9);
 const O=[[-1.75,.2,.7],[-1.05,.35,.85],[-.25,.9,.75],[.5,.7,.6],[1.05,-.75,.8],[1.6,-.95,.65],[-.55,-.95,.6]].map(([x,z,m])=>ohen(s,x,0,z,m));
 const zn=new T.Group();zn.position.set(.15,0,1.2);s.add(zn);kus(zn,va(.06,.07,1.9,12),mat(0x6a4228),0,.95,0);const zk=zakaz();zk.position.set(0,2.3,.04);zn.add(zk);return{s,O,zk}})(),k1=kam(35);
// ========== 2: pokuta ==========
const minca=()=>{const g=new T.Group();kus(g,va(.17,.17,.055,24),lesk(0xffc23d));kus(g,va(.11,.11,.062,20),lesk(0xe8a820));return g};
const z2=(()=>{const s=lukaSucha({n:['#28468c','#78a0d8','#ffd0a0']});okolie(s);ker(s,-2.3,-1.6,1.1);
 const p=clovek({tr:0x3f7fd0,typ:'strapate',vl:0x5a3418});p.g.scale.setScalar(1.35);p.g.position.set(-1.05,.02,.5);p.g.rotation.y=.4;s.add(p.g);
 const li=new T.Group();li.position.set(.75,0,.4);li.rotation.y=-.14;s.add(li);for(const x of[-.45,.45])kus(li,va(.045,.055,1.2,10),mat(0x6a4228),x,.6,-.05);const d=new T.Group();d.position.y=1.75;li.add(d);kus(d,kv(1.6,1.25,.1,.08),mat(0xfff2a8,{emissive:0x443a10}));napis(d,'POKUTA',0,.34,.056,1.4,{v:110,f:'#c8102e',pomer:3.4});napis(d,'€',0,-.2,.057,1.5,{v:200,f:'#1c2a50',pomer:2.6});
 const M=[...Array(9)].map((_,i)=>{const m=minca();s.add(m);return m});return{s,p,d,M}})(),k2=kam(35);
// ========== 3: hasiči v marci 2025 ==========
const hasicske=()=>{const g=new T.Group(),c=lesk(0xd8152f),bi=lesk(0xf6f4ee),t=mat(0x222a38),sk=new T.MeshPhysicalMaterial({color:0x8fcdea,roughness:.08,envMapIntensity:1.4}),B=[],K=[];
 kus(g,kv(3.5,.22,1.2,.05),t,0,.55,0);kus(g,kv(2.3,1.05,1.35,.1),c,-.55,1.15,0);kus(g,kv(1.1,1.35,1.35,.2),c,1.2,1.3,0);kus(g,kv(.06,.55,1.1,.02),sk,1.76,1.55,0);
 for(const q of[-1,1]){kus(g,kv(.62,.52,.04,.06),sk,1.22,1.58,q*.68);for(const x of[-1.3,-.55,.2])kus(g,kv(.62,.7,.03,.04),lesk(0xb80f26),x,1.12,q*.68);kus(g,kv(2.25,.08,.03,.01),bi,-.55,.75,q*.69);napis(g,'HASIČI',-.55,1.16,q*.71,1.7,{v:130,pomer:3.2,ry:q>0?0:PI});
  for(const x of[-1.15,1.15]){const k=new T.Group();k.position.set(x,.42,q*.66);kus(k,va(.42,.42,.24,28),mat(0x14181f),0,0,0,PI/2);kus(k,va(.22,.22,.26,20),lesk(0xc9ccd2),0,0,0,PI/2);for(let i=0;i<5;i++)kus(k,va(.033,.033,.27,8),mat(0x59657a),Math.cos(i*1.257)*.13,Math.sin(i*1.257)*.13,0,PI/2);K.push(k);g.add(k)}
  kus(g,gu(.1,16),sv(0xfff0b8),1.76,.95,q*.46,0,0,0,[.4,1,1])}
 const re=new T.Group();re.position.set(-.5,1.85,0);g.add(re);const m=lesk(0xd9dee4);for(const q of[-.32,.32])kus(re,kv(2.7,.08,.08,.02),m,0,0,q);for(let i=0;i<10;i++)kus(re,kv(.06,.05,.66,.01),m,-1.2+i*.267,0,0);for(const x of[-.9,.9])kus(g,kv(.1,.2,.7,.02),t,-.5+x,1.74,0);
 for(const z of[-.35,.35]){const e=kus(g,va(.11,.14,.18,16),sv(0x2a62ff),1.2,2.07,z);B.push([e,svit(g,0x2a62ff,1.2,2.1,z,1.3,.7)])}
 return{g,K,z(t){B.forEach(([e,v],i)=>{const on=Math.sin(t*12+i*PI)>0;v.material.opacity=on?.85:.1;e.scale.setScalar(on?1.15:.95)})}}};
const z3=(()=>{const s=lukaSucha({n:['#1c2c70','#6a7ac0','#ffc090'],hm:0xc8a8a0});okolie(s,false);domcek(s,-3,-8,0xc7d6e8,0x8a3b2d,.3,1.7);kus(s,new T.BoxGeometry(40,.06,1.9),mat(0x6a6a74,{roughness:.95}),0,.03,-1.5).castShadow=false;
 const a=hasicske();a.g.position.set(.6,.03,-1.5);a.g.scale.setScalar(.95);s.add(a.g);
 const p=clovek({tr:0x232a38,no:0x1a1f2c,typ:'kratke',vl:0x2a1c14});p.g.scale.setScalar(1.15);p.g.position.set(-1.6,.02,.9);p.g.rotation.y=1.15;s.add(p.g);const he=lesk(0xffc814);kus(p.h,new T.SphereGeometry(.385,28,14,0,2*PI,0,PI/2),he,0,.12,-.01);kus(p.h,va(.44,.44,.04,32),he,0,.13,.01);kus(p.h,kv(.07,.09,.6,.03),he,0,.5,-.01);
 const ref=lesk(0xe9f23a);for(const y of[.12,.3])kus(p.te,va(.256,.256,.055,36),ref,0,y,0,0,0,0,[1,1,.81]);for(const n of p.nohy)kus(n,va(.1,.1,.06,20),ref,0,-.45,0);
 const tr=new T.Group();kus(tr,va(.05,.065,.42,14),lesk(0xc9ccd2),0,0,0);kus(tr,va(.07,.07,.1,14),lesk(0xd8152f),0,.22,0);s.add(tr);const had=new T.Mesh(new T.BufferGeometry(),mat(0xc9a878,{roughness:.9}));s.add(had);
 const voda=[...Array(70)].map(()=>kus(s,gu(.045,8),lesk(0x8fd8ff)));voda.forEach(e=>e.castShadow=false);
 const O=[[1.15,.75,.8],[1.6,1.1,.6],[1.75,.3,.65]].map(([x,z,m])=>ohen(s,x,0,z,m));const dym=[...Array(10)].map(()=>svit(s,0xd8dde8,0,0,0,.6,.3));for(const e of dym)e.material.blending=T.NormalBlending;return{s,a,p,tr,had,voda,O,dym}})(),k3=kam(35);
// ========== 4: kosiť a kompostovať ==========
const hrable=()=>{const g=new T.Group(),dr=mat(0xc99a62),m=lesk(0x59657a);kus(g,va(.028,.028,1.35,8),dr,0,-.525,0);kus(g,kv(.56,.07,.08,.02),m,0,-1.2,0);for(let i=0;i<7;i++)kus(g,va(.014,.01,.17,6),m,-.25+i*.083,-1.3,0);return g};
const z4=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#2a4a9a','#80a8e0','#ffc8a0'],hm:0xc4b8c0,si:2.9});okolie(s);trava(s,2200,-7,7,-4,9);for(let i=0;i<120;i++)kus(s,gu(.05,8),mat([0xffe25a,0xffffff,0xff7aa0][i%3]),mix(-6,6,R(i+11)),.08,mix(2,7,R(i+511)));
 const ko=new T.Group();ko.position.set(1.15,0,.1);ko.rotation.y=-.35;s.add(ko);const dr=mat(0xa5673f,{roughness:.8});for(const x of[-.62,.62])for(const z of[-.55,.55])kus(ko,kv(.13,1.2,.13,.03),mat(0x6a4228),x,.6,z);for(let i=0;i<4;i++){const y=.16+i*.28;for(const z of[-.55,.55])kus(ko,kv(1.3,.2,.08,.02),dr,0,y,z);for(const x of[-.62,.62])kus(ko,kv(.08,.2,1.1,.02),dr,x,y,0)}
 kus(ko,kv(1.15,.9,1,.1),mat(0x7a8a3a,{roughness:1}),0,.5,0);for(let i=0;i<60;i++)kus(ko,ka(.02,.22),mat([0x8aa84a,0xc2a45c,0x67a04c][i%3],{roughness:1}),(R(i)-.5)*1,.96+.14*R(i+1),(R(i+2)-.5)*.8,R(i+3)*3,0,1.57+R(i+4)-.5);napis(ko,'kompost',0,.72,.6,1.05,{v:110,f:'#fff',bg:'#2f7a4a',pomer:3.2});
 const kop=new T.Group();kop.position.set(-.35,0,1.25);s.add(kop);for(let i=0;i<90;i++){const a=i*2.4,q=.45*Math.sqrt(R(i));kus(kop,ka(.018,.24),mat([0x8aa84a,0xc2a45c,0xa8b858][i%3],{roughness:1}),Math.cos(a)*q,.05+(.45-q)*.5*R(i+7),Math.sin(a)*q*.7,R(i+3)*.8-.4,a,PI/2)}
 const p=clovek({tr:0xffa62b,typ:'dlhe',vl:0x7a3a1c});p.g.scale.setScalar(1.25);s.add(p.g);const h=hrable();s.add(h);
 const F=[...Array(14)].map((_,i)=>kus(s,ka(.022,.2),mat([0x8aa84a,0xc2a45c,0xa8b858][i%3],{roughness:1})));return{s,p,h,F,kop}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.6,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);strom(s,-2,-.9,.75,3);strom(s,2.05,-1.1,.7,6);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.25);s.add(m.g);const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p;p.z(.4,t);const dole=os(t,1.5,2.4);p.h.rotation.x=.12*(1-dole);p.h.rotation.y=.22*os(t,1.7,2.3)*Math.sin(t*6);p.z(mix(.4,-.6,dole),t);poza(p,[.1,.22,.2],[mix(.95,.55,dole),.28,mix(.8,.5,dole)]);
  p.g.updateMatrixWorld(true);const h=p.ru[1].b.localToWorld(V3(0,-.35,0));z.za.position.copy(h);z.za.rotation.set(0,0,-.25);z.fz.g.position.set(h.x+.116,h.y+.46,h.z);z.fz.f(t,1-.999*os(t,2.1,2.5));z.o.f(t,os(t,.2,1)*(1-.25*dole));
  pohlad(k0,[mix(-1.4,.9,os(t,-.4,d)),mix(4.4,3.8,u),mix(14,12.6,u)],[0,1.6,0],-170);return[z.s,k0]},
 text:(t,d)=>{titul(t+1,['Vypáliť starú','trávu?'],440,100);riadok('Nerob to.',64,670,76,ZL,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.O.forEach((o,i)=>o.f(t+i,os(t,i*.08,.5+i*.08)));z.zk.scale.setScalar(Math.max(.001,pruz(t,.35,.5))*(1+.05*Math.max(0,Math.sin((t-1)*3.5))));z.zk.rotation.z=.04*Math.sin(t*2);
  pohlad(k1,[mix(1.4,-1.1,os(t,-.3,d)),mix(4.6,3.8,u),mix(14.6,13,u)],[0,1.55,0],-175);return[z.s,k1]},
 text:t=>{titul(t+.3,['Zakazuje to','zákon'],430,100);riadok('Nevypaľuj trávu,',64,660,58,ZL,700,os(t,.5,.8));riadok('kríky ani stromy.',64,730,58,ZL,700,os(t,.5,.8));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,p=z.p;p.z(-1,t);p.h.rotation.z=.1*Math.sin(t*3);p.h.rotation.x=.1;poza(p,[.15,.3,.2],[.15,.3+.05*Math.sin(t*3),.2]);z.d.scale.setScalar(Math.max(.001,pruz(t+.2,.2,.4))*(1+.03*Math.sin(t*5)));z.d.rotation.z=.035*Math.sin(t*3.5);
  z.M.forEach((m,i)=>{const a=.15+i*.17,k=clamp((t-a)/.45),y=.04+(i%3)*.062,x=.15+Math.floor(i/3)*.5;m.position.set(x,mix(.95,y,k*k),1.35+.04*(i%2));m.rotation.set(0,i,(1-k)*5);m.visible=t>a});
  pohlad(k2,[mix(-1.2,.9,os(t,-.3,d)),mix(4,3.6,u),mix(13.6,12.6,u)],[0,1.5,0],-175);return[z.s,k2]},
 text:t=>{titul(t+.3,['Hrozí pokuta'],440,104);cislo(t+.1,'do 331 €',610,150);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,p=z.p;z.a.z(t);const pr=os(t,-.3,1.3);z.a.g.position.x=mix(-3.4,.6,pr);z.a.K.forEach(k=>k.rotation.z=-z.a.g.position.x/.4);
  p.z(.2,t);poza(p,[.95+.05*Math.sin(t*3),.1,.35],[1.05+.05*Math.sin(t*3),.05,.35]);p.te.rotation.x=.08;p.g.rotation.y=1.15+.16*Math.sin(t*2.2);p.g.updateMatrixWorld(true);
  const a=p.ru[0].b.localToWorld(V3(0,-.33,0)),b=p.ru[1].b.localToWorld(V3(0,-.33,0)),h=a.add(b).multiplyScalar(.5),sm=V3(Math.sin(p.g.rotation.y),.18,Math.cos(p.g.rotation.y)).normalize();z.tr.position.copy(h).addScaledVector(sm,.08);z.tr.quaternion.setFromUnitVectors(V3(0,1,0),sm);
  z.had.geometry.dispose();z.had.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([h.clone().addScaledVector(sm,-.1),V3(h.x-.3,.35,h.z+.1),V3(-2.2,.07,.6),V3(-2,.08,-.4),V3(z.a.g.position.x-1,.9,-.8)]),48,.05,8);
  const ust=h.clone().addScaledVector(sm,.35),ciel=V3(1.45,.15,.75),st=ust.clone().lerp(ciel,.5);st.y+=.12;const kr=new T.QuadraticBezierCurve3(ust,st,ciel),voda=os(t,.8,1.2);
  z.voda.forEach((e,i)=>{const k=(t*1.5+i/70)%1;e.position.copy(kr.getPoint(k));e.position.x+=(R(i)-.5)*.2*k;e.position.z+=(R(i+3)-.5)*.3*k;e.position.y+=(R(i+7)-.5)*.14*k;e.visible=voda>0&&k<voda});
  const has=os(t,1.5,d-.4);z.O.forEach((o,i)=>o.f(t+i,1-.999*clamp(has*1.7-i*.35)));z.dym.forEach((e,i)=>{const k=(t*.55+i/10)%1;e.position.set(1.15+.6*R(i)+.2*k,.2+1.5*k,.4+.6*R(i+4));e.material.opacity=.3*Math.sin(k*PI)*os(t,1.4,2.2);e.scale.setScalar(.35+.6*k)});
  pohlad(k3,[mix(1.6,-1,os(t,-.3,d)),mix(4.4,3.8,u),mix(15.2,13.8,u)],[0,1.45,0],-190);return[z.s,k3]},
 text:t=>{titul(t+.3,['marec 2025:','1\u00a0117 požiarov'],430,96);riadok('najviac za celý rok',64,654,60,ZL,700,os(t,.6,.9));zdroj(ZH)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,p=z.p,w=Math.sin(t*5);p.g.position.set(-1.1,.02,.65);p.g.rotation.y=.75;p.z(1,t);p.te.rotation.x=.14+.07*w;poza(p,[.8+.2*w,-.34,.35],[.55+.2*w,-.34,.5]);p.g.updateMatrixWorld(true);
  const a=p.ru[0].b.localToWorld(V3(0,-.33,0)),b=p.ru[1].b.localToWorld(V3(0,-.33,0)),h=a.add(b).multiplyScalar(.5),hlava=V3(-.4+.14*w,.18,1.25),sm=h.clone().sub(hlava).normalize();z.h.quaternion.setFromUnitVectors(V3(0,1,0),sm);z.h.position.copy(hlava).addScaledVector(sm,1.3);z.h.scale.set(1,1,1);
  z.F.forEach((f,i)=>{const k=(t*.85+i/14)%1;f.position.set(mix(-.35,1.15,k)+(R(i)-.5)*.35,mix(.25,1,k)+1.15*Math.sin(k*PI),mix(1.25,.1,k)+(R(i+3)-.5)*.3);f.rotation.set(t*5+i,i,t*4+i*2)});
  pohlad(k4,[mix(-1.3,.9,os(t,-.3,d)),mix(4.2,3.8,u),mix(13.4,12.4,u)],[0,1.35,0],-190);return[z.s,k4]},
 text:t=>{titul(t+.3,['Radšej pokos'],440,104);riadok('a daj do kompostu',64,550,66,ZL,700,os(t,.3,.6));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.hv.forEach((h,i)=>{const q=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*q,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(q*PI)});
  pohlad(k5,[mix(-1.4,1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.6,u)],[0,2,0],-50);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
