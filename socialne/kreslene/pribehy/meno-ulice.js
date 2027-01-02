import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,dom,strom,trava,chodnik,lampa,plot,izba,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zákon č. 369/1990 Zb., § 2b a § 4';
const ZL='#ffd23e',BIELA=mat(0xfaf4e8),KOV=lesk(0x8d9ab0),DREVO=mat(0x9a6434,{roughness:.6}),TMAVE=mat(0x27324a,{roughness:.5});
const den=(o={})=>svet({sl:[-6,10,9],R0:10,n:['#2450a8','#78aee8','#ffd9a8'],hm:0xbcc8d8,si:2.5,...o});
/** Uličná tabuľa na dvoch stĺpikoch; y = stred tabule. */
const tabula=(s,text,x,y,z,w=2.2,h=.7)=>{const g=new T.Group();for(const q of[-.34,.34]){kus(g,va(.045,.045,y,12),KOV,q*w,y/2,-.06);kus(g,va(.1,.12,.08,14),TMAVE,q*w,.09,-.06)}
 const d=new T.Group();d.position.y=y;g.add(d);kus(d,kv(w+.12,h+.12,.09,.05),BIELA,0,0,-.012);kus(d,kv(w,h,.1,.03),lesk(0x1c4a9c),0,0,.005);if(text)napis(d,text,0,0,.062,w*.92,{v:Math.round(512*h*.8/(w*.92)*.74),pomer:w*.92/(h*.8)});g.position.set(x,0,z);s.add(g);return{g,d}};
const kriz=(d,w,z=.12)=>{const a=[1,-1].map((k,i)=>{const e=new T.Group();e.rotation.z=k*.62;e.position.z=z+i*.02;kus(e,kv(w+.09,.15,.05,.04),sv(0xffffff),0,0,-.015);kus(e,kv(w,.095,.06,.03),sv(0xe0182f),0,0,.01);d.add(e);return e});
 return t=>a.forEach((e,i)=>{const k=os(t,i*.22,i*.22+.25);e.visible=k>0;e.scale.x=Math.max(.001,k)})};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%5],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],...o});s.add(p.g);return p};
const kvety=(s,n,x0,x1,z0,z1)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,R(i+x0*7)),z=mix(z0,z1,R(i+55+z0));kus(s,gu(.045,8),mat([0xffd23e,0xffffff,0xff7aa8][i%3]),x,.14,z).castShadow=false;kus(s,va(.008,.008,.14,5),mat(0x3f8f4e),x,.07,z).castShadow=false}};
const ulica=(s,z=1)=>{chodnik(s,z,2,30);const a=kus(s,new T.BoxGeometry(30,.05,2.2),mat(0x515766,{roughness:.95}),0,.03,z+2.25);a.castShadow=false;for(let x=-9;x<=9;x+=1.1)kus(s,new T.BoxGeometry(.55,.012,.09),mat(0xf4f1ea),x,.062,z+2.25).castShadow=false};
// ---------- 0: ulica s prázdnou tabuľou ----------
const z0=(()=>{const s=den();dom(s,-3.1,-5.4,.25,0xf4cf7a,0xb8442f,.62);dom(s,2.9,-5.8,-.25,0xc7d6e8,0x8a3b2d,.62);domcek(s,0,-8,0xf4d9a8,0xa65a42,0,1.5);plot(s,-6,6,-1.5);ulica(s,.5);trava(s,900,-7,7,-6,-1.7);kvety(s,60,-5,5,-1.4,-.7);
 strom(s,-4.2,-3,.9,1);strom(s,4.3,-3.4,1,2);lampa(s,-2.9,-.7);
 const tb=tabula(s,'',.8,2.75,.3,2.3,.85);kus(tb.d,kv(2.06,.64,.02,.02),mat(0xf4f6fb),0,0,.062);
 const q=new T.Group();napis(q,'?',0,0,0,.9,{v:400,f:'#e0182f',pomer:1});q.position.set(0,0,.09);tb.d.add(q);
 const p=osoba(s,3,{typ:'strapate'});p.g.position.set(-1.15,.08,1.05);p.g.scale.setScalar(1.2);return{s,p,q}})(),k0=kam(35);
