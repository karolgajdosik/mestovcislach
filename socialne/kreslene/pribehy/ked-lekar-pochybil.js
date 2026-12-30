import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,lampa,smrek,strom,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 576/2004 Z. z., § 17',ZE=0x17a377,
ja=()=>clovek({tr:0x6d8fe0,no:0x2b3550,typ:'dlhe',vl:0x4a2a18}),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
chod=(p,t,k=.6)=>p.nohy.forEach((n,i)=>n.rotation.x=k*Math.sin(t*9+i*PI)),
/** Miestnosť s podlahou a stenou. */
miest=(stena=0x24685f,o={})=>{const s=izba({bg:['#0b2028','#1b4a4c','#4f9a86'],am:.3,si:1.7,hi:.45,kon:0x6fffd0,...o});kus(s,new T.BoxGeometry(24,.1,24),mat(0x8a6a4c,{roughness:.6}),0,-.05,3).castShadow=false;kus(s,new T.BoxGeometry(24,9,.2),mat(stena,{roughness:.95}),0,4.5,-2.4);return s},
/** Nočné okno s mesiacom. */
okienko=(s,x,y,z)=>{const g=new T.Group();kus(g,kv(1.25,1.45,.1,.04),mat(0xf1eadb));kus(g,new T.PlaneGeometry(1.05,1.25),sv(0x102a55),0,0,.056);kus(g,gu(.13),sv(0xfff1c4),.24,.32,.06,0,0,0,[1,1,.2]);for(let i=0;i<9;i++)kus(g,gu(.015,6),sv(0xffffff),-.45+.9*R(i),-.5+1.05*R(i+20),.065);kus(g,kv(.05,1.25,.04,.01),mat(0xf1eadb),0,0,.08);kus(g,kv(1.05,.05,.04,.01),mat(0xf1eadb),0,0,.08);g.position.set(x,y,z);s.add(g)},
/** List z ambulancie: zelený krížik, riadky. */
harok=(w=.5,h=.66)=>{const g=new T.Group();kus(g,kv(w,h,.02,.008),mat(0xfffdf4,{roughness:.6}));for(const[a,b]of[[.3,.1],[.1,.3]])kus(g,kv(a*w,b*w,.012,.003),lesk(ZE),-w*.28,h*.32,.014);for(let i=0;i<5;i++)kus(g,kv(w*(.7-.12*(i%2)),h*.035,.006,.002),mat(0x9aa8b4),-w*.02*(i%2),h*(.12-i*.11),.013);return g},
stol=(s,w,x,y,z,d=1)=>{const dr=mat(0xc08a52,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))},
obalka=(pec)=>{const g=new T.Group(),bi=mat(0xfffdf4,{roughness:.6});kus(g,kv(.92,.6,.05,.02),bi);for(const s of[-1,1])kus(g,kv(.56,.022,.012,.004),mat(0xb9c2c8),s*.22,.1,.032,0,0,s*.55);if(pec){const p=napis(g,'ODPOVEĎ',0,-.13,.045,.7,{v:104,f:'#d8332f',pomer:3.6,sv:false});p.rotation.z=.08;kus(g,kv(.13,.16,.012,.004),lesk(0xd8332f),.33,.18,.032)}return g};
// A: večer pri stole s lampou
const A=miest(0x1d5a55,{si:1.1,am:.22,hi:.35}),kA=kam(),oA=ja(),ot=[];
okienko(A,-1.45,3.0,-2.27);
{stol(A,3.1,0,.92,.2,.95);kus(A,kv(.8,1.0,.1,.04),mat(0x7a4f2e),0,.95,-.85);kus(A,kv(.8,.1,.7,.04),mat(0x7a4f2e),0,.47,-.55);
 const la=new T.Group(),m=lesk(0x35c98e);kus(la,va(.2,.23,.06,24),m,0,.03,0);kus(la,va(.028,.028,.8,10),m,0,.43,0);kus(la,va(.028,.028,.42,10),m,-.16,.88,0,0,0,1);kus(la,new T.ConeGeometry(.26,.3,28,1,true),mat(0x35c98e,{side:T.DoubleSide,roughness:.4}),-.34,.93,0,0,0,-.35);kus(la,gu(.1),sv(0xfff0c4),-.37,.85,0);svit(la,0xffd98a,-.38,.82,.15,2.2,.55);la.position.set(1.22,.92,.05);A.add(la);
 const l=new T.PointLight(0xffc878,5,5,1.6);l.position.set(.8,1.75,.4);A.add(l);
 for(const[x,z,r]of[[-.95,.3,.25],[-.62,.45,-.15],[.5,.42,.12]]){const h=harok(.42,.56);h.rotation.set(-PI/2,0,r);h.position.set(x,.935+.006*R(x*9),z);A.add(h)}
 kus(A,va(.11,.09,.2,20),lesk(0xf2a32c),-1.3,1.02,.25)}
