import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek,lavicka}from'../svet-mesto.js';
import{stitok}from'../svet-svetielka.js';
const Z='Zákon č. 369/1990 Zb., § 11 a § 12',ZL='#ffd23e',MO='#9fd4ff';
const ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820),V=new T.Vector3();
const minca=(r=.13)=>{const g=new T.Group();kus(g,va(r,r,r*.3,20),ZLATO);kus(g,va(r*.66,r*.66,r*.34,18),ZLATO2);return g};
const okolie=(s,hl=true)=>{for(const[x,z,v]of[[-4.8,-3.5,1.1],[4.9,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(hl){domcek(s,-5,-7.5,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5.1,-7.8,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55],[0x2b3550,'kratke',0x3b2418],[0xd05a8a,'dlhe',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%8],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%5===2,sukna:i%8===4,...o});s.add(p.g);return p};
const bublina=(t,c,w=.9)=>{const g=new T.Group();kus(g,kv(w,.62,.12,.26),sv(c));kus(g,new T.ConeGeometry(.12,.28,3),sv(c),-.18,-.38,0,PI,0,-.4,[1,1,.4]);napis(g,t,0,0,.08,w*.62,{v:380,f:'#1c2a50',pomer:1.1});return g};
/** Zasadačka: podlaha, stena s oknami, lampy. */
const sala=(o={})=>{const s=izba({bg:['#1c2040','#4a3a68','#8a5a68'],sl:[-4,9,8],si:2.3,am:.45,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff,...o});
 kus(s,new T.BoxGeometry(30,.3,24),mat(0x8a5a3a,{roughness:.55}),0,-.15,0);for(let i=-14;i<15;i++)kus(s,kv(.025,.02,24,.008),mat(0x5e3c24),i*.7,.005,0);
 kus(s,kv(16,9,.3,.05),mat(0xc9aa88,{roughness:.9}),0,4.5,-4.6);kus(s,kv(16,1.5,.36,.05),mat(0x6a4230),0,.75,-4.55);for(const x of[-2.7,0,2.7]){kus(s,kv(1.4,2.2,.1,.04),mat(0xfaf4e8),x,2.9,-4.4);kus(s,new T.PlaneGeometry(1.2,2),sv(0x6a78c0),x,2.9,-4.33);kus(s,kv(.05,2,.03,.01),mat(0xfaf4e8),x,2.9,-4.3);kus(s,kv(1.2,.05,.03,.01),mat(0xfaf4e8),x,2.9,-4.3)}
 return s};
// ========== 0: okrúhly stôl ==========
const z0=(()=>{const s=sala({bg:['#1a2250','#4a4a88','#c07a70']});
 kus(s,va(3.1,3.1,.03,64),mat(0xa0283a,{roughness:1}),0,.02,0);
 const st=mat(0x9a5a30,{roughness:.4});kus(s,new T.TorusGeometry(1.75,.34,4,72),st,0,.92,0,PI/2,0,0,[1,1,.38]);kus(s,va(1.75,1.75,.75,64),mat(0x6a3a22,{side:T.DoubleSide}),0,.4,0).visible=false;for(let i=0;i<10;i++){const a=i/10*2*PI;kus(s,va(.07,.07,.82,10),mat(0x6a3a22),Math.sin(a)*1.75,.42,Math.cos(a)*1.75)}
 // uprostred: znak obce na stojane – domček na koberci
 const d=domcek(s,0,0,0xfbf0d2,0xb8442f,0,.75);
 const P=[...Array(9)].map((_,i)=>{const a=(.2+i/9*1.0)*2*PI-PI*0.04,x=Math.sin(a)*2.3,z=Math.cos(a)*2.3;return{x,z,a}}).filter(o=>!(o.z>1.55&&Math.abs(o.x)<1.1)).map((o,i)=>{const p=osoba(s,i,{sukna:false});p.g.position.set(o.x,.05,o.z);p.g.rotation.y=o.z<0?o.a+PI:(o.a+PI)*.5+(o.x<0?.6:-.6)*1;if(o.z<0)p.g.rotation.y=Math.atan2(-o.x,-o.z+3);p.g.scale.setScalar(.95);kus(s,kv(.34,.012,.26,.003),mat(0xfffaf0),Math.sin(o.a)*1.72,1.06,Math.cos(o.a)*1.72,0,o.a);return p});
 const bu=[['§',0xffd23e],['€',0x9fd4ff],['?',0xffffff],['!',0xff9ab0]].map(([t,c])=>{const g=bublina(t,c,.85);s.add(g);return g});
 for(const x of[-1.9,1.9]){kus(s,va(.03,.03,1.6,8),ZLATO,x,5.4,-1);kus(s,new T.ConeGeometry(.42,.34,28,1,true),lesk(0x2b3550),x,4.5,-1);kus(s,gu(.13),sv(0xffe8a8),x,4.35,-1);svit(s,0xffc266,x,4.35,-.9,2.4,.45)}
 return{s,P,bu,d}})(),k0=kam(35);
// ---------- obecný úrad ----------
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
// ========== 1: tri mesiace ==========
const z1=(()=>{const s=svet({sl:[-6,9,9],R0:10,n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0,si:2.8});urad(s,0,-5.6,1);okolie(s);chodnik(s,.8,7,30);trava(s,1600,-7,7,4.6,9);
 const M=[0,1,2].map(i=>{const g=new T.Group();g.position.set((i-1)*1.55,0,-.4+(i===1?-.25:0));for(const x of[-.48,.48])kus(g,va(.04,.05,1.5,8),mat(0x6a4228),x,.75,-.12);const l=new T.Group();l.position.y=2.6;g.add(l);kus(l,kv(1.38,1.75,.1,.07),lesk(0xfffdf6),0,-.87,0);kus(l,kv(1.4,.44,.14,.06),lesk(0xc8102e),0,-.08,.01);napis(l,'mesiac',0,-.08,.09,1.2,{v:120,pomer:3});for(let r=0;r<4;r++)for(let c=0;c<6;c++)kus(l,kv(.14,.14,.02,.03),mat((r*6+c)%11===8?0xc8102e:0xc4cbdd),(c-2.5)*.19,-.5-r*.22,.06);for(const x of[-.4,.4])kus(l,new T.TorusGeometry(.08,.024,8,18),lesk(0xc9ccd2),x,.18,0,0,PI/2);s.add(g);return{g,l}});
 const fajka=new T.Group();kus(fajka,va(.42,.42,.08,32),lesk(0x1fa050),0,0,0,PI/2);kus(fajka,kv(.09,.22,.04,.01),sv(0xffffff),-.1,-.04,.06,0,0,.75);kus(fajka,kv(.09,.4,.04,.01),sv(0xffffff),.08,.03,.06,0,0,-.65);s.add(fajka);
 const zv=new T.Group();kus(zv,new T.LatheGeometry([[0,.55],[.2,.52],[.27,.25],[.3,.1],[.44,0]].map(p=>new T.Vector2(...p)),28),lesk(0xffc23d),0,-.55,0);kus(zv,gu(.09,12),lesk(0xe8a820),0,-.6,0);kus(zv,new T.TorusGeometry(.09,.03,8,18),lesk(0xe8a820),0,.04,0);s.add(zv);
 const vl=[...Array(3)].map(()=>{const e=kus(s,new T.TorusGeometry(.6,.025,8,48,1.3),sv(0xffe08a),0,0,0);e.castShadow=false;return e});
 const P=[0,1,2,3].map(i=>{const p=osoba(s,[0,2,5,7][i]);p.g.scale.setScalar(.78);return p});return{s,M,fajka,zv,vl,P}})(),k1=kam(35);
// ========== 2: rozpočet, dane, majetok ==========
const kolac=()=>{const g=new T.Group(),C=[0x2f6fd6,0x3fae8a,0xffa62b,0xd8152f],U=[0,.34,.62,.82,1];const diely=C.map((c,i)=>{const sh=new T.Shape(),a=U[i]*2*PI,b=U[i+1]*2*PI;sh.moveTo(0,0);sh.absarc(0,0,.95,a,b,false);sh.lineTo(0,0);const ge=new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:32});ge.rotateX(-PI/2);const e=kus(g,ge,lesk(c));e.userData=(a+b)/2;return e});return{g,diely}};
const klucik=()=>{const g=new T.Group();kus(g,new T.TorusGeometry(.2,.07,10,28),ZLATO,0,.45,0);kus(g,va(.06,.06,.75,12),ZLATO,0,-.1,0);for(const y of[-.4,-.25])kus(g,kv(.22,.08,.08,.02),ZLATO,.13,y,0);return g};
const z2=(()=>{const s=svet({sl:[-6,12,9],R0:12,n:['#1c2c66','#5f7fc4','#ffc79a'],hm:0xb9b4cc,si:2.6});
 const G=[[-.85,-3.7],[.9,-.3],[-.85,3.1]].map(([x,z],i)=>{const g=new T.Group();g.position.set(x,0,z);s.add(g);kus(g,va(2.05,1.8,.5,40),mat(0x7a5a40,{roughness:1}),0,.1,0,0,0,0,[1,1,.82]);kus(g,va(2.15,2.1,.16,40),mat([0xd8c8a4,0x86bd62,0xb9b4ae][i],{roughness:1}),0,.4,0,0,0,0,[1,1,.82]);const v=new T.Group();v.position.y=.48;g.add(v);return v});
 // rozpočet: koláč a mince
 const g0=G[0];const k=kolac();k.g.position.set(-.35,.3,.1);k.g.scale.setScalar(1.1);g0.add(k.g);const st=[[1.05,.1,11],[1.35,.45,7],[1,.75,4]].map(([x,z,n])=>{const g=new T.Group();g.position.set(x,0,z);for(let i=0;i<n;i++){const m=minca(.19);m.position.set((R(i+n)-.5)*.05,.04+i*.062,(R(i*3)-.5)*.05);g.add(m)}g0.add(g);return g});
 // dane: dom, kôš na odpad, pes a pokladnička
 const g1=G[1];domcek(g1,-.75,-.35,0xf4d9a8,0xb8442f,.25,1.05);const pr=new T.Group();pr.position.set(.85,.0,.15);g1.add(pr);kus(pr,gu(.5,28),lesk(0xff8fb0),0,.62,0,0,0,0,[1.2,1,1]);kus(pr,va(.17,.19,.18,20),lesk(0xff7aa0),.62,.66,0,0,0,PI/2);for(const z of[-.06,.06])kus(pr,gu(.03,8),mat(0x7a2a44),.72,.66,z);for(const z of[-.18,.18]){kus(pr,new T.ConeGeometry(.12,.24,10),lesk(0xff7aa0),.32,1.08,z);kus(pr,gu(.045,8),mat(0x15181e),.54,.8,z*.9)}for(const x of[-.3,.3])for(const z of[-.24,.24])kus(pr,va(.09,.08,.22,10),lesk(0xff7aa0),x,.11,z);kus(pr,kv(.28,.03,.08,.01),mat(0x7a2a44),0,1.12,0);const let1=[...Array(4)].map(()=>{const m=minca(.16);g1.add(m);return m});
 // obchody s majetkom: pozemok, kľúč, podanie ruky
 const g2=G[2];kus(g2,kv(1.5,.05,1,.01),mat(0x6fa84f,{roughness:1}),0,.02,-.45);for(const x of[-.7,0,.7])for(const z of[-.95,.05])kus(g2,va(.035,.035,.35,8),lesk(0xd8152f),x,.18,z);
 const a=osoba(g2,1,{ok:false}),b=osoba(g2,6);a.g.position.set(-.85,0,.35);a.g.rotation.y=1.05;b.g.position.set(.85,0,.35);b.g.rotation.y=-1.05;const kl=klucik();g2.add(kl);
 for(const[x,z,v]of[[-4.6,-9,1.3],[3.6,-9.6,1.5],[4.6,-5,1.1],[-4.8,0,1],[4.6,3.2,.9],[-5,6.5,.9],[1.4,-12,1.6],[-2,-14,1.7]])strom(s,x,z,v,Math.round(x*3+30));for(let i=0;i<14;i++)smrek(s,-20+i*3,-17-3*R(i),1.6+R(i+2));for(let i=0;i<260;i++)kus(s,gu(.075,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),(R(i+11)-.5)*11,.12,(R(i+511)-.5)*17);trava(s,3000,-7,7,-10,9);
 return{s,G,k,st,pr,let1,a,b,kl}})(),k2=kam(33);