// ---------- 1: zastupiteľstvo ----------
const z1=(()=>{const s=izba({bg:['#241a2e','#6a4a52','#a87a5a'],sl:[-4,8,7],si:2.3,R0:7,hem:[0xfff0d8,0x5a4a3c],kon:0xa8c4ff});
 kus(s,new T.BoxGeometry(20,.1,14),mat(0x8a5a38,{roughness:.8}),0,-.05,0);kus(s,kv(16,11,.2,.02),mat(0xd8c3a0,{roughness:1}),0,5.5,-2.4);kus(s,kv(16,.22,.1,.02),DREVO,0,1.5,-2.26);
 for(const x of[-2,2]){kus(s,kv(1.3,1.7,.08,.03),BIELA,x,3.1,-2.27);kus(s,new T.PlaneGeometry(1.1,1.5),sv(0x9fd0f4),x,3.1,-2.22);kus(s,kv(.06,1.5,.04,.01),BIELA,x,3.1,-2.2);kus(s,kv(1.1,.06,.04,.01),BIELA,x,3.1,-2.2)}
 kus(s,kv(5.6,.64,1.3,.03),mat(0x6a4a34,{roughness:.9}),0,.3,-.55);
 const P=[...Array(5)].map((_,i)=>{const p=osoba(s,i,{ok:i===2,fuzy:i===1,sukna:false});p.g.position.set((i-2)*.98,.62,-.45+.12*Math.abs(i-2));p.g.rotation.y=(2-i)*.07;p.g.scale.setScalar(1.02);kus(s,kv(.62,2.2,.1,.05),mat(0x6a3a22),(i-2)*.98,1.1,-.92+.12*Math.abs(i-2));return p});
 kus(s,kv(5,.14,1.5,.04),DREVO,0,1.05,.45);kus(s,kv(4.8,1,.1,.03),mat(0x7a4a26,{roughness:.7}),0,.5,1.1);for(const x of[-1.6,0,1.6])kus(s,kv(1.4,.74,.04,.02),mat(0x8a5a30),x,.52,1.16);
 const l=new T.Group();l.position.set(0,1.36,.8);l.rotation.x=-.98;s.add(l);kus(l,kv(2.1,1.1,.04,.012),mat(0xfffaf0));napis(l,'Nariadenie obce',0,.32,.028,1.9,{v:68,f:'#1c2a50',pomer:5.4,sv:false});for(let i=0;i<4;i++)kus(l,kv(i===3?1:1.65,.04,.006,.002),mat(0x8a93a8),i===3?-.32:0,.06-i*.12,.024);kus(l,va(.11,.11,.015,24),lesk(0xd8152f),.65,-.34,.025,PI/2);
 for(const x of[-1.75,1.75]){kus(s,va(.09,.08,.24,16),lesk(0xbfe6ff),x,1.24,.75);kus(s,kv(.5,.03,.36,.01),mat(0xf4f1ea),x*.93,1.135,.35,0,.2*x)}
 return{s,P,l}})(),k1=kam(35);
// ---------- 2: história, príroda, osobnosť ----------
const z2=(()=>{const s=den({sl:[-5,10,10],R0:9,n:['#2a5ab0','#8cc0ee','#ffe8c0']});chodnik(s,.9,1.7,30);trava(s,1500,-7,7,-6,-.2);kvety(s,90,-6,6,-2.6,-.4);kvety(s,40,-5,5,2.1,3.6);for(let i=0;i<7;i++)domcek(s,-7.5+i*2.5,-9,[0xf4d9a8,0xdfe6d2,0xe9c7a0][i%3],[0xb8442f,0x8a3b2d][i%2],0,1.1);
 const X=[-1.72,0,1.72],G=X.map((x,i)=>{const g=new T.Group();g.position.x=x;s.add(g);tabula(g,['Mlynská','Lipová','Štúrova'][i],0,3.15,-.35,1.52,.56);napis(g,['história','príroda','osobnosť'][i],0,.4,1.82,1.35,{v:96,f:'#fff',bg:'#14284f',pomer:3.6});kus(g,kv(.07,.24,.05,.01),TMAVE,0,.12,1.79);return g});
 /* mlyn */ const m=new T.Group();m.position.set(0,.06,.45);G[0].add(m);kus(m,va(.34,.52,1.35,8),mat(0xf2e2c0,{roughness:.9}),0,.68,0);kus(m,new T.ConeGeometry(.46,.5,8),mat(0xa8452f),0,1.6,0);kus(m,kv(.24,.4,.05,.02),mat(0x7a3f22),0,.22,.49,-.1);
 const lop=new T.Group();lop.position.set(0,1.28,.52);m.add(lop);kus(lop,gu(.08),TMAVE);for(let i=0;i<4;i++){const a=new T.Group();a.rotation.z=i*PI/2;kus(a,kv(.045,.78,.03,.01),DREVO,0,.39,0);kus(a,kv(.2,.54,.02,.008),mat(0xfffaf0),.11,.48,0);lop.add(a)}kus(m,va(.04,.04,.22,10),TMAVE,0,1.28,.42,PI/2);
 /* lipa */ const li=new T.Group();li.position.set(0,.06,.35);G[1].add(li);strom(li,0,0,.72,1);for(let i=0;i<14;i++){const a=i*2.4,r=.5*Math.sqrt((i+.5)/14);kus(li,gu(.05,8),mat(0xffd23e),Math.cos(a)*r,1.35+.5*R(i),.55+.08*R(i+3))}
 /* kniha na podstavci */ const kn=new T.Group();kn.position.set(0,.06,.5);G[2].add(kn);kus(kn,kv(.9,.16,.7,.03),mat(0xb9b0a4),0,.08,0);kus(kn,kv(.6,.75,.46,.04),mat(0xd8d0c2),0,.53,0);kus(kn,kv(.8,.12,.62,.03),mat(0xb9b0a4),0,.96,0);
 const o=new T.Group();o.position.set(0,1.32,.04);o.rotation.x=-.5;kn.add(o);for(const q of[-1,1]){const h=new T.Group();h.rotation.y=-q*.2;kus(h,kv(.5,.64,.07,.015),lesk(0x8a2a20),q*.25,0,-.045);kus(h,kv(.46,.58,.05,.012),mat(0xfffaf0),q*.235,0,.01);for(let i=0;i<5;i++)kus(h,kv(.33,.025,.005,.002),mat(0x6a7390),q*.24,.18-i*.09,.04);o.add(h)}
 return{s,G,lop,o}})(),k2=kam(35);
