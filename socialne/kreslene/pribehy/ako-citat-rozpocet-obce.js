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
const Z='Zákon č. 583/2004 Z. z., § 10',BZ=0x1d5ab0,KA=0xd8701a,FI=0x1a8a5a;
const minca=(r=.13)=>{const g=new T.Group();kus(g,va(r,r,r*.3,20),ZLATO);kus(g,va(r*.66,r*.66,r*.34,18),ZLATO2);return g};
const stlpik=(s,x,z,n,y=0,r=.13)=>{const g=new T.Group();for(let i=0;i<n;i++){const m=minca(r);m.position.set((R(i+x*7)-.5)*.04,i*r*.32,(R(i*3+z)-.5)*.04);g.add(m)}g.position.set(x,y+r*.16,z);s.add(g);return g};
/** Mince letiace oblúkom z bodu a do bodu b. */
const prud=(s,n,r=.13)=>{const M=[...Array(n)].map(()=>{const m=minca(r);s.add(m);return m});return(t,a,b,h=1,sp=.55,on=1)=>M.forEach((m,i)=>{const k=(t*sp+i/n)%1;m.position.set(mix(a[0],b[0],k),mix(a[1],b[1],k)+h*4*k*(1-k),mix(a[2],b[2],k));m.rotation.set(PI/2+t*3,t*4+i,0);m.scale.setScalar(on*Math.min(1,8*k,8*(1-k)))})};
const tabulka=(g,t,w,c,x,y,z,v=110)=>{const k=new T.Group();kus(k,kv(w,w*.3,.08,.05),lesk(c));napis(k,t,0,0,.047,w*.94,{v,pomer:3.4});k.position.set(x,y,z);g.add(k);return k};
const miestnost=(o={})=>{const s=izba({bg:['#141c40','#34508a','#c88a70'],sl:[-5,9,8],si:2.3,am:.5,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff,...o});
 kus(s,new T.BoxGeometry(30,.3,20),mat(0x7a4a30,{roughness:.6}),0,-.15,0);kus(s,kv(16,10,.3,.05),mat(0x6f8aa8,{roughness:.9}),0,5,-4);for(const x of[-2.4,2.4]){kus(s,kv(1.7,2.2,.12,.05),mat(0xfaf4e8),x,4.4,-3.82);kus(s,new T.PlaneGeometry(1.45,1.95),sv(0x8a9ae0),x,4.4,-3.74);kus(s,kv(.06,2,.04,.01),mat(0xfaf4e8),x,4.4,-3.72);kus(s,kv(1.5,.06,.04,.01),mat(0xfaf4e8),x,4.4,-3.72)}return s};
// ========== 0: kniha a tri šanóny ==========
const sanon=(c,rr)=>{const g=new T.Group();kus(g,kv(1.3,1.7,.48,.06),lesk(c),0,.85,0);kus(g,kv(1.16,.86,.02,.02),mat(0xfffaf0,{emissive:0x333333}),0,1.07,.25);rr.forEach((r,i)=>napis(g,r,0,1.07+(rr.length>1?.14-i*.3:0),.272,1.12,{v:110,f:'#141c3c',pomer:3.6}));kus(g,new T.TorusGeometry(.11,.028,10,24),lesk(0xc9ccd2),0,.36,.26);return g};
const kniha=()=>{const g=new T.Group();kus(g,kv(3,1.75,.14,.06),lesk(0x8a1c2c),0,0,-.06);for(const q of[-1,1]){kus(g,kv(1.4,1.6,.12,.05),mat(0xfffaf0,{emissive:0x2a2a2a}),q*.71,0,.06,0,q*-.06);for(let i=0;i<6;i++){kus(g,kv(q<0?.7:.95,.04,.01,.004),mat(0x8a90a8),q*(q<0?.6:.71),-.08-i*.11,.135);if(q<0)kus(g,kv(.2,.04,.01,.004),mat([0x1d5ab0,0xd8701a,0x1a8a5a][i%3]),-1.19,-.08-i*.11,.135)}}
 kus(g,kv(.05,1.62,.04,.01),mat(0xb8a890),0,0,.12);napis(g,'ROZPOČET',0,.42,.17,2.5,{v:96,f:'#8a1c2c',pomer:4.2,sv:true});kus(g,kv(.14,.7,.02,.004),lesk(0xd8152f),.45,-.82,.14);return g};
