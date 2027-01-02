import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,oko,clovek,maskot,poza,svet,izba,strom,smrek,trava,chodnik,lampa,plot,strecha,okno,dom,nadoba,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{domcek,lavicka}from'../svet-mesto.js';
const Z='Zákony č. 582/2004 Z. z. a č. 282/2002 Z. z.';
const ZL='#ffd23e',MO='#9fd4ff',ZLATO=lesk(0xffc23d),ZLATO2=lesk(0xe8a820);
const minca=(r=.13)=>{const g=new T.Group();kus(g,va(r,r,r*.3,24),ZLATO);kus(g,va(r*.66,r*.66,r*.34,20),ZLATO2);return g};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const urad=(s,x,z,m=1)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 kus(g,kv(1.5,2.2,1.5,.05),c,0,4.4,.35);kus(g,kv(1.68,.16,1.68,.04),b,0,5.52,.35);kus(g,new T.ConeGeometry(1.15,1.3,4),lesk(0x3f8a78),0,6.25,.35,0,PI/4);kus(g,gu(.12),ZLATO,0,7,.35);
 kus(g,va(.42,.42,.08,32),mat(0xfffaf0),0,4.75,1.14,PI/2);kus(g,kv(.05,.28,.02,.01),mat(0x222a38),0,4.87,1.2);kus(g,kv(.22,.05,.02,.01),mat(0x222a38),.09,4.75,1.2);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,2.02,1.3,2.3,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const skaluj=(o,k,m=1)=>o.scale.setScalar(Math.max(.001,k)*m);
// ---------- psík (hlavou k +z) ----------
const pes=({a=0xd9953f,b=0xf6dfb0,usi='visiace',obojok=0xd8152f,flak,m=1}={})=>{const g=new T.Group(),A=mat(a,{roughness:.85}),B=mat(b,{roughness:.85}),C=mat(0x17161a,{roughness:.3});
 const te=new T.Group();g.add(te);kus(te,ka(.235,.36),A,0,.47,-.04,PI/2);kus(te,gu(.265),A,0,.5,.16,0,0,0,[1,1.05,.95]);kus(te,gu(.2),B,0,.45,.275,0,0,0,[.85,1.05,.75]);
 for(const x of[-.16,.16])for(const z of[.24,-.28]){kus(te,ka(.072,.25),A,x,.24,z);kus(te,gu(.095,14),B,x,.07,z+.035,0,0,0,[1,.75,1.25])}for(const x of[-.17,.17])kus(te,gu(.15,18),A,x,.42,-.25,0,0,0,[.75,1.1,1]);
 if(flak!==undefined){const F=mat(flak,{roughness:.85});kus(te,gu(.15,18),F,.12,.6,-.13,0,0,0,[1,.6,1.2]);kus(te,gu(.11,16),F,-.17,.5,.02,0,0,0,[.55,1,1.1])}
 const oh=new T.Group();oh.position.set(0,.57,-.43);te.add(oh);kus(oh,ka(.06,.3),A,0,.16,-.08,-.5);kus(oh,gu(.075,14),B,0,.34,-.17);
 const h=new T.Group();h.position.set(0,.88,.34);te.add(h);kus(h,ka(.13,.14),A,0,-.19,-.09,.45);kus(h,gu(.29,32),A,0,0,0,0,0,0,[1.05,.98,.95]);kus(h,gu(.165,24),B,0,-.1,.23,0,0,0,[1.05,.8,1]);kus(h,gu(.065,16),C,0,-.045,.39,0,0,0,[1.3,.9,.9]);
 const oci=[-1,1].map(x=>oko(h,x*.115,.065,.25,.85));const jaz=kus(h,gu(.055,14),mat(0xff6f86),0,-.23,.3,.3,0,0,[1,1.3,.45]);kus(h,new T.TorusGeometry(.055,.011,8,20,PI),C,0,-.14,.375,0,0,PI);
 if(flak!==undefined)kus(h,gu(.11,16),mat(flak,{roughness:.85}),-.14,.09,.2,0,-.4,0,[1,1.1,.5]);
 const U=mat(new T.Color(a).multiplyScalar(.65).getHex(),{roughness:.85}),us=[-1,1].map(x=>{const e=new T.Group();h.add(e);if(usi==='visiace'){e.position.set(x*.25,.14,-.02);kus(e,gu(.13,18),U,x*.05,-.16,0,0,0,x*.28,[.6,1.55,.42])}else{e.position.set(x*.17,.22,-.02);kus(e,new T.ConeGeometry(.115,.3,18),U,x*.02,.12,0,0,0,-x*.22,[1,1,.55]);kus(e,new T.ConeGeometry(.06,.18,14),mat(0xf0a0a8),x*.02,.1,.04,0,0,-x*.22,[1,1,.4])}return e});
 kus(te,new T.TorusGeometry(.17,.035,10,28),lesk(obojok),0,.72,.27,PI/2+.45);kus(te,va(.05,.05,.02,16),ZLATO,0,.64,.46,PI/2-.2);
 g.scale.setScalar(m);return{g,h,oh,te,z(t,f=0){oh.rotation.z=.55*Math.sin(t*11+f);h.rotation.z=.14*Math.sin(t*1.7+f*2);h.rotation.y=.12*Math.sin(t*1.1+f);us.forEach((e,i)=>e.rotation.z=(i?1:-1)*.07*Math.max(0,Math.sin(t*5+f)));jaz.scale.y=1.3+.3*Math.sin(t*9+f);te.position.y=.012*Math.sin(t*6+f);const bl=((t+f*.9)%3.3)/.15,k=bl<1?Math.sin(bl*PI):0;oci.forEach(o=>o.scale.y=1-.9*k)}}};
