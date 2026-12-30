import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,lampa,smrek,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 580/2004 Z. z., § 9',ZE=0x17a377,
ja=()=>clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
chod=(p,t,k=.6,r=7)=>p.nohy.forEach((n,i)=>n.rotation.x=k*Math.sin(t*r+i*PI)),
/** Nočná zasnežená (sneh=true) alebo suchá ulica. */
noc=(sneh=true,R0=8)=>{const s=svet({sl:[-5,9,8],R0,si:sneh?1.05:1.3,n:['#060d24','#14305a','#3a5f8a'],hm:0x2a4668});s.userData.forEach(o=>o.visible=false);
 s.traverse(o=>{if(o.isMesh&&sneh&&[0x6fa84f,0x5a7f6a,0x4b6b72,0x6a8f62].includes(o.material.color?.getHex()))o.material=mat(0x9fb4d0,{roughness:1})});
 kus(s,new T.BoxGeometry(40,.12,5),mat(sneh?0xb9c8dc:0x4a5368,{roughness:.9}),0,0,1.3).castShadow=false;
 for(let i=0;i<12;i++){const x=-15+i*2.7,z=-13-3*R(i),m=1.3+.7*R(i+2);smrek(s,x,z,m);if(sneh)kus(s,new T.ConeGeometry(.3,.5,16),mat(0xeef4ff),x,3.05*m,z,0,0,0,[m,m,m])}
 const me=kus(s,gu(.8),sv(0xfff1c4),5,11.5,-32);me.castShadow=false;svit(s,0xffe9b0,5,11.5,-31,5,.35);for(let i=0;i<70;i++)kus(s,gu(.04+.04*R(i),6),sv(0xffffff),-16+32*R(i+3),6+16*R(i+50),-34).castShadow=false;return s},
/** Padajúce vločky; vr(t) ich posunie. */
vlocky=s=>{const F=[...Array(130)].map((_,i)=>{const e=kus(s,gu(.018+.018*R(i+4),6),sv(0xeaf3ff));e.castShadow=e.receiveShadow=false;return e});return t=>F.forEach((e,i)=>{const u=(R(i+9)+t*(.08+.06*R(i)))%1;e.position.set(-3.6+7.2*R(i+1)+.12*Math.sin(t*2+i),5.5-u*5.5,-2.5+4.5*R(i+2))})},
/** Tlačivo s nadpisom PRIHLÁŠKA. */
tlacivo=(w=.5,h=.66)=>{const g=new T.Group();kus(g,kv(w,h,.02,.008),mat(0xfffdf4,{roughness:.6}));napis(g,'PRIHLÁŠKA',0,h*.33,.013,w*.94,{v:96,f:'#0b3a2c',pomer:4.6,sv:false});for(let i=0;i<4;i++){kus(g,kv(w*.76,h*.018,.006,.002),mat(0x9aa8b4),0,h*(.12-i*.1),.012);kus(g,kv(w*.07,w*.07,.006,.002),mat(0xc4d0da),-w*.34,h*(.155-i*.1),.012)}return g},
/** Dáždnik: 8 polí a kostra; rukoväť v počiatku, vrch vo výške H. */
dazdnik=(r=1.4,H=2.6)=>{const g=new T.Group(),m=lesk(0x27324a),pr=a=>new T.Vector2(r*Math.sin(a),H-r*.55*(1-Math.cos(a))/1),P=[...Array(9)].map((_,i)=>pr(i*PI/16)).reverse(),pole=[],N=8;
 kus(g,va(.035,.035,H,10),m,0,H/2,0);kus(g,new T.TorusGeometry(.11,.035,10,20,PI),m,.11,0,0,0,0,PI);kus(g,va(.02,.035,.18,10),m,0,H+.08,0);
 for(let i=0;i<N;i++){const a=i*2*PI/N,e=kus(g,new T.LatheGeometry(P,5,a,2*PI/N),new T.MeshStandardMaterial({color:ZE,roughness:.35,side:T.DoubleSide,envMapIntensity:.6}));pole.push(e);
  const c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(p.x*Math.sin(a),p.y+.008,p.x*Math.cos(a))));kus(g,new T.TubeGeometry(c,20,.018,6),lesk(0xc9d2dc));kus(g,gu(.035,8),lesk(0xc9d2dc),P[0].x*Math.sin(a),P[0].y,P[0].x*Math.cos(a))}
 return{g,pole,H,r}},