const z0=(()=>{const s=miestnost();kus(s,kv(5.2,.16,2.6,.05),mat(0xa5673f,{roughness:.45}),0,.9,.2);kus(s,kv(4.9,.84,.1,.03),mat(0x6a3a22),0,.42,1.35);
 kus(s,kv(4.6,.8,.7,.05),mat(0x6a3a22,{roughness:.5}),0,1.38,-.75);
 const S=[[BZ,['BEŽNÝ']],[KA,['KAPITÁ-','LOVÝ']],[FI,['FINANČNÉ','OPERÁCIE']]].map(([c,r],i)=>{const g=sanon(c,i===1?['KAPITÁLOVÝ']:r);g.position.set((i-1)*1.46,1.78,-.7);s.add(g);return g});
 const k=kniha();k.position.set(0,1.82,.85);k.rotation.x=-.5;s.add(k);stlpik(s,-2.05,.95,5,.98);stlpik(s,2.1,.9,8,.98);
 const hv=[...Array(16)].map(()=>svit(s,0xffd860,0,0,0,.14,.9));return{s,S,k,hv}})(),k0=kam(35);
// ========== 1: bežný rozpočet ==========
const z1=(()=>{const s=svet({sl:[-6,8,9],R0:10,n:['#0f1a4e','#3f4a94','#e88a70'],hm:0x8a80a8,si:2.1});urad(s,0,-5.6,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);
 const l=new T.Group();s.add(l);lampa(l,2.15,-.5,PI);const L=new T.PointLight(0xffc266,6,7,1.6);L.position.set(1.5,3.1,-.2);s.add(L);const zar=svit(s,0xffd27a,1.47,3.24,-.3,1.5,.5);
 const p=osoba(s,0,{ok:true});p.g.scale.setScalar(1.3);p.g.position.set(-1.45,.06,.7);p.g.rotation.y=.35;
 const ob=new T.Group();kus(ob,kv(.62,.4,.05,.03),mat(0xfaf0d0,{emissive:0x333020}));napis(ob,'MZDA',0,-.02,.03,.54,{v:130,f:'#1d5ab0',pomer:3});s.add(ob);
 const po=new T.Group();po.position.set(.2,.06,1.55);s.add(po);kus(po,va(.46,.36,.66,28),lesk(BZ),0,.33,0);kus(po,new T.TorusGeometry(.46,.06,10,32),lesk(0x2b6fd0),0,.66,0,PI/2);for(let i=0;i<26;i++){const m=minca(.11),a=i*2.4,q=Math.sqrt((i+.5)/26)*.34;m.position.set(Math.cos(a)*q,.66+.1*(1-q*3)+.03*R(i),Math.sin(a)*q);m.rotation.set((R(i)-.5),0,(R(i+1)-.5));po.add(m)}for(let i=0;i<3;i++)kus(po,va(.075,.075,.02,20),ZLATO,(i-1)*.18,.34,.42-Math.abs(i-1)*.03,PI/2);
 const a=prud(s,7),b=prud(s,8);return{s,p,ob,a,b,zar,L}})(),k1=kam(35);
