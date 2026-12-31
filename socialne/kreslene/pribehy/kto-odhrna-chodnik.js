import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,strom,smrek,chodnik,lampa,plot,strecha,dom,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
import{zima,sneh,snehStrecha}from'../svet-novyrok.js';
const Z='Zákon č. 135/1961 Zb., § 9 a § 9a';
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
const SNEH=mat(0xf4f7ff,{roughness:.95,envMapIntensity:.25}),DREVO=mat(0x9a6434,{roughness:.6}),KOV=lesk(0x8d9ab0);
const zimny=(o={})=>zima({si:1.9,n:['#1a2a68','#5a70b4','#f2c4b4'],hm:0x8f98c8,...o});
const kopka=(s,x,z,a,b=.45,c=a*.8,y=0)=>kus(s,gu(1,20),SNEH,x,y,z,0,R(x*7+z)*3,0,[a,a*b,c]);
/** Zasnežený chodník: diely, ktoré sa dajú po jednom odpratať. */
const snehPas=(s,z,w,x0=-7,x1=7,dx=.28)=>{const d=[];for(let x=x0;x<=x1;x+=dx){const g=new T.Group();g.position.set(x,.06,z);kus(g,kv(dx+.06,.1,w,.04),SNEH,0,.03,0);for(let j=0;j<3;j++)kus(g,gu(1,12),SNEH,(R(x*9+j)-.5)*.2,.07,(j-1)*w*.3+(R(x+j)-.5)*.2,0,0,0,[.18+.1*R(x*3+j),.05+.05*R(j+x*5),.2]).castShadow=false;s.add(g);d.push(g)}return d};
const okraje=(s,z0,z1)=>{for(let x=-6.5;x<=6.5;x+=.55){kopka(s,x,z0+(R(x)-.5)*.2,.3+.18*R(x*3),.5);kopka(s,x+.2,z1+(R(x+9)-.5)*.2,.28+.2*R(x*5),.5)}};
const stromSneh=(s,x,z,v)=>{const g=new T.Group();s.add(g);smrek(g,0,0,1);for(const[r,y]of[[.55,1.45],[.44,2.05],[.33,2.62],[.2,3.2]])kus(g,new T.ConeGeometry(r,.42,16),SNEH,0,y,0);g.position.set(x,0,z);g.scale.setScalar(v)};
const domSneh=(s,x,z,ry,c,k,m)=>{const d=dom(s,x,z,ry,c,k,m);snehStrecha(d);kus(d,kv(.8,.16,.8,.06),SNEH,1.3,5.5,-.5);return d};
const pozadieSneh=s=>{for(let i=0;i<12;i++)stromSneh(s,-18+i*3.2,-15-3*R(i),1.5+R(i+2))};
const lopata=(c=0xd8152f)=>{const g=new T.Group();/* list v počiatku, porisko ide dozadu hore */
 kus(g,kv(.52,.05,.38,.015),lesk(c),0,.03,0,-.12);kus(g,kv(.52,.2,.04,.012),lesk(c),0,.11,-.19);const a=new T.Vector3(0,.08,-.18),b=new T.Vector3(0,.95,-.72),d=b.clone().sub(a),e=kus(g,va(.028,.028,d.length(),10),DREVO);e.position.copy(a).addScaledVector(d,.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());kus(g,ka(.03,.16),lesk(c),b.x,b.y,b.z,0,0,PI/2);kus(g,gu(1,12),SNEH,0,.09,.02,0,0,0,[.2,.09,.15]).name='sneh';return g};