/** Dažďové kvapky; nad dáždnikom sa zastavia, ak pole kryje, inak padajú dnu. */
dazd=(s,n=70)=>{const K=[...Array(n)].map((_,i)=>{const e=kus(s,gu(.028,8),lesk(0x58c8ff),0,0,0,0,0,0,[1,3,1]);e.castShadow=false;return e});return K},
stol=(s,w,x,y,z,d=1)=>{const dr=mat(0xc08a52,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))};
// A: zastávka v snehu, prihláška vypadne z tašky
const A=noc(),kA=kam(),oA=ja(),vA=vlocky(A),kufor=new T.Group(),pA=tlacivo(.44,.56),brasna=new T.Group();
{const m=mat(0x27324a,{roughness:.4});for(const x of[-1.55,-.15])kus(A,va(.05,.05,2.7,10),m,x,1.35,-1.2);kus(A,kv(1.75,.14,1,.05),lesk(0x2f9f8a),-.85,2.75,-.95);kus(A,kv(1.77,.09,1.02,.04),mat(0xeef4ff),-.85,2.86,-.95);kus(A,kv(1.4,1.5,.04,.02),new T.MeshPhysicalMaterial({color:0x9fd4ee,transparent:true,opacity:.22,roughness:.1,depthWrite:false}),-.85,1.6,-1.25);kus(A,kv(1.3,.1,.38,.03),mat(0xc08a52),-.85,.62,-1.05);
 kus(A,va(.04,.04,2.4,10),m,1.55,1.2,-.6);kus(A,va(.3,.3,.07,32),lesk(0x2f6fd6),1.55,2.5,-.6,PI/2);napis(A,'BUS',1.55,2.5,-.55,.46,{v:230,pomer:1.7})}