const PSY=[{a:0xd9953f,b:0xf8e2b4},{a:0xf4f0e8,b:0xfffdf8,flak:0x8a5030,usi:'stojace',obojok:0x2f6fd6},{a:0x33292a,b:0xc07a3a,obojok:0x3fae8a,usi:'stojace'},{a:0x8a5532,b:0xe8c08a,obojok:0xffc21a},{a:0x9aa0ac,b:0xf0f0f2,obojok:0xd05a8a}];
const cenovka=(t='?',c=0xffd23e)=>{const g=new T.Group(),s=new T.Shape([[-.55,0],[-.27,.33],[.5,.33],[.5,-.33],[-.27,-.33]].map(p=>new T.Vector2(...p))),e=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.03,bevelThickness:.02});e.translate(0,0,-.035);kus(g,e,lesk(c));kus(g,new T.TorusGeometry(.06,.018,8,20),mat(0x6a4228),-.3,0,.06);napis(g,t,.1,0,.075,.62,{v:t.length>1?190:420,f:'#1c2a50',pomer:1.1});return g};
const kostka=(m=1)=>{const g=new T.Group(),k=mat(0xfff6e2,{roughness:.5});kus(g,ka(.045,.22),k,0,0,0,0,0,PI/2);for(const x of[-.15,.15])for(const y of[-.05,.05])kus(g,gu(.062,12),k,x,y,0);g.scale.setScalar(m);return g};
const miska=(s,x,z,c=0x2f6fd6)=>{const g=new T.Group();g.position.set(x,0,z);kus(g,va(.2,.25,.13,28),lesk(c),0,.07,0);for(let i=0;i<12;i++)kus(g,gu(.045,8),mat(0x9a6434),(R(i)-.5)*.24,.14+.02*R(i+1),(R(i+2)-.5)*.24);s.add(g);return g};
const kvety=(s,n,x0,x1,z0,z1)=>{for(let i=0;i<n;i++)kus(s,gu(.055,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),mix(x0,x1,R(i+11)),.09,mix(z0,z1,R(i+511)))};
const dedina=s=>{for(const[x,z,c,k,r,m]of[[-3.6,-5.4,0xf4d9a8,0xb8442f,.35,1.25],[-1.3,-6.6,0xc7d6e8,0x8a3b2d,.1,1.3],[1.2,-6.2,0xfbfaf6,0xa65a42,-.15,1.25],[3.5,-5.2,0xe8b4a0,0xb8442f,-.4,1.2],[-2.6,-9.5,0xdfe6d2,0xa65a42,0,1.5],[2.6,-9.8,0xf6e6c2,0x8a3b2d,0,1.5]])domcek(s,x,z,c,k,r,m);
 /* kostol */ const m=mat(0xfff1d6);kus(s,kv(.9,3.4,.9,.04),m,.1,1.7,-9);kus(s,new T.ConeGeometry(.75,1.5,4),lesk(0x3f8a78),.1,4.15,-9,0,PI/4);kus(s,gu(.1),ZLATO,.1,5,-9);
 for(const[x,z,v]of[[-4.8,-2.6,1],[4.9,-2.8,.95],[-6,-10,1.6],[6,-10,1.6]])strom(s,x,z,v,Math.round(x+20));for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
// ========== 0: psíky pri dedine ==========
const z0=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#2a4a9a','#80b0e8','#ffd8a8'],hm:0xc8c0c8,si:3});dedina(s);plot(s,-6,6,-3.6);chodnik(s,-2.4,1.4,30);trava(s,2600,-7,7,-1.5,8);kvety(s,220,-6,6,-1.5,7);
 const P=[[0,-1.3,.9,.4,1.5],[1,.2,1.7,-.1,1.05],[2,1.45,.5,-.45,1.3]].map(([i,x,z,r,m])=>{const p=pes({...PSY[i],m});p.g.position.set(x,0,z);p.g.rotation.y=r;s.add(p.g);const c=cenovka();s.add(c);return{p,c,x,z,m}});
 return{s,P}})(),k0=kam(35);