oA.g.position.set(0,-.2,-.48);oA.g.scale.setScalar(1.18);A.add(oA.g);oA.nohy.forEach(n=>n.rotation.x=-1.5);const pA=harok(.5,.66);A.add(pA);
for(const[x,y,w,c]of[[-1.02,2.45,.62,'#3df5b0'],[.95,2.75,.75,'#ffd23e'],[.55,2.0,.42,'#ffffff']]){const q=napis(A,'?',x,y,-.2,w,{v:430,pomer:1,f:c});q.userData=[x,y];ot.push(q)}
// B1: veľký list, ktorý sa píše
const B=miest(0x2a7468,{si:1.6}),kB=kam(),list=new T.Group(),pero=new T.Group(),riad=[],obB=obalka(false);
{kus(list,kv(2.3,2.9,.05,.02),mat(0xfffdf4,{roughness:.65}));napis(list,'ŽIADOSŤ',0,1.14,.03,1.9,{v:104,f:'#0b3a2c',pomer:4,sv:false});napis(list,'O NÁPRAVU',0,.75,.031,2.0,{v:88,f:'#0b3a2c',pomer:4.6,sv:false});kus(list,kv(1.9,.035,.01,.004),lesk(ZE),0,.51,.03);
 for(let i=0;i<8;i++){const w=i%4===3?1.0:1.8-.15*R(i);const e=kus(list,kv(1,.07,.012,.004),mat(0x8b98a6),0,.24-i*.2,.033);riad.push({e,w,y:.24-i*.2})}
 const t=new T.Group();kus(t,va(.075,.075,.85,20),lesk(0x17a377),0,.62,0);kus(t,va(.08,.08,.18,20),lesk(0x123c30),0,1.13,0);kus(t,va(.075,.012,.2,20),lesk(0xf0bf45),0,.1,0);t.rotation.set(.35,0,-1.15);t.scale.setScalar(.8);pero.add(t);list.add(pero)}