// ========== 2: kapitálový rozpočet ==========
const robotnik=(s,i,m=1.05)=>{const p=clovek({tr:0xff8a1c,no:0x2b3550,vl:[0x2a1c14,0x7a4a24][i%2],typ:'kratke'});kus(p.h,new T.SphereGeometry(.37,28,14,0,2*PI,0,PI/2),lesk(0xffd21a),0,.15,-.01,-.08);kus(p.h,va(.42,.42,.035,32),lesk(0xffd21a),0,.17,.01,-.08);for(const[y,r]of[[.14,.256],[.3,.246]])kus(p.te,va(r,r,.05,36),lesk(0xe8f0f8),0,y,0,0,0,0,[1,1,.81]);p.g.scale.setScalar(m);s.add(p.g);return p};
const z2=(()=>{const s=svet({sl:[-6,11,9],R0:11,n:['#1c2c66','#5f7fc4','#ffc79a'],hm:0xb9b4cc,si:2.6});for(const[x,z,v]of[[-4.6,-6,1.3],[4.8,-5,1.1],[-4.6,1,.9],[4.6,3,.9]])strom(s,x,z,v,Math.round(x+30));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-13-3*R(i),1.6+R(i+2));trava(s,2000,-7,7,-9,8,(x,z)=>z>.2&&z<3);
 // škôlka vo výstavbe
 const sk=new T.Group();sk.position.set(-1.05,0,-2.4);s.add(sk);const posch=[];const pr=new T.Group();sk.add(pr);kus(pr,kv(2.8,1.15,1.6,.05),mat(0xffd86a,{roughness:.9}),0,.58,0);for(const x of[-.95,.95]){kus(pr,kv(.56,.56,.06,.1),mat(0xfff6e2),x,.66,.81);kus(pr,new T.PlaneGeometry(.42,.42),sv(0x8ad0ff),x,.66,.85)}kus(pr,kv(.56,.86,.06,.2),lesk(0x2f9a6a),0,.45,.82);
 const hor=new T.Group();sk.add(hor);kus(hor,kv(2.8,.85,1.6,.05),mat(0xff9a7a,{roughness:.9}),0,1.58,0);for(const x of[-.95,0,.95]){kus(hor,va(.24,.24,.05,28),mat(0xfff6e2),x,1.6,.81,PI/2);kus(hor,va(.18,.18,.06,28),sv(0x8ad0ff),x,1.6,.82,PI/2)}
 const str=new T.Group();sk.add(str);strecha(str,0x3f8a78,3.1,2,.85,2);tabulka(sk,'ŠKÔLKA',1.9,0x1d5ab0,0,1.17,.9);
 for(const x of[-1.55,1.55])for(const q of[.95,-.2])kus(sk,va(.035,.035,2.2,8),mat(0xc9ccd2),x,1.1,q);for(const y of[1.05,2.05])for(const x of[-1.55,1.55])kus(sk,kv(.28,.05,1.3,.01),mat(0xa5673f),x,y,.4);
 // žeriav
 const zr=new T.Group();zr.position.set(1.75,0,-2.6);s.add(zr);const zl=lesk(0xffa928);for(const x of[-.16,.16])for(const q of[-.16,.16])kus(zr,kv(.07,4.2,.07,.015),zl,x,2.1,q);for(let i=0;i<9;i++)kus(zr,kv(.45,.04,.04,.008),zl,0,.3+i*.44,.17,0,0,i%2?.75:-.75);const rm=new T.Group();rm.position.y=4.25;zr.add(rm);kus(rm,kv(3.4,.17,.17,.03),zl,-1.1,.08,0);kus(rm,kv(.55,.42,.42,.05),mat(0x3a4458),.75,0,0);kus(rm,kv(.44,.46,.44,.1),lesk(0xf6f4ee),0,-.22,.05);const lano=kus(rm,va(.014,.014,1,6),mat(0x222a38),-2.2,0,0),nak=new T.Group();rm.add(nak);kus(nak,kv(.7,.34,.45,.03),mat(0xc8552f));for(const x of[-.18,.18])kus(nak,kv(.03,.36,.47,.008),mat(0x2b3550),x,0,0);
 // cesta, ktorá pribúda
 kus(s,new T.BoxGeometry(14,.06,2),mat(0xc9b08a,{roughness:1}),0,.0,1.5).castShadow=false;const as=new T.Group();s.add(as);const asf=kus(as,new T.BoxGeometry(1,.1,1.9),mat(0x474a5a,{roughness:.9}),0,.06,1.5);const ciary=[...Array(8)].map((_,i)=>kus(s,new T.BoxGeometry(.42,.02,.1),sv(0xf4f4f0),-3+i*.75,.125,1.5));
 const valec=new T.Group(),kol=[];s.add(valec);kus(valec,kv(1.15,.42,.9,.12),lesk(0xffc814),0,.78,0);kus(valec,kv(.62,.62,.72,.1),lesk(0xffc814),-.22,1.22,0);kus(valec,kv(.4,.34,.74,.04),mat(0x2b3550),-.2,1.3,0);for(const[x,r]of[[.55,.42],[-.55,.34]]){const k=new T.Group();k.position.set(x,r+.1,0);kus(k,va(r,r,1,32),lesk(0x6a7080),0,0,0,PI/2);kus(k,va(r*.3,r*.3,1.04,16),lesk(0xffc814),0,0,0,PI/2);kus(k,kv(r*1.5,.07,1.02,.01),mat(0x3a4050));kol.push(k);valec.add(k)}
 const P=[robotnik(s,0),robotnik(s,1)];for(const[x,z]of[[-2.2,2.95],[.4,3],[2.3,2.9]]){kus(s,new T.ConeGeometry(.17,.5,20),lesk(0xff6a1c),x,.3,z);kus(s,va(.085,.115,.09,20),sv(0xffffff),x,.3,z);kus(s,kv(.42,.06,.42,.02),mat(0x222a38),x,.04,z)}
 return{s,hor,str,rm,lano,nak,asf,ciary,valec,kol,P}})(),k2=kam(35);