// ========== 1: viac ako šesť mesiacov ==========
const z1=(()=>{const s=izba({bg:['#20306a','#5a6ab0','#f0b890'],sl:[-4,9,8],si:2.3,am:.45,hem:[0xfff0d8,0x4a3a4a],kon:0x7ab0ff});
 kus(s,new T.BoxGeometry(30,.3,20),mat(0xb07a4a,{roughness:.55}),0,-.15,0);for(let i=-14;i<15;i++)kus(s,kv(.025,.02,20,.008),mat(0x7a5030),i*.7,.005,0);kus(s,kv(16,10,.3,.05),mat(0xf0d2a8,{roughness:.9}),0,5,-2.6);kus(s,kv(16,1.4,.36,.05),mat(0x8a5a3a),0,.7,-2.55);
 kus(s,va(1.45,1.5,.07,48),mat(0xa0283a,{roughness:1}),0,.03,.7,0,0,0,[1,1,.75]);
 const kal=new T.Group();kal.position.set(0,2.75,-2.25);s.add(kal);kus(kal,kv(3.55,2.65,.14,.1),mat(0x8a5a3a,{roughness:.5}));
 const L=[...Array(6)].map((_,i)=>{const g=new T.Group();g.position.set((i%3-1)*1.1,.63-Math.floor(i/3)*1.24,.12);kal.add(g);kus(g,kv(.96,1.08,.08,.06),lesk(0xfffdf6));kus(g,kv(.98,.32,.11,.05),lesk(0xc8102e),0,.4,.005);napis(g,'mesiac',0,.4,.075,.8,{v:130,pomer:3});for(let r=0;r<3;r++)for(let c=0;c<5;c++)kus(g,kv(.11,.11,.02,.025),mat(0xc4cbdd),(c-2)*.16,.08-r*.2,.05);kus(g,new T.TorusGeometry(.06,.018,8,18),lesk(0xc9ccd2),0,.56,0,0,PI/2);return g});
 const p=pes({...PSY[3],m:1.45});p.g.position.set(-.25,.06,.55);p.g.rotation.y=.35;s.add(p.g);miska(s,1.25,.9);const k=kostka(1.1);k.position.set(-1.45,.13,1.25);k.rotation.y=.5;s.add(k);return{s,L,p}})(),k1=kam(35);