const ciapka=(p,c)=>{kus(p.h,new T.SphereGeometry(.375,28,16,0,2*PI,0,1.25),mat(c,{roughness:1}),0,.07,-.02,-.25);kus(p.h,new T.TorusGeometry(.345,.06,10,32),mat(0xf4f1ea,{roughness:1}),0,.2,.015,PI/2-.25);kus(p.h,gu(.1,14),mat(0xf4f1ea,{roughness:1}),0,.48,-.1)};
const sal=(p,c)=>{kus(p.te,new T.TorusGeometry(.14,.065,12,28),mat(c,{roughness:1}),0,.6,0,PI/2);kus(p.te,kv(.13,.34,.05,.02),mat(c,{roughness:1}),.09,.42,.22,0,0,.1)};
const vesta=(p)=>{for(const y of[.14,.34])kus(p.te,va(.254,.254,.06,32),sv(0xf2f4c8),0,y,0,0,0,0,[1.01,1,.82])};
const chodi=(p,t,ide,i=0)=>p.nohy.forEach((n,j)=>n.rotation.x=.45*Math.sin(t*8+i+j*PI)*ide);
const otaznik=(c,t='?')=>{const g=new T.Group();kus(g,kv(.8,.72,.14,.3),sv(c));kus(g,new T.ConeGeometry(.13,.3,3),sv(c),-.18,-.42,0,PI,0,-.4,[1,1,.4]);napis(g,t,0,0,.09,.7,{v:400,f:'#1c2a50',pomer:1.1});return g};
// ========== 0: kto odhŕňa? ==========
const z0=(()=>{const s=zimny({sl:[-6,9,9],R0:10});domSneh(s,-.3,-3.9,.12,0xf4cf7a,0xb8442f,.78);chodnik(s,.9,2.2,30);snehPas(s,.9,2.1);okraje(s,-.3,2.2);plot(s,-6,-1.3,-1.1,0x9a6a44);plot(s,1.2,6,-1.1,0x9a6a44);for(let x=-5.9;x<6;x+=.54)if(Math.abs(x)>1.25)kopka(s,x,-1.11,.14,.6,.08,.96);
 pozadieSneh(s);stromSneh(s,3.6,-3.2,1.2);stromSneh(s,-4.2,-2.6,1.1);lampa(s,2.55,-.5,PI);
 const p=osoba(s,2,{typ:'kratke',vl:0x3b2418,ok:false,tr:0x2f6fd6});ciapka(p,0xd8152f);sal(p,0xffc23d);p.g.position.set(-.3,.14,1.25);p.g.scale.setScalar(1.3);
 const l=lopata();l.position.set(.95,.2,1.25);l.rotation.set(0,PI+.25,0);l.scale.setScalar(1.3);s.add(l);kopka(s,1,1.3,.34,.45,.3,.14);
 const q=otaznik(0xffd23e);s.add(q);const sn=sneh(s,900,[13,9,11],.085);return{s,p,q,sn}})(),k0=kam(35);
// ========== 1: kedysi majiteľ domu ==========
const z1=(()=>{const s=zimny({sl:[-7,7,8],si:2.2,n:['#2a1c30','#8a5a52','#f0c088'],hm:0xb89480});domSneh(s,-.2,-3.7,.28,0xe6c49a,0x7a3b2d,.8);chodnik(s,.95,2,30);const d=snehPas(s,.95,1.9);okraje(s,-.15,2.15);plot(s,-6,-1.3,-.8,0x6a4228);plot(s,1.2,6,-.8,0x6a4228);
 pozadieSneh(s);stromSneh(s,3.3,-3,1.25);stromSneh(s,-3.9,-2.2,1.15);
 /* stará plynová lampa */ const m=mat(0x23201f,{roughness:.4});kus(s,va(.05,.09,2.6,12),m,2,1.3,-.4);kus(s,kv(.34,.42,.34,.03),sv(0xffd98a),2,2.82,-.4);for(const x of[-.18,.18])for(const z of[-.18,.18])kus(s,kv(.03,.46,.03,.008),m,2+x,2.82,-.4+z);kus(s,new T.ConeGeometry(.33,.24,4),m,2,3.16,-.4,0,PI/4);kus(s,gu(1,12),SNEH,2,3.27,-.4,0,0,0,[.17,.08,.17]);svit(s,0xffb050,2,2.82,-.3,2.4,.55);
 const p=osoba(s,1,{typ:'kratke',vl:0x4a2f1c,tr:0x6a4a34,no:0x3a3028,fuzy:true});sal(p,0x8a2a2a);const h=mat(0x2a211c,{roughness:.9});kus(p.h,va(.5,.5,.05,32),h,0,.24,-.02,-.15);kus(p.h,va(.27,.32,.3,32),h,0,.4,-.05,-.15);kus(p.h,va(.323,.323,.07,32),mat(0x8a5a30),0,.3,-.035,-.15);
 p.g.scale.setScalar(1.3);const l=lopata(0x6a4a34);l.position.set(0,0,.9);p.g.add(l);
 const hr=[...Array(16)].map(()=>kus(s,gu(.075,10),SNEH));const sn=sneh(s,800,[13,9,11],.08);return{s,p,l,d,hr,sn}})(),k1=kam(35);