// ---------- 3: žijúci človek ----------
const z3=(()=>{const s=den({sl:[5,8,9],R0:8,n:['#4a2a6a','#c8688a','#ffc08a'],hm:0xd8a8a0});dom(s,-1.5,-6.5,.2,0xf6e6c2,0x8a3b2d,.8);domcek(s,3,-5,0xdfe6d2,0xb8442f,-.3,1.4);plot(s,-6,6,-2,0x9a6a44);chodnik(s,.8,2.6,30);trava(s,900,-7,7,-5.5,-2.2);strom(s,3.8,-3,.9,4);
 const tb=tabula(s,'Moja ulica',.68,2.85,-.1,2.5,.9),x=kriz(tb.d,2.6);const p=osoba(s,1,{typ:'kratke'});p.g.position.set(-1.2,.08,1.15);p.g.scale.setScalar(1.25);return{s,x,p,tb}})(),k3=kam(35);
// ---------- 4: dve rovnaké tabule ----------
const z4=(()=>{const s=den({sl:[-7,9,8],R0:9,n:['#183a80','#5a8ad0','#f8c890']});ulica(s,.6);trava(s,1000,-7,7,-6,-.6);kvety(s,50,-5,5,-1.5,-.6);
 dom(s,-2.5,-5,.3,0xf4d9a8,0xb8442f,.55);dom(s,2.5,-5,-.3,0xe9c7a0,0xa65a42,.55);domcek(s,0,-8.5,0xc7d6e8,0x8a3b2d,0,1.5);strom(s,0,-3.2,.85,5);strom(s,-4.6,-2.5,.9,2);strom(s,4.6,-2.5,.9,3);
 const a=tabula(s,'Lipová',-1.18,2.45,.3,1.95,.75),b=tabula(s,'Lipová',1.18,2.45,.3,1.95,.75),x=kriz(b.d,2);
 const p=osoba(s,4,{sukna:true});p.g.position.set(0,.08,1.15);p.g.scale.setScalar(.95);return{s,a,b,x,p}})(),k4=kam(35);