// ========== 2: sadzbu určuje obec ==========
const z2=(()=>{const s=svet({sl:[-6,9,9],R0:10,n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0,si:2.8});urad(s,1.05,-5.6,.95);for(const[x,z,v]of[[-4.8,-3.5,1.1],[4.9,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));domcek(s,-5,-7.5,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5.1,-7.8,0xe8b4a0,0xa65a42,-.3,1.7);for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2));chodnik(s,.6,5,30);trava(s,1500,-7,7,3.3,9);kvety(s,120,-6,6,3.3,7);
 const tab=new T.Group();tab.position.set(-1.05,0,.2);tab.rotation.y=.16;s.add(tab);for(const x of[-.75,.75])kus(tab,va(.06,.07,2,10),mat(0x6a4228),x,1,-.08);kus(tab,kv(2.05,1.55,.12,.07),mat(0x6a3a22),0,2.2,0);kus(tab,kv(1.85,1.35,.14,.05),mat(0xfffaf0,{emissive:0x222222}),0,2.2,.01);napis(tab,'sadzba na rok',0,2.6,.09,1.7,{v:76,f:'#1c2a50',pomer:5});const ot=napis(tab,'? €',0,2,.092,1.3,{v:200,f:'#c8102e',pomer:2});
 const pr=new T.Group();pr.position.set(1.3,.06,.9);pr.scale.setScalar(1.15);s.add(pr);const r1=lesk(0xff8fb0),r2=lesk(0xff7aa0);kus(pr,gu(.5,32),r1,0,.62,0,0,0,0,[1.2,1,1]);const hl=new T.Group();hl.position.set(-.55,.72,.12);hl.rotation.y=.5;pr.add(hl);kus(hl,gu(.3),r1);kus(hl,va(.14,.15,.14,24),r2,-.05,-.04,.29,PI/2);for(const x of[-.1,0])kus(hl,gu(.027,8),mat(0x7a2a44),x,-.04,.37);for(const x of[-.13,.13]){oko(hl,x,.09,.25,.7);kus(hl,new T.ConeGeometry(.11,.22,12),r2,x*1.4,.3,0,0,0,-x*2.2)}for(const x of[-.32,.32])for(const z of[-.24,.24])kus(pr,va(.1,.09,.24,12),r2,x,.12,z);kus(pr,kv(.34,.03,.09,.012),mat(0x7a2a44),0,1.115,0);kus(pr,new T.TorusGeometry(.09,.025,8,20,PI*1.6),r2,.66,.72,0,0,0,0);
 const M=[...Array(5)].map(()=>{const m=minca(.17);s.add(m);return m});
 const p=pes({...PSY[0],m:.95});p.g.position.set(-1.55,.06,1.25);p.g.rotation.y=.6;s.add(p.g);
 const zl=cenovka('zľava',0x6fe0a0);s.add(zl);return{s,M,p,zl,pr,tab}})(),k2=kam(35);