list.position.set(0,1.85,0);B.add(list);obB.position.set(0,1.85,.1);B.add(obB);
// B2: ambulancia na večernej ulici
const noc=()=>{const s=svet({sl:[-5,9,8],R0:8,si:1.3,n:['#060d24','#14305a','#3a5f8a'],hm:0x2a4668});chodnik(s,1.3,5.4);for(let i=0;i<12;i++)smrek(s,-15+i*2.7,-13-3*R(i),1.3+.7*R(i+2));const me=kus(s,gu(1),sv(0xfff1c4),6,12.5,-32);me.castShadow=false;svit(s,0xffe9b0,6,12.5,-31,6,.4);s.userData.forEach(o=>o.visible=false);for(let i=0;i<70;i++)kus(s,gu(.04+.04*R(i),6),sv(0xffffff),-16+32*R(i+3),6+16*R(i+50),-34).castShadow=false;return s},
okno2=(g,x,y,z,w=.6,h=.85)=>{kus(g,kv(w+.1,h+.1,.08,.02),mat(0xffffff),x,y,z);kus(g,new T.PlaneGeometry(w,h),sv(0xffdf9e),x,y,z+.045);kus(g,kv(.04,h,.02,.008),mat(0xffffff),x,y,z+.06);svit(g,0xffc878,x,y,z+.2,w*2.6,.28)};
const C=noc(),kC=kam(),oC=ja(),obC=obalka(false);let klapka;
{const g=new T.Group();kus(g,kv(3.3,3.2,1.2,.06),mat(0xc3d3da,{roughness:.9}),0,1.6,-.6);kus(g,kv(3.45,.2,1.4,.05),mat(0x35506a),0,3.28,-.6);kus(g,kv(3.0,.58,.14,.06),lesk(ZE),0,2.72,.05);napis(g,'AMBULANCIA',0,2.72,.13,2.8,{v:92,f:'#fff',pomer:5});
 kus(g,kv(1.2,2.22,.08,.03),mat(0x35506a),.55,1.11,.02);kus(g,kv(1.02,2.1,.08,.03),mat(0x1f6d60,{roughness:.6}),.55,1.06,.06);kus(g,kv(.62,.6,.04,.02),sv(0xffe9b8),.55,1.73,.105);kriz(g,.55,1.73,.14,.28);
 kus(g,kv(.66,.2,.05,.02),lesk(0xe9c55a),.55,1.13,.11);kus(g,kv(.54,.07,.02,.008),mat(0x08100e),.55,1.12,.14);klapka=new T.Group();klapka.position.set(.55,1.165,.15);kus(klapka,kv(.56,.08,.02,.008),lesk(0xf0bf45),0,-.04,0);g.add(klapka);
 kus(g,va(.03,.03,.16,10),lesk(0xe9c55a),.95,.95,.12,PI/2);okno2(g,-.9,1.35,.02,.8,1.0);g.position.set(0,0,-.5);C.add(g)}
lampa(C,-2.3,-.2);oC.g.position.set(-.82,.06,.55);oC.g.scale.setScalar(1.05);oC.g.rotation.y=.45;C.add(oC.g,obC);
// C: stolový kalendár a odpoveď
const D=miest(0x22605c),kD=kam(),kal=new T.Group(),obD=obalka(true);
{stol(D,3.6,0,.9,.25,1.5);kus(D,kv(2.7,.04,1.1,.02),mat(0x17483d,{roughness:.9}),0,.92,.35);
 kus(kal,kv(2.3,1.95,.1,.05),mat(0xfffdf6,{roughness:.6}),0,0,0);kus(kal,kv(2.32,.4,.12,.04),lesk(ZE),0,.8,0);for(let i=-3;i<=3;i++)if(i)kus(kal,new T.TorusGeometry(.07,.02,8,20),lesk(0xc9d2dc),i*.3,.99,.06,0,PI/2.4);
 for(let i=0;i<6;i++)for(let j=0;j<4;j++)kus(kal,kv(.27,.24,.02,.03),mat(0xe4eaee),(i-2.5)*.34,.38-j*.3,.05);
 const k=new T.Group();kus(k,va(.68,.68,.04,56),mat(0xfffdf6),0,0,0,PI/2);kus(k,new T.TorusGeometry(.7,.085,16,64),lesk(0x1fc888));napis(k,'30 dní',0,0,.03,1.2,{v:150,f:'#0b3a2c',pomer:2.4});k.position.set(0,-.1,.14);kal.add(k);kal.userData=k;
 kus(kal,kv(.1,1.3,.08,.03),mat(0x8a5f3a),0,-.45,-.38,-.55);kal.position.set(0,1.9,-.2);D.add(kal);D.add(obD)}