// ========== 2: od roku 2018 obec ==========
const traktor=()=>{const g=new T.Group(),c=lesk(0xff8a1a),tm=mat(0x222a38),K=[];kus(g,kv(.66,.22,1.7,.05),tm,0,.5,0);kus(g,kv(.68,.46,.78,.14),c,0,.82,.45);for(let i=0;i<4;i++)kus(g,kv(.4,.035,.03,.008),tm,0,.68+i*.085,.85);for(const x of[-.22,.22]){kus(g,gu(.075,12),sv(0xfff0b8),x,.99,.83);svit(g,0xffdc8a,x,.99,.9,.6,.5)}kus(g,va(.045,.045,.45,10),tm,.22,1.25,.35);
 kus(g,kv(.9,.2,.8,.06),c,0,.7,-.45);for(const x of[-.4,.4])for(const z of[-.82,-.08])kus(g,kv(.06,1,.06,.015),tm,x,1.3,z);kus(g,kv(1,.12,.92,.05),c,0,1.85,-.45);kus(g,kv(.96,.08,.88,.03),SNEH,0,1.94,-.45);
 const sk=new T.MeshPhysicalMaterial({color:0xbfe6ff,transparent:true,opacity:.22,roughness:.05,envMapIntensity:2});for(const x of[-.4,.4])kus(g,kv(.02,.75,.64,.005),sk,x,1.38,-.45).castShadow=false;kus(g,kv(.74,.75,.02,.005),sk,0,1.38,-.08).castShadow=false;
 const v=clovek({tr:0xff7a1a,vl:0x2a1c14,no:0x2b3550});v.g.position.set(0,.28,-.5);v.g.scale.setScalar(.82);v.nohy.forEach(n=>n.visible=false);poza(v,[.9,.1,.5],[.9,.1,.5]);g.add(v.g);kus(g,new T.TorusGeometry(.13,.025,8,24),tm,0,1.19,-.13,-.5);
 const m=kus(g,va(.07,.09,.14,14),sv(0xffa928),0,2.05,-.45);const z=svit(g,0xffa928,0,2.08,-.45,1.5,.7);
 for(const[r,zz,x]of[[.46,-.5,.55],[.3,.55,.48]])for(const s of[-1,1]){const k=new T.Group();k.position.set(s*x,r,zz);kus(k,va(r,r,r*.55,28),mat(0x14181f),0,0,0,0,0,PI/2);kus(k,va(r*.55,r*.55,r*.58,20),lesk(0xffc93d),0,0,0,0,0,PI/2);for(let i=0;i<5;i++)kus(k,va(r*.08,r*.08,r*.62,8),tm,0,Math.cos(i*1.257)*r*.32,Math.sin(i*1.257)*r*.32,0,0,PI/2);K.push(k);g.add(k)}
 /* radlica */ const rd=new T.Group();rd.position.set(0,0,1.12);rd.rotation.y=.34;for(let i=0;i<3;i++)kus(rd,kv(1.7,.19,.07,.02),lesk(0xffc93d),0,.17+i*.16,[0,-.04,.02][i],[-.25,0,.3][i]);kus(rd,kv(1.72,.07,.09,.02),tm,0,.06,.04);for(const x of[-.82,.82])kus(rd,va(.018,.018,.4,8),lesk(0xd8152f),x,.72,.02);g.add(rd);kus(g,kv(.12,.1,.4,.02),tm,0,.4,.92);return{g,K,m,z,v}};
const z2=(()=>{const s=zimny({sl:[-6,10,9],R0:10});urad(s,0,-5.2,.68);const u=s.children[s.children.length-1];for(const[x,y,z,a,c]of[[-1.3,4.02,.7,1.3,.5],[1.3,4.02,.7,1.3,.5]])kus(u,gu(1,16),SNEH,x,y,z,0,0,0,[a,.12,c]);
 chodnik(s,1.1,2.2,30);const d=snehPas(s,1.1,2);okraje(s,-.15,2.4);pozadieSneh(s);stromSneh(s,-4,-3,1.15);stromSneh(s,4,-3.3,1.25);lampa(s,-2.7,-1.2);lampa(s,2.7,-1.2,PI);
 const tr=traktor();tr.g.scale.setScalar(1.05);s.add(tr.g);
 const P=[1,3].map((i,j)=>{const p=osoba(s,i,{tr:0xff7a1a,ok:false});vesta(p);ciapka(p,j?0x2f6fd6:0xd8152f);p.g.scale.setScalar(1.02);const l=lopata(j?0x2f6fd6:0xd8152f);l.position.set(0,0,.82);p.g.add(l);return{p,l}});
 const hr=[...Array(30)].map(()=>kus(s,gu(.08,10),SNEH));const sn=sneh(s,800,[13,9,11],.08);return{s,tr,P,d,hr,sn}})(),k2=kam(35);