// ========== 3: útulok ==========
const z3=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#28468c','#78a0d8','#ffd0a0'],hm:0xc0b8c4,si:2.8});
 const d=new T.Group();d.position.set(0,0,-3.2);s.add(d);kus(d,kv(4.6,2.5,1.6,.06),mat(0xf6e2b8,{roughness:.9}),0,1.25,0);strecha(d,0x3f8a78,5.1,2.1,.95,2.5);kus(d,kv(2.5,.66,.14,.08),lesk(0x1c3a66),0,1.96,.85);napis(d,'ÚTULOK',0,1.96,.93,2.2,{v:96,pomer:4});for(const x of[-1.55,1.55])okno(d,x,1.25,.81,0,.85);kus(d,kv(1,1.6,.08,.3),mat(0x7a3f22),0,.8,.8);
 for(const[x,z,v]of[[-4.3,-4,1.2],[4.4,-3.8,1.15],[-6,-9,1.6],[6,-9.5,1.5]])strom(s,x,z,v,Math.round(x+11));domcek(s,-4.5,-8.5,0xc7d6e8,0x8a3b2d,.3,1.6);domcek(s,4.6,-8.8,0xe8b4a0,0xa65a42,-.3,1.6);for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2));
 kus(s,kv(5.4,.05,3.6,.02),mat(0xe0c89a,{roughness:1}),0,.02,-.3);plot(s,-2.7,-.9,1.7,0xc08a58);plot(s,.95,2.7,1.7,0xc08a58);trava(s,1400,-7,7,2.1,9);kvety(s,130,-6,6,2.1,7);
 const P=[[1,-1.55,.35,.35,1.05],[4,.05,-.55,0,1.2],[2,1.5,.5,-.4,1.05]].map(([i,x,z,r,m])=>{const p=pes({...PSY[i],m});p.g.position.set(x,.04,z);p.g.rotation.y=r;s.add(p.g);return p});miska(s,-.6,.9,0xd8152f);miska(s,.85,.8);const lo=kostka(1.3);lo.position.set(.15,.13,1.15);s.add(lo);
 const od=new T.Group();s.add(od);kus(od,kv(2.5,.72,.14,.34),lesk(0x1fa050));napis(od,'neplatí sa',.22,0,.09,1.85,{v:100,pomer:3.6});kus(od,kv(.08,.2,.04,.01),sv(0xffffff),-.95,-.05,.09,0,0,.75);kus(od,kv(.08,.36,.04,.01),sv(0xffffff),-.78,.02,.09,0,0,-.65);
 const sr=[...Array(5)].map(()=>{const g=new T.Group(),m=sv(0xff5a7a);for(const x of[-.06,.06])kus(g,gu(.085,14),m,x,.03,0,0,0,0,[1,1,.6]);kus(g,new T.ConeGeometry(.135,.18,4),m,0,-.075,0,PI,0,0,[1,1,.55]);s.add(g);return g});
 return{s,P,od,sr}})(),k3=kam(35);