lampa(A,2.3,-1.4,PI);
{const k=lesk(0x2f9f8a),m=lesk(0xc9d2dc);kus(kufor,kv(.52,.66,.28,.09),k,0,.42,0);for(const x of[-.12,.12])kus(kufor,kv(.04,.56,.3,.015),lesk(0x1f6d53),x,.42,0);for(const x of[-.17,.17]){kus(kufor,va(.014,.014,.4,8),m,x*.6,.9,0);kus(kufor,va(.05,.05,.08,12),mat(0x14181f),x,.07,0,0,0,PI/2)}kus(kufor,kv(.26,.06,.07,.03),mat(0x14181f),0,1.11,0)}
{kus(brasna,kv(.42,.36,.2,.07),mat(0x8a5a34,{roughness:.7}),0,0,0);kus(brasna,kv(.43,.1,.21,.04),mat(0x6d4428),0,.14,0)}
A.add(oA.g,kufor,brasna,pA);
// B: dáždnik, ktorý kryje len kúsok
const B=noc(false),kB=kam(),oB=ja(),dB=dazdnik(1.45,2.85),kvB=dazd(B,90);
dB.pole.forEach((e,i)=>e.visible=i===7);dB.g.position.set(.22,.78,.28);dB.g.scale.set(1,.85,1);oB.g.position.set(0,.06,0);B.add(oB.g,dB.g);lampa(B,-2.4,-.8);
// C: sanitka v noci, záchranár otvára dvere
const C=noc(false),kC=kam(),sa=new T.Group(),dvere=new T.Group(),zach=clovek({tr:0xd62839,no:0x7a1420,vl:0x14100f,typ:'strapate'}),maj=[];
{const r=lesk(0xe9f2c8);for(const y of[.14,.27])kus(zach.te,va(.253,.256,.045,36),r,0,y,0,0,0,0,[1,1,.82]);kus(zach.te,kv(.13,.045,.02,.006),lesk(0xffffff),.11,.41,.19);kus(zach.te,kv(.045,.13,.02,.006),lesk(0xffffff),.11,.41,.19)} // reflexné pásy a krížik
{const bi=lesk(0xf6f4ee),c=lesk(0xe8433f),z=lesk(0xffd23e),tm=mat(0x222a38),sk=new T.MeshPhysicalMaterial({color:0x9fd4ee,roughness:.08,envMapIntensity:1.4});
 kus(sa,kv(3.1,.2,1.1,.05),tm,0,.46,0);kus(sa,kv(2.05,1.35,1.3,.14),bi,.5,1.2,0);kus(sa,kv(1.02,.82,1.28,.2),bi,-1.04,.94,0);kus(sa,kv(.66,.6,1.2,.22),bi,-.86,1.32,0);kus(sa,kv(.55,.42,.03,.08),sk,-.93,1.32,.645);
 kus(sa,kv(2.06,.22,1.32,.03),c,.5,.95,0);kus(sa,kv(1.03,.22,1.3,.03),c,-1.04,.95,0);for(let i=0;i<7;i++)kus(sa,kv(.15,.1,.02,.008),i%2?z:c,-.34+i*.28,.68,.66);for(const[a,b]of[[.46,.15],[.15,.46]])kus(sa,kv(a,b,.04,.02),c,.02,1.45,.665);napis(sa,'155',.85,1.46,.665,.85,{v:230,f:'#e8332f',pomer:2.1});
 kus(sa,kv(.1,.14,.3,.03),sv(0xfff0b8),-1.54,.8,.42);svit(sa,0xffdc8a,-1.66,.8,.6,1,.7);kus(sa,kv(.04,1.15,1.14,.015),sv(0xffe9b8),1.53,1.18,0);
 for(const x of[-.98,.98])for(const s of[-1,1]){const k=new T.Group();k.position.set(x,.39,s*.58);kus(k,va(.33,.33,.22,28),mat(0x14181f),0,0,0,PI/2);kus(k,va(.17,.17,.24,20),lesk(0xb9c3d0),0,0,0,PI/2);sa.add(k)}
 for(const x of[-.2,.55]){kus(sa,kv(.3,.17,.4,.06),sv(0x3f9bff),x,1.96,0);maj.push(svit(sa,0x3f9bff,x,2.02,.35,1.9,.6))}
 dvere.position.set(1.57,1.18,.66);kus(dvere,kv(.07,1.22,1.24,.03),bi,0,0,-.62);kus(dvere,kv(.09,.2,1.25,.02),c,0,-.23,-.62);kus(dvere,kv(.09,.34,.7,.03),sk,0,.3,-.62);kus(dvere,kv(.11,.06,.2,.02),tm,0,0,-1.08);sa.add(dvere);sa.scale.setScalar(.72)}