// ========== 3: územný plán ==========
const z3=(()=>{const s=sala({bg:['#141c40','#34508a','#c88a70'],sl:[-5,10,7],si:2.4,am:.5});
 kus(s,kv(5,.18,5.4,.05),mat(0x6a3a22,{roughness:.5}),0,.9,.1);for(const x of[-2.2,2.2])for(const z of[-2.3,2.5])kus(s,va(.1,.08,.85,12),mat(0x6a3a22),x,.42,z);
 const plan=new T.Group();plan.position.set(0,1.02,.1);s.add(plan);kus(plan,kv(4.6,.06,5,.02),mat(0xfbf6e8),0,0,0);
 // farebné plochy
 const PL=[[-1.15,-1.3,1.9,2,0x7cc860],[1.15,-1.3,1.9,2,0xffd23e],[-1.15,1.2,1.9,2.2,0xf08a6a],[1.15,1.2,1.9,2.2,0x8ab4ff]].map(([x,z,w,h,c])=>{const e=kus(plan,kv(w,.05,h,.015),mat(c,{roughness:.9}),x,.05,z);return e});
 kus(plan,kv(4.5,.02,.28,.005),mat(0x6a6e80),0,.09,-.1);kus(plan,kv(.28,.02,4.9,.005),mat(0x6a6e80),0,.092,0);const ci=[...Array(2)].map((_,i)=>{const g=new T.Group();kus(g,kv(.34,.12,.18,.05),lesk(i?0xd8152f:0x2f6fd6),0,.08,0);kus(g,kv(.18,.11,.16,.04),lesk(0xf6f4ee),-.02,.17,0);plan.add(g);return g});
 // les, domy, dielne, voda
 for(let i=0;i<14;i++){const x=-1.95+R(i)*1.55,z=-2.15+R(i+30)*1.7;kus(plan,va(.025,.03,.12,6),mat(0x6b4630),x,.13,z);kus(plan,new T.ConeGeometry(.13,.34,10),mat(0x2d6e4a),x,.33,z)}
 const domy=[[.65,-1.8,0xf6e6c2,0xb8442f],[1.55,-1.7,0xfbfaf6,0x8a3b2d],[.7,-.8,0xc7d6e8,0xa65a42],[1.6,-.75,0xf4d9a8,0xb8442f]].map(([x,z,c,k])=>domcek(plan,x,z,c,k,0,.36));
 for(let i=0;i<2;i++){const x=-1.6+i*.75;kus(plan,kv(.55,.3,.75,.02),mat(0xd8dce6),x,.22,1.55);kus(plan,va(.07,.08,.55,10),mat(0xa65a42),x+.15,.4,1.3)}kus(plan,va(.55,.55,.03,32),lesk(0x3fb0f0),1.45,.09,1.7,0,0,0,[1,1,.8]);
 // žeriav
 const z=new T.Group();z.position.set(.45,.08,.75);plan.add(z);const zl=lesk(0xffa928);for(const x of[-.07,.07])for(const q of[-.07,.07])kus(z,kv(.035,1.7,.035,.008),zl,x,.85,q);for(let i=0;i<7;i++){kus(z,kv(.19,.02,.02,.004),zl,0,.15+i*.23,.07,0,0,i%2?.8:-.8)}const rm=new T.Group();rm.position.y=1.72;z.add(rm);kus(rm,kv(1.55,.09,.09,.015),zl,.5,.04,0);kus(rm,kv(.26,.2,.2,.03),mat(0x3a4458),-.36,.02,0);kus(rm,kv(.2,.22,.2,.04),lesk(0xf6f4ee),0,-.1,.02);const lano=kus(rm,va(.008,.008,1,6),mat(0x222a38),1.05,-.4,0),blok=kus(rm,kv(.26,.2,.26,.03),lesk(0xd8152f),1.05,-.9,0);
 const P=[[-2.85,-1.2,1.2],[2.85,-1.2,-1.2],[-1.3,-3.15,.25],[1.35,-3.15,-.25]].map(([x,q,r],i)=>{const p=osoba(s,[0,1,2,3][i],{sukna:false});p.g.position.set(x,.05,q);p.g.rotation.y=r;p.g.scale.setScalar(1.05);return p});
 return{s,plan,PL,domy,rm,lano,blok,P,ci}})(),k3=kam(35);