// ========== 3: finančné operácie ==========
const banka=()=>{const g=new T.Group(),m=mat(0xf6f0e2,{roughness:.85});kus(g,kv(2.5,1.7,1.2,.04),mat(0xd8ccb4),0,.95,-.2);for(let i=0;i<3;i++)kus(g,kv(2.8-i*.14,.1,1.9-i*.16,.02),m,0,.05+i*.1,0);for(let i=0;i<4;i++){const x=-.93+i*.62;kus(g,va(.12,.14,1.45,16),m,x,1.02,.55);kus(g,kv(.34,.08,.34,.02),m,x,1.78,.55)}kus(g,kv(2.7,.46,1.55,.04),m,0,2.04,.05);napis(g,'BANKA',0,2.04,.84,1.6,{v:100,f:'#1c2a50',pomer:4.4});kus(g,hranol(1.55,2.8,.7),m,0,2.27,.05,0,PI/2,0);kus(g,va(.19,.19,.06,28),ZLATO,0,2.52,.86,PI/2);kus(g,kv(.5,.9,.06,.16),mat(0x6a3a22),0,.75,.43);return g};
const prasa=()=>{const g=new T.Group(),p=lesk(0xff8fb0),d=lesk(0xff7aa0);kus(g,gu(.62,36),p,0,.72,0,0,0,0,[1.2,1,1]);kus(g,va(.2,.23,.2,24),d,0,.66,.66,PI/2);for(const x of[-.07,.07])kus(g,gu(.038,10),mat(0x7a2a44),x,.66,.77);for(const x of[-.22,.22]){kus(g,gu(.07,12),lesk(0xffffff),x,.95,.55);kus(g,gu(.04,10),mat(0x15181e),x,.95,.61);kus(g,new T.ConeGeometry(.16,.3,12),d,x*1.6,1.3,.2,0,0,-x*1.6)}for(const x of[-.38,.38])for(const z of[-.28,.3])kus(g,va(.12,.1,.3,12),d,x,.16,z);kus(g,kv(.36,.04,.09,.01),mat(0x7a2a44),0,1.34,0);return g};
const z3=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#141f60','#6a5aa8','#ff9f6a'],hm:0xb89ca8,si:2.5});for(const[x,z,v]of[[-4.7,-4,1.1],[4.7,-3.6,1],[-6,-8,1.5],[6,-8,1.5]])strom(s,x,z,v,Math.round(x+15));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-13-3*R(i),1.6+R(i+2));chodnik(s,.8,7,30);trava(s,1400,-7,7,4.6,9);
 const b=banka();b.position.set(-1.35,.06,-1.3);b.rotation.y=.2;b.scale.setScalar(.95);s.add(b);const pr=prasa();pr.position.set(1.55,.06,-.2);pr.rotation.y=-.35;pr.scale.setScalar(1.05);s.add(pr);
 const tu=tabulka(s,'úver',1.25,FI,-1.4,3.45,-.8,130),tp=tabulka(s,'úspory',1.25,FI,1.55,2.35,-.2,130);
 const po=osoba(s,2,{ok:false,typ:'kratke',vl:0x3b2418});po.g.scale.setScalar(1.15);po.g.position.set(.1,.06,1.5);const tas=new T.Group();kus(tas,va(.26,.2,.34,20),lesk(FI),0,0,0);kus(tas,new T.TorusGeometry(.26,.035,8,28),lesk(0x2aaa72),0,.17,0,PI/2);for(let i=0;i<7;i++){const m=minca(.08);m.position.set((R(i)-.5)*.3,.2+.03*R(i+2),(R(i+5)-.5)*.2);m.rotation.z=R(i+9)-.5;tas.add(m)}s.add(tas);
 const a=prud(s,7),c=prud(s,6);return{s,pr,tu,tp,po,tas,a,c}})(),k3=kam(35);