// ========== 4: odpratať výkaly ==========
const z4=(()=>{const s=svet({sl:[-6,9,10],R0:10,n:['#2a4a9a','#80a8e0','#ffc8a0'],hm:0xc4b8c0,si:2.9});chodnik(s,.9,2.6,30);trava(s,1600,-7,7,-6,-.6);trava(s,900,-7,7,2.4,8);kvety(s,160,-6,6,-5,-.8);kvety(s,100,-6,6,2.5,7);
 for(const[x,z,v]of[[-2.6,-3.4,1.05],[2.4,-4,1.15],[-5,-7,1.4],[5,-7.5,1.5],[.2,-9,1.6]])strom(s,x,z,v,Math.round(x+31));domcek(s,-3.4,-10,0xf4d9a8,0xb8442f,.2,1.6);domcek(s,2.8,-10.5,0xc7d6e8,0x8a3b2d,-.2,1.6);const l=lavicka();l.scale.setScalar(.8);l.position.set(-.35,.02,-1.1);s.add(l);lampa(s,-2.7,-.7);plot(s,-6,6,-6);
 const k=nadoba(0x2f7a4a,1.15);k.position.set(1.75,.05,.35);k.rotation.y=-.3;s.add(k);
 const p=osoba(s,2,{typ:'kratke',vl:0x3b2418,ok:false,tr:0x3f7fd0});p.g.scale.setScalar(1.28);
 const vr=new T.Group();s.add(vr);kus(vr,gu(.14,18),lesk(0x35b86a),0,0,0,0,0,0,[1,1.1,.9]);kus(vr,new T.ConeGeometry(.07,.13,10),lesk(0x35b86a),0,.19,0,PI);for(const x of[-.04,.04])kus(vr,gu(.035,8),lesk(0x2a9a56),x,.24,0,0,0,x*-9,[1,1.6,.6]);
 const ko=new T.Group();ko.position.set(.1,.07,1.55);s.add(ko);const hn=mat(0x6a4022,{roughness:.8});[[.13,.035],[.09,.095],[.052,.145]].forEach(([r,y])=>kus(ko,new T.TorusGeometry(r*.75,r*.45,10,20),hn,0,y,0,PI/2));kus(ko,new T.ConeGeometry(.04,.08,10),hn,.01,.2,0,0,0,-.3);
 const pe=pes({...PSY[0],m:1.05});pe.g.position.set(-1.45,.06,1.35);pe.g.rotation.y=.6;s.add(pe.g);
 const vod=new T.Mesh(new T.BufferGeometry(),mat(0xd8152f));s.add(vod);const is=[...Array(5)].map(()=>svit(s,0xffffff,0,0,0,.13,.9));return{s,p,vr,ko,pe,vod,is,k}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.4,.95);for(const[x,z,v]of[[-4.8,-3.5,1.1],[4.9,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));domcek(s,-5,-7.5,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5.1,-7.8,0xe8b4a0,0xa65a42,-.3,1.7);for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2));chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.3);s.add(m.g);const P=[[0,-1.65,.9,.35,1.15],[1,1.25,2.15,-.3,.85],[2,1.75,.3,-.45,1.05]].map(([i,x,z,r,v])=>{const p=pes({...PSY[i],m:v});p.g.position.set(x,.06,z);p.g.rotation.y=r;s.add(p.g);return p});
 const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,P,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.P.forEach(({p,c,x,z:q,m},i)=>{p.z(t,i*2.3);p.g.position.y=.14*Math.abs(Math.sin(t*4+i*2))*(i===1?1:.25);c.position.set(x+.05,[2.55,1.95,2.75][i]+.09*Math.sin(t*3+i*2),q);c.rotation.z=.12*Math.sin(t*2.4+i*1.7);c.scale.setScalar(Math.max(.001,pruz(t+.4,i*.18,.4)))});
  pohlad(k0,[mix(-1.8,1,os(t,-.5,d)),mix(5.4,4.6,u),mix(15,13.4,u)],[0,1.3,.2],-110);return[z.s,k0]},
 text:(t,d)=>{titul(t+1,['Koľko sa platí','za psa?'],440,110);riadok('Každá obec si určuje sama',64,672,62,ZL,700,os(t,d*.55,d*.55+.3));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;z.p.z(t,1);z.L.forEach((g,i)=>{const a=.3+i*.22,k=Math.sin(clamp((t-a)/.45)*PI);g.position.z=.12+.22*k;g.scale.setScalar(1+.08*k)});
  pohlad(k1,[mix(-1.4,1.1,os(t,-.3,d)),mix(3.6,3.2,u),mix(13.6,12.4,u)],[0,1.85,0],-115);return[z.s,k1]},
 text:t=>{titul(t+.3,['Daň sa týka psa'],430,94);riadok('viac ako 6 mesiacov',64,540,80,ZL,700,os(t,.3,.6));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2;z.p.z(t,2);z.M.forEach((m,i)=>{const k=(t*.75+i/5)%1;m.position.set(1.3,mix(3.3,1.3,k*k),.9);m.rotation.set(PI/2,0,0);m.rotation.y=0;m.rotation.z=t*6+i;m.visible=k<.96});z.pr.scale.setScalar(1.15*(1+.035*Math.max(0,Math.sin(t*2*PI*.75*5))));
  z.zl.position.set(.45,3.3+.07*Math.sin(t*4),1);z.zl.rotation.z=.12*Math.sin(t*3.2);z.zl.scale.setScalar(Math.max(.001,pruz(t,d*.62,.4))*1.25);
  pohlad(k2,[mix(-1.5,1.2,os(t,-.3,d)),mix(4.6,4,u),mix(14.6,13.2,u)],[0,1.6,0],-140);return[z.s,k2]},
 text:(t,d)=>{titul(t+.3,['Sadzbu na rok','si určuje obec sama'],420,84);riadok('Môže dať aj zľavu.',64,640,60,ZL,700,os(t,d*.62,d*.62+.3));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3;z.P.forEach((p,i)=>{p.z(t,i*2);p.g.position.y=.04+.22*Math.abs(Math.sin(t*4.5+i*2))*(i===1?1:.3)});z.od.position.set(0,3.55+.06*Math.sin(t*3),-.4);z.od.scale.setScalar(Math.max(.001,pruz(t+.2,.35,.45)));z.od.rotation.z=.04*Math.sin(t*2.2);
  z.sr.forEach((h,i)=>{const k=(t*.45+R(i+4))%1;h.position.set([-1.55,.05,1.5,-.8,.9][i]+.12*Math.sin(k*7+i),1.05+.75*k,[.4,-.4,.5,.2,.1][i]);h.scale.setScalar(Math.sin(k*PI)*.9+.001)});
  pohlad(k3,[mix(1.7,-1.1,os(t,-.3,d)),mix(5,4.4,u),mix(14,12.6,u)],[0,1.45,-.3],-150);return[z.s,k3]},
 text:t=>{titul(t+.3,['Neplatí sa'],440,110);riadok('napríklad za psa v útulku',64,544,58,ZL,700,os(t,.3,.6));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,p=z.p;const zoh=os(t,.15,.6)*(1-os(t,1.05,1.5)),ide=os(t,1.15,2.1),hod=os(t,2.1,2.55),krok=ide*(1-ide)*4;
  p.g.position.set(mix(.28,1.02,ide),.07+.04*Math.abs(Math.sin(t*9))*krok,mix(1.3,.75,ide));p.g.rotation.y=mix(mix(-.45,.9,ide),.6,hod);p.te.rotation.x=1.0*zoh;p.te.position.y=.64-.16*zoh;p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+j*PI)*krok);p.h.rotation.x=-.35*zoh;p.z(1,t,1);
  const zdv=Math.sin(hod*PI);poza(p,[.35,.3,.3],[mix(mix(.35,1.05,zoh),1.9,zdv),.12,mix(.5,.1,zoh)]);p.g.updateMatrixWorld(true);const h=p.ru[1].b.localToWorld(new T.Vector3(0,-.34,0));
  const hod2=os(t,2.3,2.7);z.vr.position.set(mix(h.x,1.75,hod2),mix(h.y-.14,1.2,hod2)+.35*Math.sin(hod2*PI),mix(h.z,.4,hod2));z.vr.visible=hod2<.98;z.ko.visible=t<.7;z.k.userData.rotation.x=-1.6*os(t,1.7,2.1)*(1-os(t,2.75,3.1));
  z.pe.z(t,3);const a=new T.Vector3(-1.45+.28,.82,1.35+.3),b=p.ru[0].b.localToWorld(new T.Vector3(0,-.33,0)),c=a.clone().lerp(b,.5);c.y-=.45;z.vod.geometry.dispose();z.vod.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(a,c,b),24,.022,6);
  z.is.forEach((e,i)=>{const k=(t*1.2+i/5)%1;e.position.set(.1+.35*Math.cos(i*1.3),.2+.55*k,1.55+.3*Math.sin(i*2));e.material.opacity=.9*Math.sin(k*PI)*os(t,.8,1.1)});
  pohlad(k4,[mix(-1.2,1,os(t,-.3,d)),mix(4.6,4.1,u),mix(13.6,12.4,u)],[0,1.3,.4],-165);return[z.s,k4]},
 text:t=>{titul(t+.3,['Výkaly odprace'],440,100);riadok('ten, kto psa vedie',64,540,70,ZL,700,os(t,.3,.6));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.P.forEach((p,i)=>{p.z(t,i*2);p.g.position.y=.06+.14*Math.abs(Math.sin(t*4+i*1.8))*(i===1?1:.3)});
  z.hv.forEach((h,i)=>{const k=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*k,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(k*PI)});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.4,u)],[0,2,0],30);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