// ========== 4: otvorené dvere ==========
const z4=(()=>{const s=svet({sl:[-6,8,10],R0:9,n:['#101a50','#6a4a98','#ff9a68'],hm:0xa87898,si:2.2});
 const c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2);for(const x of[-2.45,2.45])kus(s,kv(2.6,5,.6,.05),c,x,2.5,-.6);kus(s,kv(2.5,1.9,.6,.05),c,0,4.05,-.6);strecha(s,0xb8442f,7.8,1.8,1,5);for(const x of[-1.22,1.22])kus(s,kv(.2,3.2,.7,.05),b,x,1.6,-.55);kus(s,kv(2.66,.24,.72,.05),b,0,3.2,-.55);
 for(const x of[-2.35,2.35])okno(s,x,1.9,-.28,0,1.05);
 // vnútro sály
 kus(s,kv(2.4,3.1,.1,.02),sv(0xffd9a0),0,1.55,-2.1).castShadow=false;kus(s,kv(2.4,.06,1.6,.01),mat(0x8a5a3a),0,.03,-1.4);kus(s,kv(1.7,.1,.45,.03),mat(0x9a5a30),0,.85,-1.7);for(const[x,k]of[[-.55,0xffffff],[.05,0x2f6fd6],[.6,0xd8152f]]){kus(s,gu(.17,16),mat(0xf0b98f),x,1.45,-1.95);kus(s,ka(.19,.25),mat(k===0xffffff?0x3fae8a:k),x,1.05,-1.95);kus(s,gu(.18,14),mat(0x3b2418),x,1.55,-2)}
 const D=[-1,1].map(k=>{const g=new T.Group();g.position.set(k*1.1,0,-.3);kus(g,kv(1.1,3,.1,.03),mat(0x7a3f22),-k*.55,1.5,0);for(const y of[.75,2])kus(g,kv(.8,.9,.05,.03),mat(0x8f4e2a),-k*.55,y,.055);kus(g,gu(.07,12),ZLATO,-k*.98,1.4,.1);s.add(g);return g});
 kus(s,kv(2.9,.62,.1,.06),lesk(0x1c3a66),0,3.82,-.22);napis(s,'ZASADNUTIE',0,3.82,-.16,2.7,{v:80,pomer:5.2});svit(s,0xffc070,0,1.7,.1,4.5,.35);
 for(let i=0;i<2;i++)kus(s,kv(3+i*.6,.12,.5,.03),mat(0xb9b0a4),0,.12-i*.07,-.05+i*.42);chodnik(s,2.6,4.4,30);trava(s,600,-7,-2.6,.4,5);trava(s,600,2.6,7,.4,5);lampa(s,-3.2,.8);lampa(s,3.2,.8,PI);for(const[x,z,v]of[[-5,-1,1],[5,-1,1.1]])strom(s,x,z,v,Math.round(x+9));
 const tab=new T.Group();tab.position.set(1.7,0,1.25);tab.rotation.y=-.3;s.add(tab);for(const x of[-.4,.4])kus(tab,va(.04,.05,1.4,8),mat(0x6a4228),x,.7,-.04);kus(tab,kv(1.05,.85,.09,.05),mat(0xfffaf0,{emissive:0x222222}),0,1.45,0);napis(tab,'PROGRAM',0,1.7,.055,.9,{v:100,f:'#c8102e',pomer:3.6});for(let i=0;i<4;i++)kus(tab,kv(.72,.035,.01,.003),mat(0x6a7698),0,1.5-i*.12,.05);
 const P=[0,3,7].map(i=>{const p=osoba(s,i);p.g.scale.setScalar(.95);return p});const ty=osoba(s,1);ty.g.scale.setScalar(1.2);return{s,D,P,ty}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.4,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);for(const x of[-2.4,2.4]){const l=lavicka();l.scale.setScalar(.6);l.position.set(x,.06,-1.6);l.rotation.y=x<0?.4:-.4;s.add(l)}
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,0),osoba(s,2)];[[-1.6,.7,.25],[1.65,.7,-.25]].forEach(([x,z,r],i)=>{lu[i].g.position.set(x,.06,z);lu[i].g.rotation.y=r});
 const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,lu,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.P.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.y=.3*Math.sin(t*2.4+i*1.9);const g=Math.max(0,Math.sin(t*4+i*2.1));poza(p,[.6,.1,.8],i%3===1?[.6+.8*g,.3,.9]:[.6,.1,.8])});
  z.bu.forEach((b,i)=>{const x=[-1.75,-.55,.65,1.75][i],y=[2.75,3.45,3,3.55][i];b.position.set(x,y+.1*Math.sin(t*4+i*2),-1.2+(i%2)*.5);b.scale.setScalar(Math.max(.001,pruz(t+.55,i*.28,.4)))});z.d.rotation.y=.35*Math.sin(t*1.6);
  pohlad(k0,[mix(-3,.8,os(t,-.5,d)),mix(8.4,7.4,u),mix(14.6,13,u)],[0,1.4,-.4],-190);return[z.s,k0]},
 text:t=>{titul(t+1,['Čo sa deje na','zastupiteľstve?'],440,102);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.M.forEach(({g,l},i)=>{const a=.15+i*.55;g.scale.setScalar(Math.max(.001,pruz(t+.25,a,.4)));l.rotation.x=.22*Math.sin((t-a)*9)*Math.exp(-2.5*Math.max(0,t-a))});
  z.fajka.position.set(2.1,3.05,-.15);z.fajka.scale.setScalar(Math.max(.001,pruz(t,1.9,.4)));z.fajka.rotation.z=.12*Math.sin(t*5);z.zv.position.set(1.55,3.95,-.2);z.zv.rotation.z=.45*Math.sin(t*10)*os(t,1.7,1.9)+.06*Math.sin(t*3);z.zv.scale.setScalar(Math.max(.001,pruz(t,1.5,.4)));
  z.vl.forEach((e,i)=>{const k=(t*1.3+i/3)%1,str=i%3;e.position.set(1.55,3.55,-.2);e.scale.setScalar(.7+k*.9);e.rotation.z=-.65+PI/2*0;e.visible=t>1.8&&k<.8});z.vl.forEach((e,i)=>{e.rotation.z=i===0?-.65:i===1?PI-.65:-.65;});
  z.P.forEach((p,i)=>{const a=os(t,-.6+i*.35,2.4+i*.35),x=mix(i%2?3.6:-3.6,(i%2?1:-1)*(.35+(i>1?.5:0)),a),q=mix(2.6+i*.2,1.75-i*.28,a),ide=a<.98?1:0;p.g.position.set(x,.06+.05*Math.abs(Math.sin(t*9+i))*ide,q);p.g.rotation.y=ide?(i%2?-1.9:1.9):PI;p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+i+j*PI)*ide);p.z(1,t,i);poza(p,[.4*Math.sin(t*9+i)*ide,.15],[-.4*Math.sin(t*9+i)*ide,.15])});
  pohlad(k1,[mix(-1.8,1.2,os(t,-.3,d)),mix(4.6,4,u),mix(16.4,15,u)],[0,2,0],-170);return[z.s,k1]},
 text:t=>{titul(t+.3,['Zísť sa musia'],430,96);riadok('aspoň raz',64,520,56,'#fff',700,os(t,.2,.5));cislo(t-.45,'za tri mesiace',660,122,ZL);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,A=[.5,1.5,2.75];z.G.forEach((g,i)=>g.parent.position.y=.05*Math.sin(t*2.2+i*2)+.35*Math.sin(clamp((t-A[i])/.5)*PI));
  z.k.g.rotation.y=.5*t;z.k.diely.forEach((e,i)=>{const a=e.userData,v=.18*Math.max(0,Math.sin(t*3-i*1.5));e.position.set(Math.cos(a)*v,.02*i,-Math.sin(a)*v)});z.st.forEach((g,i)=>g.scale.y=Math.max(.05,pruz(t,.2+i*.2,.6)));
  z.let1.forEach((m,i)=>{const k=(t*.9+i/4)%1;m.position.set(mix(-.3,.85,k),mix(1.5,1.2,k)+1*Math.sin(k*PI),mix(-.3,.15,k));m.rotation.set(PI/2,t*5+i,0);m.scale.setScalar(k>.93?.01:1)});z.pr.scale.setScalar(1+.06*Math.max(0,Math.sin(t*2*PI*.9)));
  z.a.z(1,t,0);z.b.z(1,t,1);const h=os(t,2.6,3.1),tr=.09*Math.sin(t*9)*h;poza(z.a,[.2,.15],[mix(.2,1.15+tr,h),-.15,.35]);poza(z.b,[mix(.2,1.15+tr,h),-.15,.35],[.2,.15]);z.kl.position.set(0,1.95+.12*Math.sin(t*5),.35);z.kl.rotation.set(0,t*2.5,.35);z.kl.scale.setScalar(Math.max(.001,pruz(t,2.9,.4)));
  pohlad(k2,[mix(-.8,.8,u),mix(18,17,u),mix(16.6,15.8,u)],[0,.8,-.1],-75);return[z.s,k2]},
 text:t=>{titul(t+.2,['Schvaľujú'],430,96);[['rozpočet',0,.5,.3,1.3,-.2,70,120],['miestne dane',1,1.5,.2,1.9,-.3,70,40],['obchody s majetkom',2,2.75,0,2.5,0,45,100]].forEach(([n,i,a,x,y,q,dy,dx])=>{const g=z2.G[i].parent.position;stitok(k2,[g.x+x,g.y+y,g.z+q],n,{f:ZL,v:52,dy,dx,a:os(t,a,a+.25)})});zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3;z.PL.forEach((e,i)=>{const k=pruz(t,.2+i*.3,.45);e.scale.set(Math.max(.001,k),1,Math.max(.001,k))});z.domy.forEach((g,i)=>g.scale.setScalar(Math.max(.001,.36*pruz(t,1.5+i*.35,.4))));
  z.rm.rotation.y=.9+.8*Math.sin(t*.9);const l=.55+.35*(.5+.5*Math.sin(t*1.8));z.lano.scale.y=l;z.lano.position.y=-l/2;z.blok.position.y=-l-.1;
  z.ci.forEach((g,i)=>{const k=(t*.23+i*.5)%1;g.position.set(i?.07:mix(-2.1,2.1,k),.1,i?mix(2.3,-2.3,k):-.1);g.rotation.y=i?PI/2:0});
  z.P.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.x=.18;p.h.rotation.y=.2*Math.sin(t*1.7+i*2);const g=.5+.5*Math.sin(t*2.5+i*2.2);poza(p,i===0?[.4,.1,.4]:[.4,.15,.5],i===0?[.9+.35*g,.25,.2]:[.4,.15,.5])});
  pohlad(k3,[mix(-2.6,1.4,os(t,-.3,d)),mix(11.6,10.6,u),mix(14.6,13.6,u)],[0,1,-.2],-170);return[z.s,k3]},
 text:t=>{titul(t,['Územný plán'],430,104);riadok('teda o tom,',64,532,52,MO,700,os(t,.9,1.2));riadok('kde sa bude stavať',64,610,72,ZL,700,os(t,1.6,1.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,o=os(t,0,.8);z.D[0].rotation.y=-1.85*o;z.D[1].rotation.y=1.85*o;
  z.P.forEach((p,i)=>{const a=os(t,-.5+i*.55,2.2+i*.55),x=mix([-2.6,2.6,-2.2][i],[-.35,.35,0][i],a),q=mix([2.2,1.8,3][i],-.5,a),ide=a<.99?1:0;p.g.position.set(x,.08+.05*Math.abs(Math.sin(t*9+i))*ide,q);p.g.rotation.y=Math.atan2([-.35,.35,0][i]-[-2.6,2.6,-2.2][i],-.5-[2.2,1.8,3][i]);p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+i+j*PI)*ide);p.z(1,t,i);poza(p,[.4*Math.sin(t*9+i)*ide,.15],[-.4*Math.sin(t*9+i)*ide,.15])});
  z.ty.g.position.set(-1.5,.06+.05*Math.abs(Math.sin(t*5))*os(t,1.6,2),1.9);z.ty.g.rotation.y=.4;z.ty.z(1,t,2);const m=os(t,1.6,2);poza(z.ty,[.1,.15],[mix(.1,.35,m),mix(.15,2.3,m)+.22*m*Math.sin(t*9),mix(0,.3,m)]);
  pohlad(k4,[mix(1.8,-.6,os(t,-.3,d)),mix(3.6,3.2,u),mix(15,13.2,u)],[0,2.1,0],-170);return[z.s,k4]},
 text:t=>{titul(t,['Rokovanie je','zásadne verejné'],420,90);riadok('Prísť môžeš aj ty.',64,660,62,ZL,700,os(t,1.5,1.8));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i===1?[.3,q,.1]:[.3,.3],i===0?[.3,q,.1]:[.3,.3])});
  z.hv.forEach((h,i)=>{const k=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*k,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(k*PI)});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.4,u)],[0,2,0],-50);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-1.5,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