// ========== 3: poľadovica ==========
const lad=(s,x,z,a,b)=>{const e=kus(s,va(1,1,.02,36),new T.MeshPhysicalMaterial({color:0x86c8f0,roughness:.04,metalness:.25,clearcoat:1,envMapIntensity:2.2}),x,.075,z,0,R(x+z),0,[a,1,b]);e.castShadow=false;for(let i=0;i<3;i++)kus(s,kv(.02,.004,a*(.5+.4*R(i+x)),.001),sv(0xffffff),x+(R(i*3+x)-.5)*a,.09,z+(R(i*5+z)-.5)*b*.7,0,1.1+.3*R(i),0).castShadow=false;return e};
const kuzel=()=>{const g=new T.Group(),c=lesk(0xff6a14);kus(g,kv(.5,.07,.5,.02),mat(0x222a38),0,.04,0);kus(g,va(.045,.19,.72,24),c,0,.42,0);for(const[y,r]of[[.36,.135],[.56,.092]])kus(g,va(r-.015,r+.008,.09,24),sv(0xf4f6ff),0,y,0);return g};
const z3=(()=>{const s=zimny({sl:[-6,10,9],R0:9,n:['#122058','#40589c','#c8b0c8']});domSneh(s,-2.6,-4.2,.4,0xc7d6e8,0x8a3b2d,.62);domSneh(s,2.6,-4.4,-.4,0xf4d9a8,0xa65a42,.62);chodnik(s,.9,2.8,30);okraje(s,-.75,2.55);pozadieSneh(s);stromSneh(s,.1,-4.2,1.1);lampa(s,-2.5,-.8);
 const L=[[-1.3,.6,.9,.55],[.2,1.35,1,.6],[1.5,.5,.7,.5],[-.3,.1,.6,.35]].map(a=>lad(s,...a));const gl=[[-1.5,.8],[.4,1.6],[1.6,.4],[-.4,1.05],[.9,1.1]].map(([x,z])=>svit(s,0xdff4ff,x,.2,z,.6,.9));
 const k=kuzel();k.position.set(-1.45,.07,1.45);k.scale.setScalar(1.25);s.add(k);
 const zn=new T.Group();zn.position.set(1.75,0,-.1);s.add(zn);kus(zn,va(.04,.05,1.7,10),KOV,0,.85,0);const tv=new T.Shape([new T.Vector2(-.52,0),new T.Vector2(.52,0),new T.Vector2(0,.9)]);for(const[sc,z,c]of[[1,0,0xd8152f],[.74,.07,0xfff4c0]]){const e=kus(zn,new T.ExtrudeGeometry(tv,{depth:.05,bevelEnabled:false}),sv(c),0,1.6+(1-sc)*.3,z,0,0,0,[sc,sc,1])}napis(zn,'!',0,1.93,.14,.62,{v:440,f:'#1c2a50',pomer:1});
 const p=osoba(s,3,{tr:0xff7a1a,typ:'kratke',ok:false});vesta(p);ciapka(p,0x2f6fd6);p.g.position.set(.5,.08,.35);p.g.scale.setScalar(1.25);p.g.rotation.y=-.55;
 const vd=new T.Group();s.add(vd);kus(vd,va(.2,.15,.3,24),lesk(0x2b3550),0,0,0);kus(vd,va(.185,.185,.04,24),mat(0xd8a860,{roughness:1}),0,.15,0);kus(vd,new T.TorusGeometry(.19,.012,8,28,PI),KOV,0,.15,0);
 const zr=[...Array(150)].map(()=>kus(s,new T.IcosahedronGeometry(.028,0),mat(0xe0a850,{roughness:1})));for(const e of zr)e.castShadow=false;for(let i=0;i<120;i++){const e=kus(s,new T.IcosahedronGeometry(.024,0),mat(0xc8964a,{roughness:1}),-1.15+(R(i)-.5)*1.3,.095,1.05+(R(i+400)-.5)*1.1);e.castShadow=false}
 const sn=sneh(s,450,[13,9,11],.07);return{s,p,vd,zr,gl,sn}})(),k3=kam(35);