// ========== 4: váhy ==========
const miska=(t,c)=>{const g=new T.Group();for(const x of[-.62,.62])kus(g,va(.016,.016,1.55,6),lesk(0xc9ccd2),x/2,-.72,0,0,0,x>0?.42:-.42);kus(g,va(.82,.66,.12,40),lesk(c),0,-1.5,0);kus(g,new T.TorusGeometry(.82,.04,10,48),ZLATO,0,-1.44,0,PI/2);tabulka(g,t,1.35,c,0,-1.76,.62,110);kus(g,gu(.09,12),ZLATO,0,0,0);return g};
const z4=(()=>{const s=miestnost({bg:['#201c48','#4a3a78','#d08060']});kus(s,va(1.05,1.2,.22,40),mat(0x6a3a22,{roughness:.5}),0,.11,-.3);kus(s,va(.1,.16,3.2,24),ZLATO2,0,1.8,-.3);kus(s,gu(.22,24),ZLATO,0,3.55,-.3);
 const ram=new T.Group();ram.position.set(0,3.3,-.1);s.add(ram);kus(ram,kv(3.5,.13,.13,.05),ZLATO,0,0,0);kus(s,va(.14,.14,.3,20),ZLATO2,0,3.3,-.2,PI/2);
 const L=miska('výdavky',0x8a3a5a),P=miska('príjmy',BZ);s.add(L,P);const sl=[[-.35,0,6],[.05,.15,7],[.4,-.05,5]].map(([x,z,n])=>stlpik(L,x,z,n,-1.44,.17)),sp=[[-.35,0,6],[.05,.15,7],[.4,-.05,5]].map(([x,z,n])=>stlpik(P,x,z,n,-1.44,.17));
 const viac=[...Array(5)].map((_,i)=>{const m=minca(.17);P.add(m);return m});
 const ok=new T.Group();kus(ok,va(.34,.34,.08,32),lesk(0x1fa050),0,0,0,PI/2);kus(ok,kv(.08,.19,.04,.01),sv(0xffffff),-.08,-.03,.06,0,0,.75);kus(ok,kv(.08,.34,.04,.01),sv(0xffffff),.07,.02,.06,0,0,-.65);ok.position.set(0,3.9,0);s.add(ok);
 return{s,ram,L,P,viac,ok}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=zaver(s=>{const S=[[BZ,-1.75],[KA,1.75]].map(([c,x])=>{const g=new T.Group();kus(g,kv(.62,.84,.24,.04),lesk(c),0,0,0);kus(g,kv(.46,.3,.02,.01),mat(0xfffaf0),0,.14,.13);s.add(g);return g});const p=osoba(s,0),q=osoba(s,4);p.g.position.set(-1.6,.06,.6);p.g.rotation.y=.3;q.g.position.set(1.65,.06,.6);q.g.rotation.y=-.3;S.forEach(g=>g.visible=false);return{p,q}}),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.S.forEach((g,i)=>{const a=os(t,d*.45+i*.25,d*.45+i*.25+.5);g.position.y=1.78+.25*Math.sin(a*PI)+.025*Math.sin(t*3+i*2);g.rotation.y=(1-i)*.12+.06*Math.sin(t*2+i);g.scale.setScalar(Math.max(.001,pruz(t+.6,i*.15,.4)))});z.k.position.y=1.82+.03*Math.sin(t*2.6);
  z.hv.forEach((h,i)=>{const q=(t*.35+R(i))%1;h.position.set((R(i+2)-.5)*4.4,1.6+2.8*q,.2+R(i+5));h.material.opacity=.9*Math.sin(q*PI)});
  pohlad(k0,[mix(-2,1,os(t,-.5,d)),mix(5.6,5,u),mix(15.6,14.4,u)],[0,2.1,0],-190);return[z.s,k0]},
 text:(t,d)=>{titul(t+1,['Ako čítať','rozpočet obce?'],420,100);riadok('Má tri časti.',64,662,64,ZL,700,os(t,d*.45,d*.45+.3));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.p.z(1,t,0);poza(z.p,[.2,.15],[1.2+.08*Math.sin(t*4),.2,.4]);drz(z.p,1,z.ob.position);z.ob.position.y+=.2;z.ob.position.z+=.12;z.ob.rotation.z=.1*Math.sin(t*4);z.ob.scale.setScalar(Math.max(.001,pruz(t,1.1,.4)));
  const on=os(t,.6,1),mz=drz(z.p,0,V);z.a(t,[.05,.85,1.55],[-1.6,1.45,.9],.6,.6,os(t,.5,.8));z.b(t,[.35,.85,1.55],[1.45,3.2,-.3],.45,.5,on);z.zar.material.opacity=.2+.25*os(t,1.4,2)+.05*Math.sin(t*9);z.L.intensity=4+5*os(t,1.4,2);
  pohlad(k1,[mix(-1.6,1,os(t,-.3,d)),mix(8.8,8.2,u),mix(15.4,14.4,u)],[0,1.6,0],-190);return[z.s,k1]},
 text:t=>{titul(t+.3,['Bežný rozpočet'],430,96);riadok('platí každodenný chod,',64,530,54,MO,700,os(t,.5,.8));riadok('napríklad mzdy a osvetlenie',64,610,54,ZL,700,os(t,1.3,1.6));riadok('ilustračný obrázok',64,668,28,'#ffffffc0',500,os(t,.5,.8));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,h=pruz(t,.9,.6),s_=pruz(t,1.8,.6);z.hor.scale.y=Math.max(.001,h);z.hor.position.y=1.15*(1-h);z.str.position.y=(1-s_)*2.5;z.str.visible=t>1.8;
  z.rm.rotation.y=.25*Math.sin(t*.8)-.15;const l=1.1+.45*Math.sin(t*1.3);z.lano.scale.y=l;z.lano.position.y=-l/2;z.nak.position.set(-2.2,-l-.18,0);
  const x=mix(-.85,.8,os(t,-.4,d+.6));z.valec.position.set(x,.02,1.5);z.kol.forEach((k,i)=>k.rotation.z=-x/(i?.34:.42));const L=x+.5+7;z.asf.scale.x=L;z.asf.position.x=-7+L/2;z.ciary.forEach(c=>c.visible=c.position.x<x-.95);
  z.P.forEach((p,i)=>{p.z(1,t,i);p.g.position.set(i?2.05:-2.35,.05,i?-.25:-.05);p.g.rotation.y=i?-.45:.45;const q=Math.sin(t*5+i*2);poza(p,i?[.2,.2]:[.7+.25*q,.15,.7],i?[.3,2.2+.25*q,.3]:[.7+.25*q,.15,.7])});
  pohlad(k2,[mix(-2,1.2,os(t,-.3,d)),mix(8.2,7.4,u),mix(16.8,15.8,u)],[0,1.6,-.6],-80);return[z.s,k2]},
 text:t=>{titul(t+.2,['Kapitálový','rozpočet'],420,92);riadok('platí veci na dlhé roky:',64,640,50,MO,700,os(t,.6,.9));riadok('cestu alebo škôlku',64,716,60,ZL,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,A=.7,B=Math.min(2.4,d*.55);z.po.z(1,t,0);z.po.h.rotation.y=.35*Math.sin(t*2);poza(z.po,[.9,.12,.6],[.9,.12,.6]);z.tas.position.set(.1,1.2,2);
  z.tu.scale.setScalar(Math.max(.001,pruz(t,A,.4)));z.tp.scale.setScalar(Math.max(.001,pruz(t,B,.4)));z.pr.scale.setScalar(1.05*(1+.04*Math.max(0,Math.sin(t*7))*os(t,B,B+.3)));
  z.a(t,[-1.15,.9,-.3],[.05,1.45,1.95],.9,.55,os(t,A,A+.3));z.c(t,[1.55,1.5,-.2],[.15,1.45,1.95],.8,.6,os(t,B,B+.3));
  pohlad(k3,[mix(-1.4,1.2,os(t,-.3,d)),mix(6,5.4,u),mix(16.4,15.2,u)],[0,1.8,0],-190);return[z.s,k3]},
 text:t=>{titul(t+.2,['Finančné','operácie'],420,92);riadok('ukážu, či si obec požičala',64,640,50,MO,700,os(t,.7,1));riadok('alebo siahla na úspory',64,712,50,ZL,700,os(t,2,2.3));riadok('ilustračný obrázok',64,766,28,'#ffffffc0',500,os(t,.7,1));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,A=1.2,a=os(t,A,A+.9),w=a*.2-.02*Math.sin(clamp((t-A-.9)/1)*PI*3)*(1-os(t,A+1.4,A+1.9))+.008*Math.sin(t*3);
  z.ram.rotation.z=-w;z.L.position.set(-1.7*Math.cos(w),3.3+1.7*Math.sin(w),-.1);z.P.position.set(1.7*Math.cos(w),3.3-1.7*Math.sin(w),-.1);
  z.viac.forEach((m,i)=>{const k=os(t,.4+i*.22,.9+i*.22);m.visible=k>0;m.position.set([-.35,.05,.4,-.35,.05][i],-1.44+.17*.16+[6,7,5,7,8][i]*.0544+(1-k)*1.8,[0,.15,-.05,0,.15][i])});z.ok.scale.setScalar(Math.max(.001,pruz(t,A+1,.4)));z.ok.rotation.z=.1*Math.sin(t*5);
  pohlad(k4,[mix(-1,1,os(t,-.3,d)),mix(4.4,4,u),mix(16.4,15.4,u)],[0,2.2,0],-125);return[z.s,k4]},
 text:t=>{titul(t+.2,['Bežný rozpočet','má byť'],420,88);riadok('vyrovnaný alebo v pluse',64,630,62,ZL,700,os(t,.6,.9));riadok('Tam sa pozri ako prvé.',64,706,50,'#fff',700,os(t,2.6,2.9));riadok('ilustračný obrázok',64,760,28,'#ffffffc0',500,os(t,.6,.9));zdroj(Z)}},
{veta:5,kres:(t,d)=>zaverKres(z5,k5,t,d,()=>{const{p,q}=z5.x;p.z(1,t,0);q.z(1,t,1);poza(p,[.1,.15],[.3,2.3+.25*Math.sin(t*7),.1]);poza(q,[.3,2.3+.2*Math.sin(t*6),.1],[.3,.3])}),
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-1.5,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