// ---------- 5: záver ----------
const z5=(()=>{const s=den({sl:[5,7,9],R0:10,n:['#1c2a70','#c0628c','#ffb860'],hm:0xe0a080});dom(s,-3,-6,.35,0xf4cf7a,0xb8442f,.75);dom(s,3,-6.4,-.35,0xc7d6e8,0x8a3b2d,.75);domcek(s,0,-9,0xf4d9a8,0xa65a42,0,1.7);plot(s,-6,-1.4,-1.4,0x9a6a44);plot(s,1.4,6,-1.4,0x9a6a44);chodnik(s,.9,2.8,30);trava(s,1200,-7,7,-6,-.7);kvety(s,60,-5,5,2.5,4.5);strom(s,-4.3,-3,1,1);strom(s,4.3,-3.2,1,2);
 tabula(s,'Lipová',-1.75,2.75,-.9,1.4,.52);tabula(s,'Mlynská',1.75,2.75,-.9,1.4,.52);
 const m=maskot();m.g.position.set(0,.08,1.3);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,0),osoba(s,2,{ok:true})];lu.forEach((p,i)=>{p.g.position.set(i?1.65:-1.65,.08,.7);p.g.rotation.y=i?-.25:.25});return{s,m,lu}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p,k=os(t,0,.5);p.z(-.15,t,1);p.g.rotation.y=.75;p.h.rotation.x=-.28;p.h.rotation.z=.12*Math.sin(t*2.6);poza(p,[.12,.15],[mix(.1,1.1,k),.25,mix(.2,2.2+.2*Math.sin(t*9),k)]);
  z.q.scale.setScalar(1+.14*Math.sin(t*5));z.q.rotation.z=.12*Math.sin(t*3.2);
  pohlad(k0,[mix(-1.6,.6,os(t,-.5,d)),mix(4.4,3.9,u),mix(14.6,13.2,u)],[0,1.9,0],-115);return[z.s,k0]},
 text:t=>{titul(t+1,['Ako dostane','ulica meno?'],440,108);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.P.forEach((p,i)=>{const k=pruz(t,1.9+i*.13,.45);p.z(mix(.2,1,k),t,i);p.h.rotation.y=.12*Math.sin(t*1.6+i*2)*(1-k);p.h.rotation.x=.14*(1-k);
   poza(p,[.5,.15,.9],[mix(.5,.15,k),mix(.15,2.5,k)+.08*Math.sin(t*6+i)*k,mix(.9,.25,k)])});
  z.l.scale.setScalar(1+.07*Math.sin(clamp((t-.7)/.5)*PI));
  pohlad(k1,[mix(-1.1,1,os(t,-.3,d)),mix(4.9,4.4,u),mix(15.4,14.4,u)],[0,1.65,0],-165);return[z.s,k1]},
 text:t=>{titul(t+.2,['Rozhoduje obec'],430,96);riadok('nariadením, o ktorom',64,524,56,'#fff',700,os(t,.6,.9));riadok('hlasujú poslanci',64,600,68,ZL,700,os(t,1.8,2.1));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,A=[.15,2.1,3];z.G.forEach((g,i)=>{const k=pruz(t,A[i],.5);g.visible=t>A[i];g.scale.set(1,Math.max(.01,k),1)});z.lop.rotation.z=-t*1.7;z.G[1].children[z.G[1].children.length-1].rotation.z=.035*Math.sin(t*2.4);z.o.position.y=1.32+.04*Math.max(0,Math.sin(t*3));z.o.rotation.y=.18*Math.sin(t*1.8);
  pohlad(k2,[mix(-.8,.8,os(t,-.3,d)),mix(5.2,4.6,u),mix(17,16,u)],[0,1.9,0],-165);return[z.s,k2]},
 text:t=>{titul(t+.2,['Čo má meno','pripomínať?'],430,88);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,p=z.p,k=os(t,.1,.5),b=os(t,1.5,1.8);z.x(t-1.25);p.z(mix(.9,-.7,b),t,1);p.g.rotation.y=.2;p.h.rotation.y=mix(0,.5,b);p.h.rotation.x=-.25*b;p.h.rotation.z=.08*Math.sin(t*4);
  poza(p,[.1,.18],[mix(0,.3,k)+.05*Math.sin(t*9)*(1-b),mix(.15,-.22,k),mix(0,1.75,k)]);z.tb.d.rotation.z=.035*Math.sin((t-1.5)*22)*Math.max(0,1-Math.abs(t-1.75)*3);
  pohlad(k3,[mix(1.3,-.5,os(t,-.3,d)),mix(3.8,3.5,u),mix(13.8,12.8,u)],[0,1.95,0],-95);return[z.s,k3]},
 text:t=>{titul(t+.2,['Po žijúcom?'],430,104);riadok('Po žijúcom človeku sa',64,530,56,'#fff',700,os(t,.4,.7));riadok('ulica volať nesmie',64,610,76,ZL,700,os(t,1.1,1.4));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,p=z.p;z.x(t-1.5);z.a.d.scale.setScalar(1+.05*Math.sin(clamp((t-.2)/.5)*PI));z.b.d.scale.setScalar(1+.05*Math.sin(clamp((t-.5)/.5)*PI));z.b.d.rotation.z=-.06*os(t,1.9,2.3);
  p.z(t<1.5?.2:-.6,t,2);p.h.rotation.y=t<1.5?.5*Math.sin(t*4.2):mix(0,.5,os(t,1.5,1.8));p.h.rotation.x=-.2;const k=os(t,.2,.6);poza(p,[.2,mix(.2,.9,k),mix(0,1.2,k)],[.2,mix(.2,.9,k),mix(0,1.2,k)]);
  pohlad(k4,[mix(-.9,.9,os(t,-.3,d)),mix(4.6,4.1,u),mix(15,14,u)],[0,1.8,0],-165);return[z.s,k4]},
 text:t=>{titul(t+.2,['V jednej obci'],430,100);riadok('dve ulice nesmú mať',64,530,56,'#fff',700,os(t,.5,.8));riadok('rovnaké meno',64,612,80,ZL,700,os(t,1.3,1.6));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.08+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i===1?[.3,q,.1]:[.3,.3],i===0?[.3,q,.1]:[.3,.3])});
  pohlad(k5,[mix(1.4,-1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.6,u)],[0,2,0],0);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