zach.g.scale.setScalar(.95);C.add(sa,zach.g);lampa(C,-2.3,-1.2);okno(C,1.9,2.2,-3.4,0,.9);kus(C,kv(3,3.6,.6,.05),mat(0x33415c),1.9,1.8,-3.75);
// D: ambulancia a pokladnica
const D=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:1.9,am:.34,hi:.5,R0:6,kon:0x9ff0d8}),kD=kam(),oD=ja(),lD=lekarka({ok:true}),pen=new T.Group(),euromin=new T.Group();
kus(D,new T.BoxGeometry(24,.1,24),mat(0x9fbab0,{roughness:.5}),0,-.05,3).castShadow=false;kus(D,new T.BoxGeometry(24,9,.2),mat(0x2f8f88,{roughness:.95}),0,4.5,-2.3);okno(D,.95,2.7,-2.14,0,1);
{kus(D,kv(1.75,1.0,.7,.07),mat(0xf7faf6,{roughness:.4}),-.62,.5,.15);kus(D,kv(1.9,.1,.9,.04),mat(0xd9a867,{roughness:.6}),-.62,1.05,.15);kriz(D,-.62,.55,.53,.26);
 kus(D,kv(.42,.24,.34,.04),mat(0x35506a),-1.15,1.22,.1);kus(D,kv(.36,.22,.05,.02),mat(0x222a38),-1.15,1.43,.0,-.3);kus(D,kv(.3,.16,.01,.003),sv(0x9ff0d8),-1.15,1.435,.03,-.3);
 kus(pen,kv(.26,.2,.1,.04),mat(0x7a4a2a,{roughness:.6}));kus(pen,kv(.27,.07,.11,.02),mat(0x5c3620),0,.08,0);kus(pen,gu(.022,8),lesk(0xf0bf45),0,.03,.062);
 const zl=mat(0xe9b83c,{roughness:.28,metalness:.7,envMapIntensity:1.3});kus(euromin,va(.17,.17,.05,40),zl,0,0,0,PI/2);kus(euromin,va(.12,.12,.058,36),mat(0xdfe4e9,{roughness:.25,metalness:.7,envMapIntensity:1.3}),0,0,0,PI/2);napis(euromin,'€',0,0,.031,.2,{v:330,f:'#3a2a10',pomer:1.15})}
lD.g.position.set(-.82,0,-.55);lD.g.scale.setScalar(1.18);lD.g.rotation.y=.45;oD.g.position.set(.85,0,.6);oD.g.scale.setScalar(1.1);oD.g.rotation.y=-.75;D.add(lD.g,oD.g,pen,euromin);
// E: schránka, z ktorej sa odvíja účet
const E=noc(),kE=kam(),oE=ja(),vE=vlocky(E),dvE=new T.Group(),pas=new T.Group(),diel=[];
{const m=lesk(0x2f6fd6);kus(E,va(.07,.09,1.55,14),mat(0x27324a),.6,.78,0);kus(E,kv(1,.78,.06,.02),m,.6,1.94,-.25);for(const x of[.1,1.1])kus(E,kv(.06,.78,.55,.02),m,x,1.94,0);for(const y of[1.58,2.32])kus(E,kv(1.06,.07,.6,.02),m,.6,y,0);kus(E,kv(.94,.72,.02,.008),mat(0x0d1826),.6,1.94,-.21);kus(E,kv(1.08,.1,.62,.04),mat(0xeef4ff),.6,2.4,0);
 dvE.position.set(1.1,1.94,.3);kus(dvE,kv(1,.78,.06,.02),m,-.5,0,0);kus(dvE,kv(.56,.08,.02,.008),mat(0x0d1826),-.5,.16,.035);napis(dvE,'POŠTA',-.5,-.1,.035,.62,{v:120,pomer:3});E.add(dvE);
 for(let i=0;i<16;i++){const g=new T.Group();kus(g,kv(.56,.19,.012,.003),mat(i?0xfffdf4:0xeef2ea,{roughness:.6}));if(i===0)napis(g,'ÚČET',0,0,.008,.46,{v:130,f:'#0b3a2c',pomer:3.2,sv:false});else for(const dy of[.045,-.045])kus(g,kv(.34-.14*R(i*3+dy*99),.025,.006,.002),mat(0x8b98a6),-.06,dy,.009);pas.add(g);diel.push(g)}E.add(pas)}