// ========== 4: úraz a §  ==========
const z4=(()=>{const s=zimny({sl:[-5,9,10],R0:9,n:['#141c50','#4a4a90','#e0a0a0']});urad(s,-.6,-6.2,.66);chodnik(s,1,2.8,30);okraje(s,-.65,2.65);pozadieSneh(s);stromSneh(s,-3.5,-3,1.1);stromSneh(s,3.4,-3.4,1.2);lampa(s,-2.6,-.9);
 lad(s,-.3,1.1,1.25,.7);lad(s,1.4,.5,.6,.4);
 const zn=new T.Group();zn.position.set(1.45,0,.1);s.add(zn);kus(zn,va(.05,.06,1.8,12),KOV,0,.9,0);const d=new T.Group();d.position.y=2.3;zn.add(d);kus(d,va(.68,.68,.12,48),lesk(0x1c3a80),0,0,0,PI/2);kus(d,new T.TorusGeometry(.68,.055,12,48),ZLATO,0,0,.04);napis(d,'§',0,.01,.075,1.1,{v:330,f:'#ffd23e',pomer:1.25});
 const p=osoba(s,0,{typ:'dlhe',tr:0x3fae8a,no:0x2f4a7a});ciapka(p,0x8a5ac8);sal(p,0xffc23d);p.g.scale.setScalar(1.3);
 const tas=new T.Group();s.add(tas);kus(tas,kv(.34,.36,.2,.06),lesk(0xd8152f));kus(tas,new T.TorusGeometry(.11,.022,8,20,PI),mat(0x5a0713),0,.18,0);
 const hv=[...Array(5)].map((_,i)=>{const e=new T.Group();kus(e,new T.OctahedronGeometry(.1),sv(0xffd23e),0,0,0,0,0,0,[1,1.3,.4]);kus(e,new T.OctahedronGeometry(.1),sv(0xfff0a0),0,0,0,0,0,PI/2,[1,1.3,.4]);s.add(e);return e});
 const sn=sneh(s,600,[13,9,11],.075);return{s,p,d,hv,tas,sn}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=zimny({sl:[-6,10,9],R0:10,n:['#0f1a4e','#47479a','#f0a080']});urad(s,0,-5.4,.95);const u=s.children[s.children.length-1];for(const x of[-1.3,1.3])kus(u,gu(1,16),SNEH,x,4.02,.7,0,0,0,[1.3,.12,.5]);chodnik(s,.8,3,30);okraje(s,-.75,2.45);pozadieSneh(s);stromSneh(s,-4,-3,1.15);stromSneh(s,4,-3.3,1.25);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.3);s.add(m.g);kus(m.te,new T.TorusGeometry(.5,.035,10,32,PI),mat(0x1c3a80),0,.82,0,0,0,0,[1,.82,1]);for(const x of[-.5,.5])kus(m.te,gu(.13,18),mat(0x3fae8a,{roughness:1}),x,.82,0,0,0,0,[.7,1,1]);
 const lu=[osoba(s,0),osoba(s,2,{ok:true})];lu.forEach((p,i)=>{p.g.position.set(i?1.65:-1.65,.08,.7);p.g.rotation.y=i?-.25:.25;ciapka(p,i?0x3fae8a:0xd8152f);sal(p,i?0xd8152f:0xffc23d)});
 const sn=sneh(s,900,[13,9,11],.085);return{s,m,lu,sn}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p;z.sn(t+3);const k=os(t,.1,.6),w=Math.sin(t*4.2);p.z(-.25,t,1);poza(p,[mix(.1,.25,k),mix(.15,1.05,k),mix(.2,1.55,k)],[mix(.1,.25,k),mix(.15,1.05,k),mix(.2,1.55,k)]);p.ru.forEach(r=>r.a.position.y=.49+k*(.045+.025*w));p.h.rotation.z=.16*Math.sin(t*2.1)*k;p.h.rotation.y=.18*Math.sin(t*1.3);p.g.rotation.y=.12*Math.sin(t*1.3);
  z.q.position.set(.8,3.2+.08*Math.sin(t*3),1.2);skaluj(z.q,pruz(t+.3,0,.4));z.q.rotation.z=.1*Math.sin(t*2.5);
  pohlad(k0,[mix(-2,.9,os(t,-.5,d)),mix(5,4.3,u),mix(15,13.2,u)],[0,1.55,0],-175);return[z.s,k0]},
 text:t=>{titul(t+1,['Kto odhŕňa','chodník?'],440,112);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,p=z.p;z.sn(t+7);const x=mix(-1.25,-.15,os(t,-.3,d+.4));p.g.position.set(x,.09,1.05);p.g.rotation.y=1.08;const c=(t*.95)%1,zdvih=Math.sin(clamp((c-.55)/.45)*PI);p.te.rotation.x=.34-.2*zdvih;p.te.rotation.y=-.3*zdvih;p.z(.2,t,0);p.h.rotation.x=-.1;poza(p,[.75+.5*zdvih,.05,.35],[.95+.5*zdvih,.02,.25]);chodi(p,t,.5);
  z.l.position.set(0,.3*zdvih,.82+.18*Math.sin(clamp(c/.55)*PI/2)*(c<.55?1:1-(c-.55)/.45));z.l.rotation.set(-.5*zdvih,0,0);
  z.d.forEach(g=>g.visible=g.position.x<x-1.1||g.position.x>x+1.5);
  z.hr.forEach((h,i)=>{const k=clamp((c-.68-R(i)*.08)/.3);h.visible=k>0&&k<1;h.position.set(x+1.3+(R(i)-.3)*.7+k*.3,.55+1.3*Math.sin(k*PI*.8)-.5*k*k,.9-k*1.5+(R(i+3)-.5)*.3);h.scale.setScalar(.6+R(i+5))});
  pohlad(k1,[mix(1.4,-.8,os(t,-.3,d)),mix(5,4.5,u),mix(14,12.8,u)],[0,1.4,0],-185);return[z.s,k1]},
 text:t=>{titul(t+.3,['Kedysi'],440,112);riadok('musel odhrnúť',64,540,58,'#fff',700,os(t,.15,.45));riadok('majiteľ domu',64,640,84,ZL,700,os(t,.4,.7));zdroj(Z)}},
{veta:2,kres:(t,d,v)=>{const u=t/d,z=z2,tr=z.tr;z.sn(t+11);const x=mix(-1.7,-.4,os(t,-.6,d*.95)),ide=1-os(t,d*.8,d*.95);tr.g.position.set(x,.09,1.15);tr.g.rotation.y=1.08;tr.K.forEach(k=>k.rotation.x=x*3);tr.g.position.y=.09+.015*Math.sin(t*17);tr.z.material.opacity=.45+.45*Math.max(0,Math.sin(t*9));tr.v.z(1,t,3);
  z.d.forEach(g=>g.visible=g.position.x>x+1.35);
  z.hr.forEach((h,i)=>{const k=(t*1.5+R(i))%1;h.visible=ide>.2;h.position.set(x+1.35+(R(i+1)-.5)*.5+k*.45,.25+.6*Math.sin(k*PI)*R(i+2),1.25+(R(i+3))*.9+k*.3);h.scale.setScalar(.7+R(i+5))});
  z.P.forEach(({p,l},j)=>{const c=(t*1.05+j*.5)%1,zd=Math.sin(clamp((c-.5)/.5)*PI);p.g.position.set(j?2.05:1.15,.09,j?.45:-.8);p.g.rotation.y=j?-.75:-.15;p.te.rotation.x=.25-.15*zd;p.z(1,t,j);poza(p,[.8+.4*zd,.05,.35],[.95+.4*zd,.02,.25]);l.position.set(0,.22*zd,.82+.1*Math.sin(c*2*PI));l.rotation.x=-.45*zd});
  pohlad(k2,[mix(-1.4,1.3,os(t,-.3,d)),mix(6.2,5.4,u),mix(15.6,14.2,u)],[0,1.5,0],-165);return[z.s,k2]},
 text:(t,d)=>{titul(t+.3,['Od roku 2018'],420,100);riadok('to má na starosti správca',64,505,52,'#fff',700,os(t,.4,.7));riadok('miestnych ciest, zvyčajne',64,568,52,'#fff',700,os(t,.55,.85));riadok('obec',64,704,150,ZL,700,os(t,.8,1.1));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,p=z.p;z.sn(t+17);const c=(t*.9)%1,h=Math.sin(c*2*PI);p.z(1,t,2);p.h.rotation.x=.14;p.te.rotation.y=.25*h;poza(p,[.55,.3,.9],[.75+.45*h,.25+.25*h,.5-.3*h]);
  p.g.updateMatrixWorld(true);const L=p.ru[0].b.localToWorld(new T.Vector3(0,-.32,0)),Pr=p.ru[1].b.localToWorld(new T.Vector3(0,-.33,0));z.vd.position.set(L.x,L.y-.34,L.z+.02);
  z.zr.forEach((e,i)=>{const k=(t*1.5+R(i))%1,a=-.9+.9*h+(R(i+7)-.5)*1.1;e.position.set(Pr.x+Math.sin(a)*k*1.1,Math.max(.09,Pr.y+.5*k-1.9*k*k*(1+.3*R(i))),Pr.z+.1+Math.cos(a)*k*.75+(R(i+9)-.5)*.2);e.rotation.set(k*9+i,k*7,0)});
  z.gl.forEach((g,i)=>g.material.opacity=Math.pow(Math.max(0,Math.sin(t*3.2+i*2.1)),6));
  pohlad(k3,[mix(1.8,-1,os(t,-.3,d)),mix(5.6,5,u),mix(13.8,12.6,u)],[0,1.3,.3],-190);return[z.s,k3]},
 text:(t,d)=>{titul(t+.3,['Aj poľadovica'],440,108);riadok('správca ju má odstrániť',64,540,56,'#fff',700,os(t,1.2,1.5));riadok('bez prieťahov',64,650,88,ZL,700,os(t,1.9,2.2));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,p=z.p;z.sn(t+23);const A=1,pad=os(t,A,A+.42),ide=1-os(t,A-.15,A),x=mix(-1.7,-.55,os(t,-.4,A));
  p.g.position.set(x+.25*pad,mix(.09,-.55,pad*pad)+.55*Math.sin(pad*PI),1.1);p.g.rotation.y=mix(1.25,.55,pad);p.g.rotation.x=-.22*Math.sin(pad*PI);p.te.rotation.x=-.28*pad;p.nohy.forEach((n,j)=>n.rotation.x=mix(.45*Math.sin(t*8+j*PI)*ide,-1.55-(j?.12:0),pad));
  const mach=Math.sin(pad*PI),e=os(t,A+.4,A+.8);p.z(t<A?.8:-1,t,1);p.h.rotation.z=.1*Math.sin(t*3)*e;poza(p,[mix(mix(.3*Math.sin(t*8),1.2,mach),-.5,e),mix(.15+1.6*mach,.55,e),0],[mix(mix(-.3*Math.sin(t*8),.9,mach),1.5,e),mix(.15+1.9*mach,.15,e),mix(0,1.7,e)]);
  const b=clamp((t-A)/.6);z.tas.position.set(mix(x+.5,.75,b),mix(1,.25,b)+1.5*Math.sin(b*PI),mix(1.25,1.95,b));z.tas.rotation.z=b*(PI*2+1.35);
  const hx=p.g.position.x,hy=2.25;z.hv.forEach((h,i)=>{const a=t*4+i*1.257;h.visible=t>A+.45;h.position.set(hx+.05+Math.cos(a)*.55,hy+.12*Math.sin(a*2),1.1+Math.sin(a)*.4);h.rotation.z=a*2});
  z.d.scale.setScalar(1+.14*Math.sin(clamp((t-1.6)/.45)*PI));z.d.rotation.y=.25*Math.sin(t*1.8);
  pohlad(k4,[mix(-1,1.2,os(t,-.3,d)),mix(4.6,4,u),mix(14.4,13,u)],[0,1.35,.3],-205);return[z.s,k4]},
 text:t=>{titul(t+.2,['Zranenie?'],420,100);riadok('Za škodu zodpovedá správca,',64,512,56,ZL,700,os(t,1.4,1.7));riadok('pokiaľ nepreukáže, že sa',64,590,52,'#fff',700,os(t,3,3.3));riadok('tomu nedalo zabrániť',64,654,52,'#fff',700,os(t,3.2,3.5));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.sn(t+29);z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i===1?[.3,q,.1]:[.3,.3],i===0?[.3,q,.1]:[.3,.3])});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.4,u)],[0,2,0],0);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