// D1: prázdna schránka
const E=noc(),kE=kam(),oE=ja(),dvierka=new T.Group();
{const g=new T.Group(),m=lesk(0x2f9f8a),tm=mat(0x0d2320);kus(g,va(.07,.09,1.3,14),mat(0x27324a),0,.65,0);kus(g,kv(1.1,.9,.06,.02),m,0,1.75,-.25);for(const x of[-1,1])kus(g,kv(.06,.9,.55,.02),m,x*.55,1.75,0);for(const y of[1.3,2.2])kus(g,kv(1.16,.07,.6,.02),m,0,y,0);kus(g,kv(1.04,.84,.02,.008),tm,0,1.75,-.21);
 const pa=new T.LineBasicMaterial({color:0xdfeaf2}),o=new T.Vector3(-.5,2.17,.1),P=[...Array(5)].map((_,i)=>{const a=i/4*PI/2;return new T.Vector3(Math.cos(a),-Math.sin(a),0)}),L=[];P.forEach(p=>L.push(o,o.clone().addScaledVector(p,.52)));for(const r of[.16,.3,.44])for(let i=0;i<4;i++)L.push(o.clone().addScaledVector(P[i],r),o.clone().addScaledVector(P[i+1],r));g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(L),pa));
 dvierka.position.set(.55,1.75,.3);kus(dvierka,kv(1.1,.9,.06,.02),m,-.55,0,0);kus(dvierka,kv(.62,.09,.02,.008),mat(0x0d2320),-.55,.18,.035);napis(dvierka,'POŠTA',-.55,-.12,.035,.66,{v:120,f:'#fff',pomer:3});kus(dvierka,gu(.06),lesk(0xe9c55a),-.95,-.05,.06);g.add(dvierka);g.position.set(.45,0,0);E.add(g)}
oE.g.position.set(-.85,.06,.55);oE.g.scale.setScalar(1.05);oE.g.rotation.y=.55;E.add(oE.g);
// D2: schody k úradu
const F=noc(),kF=kam(),oF=ja(),schod=i=>[-1.45+i*.34,.06+i*.17];
{const g=new T.Group(),m=mat(0xcbc5b4,{roughness:.85}),s2=mat(0x9a9686);kus(g,kv(3.6,3.3,1,.05),mat(0xa9a695,{roughness:.9}),0,2.55,-.9);
 for(const x of[-1.45,-.72,.72,1.45]){kus(g,va(.12,.14,2.2,24),m,x,2.05,-.2);kus(g,kv(.36,.12,.36,.03),s2,x,3.2,-.2);kus(g,kv(.36,.12,.36,.03),s2,x,.93,-.2)}
 kus(g,kv(3.65,.62,.8,.04),m,0,3.58,-.35);napis(g,'ÚRAD PRE DOHĽAD',0,3.58,.07,3.1,{v:72,f:'#14304a',pomer:6.4,sv:false});
 const sh=new T.Shape([new T.Vector2(-1.95,0),new T.Vector2(1.95,0),new T.Vector2(0,.8)]);kus(g,new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false}),m,0,3.9,-.7);
 kus(g,kv(1.0,1.9,.08,.03),mat(0x35506a),0,1.82,-.37);for(const x of[-.22,.22])kus(g,new T.PlaneGeometry(.38,1.7),sv(0xffe3a8),x,1.8,-.32);svit(g,0xffd08a,0,1.9,0,2.6,.45);
 for(const x of[-1.08,1.08]){kus(g,kv(.42,.8,.04,.01),sv(0xffdf9e),x,2.2,-.39);svit(g,0xffc878,x,2.2,-.2,1.2,.3);kus(g,gu(.11),sv(0xfff0c4),x*.55,2.95,-.2);svit(g,0xffd98a,x*.55,2.95,0,1,.5)}
 kus(g,kv(3.7,.9,1.1,.04),s2,0,.45,-.65);g.position.set(.05,0,-.55);F.add(g);
 for(let i=0;i<6;i++){const[x,y]=schod(i);kus(F,kv(i<5?.36:1.4,y+.02,1.0,.02),mat(i%2?0x3f8f7f:0x2c6d62,{roughness:.6}),i<5?x:x+.52,y/2,.35)}}