oE.g.position.set(-.72,.06,.35);oE.g.scale.setScalar(1.08);oE.g.rotation.y=.55;E.add(oE.g);lampa(E,-2.3,-.9);
// F: vyplnená prihláška, dáždnik sa celý vyfarbí
const F=noc(false),kF=kam(),oF=ja(),dF=dazdnik(1.5,3.15),kvF=dazd(F,80),pF=tlacivo(.72,.95),pec=new T.Group(),odtl=new T.Group(),ceruz=new T.Group();
{stol(F,1.7,.1,.9,.55,.7);pF.position.set(0,1.07,.6);pF.rotation.x=-1.15;pF.scale.setScalar(.7);F.add(pF);kus(F,kv(.5,.06,.2,.02),mat(0x8a5f3a),0,.93,.76);
 kus(pec,va(.2,.2,.1,28),lesk(0xd8332f),0,.05,0);kus(pec,va(.06,.09,.3,16),mat(0xc08a52),0,.25,0);kus(pec,gu(.11,16),mat(0xc08a52),0,.45,0);F.add(pec);
 kus(odtl,kv(.56,.19,.008,.004),lesk(0xd8332f));kus(odtl,kv(.51,.145,.01,.003),mat(0xfffdf4));napis(odtl,'PODANÉ',0,0,.007,.5,{v:120,f:'#d8332f',pomer:3.2,sv:false});odtl.position.set(.04,-.17,.025);odtl.rotation.z=.12;pF.add(odtl)}
oF.g.position.set(0,.06,-.15);oF.g.scale.setScalar(1.02);F.add(oF.g);dF.g.position.set(-.45,0,-.5);F.add(dF.g);
// G: záver s Dopim
const G=noc(true,9),kG=kam(),dG=kapsula(),dzG=dazdnik(1.15,2.3),vG=vlocky(G);
{for(const[x,c,h]of[[-2,0x8a6a7a,2.4],[1.9,0x5f7a8f,2.9]]){kus(G,kv(1.8,h,1,.05),mat(c),x,h/2,-3.4);kus(G,kv(1.95,.22,1.1,.06),mat(0xeef4ff),x,h+.05,-3.4);okno(G,x,1.3,-2.87,0,.8)}}lampa(G,-2.2,-.8);dG.g.position.set(.05,.06,.6);dG.g.scale.setScalar(1.05);G.add(dG.g,dzG.g);
const prs=(K,t,d,cx,cz,od)=>K.forEach((e,i)=>{const a=R(i)*2*PI,q=Math.sqrt(R(i+5))*2.1,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q*.8,u=(R(i+9)+t*(.75+.3*R(i+2)))%1;let y=4.6-u*4.5,X=x,Z=z,vid=true;const r=Math.hypot(x-d.g.position.x,z-d.g.position.z);
 if(r<d.r&&od(x,z)){const top=d.g.position.y+(d.H-d.r*.55*(1-Math.sqrt(1-(r/d.r)**2)))*d.g.scale.y+.06;if(y<top){const k=(top-y)/1.2;if(k<.45){const dx=(x-d.g.position.x)/(r||1),dz=(z-d.g.position.z)/(r||1);X=x+dx*k*1.6;Z=z+dz*k*1.6;y=top+Math.sin(PI*k/.45)*.3}else vid=false}}
 if(!od(x,z)&&Math.hypot(x,z)<.45&&y<2.2)vid=false;e.visible=vid;e.position.set(X,y,Z)});