oF.g.scale.setScalar(.92);F.add(oF.g);const obF=obalka(false);obF.scale.setScalar(.4);F.add(obF);
// E: úradníčka preveruje spis
const G=miest(0x2c5f74,{bg:['#10243a','#24506a','#6aa0b0'],si:1.8}),kG=kam(),ur=clovek({tr:0x8a5fc0,typ:'dlhe',vl:0x2a1a14,ok:true}),lupa=new T.Group(),listy=[];
{stol(G,3.5,0,.98,.35,1.05);for(const x of[-1.35,1.35]){for(let v=0;v<3;v++){kus(G,kv(.95,.07,.4,.02),mat(0x8a5f3a),x,1.75+v*.62,-2.1);for(let i=0;i<5;i++)kus(G,kv(.13,.45-.08*R(i+v),.3,.02),lesk([0x3aa7e8,0xf2a32c,0x35c98e,0x7a6be0][(i+v)%4]),x-.34+i*.17,2.02+v*.62-.04*R(i+v),-2.1)}}
 const r=.36,rm=lesk(0x27324a);kus(lupa,new T.TorusGeometry(r,.05,16,48),rm);kus(lupa,new T.CircleGeometry(r,40),new T.MeshPhysicalMaterial({color:0xbfe8ff,transparent:true,opacity:.28,roughness:.05,depthWrite:false})).castShadow=false;kus(lupa,ka(.06,.34),mat(0xc98a4a),r*1.05,-r*1.05,0,0,0,PI/4);G.add(lupa);
 for(let i=0;i<4;i++){const h=harok(.56,.74);G.add(h);listy.push(h)}}