film('doplatky',[
{kres:(t,d)=>{vA(t);const x=mix(-.55,.45,clamp(t/d));oA.g.position.set(x,.06+.03*Math.abs(Math.sin(t*6)),.35);oA.g.rotation.y=.75;chod(oA,t,.42,6);oA.z(.1,t,0);oA.h.rotation.set(.05,-.35,.03*Math.sin(t*3));poza(oA,[-.55,.22,.2],[.5,.2,.3]);
 const h=ruk(oA,0);kufor.position.set(h.x-.04,h.y-1.09,h.z);kufor.rotation.y=.75;const hy=h.y-1.09;kufor.position.y=Math.max(.0,hy);
 brasna.position.set(x-.24,.82,.66);brasna.rotation.y=.35;const k=os(t,1.3,3.1),x0=mix(-.55,.45,1.3/d)-.2;
 if(t<1.3){pA.position.set(x-.28,1.03+.07*os(t,.6,1.3),.62);pA.rotation.set(0,.3,.12+.1*os(t,.6,1.3))}else{pA.position.set(x0-.55*k+.18*Math.sin(k*9)*(1-k),mix(1.1,.12,k*k*.4+k*.6),mix(.62,.9,k));pA.rotation.set(-1.15*os(k,.5,1),.3*(1-k),.22+.6*Math.sin(k*7)*(1-k))}
 const u=t/d;pohlad(kA,[mix(-.4,.4,u),2.6,mix(10.8,10,u)],[0,1.45,0],-70);return[A,kA]},text:t=>titul(t+1,['Nepodaná','prihláška?'],440,108)},
{veta:1,kres:(t,d)=>{prs(kvB,t,dB,0,0,()=>false);kvB.forEach((e,i)=>{const p=e.position,r=Math.hypot(p.x-.22,p.z-.28),a=Math.atan2(p.x-.22,p.z-.28);if(a<0&&a>-PI/4&&r<1.45&&p.y<3.1)e.visible=false});
 oB.z(-.6,t,0);oB.h.rotation.set(-.06-.16*os(t,.7,1.3),.12*Math.sin(t*2.2),.05*Math.sin(t*1.7));poza(oB,[.2,.3],[.95,.1,1.0]);const h=ruk(oB,1);dB.g.position.set(h.x,h.y-.12,h.z+.02);dB.g.rotation.y=.04*Math.sin(t*2);
 const u=t/d;pohlad(kB,[mix(.6,-.4,u),2.6,mix(12,11.2,u)],[0,1.85,0],-100);return[B,kB]},text:t=>{titul(t,['len neodkladná','starostlivosť'],440,92);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const k=1-Math.pow(1-clamp((t+.2)/1.5),3);sa.position.set(mix(1.9,-.62,k),0,.0);maj.forEach((m,i)=>m.material.opacity=.15+.75*Math.max(0,Math.sin(t*9+i*PI)));
 const o=os(t,1.9,2.9);dvere.rotation.y=-2.05*o;const w=os(t,1.2,1.9);zach.g.position.set(mix(2.3,1.22,w),.06,mix(1.5,1.15,w));zach.g.rotation.y=mix(-1.1,-.35,w);chod(zach,t,t<1.9&&t>1.2?.5:0,9);zach.z(.2,t,1);zach.h.rotation.set(.02,.1,.04*Math.sin(t*3));poza(zach,[mix(.2,1.35,os(t,1.6,2.1)),.25,.3],[.15,.2]);
 const u=t/d;pohlad(kC,[mix(-.7,.3,u),2.8,mix(12,11,u)],[0,1.35,0],-110);return[C,kC]},text:t=>titul(t,['keď ide','o život'],440,108)},
{veta:3,kres:(t,d)=>{const k=os(t,1.0,1.8);lD.z(1,t,0);lD.h.rotation.set(.08,.15,.04*Math.sin(t*2.5));poza(lD,[.45,.25,.4],[.45,.25,.4]);oD.z(.3,t,1);oD.h.rotation.set(.1,.25,.04*Math.sin(t*3));poza(oD,[1.0,.1,.7],[mix(.5,1.0,os(t,.5,1.1)),.15,mix(.6,.3,k)]);
 const a=ruk(oD,0),b=ruk(oD,1);pen.position.set(a.x,a.y+.04,a.z+.1);pen.rotation.y=-.4;const m=os(t,1.1,2.1);euromin.position.set(mix(b.x,-.1,m),mix(b.y+.12,1.15,m)+.18*Math.sin(PI*m),mix(b.z+.08,.38,m));euromin.rotation.set(-1.45*os(m,.6,1),.3*Math.sin(t*5)*(1-m),0);euromin.visible=t>.45;
 const u=t/d;pohlad(kD,[mix(.6,-.3,u),2.8,mix(10.8,10,u)],[0,1.5,0],-170);return[D,kD]},text:t=>titul(t,['prehliadka','zo svojho'],440,108)},
{veta:4,kres:(t,d)=>{vE(t);const o=os(t,.35,.8);dvE.rotation.y=1.9*o;const L=16*clamp((t-.7)/2.1);
 diel.forEach((g,j)=>{const s=L-j;g.visible=s>0;if(s<=0)return;const i=Math.min(s,16),len=(i-1)*.19;let y=1.82-len,z=.42,rx=0;if(y<.17){const zv=.17-y;y=.14+.012*Math.sin(zv*9);z=.42+zv;rx=-PI/2}else z+=.03*Math.sin(len*5+t*3);g.position.set(.6+.02*Math.sin(len*4+t*4)*Math.min(1,len),y,z);g.rotation.x=rx});
 oE.z(t<1?1:-1,t,0);oE.h.rotation.set(.12*os(t,1,2),.2,.06*Math.sin(t*2.3));poza(oE,[mix(.2,.6,os(t,1.6,2)),.35,mix(.2,1.6,os(t,1.6,2))],[mix(1.35,.7,os(t,.8,1.3)),.4,.3]);
 const u=t/d;pohlad(kE,[mix(-.5,.5,u),2.7,mix(11,10.2,u)],[0,1.4,0],-150);return[E,kE]},text:t=>{titul(t,['nabudúce','môže prísť účet'],440,96);riadok('pri ďalšej neodkladnej pomoci',64,665,44,'#fff',500,os(t,.4,.7))}},
{veta:5,kres:(t,d)=>{const zel=os(t,1.05,1.7);dF.pole.forEach((e,i)=>{const k=clamp(zel*9-i);e.visible=i===7||k>0;e.material.emissive.set(0x1fbf85);e.material.emissiveIntensity=.35*k});prs(kvF,t,dF,0,.1,(x,z)=>{const a=(Math.atan2(x-dF.g.position.x,z-dF.g.position.z)+2*PI)%(2*PI);return dF.pole[Math.floor(a/(PI/4))%8].visible});kvF.forEach(e=>{const p=e.position;if(zel>.6&&p.y<3.1&&Math.abs(p.x-dF.g.position.x)<1.5)e.visible=false});
 oF.z(t>1.1?1:.3,t,0);oF.h.rotation.set(t<1.1?.22:-.06,.1*Math.sin(t*2),.04*Math.sin(t*2.5));const up=os(t,.3,.65),dn=os(t,.65,.8),spat=os(t,1.0,1.4);poza(oF,[.95,.18,.8],[.8+.3*up-.3*spat,.25,.9]);
 pec.position.set(mix(.62,.5,up),mix(1.4,mix(1.5,1.12,dn),up),mix(.6,.75,up));pec.position.lerp(new T.Vector3(.68,.91,.66),spat);odtl.visible=t>.8;
 const u=t/d;pohlad(kF,[mix(-.4,.4,u),2.9,mix(12,11.2,u)],[0,1.85,0],-100);return[F,kF]},text:t=>titul(t,['podaj','prihlášku'],440,108)},
{veta:6,kres:(t,d)=>{vG(t);dG.z(t);const y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.position.y=y;dG.g.rotation.y=.15*Math.sin(t*1.7);poza(dG,[.6,.75,.3],[.3,2.85+.2*Math.sin(t*8),.1]);const h=ruk(dG,0);dzG.g.position.set(h.x-.02,h.y-.1,h.z);dzG.g.rotation.z=-.34+.03*Math.sin(t*2);
 const u=t/d;pohlad(kG,[mix(-.7,.7,u),2.7,mix(12,11.2,u)],[0,1.75,0],-60);return[G,kG]},text:t=>{titul(t,['Viac','o zdraví?'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