ur.g.position.set(.15,0,-.6);ur.g.scale.setScalar(1.22);G.add(ur.g);
const stav=new T.Group();kus(stav,kv(2.1,.44,.08,.12),lesk(0xf2a32c));napis(stav,'PREVERUJE SA',-.08,0,.045,1.65,{v:80,f:'#2a1800',pomer:5});const tocka=kus(stav,new T.TorusGeometry(.09,.03,8,24,PI*1.4),sv(0x2a1800),.86,0,.06);stav.position.set(0,.6,1.0);G.add(stav);
// F: smerovník k ambulanciám
const H=noc(),kH=kam(),dH=kapsula(),domcek=(x,z,s,c,ry=0)=>{const g=new T.Group();kus(g,kv(1.1,.9,.8,.04),mat(c,{roughness:.9}),0,.45,0);const sh=new T.Shape([new T.Vector2(-.68,0),new T.Vector2(.68,0),new T.Vector2(0,.45)]);kus(g,new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false}),mat(0x7d3527),0,.9,-.45);kus(g,kv(.26,.46,.04,.02),sv(0xffe2a0),-.22,.23,.41);kus(g,kv(.3,.3,.04,.02),sv(0xffdf9e),.25,.5,.41);kriz(g,0,1.08,.48,.3);g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=ry;H.add(g)};
domcek(-1.4,-2.2,1,0xf3e4c8,.2);domcek(.15,-3.4,1,0xdfe8ee);domcek(1.55,-2.0,1,0xe7d7ee,-.2);lampa(H,-2.3,-.4);
{kus(H,va(.06,.08,2.7,14),mat(0x8a5f3a),-.85,1.35,0);for(const[i,s]of[[0,1],[1,-1]]){const g=new T.Group();kus(g,kv(1.35,.34,.08,.03),lesk(ZE));kus(g,new T.ConeGeometry(.24,.24,4),lesk(ZE),s*.76,0,0,0,0,-s*PI/2,[1,1,.24]);napis(g,'AMBULANCIE',0,0,.046,1.2,{v:70,f:'#fff',pomer:5});g.position.set(-.85+s*.1,2.52-i*.45,.06);g.rotation.z=s*.03;H.add(g)}}
dH.g.position.set(.48,.06,1.1);dH.g.scale.setScalar(1.12);H.add(dH.g);
film('doplatky',[
{kres:(t,d)=>{oA.z(-.35,t,0);oA.h.rotation.set(.12-.18*os(t,1.5,2.3),.12*Math.sin(t*1.5),.09*Math.sin(t*1.1));poza(oA,[.85,.12,1.05],[.75,.1,1.1]);const h=ruk(oA,0);pA.position.set(h.x-.16,h.y+.05,h.z+.12);pA.scale.setScalar(.8);pA.rotation.set(-.5,.3,.05*Math.sin(t*2));
 ot.forEach((q,i)=>{const[x,y]=q.userData;q.scale.setScalar(Math.max(.001,pruz(t+.4,i*.5,.45)));q.position.set(x+.06*Math.sin(t*1.7+i*2),y+.12*Math.sin(t*2.3+i*1.7),-.2);q.rotation.z=.18*Math.sin(t*2+i)});
 const u=t/d;pohlad(kA,[mix(-.7,.5,u),2.5,mix(10.4,9.5,u)],[0,1.65,0],-150);return[A,kA]},text:t=>titul(t+1,['Nesprávna','starostlivosť?'],440,100)},
{veta:1,kres:(t,d)=>{const u=t/d;if(t<2.35){const n=clamp((t+.15)/1.55)*riad.length;riad.forEach((r,i)=>{const k=clamp(n-i);r.e.visible=k>0;r.e.scale.x=Math.max(.001,r.w*k);r.e.position.x=-.9+r.w*k/2});
  const i=Math.min(riad.length-1,Math.floor(n)),r=riad[i],k=clamp(n-i);pero.position.set(-.9+r.w*k,r.y+.02+.03*Math.abs(Math.sin(t*28)),.1);
  const s=os(t,1.6,2.0);list.scale.set(Math.max(.001,1-s*.66),Math.max(.001,1-s*.8),1);list.visible=s<.97;pero.visible=s<.05;obB.visible=s>=.8;obB.scale.setScalar(1.3*pruz(t,1.85,.3)+.001);obB.position.y=1.85+1.6*os(t,2.1,2.35);obB.rotation.z=.08*Math.sin(t*6);
  pohlad(kB,[mix(-.45,.35,u),2.2,mix(11,10.4,u)],[0,1.85,0],-130);return[B,kB]}
  const s=t-2.35,k=os(s,.55,1.45);oC.z(1,t,0);oC.g.rotation.y=.45;oC.h.rotation.set(0,.05,.05*Math.sin(t*3));poza(oC,[.2,.15],[mix(1.5,1.0,os(s,.55,.8)),.35,.3]);const h=ruk(oC,1),cx=.55,cy=1.12,cz=-.32;
  obC.position.set(mix(h.x+.1,cx,k),mix(h.y+.1,cy,k)+.55*Math.sin(PI*k),mix(h.z+.05,cz,k));obC.rotation.set(-1.45*os(k,.55,1),0,.25*Math.sin(PI*k));obC.scale.setScalar(mix(.62,.52,k));const v=os(s,1.45,1.75);obC.position.z=obC.position.z-.6*v;obC.visible=v<.6;klapka.rotation.x=-1.0*os(s,1.0,1.35)*(1-os(s,1.75,1.95));
  pohlad(kC,[mix(.5,-.3,s/2.2),2.4,mix(11.4,10.6,s/2.2)],[0,1.75,0],-120);return[C,kC]},text:t=>titul(t,['1. napíš','ambulancii'],440,108)},
{veta:2,kres:(t,d)=>{kal.userData.scale.setScalar(pruz(t+.3,0,.45)*(1+.04*Math.sin(t*5)));kal.rotation.y=.07*Math.sin(t*1.4);const k=os(t,.55,1.45);obD.position.set(mix(2.4,.62,k),mix(3.3,1.15,k)+.3*Math.sin(PI*k),mix(1.2,.9,k));obD.rotation.set(mix(0,-.85,k),0,mix(1.6,-.14,k));obD.scale.setScalar(1.05);
 const u=t/d;pohlad(kD,[mix(.5,-.4,u),mix(3.2,3.5,u),mix(10.6,9.8,u)],[0,1.45,0],-150);return[D,kD]},text:t=>{titul(t,['odpoveď','písomne'],440,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d;if(t<1.7){const k=os(t,.75,1.3);dvierka.rotation.y=mix(1.95,0,k);oE.z(-.6,t,0);oE.h.rotation.set(.05,.1-.45*os(t,1.3,1.6),.07*Math.sin(t*2.4));poza(oE,[.15,.12],[mix(1.45,1.0,k),mix(.75,.15,k),.25]);
  pohlad(kE,[mix(-.4,.2,u*2),2.4,mix(10.4,9.8,u*2)],[0,1.6,0],-150);return[E,kE]}
  const s=t-1.7,k=clamp(s/(d-1.85))*5,i=Math.floor(k),f=k-i,[x0,y0]=schod(i),[x1,y1]=schod(Math.min(5,i+1)),mv=k<5;oF.g.position.set(mix(x0,x1,f),mix(y0,y1,os(f,0,.6))+(mv?.06*Math.sin(PI*f):0),.55);oF.g.rotation.y=mv?.85:.15;chod(oF,t,mv?.55:0);oF.z(mv?0:1,t,0);oF.h.rotation.set(0,mv?-.35:.05,.03*Math.sin(t*3));poza(oF,[mv?.4*Math.sin(t*9):.2,.18],[.85,.3,.9]);const h=ruk(oF,1);obF.position.set(h.x+.05,h.y+.08,h.z+.08);obF.rotation.z=-.15;
  pohlad(kF,[mix(-.6,.4,s/2.4),3.1,mix(13.6,12.8,s/2.4)],[0,2.1,0],-110);return[F,kF]},text:t=>{titul(t,['2. úrad','pre dohľad'],440,108)}},
{veta:4,kres:(t,d)=>{ur.z(.4,t,0);ur.h.rotation.set(.2,.12*Math.sin(t*2.2),.03*Math.sin(t*1.7));poza(ur,[.75,.25,.9],[.75+.04*Math.sin(t*3),.3+.14*Math.sin(t*2.4),1.3]);const h=ruk(ur,1);lupa.rotation.set(-1.25,0,PI/2+.08*Math.sin(t*3));lupa.position.copy(h).sub(new T.Vector3(.4,-.4,0).applyEuler(lupa.rotation));
 listy.forEach((g,i)=>{const k=os(t,-.2+i*.45,.3+i*.45);g.position.set(mix([-1.5,1.4,-1.2,1.5][i],.05,k),mix(2.0+.2*R(i),1.0+i*.014,k)+.25*Math.sin(PI*k),mix(.5,.5,k));g.rotation.set(mix(-.4,-PI/2,k),0,mix((R(i+2)-.5)*1.6,.02*(i%2),k))});
 stav.scale.setScalar(Math.max(.001,pruz(t,.8,.4)));tocka.rotation.z=-t*5;const u=t/d;pohlad(kG,[mix(-.5,.4,u),2.9,mix(10.4,9.7,u)],[0,1.5,0],-160);return[G,kG]},text:t=>titul(t,['úrad to','preverí'],440,108)},
{veta:5,kres:(t,d)=>{dH.z(t);dH.g.position.y=.06+.14*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dH.g.rotation.y=.2*Math.sin(t*1.7);poza(dH,[.3,.5],[.3,2.85+.2*Math.sin(t*8),.1]);
 const u=t/d;pohlad(kH,[mix(-.7,.7,u),2.7,mix(11.6,10.8,u)],[0,1.5,0],-20);return[H,kH]},text:t=>{titul(t,['Kde nájdeš','lekára?'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
