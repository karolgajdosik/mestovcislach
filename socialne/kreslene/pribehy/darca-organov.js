import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,lampa,strom,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 317/2016 Z. z., § 5',
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.55}),0,-.05,3).castShadow=false},
stena=(s,c,z)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
stol=(s,w,x,y,z,d=1,c=0xc08a52)=>{const dr=mat(c,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))},
/** Svietiace srdce, motív videa. */
srdce=(s=1)=>{const h=new T.Shape();h.moveTo(0,-.24);h.bezierCurveTo(-.08,-.14,-.3,0,-.28,.12);h.bezierCurveTo(-.26,.27,-.06,.28,0,.14);h.bezierCurveTo(.06,.28,.26,.27,.28,.12);h.bezierCurveTo(.3,0,.08,-.14,0,-.24);const g=new T.Group(),e=kus(g,new T.ExtrudeGeometry(h,{depth:.07,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:4}),new T.MeshStandardMaterial({color:0xff8a5a,emissive:0xff5a48,emissiveIntensity:.8,roughness:.3}),0,0,-.035);e.castShadow=false;const z=svit(g,0xffb060,0,0,.1,1.25,.55);g.scale.setScalar(s);return{g,z}},
list=(nadpis)=>{const g=new T.Group();kus(g,kv(1.08,1.36,.035,.02),mat(0xfffdf4,{roughness:.6}));napis(g,nadpis,0,.48,.022,.96,{v:110,f:'#10232c',pomer:4.2,sv:false});for(let i=0;i<4;i++)kus(g,kv(.82-.14*(i%2),.025,.006,.002),mat(0x9aa8b4),-.07*(i%2),.24-i*.11,.02);return g},
rastlina=(s,x,z,k=1)=>{const g=new T.Group();kus(g,va(.2,.15,.42,24),lesk(0xc9784a),0,.21,0);for(let i=0;i<11;i++){const a=i*2.4;kus(g,gu(.17,14),mat(i%2?0x3f9a54:0x55ab5c,{roughness:.9}),.22*Math.sin(a)*(1-i/16),.5+.075*i,.18*Math.cos(a)*(1-i/16),.5*Math.cos(a),0,.5*Math.sin(a),[.8,1.25,.45])}g.position.set(x,0,z);g.scale.setScalar(k);s.add(g)},
ja=()=>clovek({tr:0x3f8fe0,no:0x33415c,typ:'strapate',vl:0x6b3a1c});
// A: prázdny formulár a otáznik
const A=izba({bg:['#171b45','#3a3a70','#8a6a98'],si:2.0,am:.4,hi:.62,R0:6,kon:0xc0b0ff}),kA=kam(),pA=ja(),form=new T.Group(),peroA=new T.Group();
podlaha(A,0x5a4a66);stena(A,0x3f4478,-1.8);
{okno(A,-1.15,2.3,-1.66,0,.95);rastlina(A,1.5,-1.2,1.1);kus(A,kv(1.0,.08,.3,.02),mat(0x8a5f3a),1.0,2.05,-1.55);for(let i=0;i<6;i++)kus(A,kv(.11,.34+.1*R(i),.22,.015),lesk([0xc9584a,0x3aa7e8,0x35c98e,0xf2b92c][i%4]),.65+i*.13,2.27+.05*R(i),-1.55);
 stol(A,2.5,0,.95,.55,.95);
 kus(form,kv(1.0,.03,1.0,.008),mat(0xfffdf4));kus(form,kv(.5,.008,.07,.003),mat(0x35505e),0,.02,-.38);for(let i=0;i<5;i++)kus(form,kv(.78,.006,.018,.002),mat(0x9aa8b4),0,.02,-.2+i*.13);kus(form,kv(.36,.006,.018,.002),mat(0x35505e),.2,.02,.42);form.position.set(.0,1.07,.68);form.rotation.x=.25;A.add(form);
 kus(peroA,va(.028,.028,.4,14),lesk(0xe8433f));kus(peroA,va(.028,.004,.08,14),lesk(0xf0bf45),0,-.24,0);A.add(peroA);
 kus(A,va(.1,.09,.18,20),lesk(0x35c98e),-.92,1.04,.45)}
const otaz=napis(A,'?',.95,2.75,.0,.75,{v:430,pomer:1,f:'#ffd23e'});
pA.g.position.set(-.05,0,-.15);pA.g.scale.setScalar(1.22);A.add(pA.g);
// B: srdce v hrudi
const B=izba({bg:['#1a1238','#5a2f62','#d0785a'],si:1.7,am:.36,hi:.6,R0:6,kon:0xffa0a0,hem:[0xfff0e4,0x4a3040]}),kB=kam(),pB=ja(),sB=srdce(.95),PB=[];
podlaha(B,0x4a3050);
{kus(B,va(1.1,1.2,.14,56),mat(0x8a5a80),0,.07,0);kus(B,new T.TorusGeometry(1.13,.028,10,80),sv(0xffb060),0,.14,0,PI/2);for(let i=0;i<9;i++){const x=-3.2+i*.8,h=1.1+1.5*R(i+2);kus(B,kv(.55,h,.3,.2),mat([0x5a3466,0x6a3a68,0x4a2c5a][i%3]),x,h/2,-3.2)}
 for(let i=0;i<26;i++)PB.push(svit(B,0xffc080,0,0,0,.1+.12*R(i),.8))}
pB.g.position.set(0,.14,0);pB.g.scale.setScalar(1.38);B.add(pB.g);sB.g.position.set(0,.36,.235);sB.g.scale.setScalar(.72);pB.te.add(sB.g);
// C: nesúhlas a osvedčený podpis
const C=izba({bg:['#10263a','#24506a','#6fa89c'],si:2.0,am:.4,hi:.6,R0:6}),kC=kam(),pC=clovek({tr:0x2fae8c,no:0x33415c,typ:'dlhe',vl:0x3a2012}),urC=clovek({tr:0x7a4a6a,no:0x2b3040,typ:'sedive',vl:0xd9dde2,ok:true}),doc=list('NESÚHLAS'),peroC=new T.Group(),pec=new T.Group(),podpis=[];
podlaha(C,0x9a7a5a);stena(C,0x2c6470,-1.8);
{kus(C,kv(1.5,.46,.07,.08),mat(0xf4f1ea),.7,2.95,-1.66);napis(C,'OVERENIE PODPISU',.7,2.95,-1.6,1.4,{v:58,f:'#12406a',pomer:5,sv:false});for(let v=0;v<3;v++){kus(C,kv(.95,.06,.35,.02),mat(0x8a5f3a),-1.3,1.25+v*.55,-1.55);for(let i=0;i<6;i++)kus(C,kv(.11,.36+.07*R(i+v*7),.26,.015),lesk([0x3aa7e8,0x35c98e,0xf2b92c,0x7a6be0,0xc9584a][(i+v)%5]),-1.65+i*.14,1.48+v*.55,-1.55)}
 kus(C,kv(3.0,.95,.85,.06),mat(0xc08a52,{roughness:.6}),0,.475,.35);kus(C,kv(3.15,.09,1.0,.03),mat(0x8a5f3a),0,.99,.35);
 doc.position.set(-.08,1.48,.62);doc.rotation.x=-.28;doc.scale.setScalar(.74);C.add(doc);kus(C,kv(.66,.09,.22,.03),mat(0x27324a),-.08,1.07,.8);
 for(let i=0;i<80;i++)podpis.push(kus(doc,gu(.014,8),mat(0x1f4ad8),-.42+i*.0056+.025*Math.sin(i*.5),-.34+.07*Math.sin(i*.29)*Math.cos(i*.11)+.03*Math.cos(i*.5),.024));kus(doc,kv(.52,.012,.005,.002),mat(0x35505e),-.19,-.44,.022);
 const t=kan(512,512,q=>{q.strokeStyle='#17845c';q.fillStyle='#17845c';q.lineWidth=20;q.beginPath();q.arc(256,256,236,0,7);q.stroke();q.lineWidth=7;q.beginPath();q.arc(256,256,208,0,7);q.stroke();q.textAlign='center';q.font='700 74px SG';q.fillText('PODPIS',256,232);q.fillText('OSVEDČENÝ',256,322,380)}),o=new T.Mesh(new T.PlaneGeometry(.52,.52),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.position.set(.24,-.36,.03);o.rotation.z=-.15;doc.add(o);doc.userData=o;
 kus(peroC,va(.028,.028,.38,14),lesk(0x2f6fd6));kus(peroC,va(.028,.004,.08,14),lesk(0xf0bf45),0,-.23,0);C.add(peroC);
 kus(pec,va(.13,.14,.09,28),lesk(0x8a5f3a),0,0,0);kus(pec,va(.045,.07,.16,16),lesk(0x8a5f3a),0,.125,0);kus(pec,gu(.09),lesk(0x6a4428),0,.245,0);kus(pec,va(.135,.135,.025,28),mat(0x17845c),0,-.05,0);C.add(pec)}
pC.g.position.set(-1.14,0,.15);pC.g.scale.setScalar(1.14);pC.g.rotation.y=.65;urC.g.position.set(.9,.14,-.5);urC.g.scale.setScalar(1.14);urC.g.rotation.y=-.3;C.add(pC.g,urC.g);
// D: obálka do schránky pred budovou
const D=svet({n:['#132466','#4a62a0','#f0b890'],hm:0x8a90b8,si:2.5,R0:8}),kD=kam(),pD=clovek({tr:0x2fae8c,no:0x33415c,typ:'dlhe',vl:0x3a2012}),obalka=new T.Group(),stopa=[],vlajocka=new T.Group();
{chodnik(D,.6,4.5);const m=mat(0xf0e6d2,{roughness:.9});kus(D,kv(3.2,2.9,1.2,.05),m,.1,1.45,-2.5);kus(D,kv(3.45,.25,1.4,.04),mat(0x2f8a78),.1,3.0,-2.5);for(const x of[-.85,1.05])for(const y of[.8])okno(D,x,y,-1.87,0,.72);kus(D,kv(.62,1.2,.06,.02),mat(0x2f6a62),.1,.6,-1.88);
 kus(D,kv(2.9,1.1,.1,.08),lesk(0x12406a),.1,2.32,-1.83);['Národná','transplantačná','organizácia'].forEach((s,i)=>napis(D,s,.1,2.64-i*.32,-1.77,2.6,{v:62,pomer:8}));
 const b=lesk(0xf2a32c);kus(D,va(.06,.07,.8,14),mat(0x27324a),.85,.4,.35);kus(D,kv(.82,.62,.55,.14),b,.85,1.1,.35);kus(D,kv(.56,.07,.03,.02),mat(0x1a1208),.85,1.27,.628);kus(D,kv(.62,.04,.1,.01),lesk(0xc9851c),.85,1.34,.65);{const e=kus(D,kv(.34,.22,.02,.01),mat(0xfffdf4),.85,1.02,.63);for(const s of[-1,1])kus(D,kv(.21,.018,.008,.003),mat(0x8a9aa8),.85+s*.08,1.05,.643,0,0,s*.55)}
 kus(vlajocka,kv(.04,.36,.04,.01),lesk(0xc9d2dc),0,.18,0);kus(vlajocka,kv(.24,.16,.03,.01),lesk(0x17a377),.12,.3,0);vlajocka.position.set(1.27,1.08,.35);D.add(vlajocka);
 kus(obalka,kv(.56,.36,.035,.015),mat(0xfffdf4));for(const s of[-1,1])kus(obalka,kv(.33,.016,.006,.002),mat(0x8a9aa8),s*.13,.055,.022,0,0,s*.53);kus(obalka,va(.05,.05,.015,20),lesk(0x17845c),0,-.02,.025,PI/2);D.add(obalka);
 for(let i=0;i<7;i++)stopa.push(svit(D,0xffe8a0,0,0,0,.18,.7));for(const[x,z,k,i]of[[-3,-3,1.1,1],[3.3,-3.4,1.2,3]])strom(D,x,z,k,i);lampa(D,-2.1,-.8)}
pD.g.position.set(-.98,.06,.45);pD.g.scale.setScalar(.98);pD.g.rotation.y=.7;D.add(pD.g);
// E: prepínač
const E=izba({bg:['#0d2233','#1b5a5c','#5f9f88'],si:2.0,am:.42,hi:.65,R0:6}),kE=kam(),pE=clovek({tr:0x2fae8c,no:0x33415c,typ:'dlhe',vl:0x3a2012}),gombik=new T.Group(),draha=new T.MeshStandardMaterial({color:0x17a377,roughness:.35}),sip=[];
podlaha(E,0x8fbcb0);stena(E,0x1f6a64,-1.6);
{kus(E,kv(2.6,1.5,.16,.2),mat(0x1c2a44),0,2.72,-1.45);kus(E,kv(1.9,.62,.14,.31),draha,0,2.56,-1.34);kus(gombik,va(.38,.38,.16,48),lesk(0xffffff),0,0,0,PI/2);kus(gombik,va(.2,.2,.18,32),lesk(0xdfe8ea),0,0,.01,PI/2);gombik.position.set(.62,2.56,-1.18);E.add(gombik);
 napis(E,'nesúhlas',0,3.18,-1.36,1.9,{v:110,f:'#ffffff',pomer:4.4,sv:false});napis(E,'podať',-.62,2.11,-1.36,.8,{v:120,f:'#ff9a8c',pomer:2.6,sv:false});napis(E,'odvolať',.62,2.11,-1.36,.9,{v:120,f:'#6ff0b8',pomer:2.6,sv:false});rastlina(E,-1.5,-1.0,1.05)}
pE.g.position.set(1.22,0,-.55);pE.g.scale.setScalar(.95);pE.g.rotation.y=-.7;E.add(pE.g);
// F: rodina pri stole
const F=izba({bg:['#24143a','#7a3f58','#e0905a'],si:1.6,am:.36,hi:.6,R0:6,kon:0xffa080,hem:[0xfff0dc,0x4a3030]}),kF=kam(),sF=srdce(.9),
ROD=[[-1.2,.15,1.1,1.0,{tr:0x2fae8c,typ:'dlhe',vl:0x3a2012}],[-.45,-.6,.3,1.06,{tr:0x3f8fe0,typ:'strapate',vl:0x6b3a1c}],[.5,-.6,-.3,.98,{tr:0xc0587a,typ:'sedive',vl:0xe2e6ea,ok:true}],[1.2,.15,-1.1,.82,{tr:0xffc23d,typ:'kratke',vl:0x6b3a1c}]].map(([x,z,ry,s,o])=>{const p=clovek(o);p.g.position.set(x,.02,z);p.g.rotation.y=ry;p.g.scale.setScalar(s);p.nohy.forEach(n=>n.rotation.x=-1.45);F.add(p.g);kus(F,kv(.56,1.3,.12,.05),mat(0x8a5030),x-.34*Math.sin(ry),.9,z-.34*Math.cos(ry),0,ry,0);return p}),paraF=[];
podlaha(F,0x8a5a42);stena(F,0x8a4a52,-1.8);
{okno(F,-1.25,2.55,-1.66,0,.85);okno(F,1.25,2.55,-1.66,0,.85);kus(F,va(1.25,1.25,.1,64),mat(0xc08a52,{roughness:.5}),0,.86,.1,0,0,0,[1,1,.68]);kus(F,va(.12,.3,.82,24),mat(0x8a5f3a),0,.41,.1);
 kus(F,va(.012,.012,2,8),mat(0x27222a),0,4.5,-.3);kus(F,new T.ConeGeometry(.55,.36,36,1,true),mat(0xf2a32c,{side:T.DoubleSide,roughness:.4}),0,3.2,-.3);kus(F,gu(.13),sv(0xfff0c4),0,3.08,-.3);svit(F,0xffd98a,0,3.0,-.2,2.2,.45);
 for(const[x,z]of[[-.75,.25],[-.3,-.3],[.35,-.3],[.75,.25]]){kus(F,va(.2,.17,.03,28),lesk(0xf4f1ea),x,.93,z);kus(F,va(.08,.07,.13,20),lesk(0x35c98e),x*.72,.98,z+.22)}
 kus(F,va(.26,.2,.2,28),lesk(0x3aa7e8),0,1.01,.48);for(let i=0;i<6;i++)svit(F,0xfff0e0,0,0,0,.15,.4);for(let i=0;i<6;i++)paraF.push(F.children[F.children.length-6+i]);F.add(sF.g)}
// G: záver
const G=svet({n:['#0a1440','#2c4a7a','#c07a86'],hm:0x3a4a70,si:1.8,R0:7}),kG=kam(),dG=kapsula(),pG=ja(),sG=srdce(.6),SR=[];
chodnik(G,.6,4.5);for(const[x,z,s,i]of[[-3,-3.5,1.15,1],[3.1,-4,1.3,4],[-1,-7,1.1,2]])strom(G,x,z,s,i);lampa(G,-2,-1.2);lampa(G,2.2,-2,PI);
{const d=mat(0xc98a4a,{roughness:.6}),m=mat(0x27324a);for(let i=0;i<3;i++)kus(G,kv(2.3,.09,.16,.03),d,0,.48,-1.35+i*.18);for(let i=0;i<2;i++)kus(G,kv(2.3,.14,.06,.02),d,0,.75+i*.22,-1.48);for(const x of[-1,1]){kus(G,kv(.09,.48,.5,.03),m,x,.22,-1.17);kus(G,kv(.08,.6,.08,.02),m,x,.75,-1.55)}}
for(let i=0;i<6;i++){const h=srdce(.3);G.add(h.g);SR.push(h)}
pG.g.position.set(-.72,.06,.55);pG.g.scale.setScalar(.95);pG.g.rotation.y=.3;dG.g.position.set(.7,.06,.6);dG.g.scale.setScalar(.92);dG.g.rotation.y=-.2;G.add(pG.g,dG.g,sG.g);
const tep=(t)=>1+.1*Math.max(0,Math.sin(t*5.5))**3;
film('doplatky',[
{kres:(t,d)=>{pA.z(t<1?.3:-.35,t,0);pA.h.rotation.set(.1-.16*os(t,1.5,2),-.1+.3*os(t,1.5,2),.1*os(t,1.2,1.8)+.03*Math.sin(t*2));poza(pA,[.75,.2,.75],[mix(.75,.8,os(t,1.5,2)),.2,.75+.12*Math.sin(t*3)]);const h=ruk(pA,1);peroA.position.set(h.x+.02,h.y+.12,h.z+.08);peroA.rotation.set(.2,0,-.35+.1*Math.sin(t*3));
 otaz.scale.setScalar(pruz(t,.8,.5)+.001);otaz.visible=t>.8;otaz.position.y=2.75+.08*Math.sin(t*3);otaz.rotation.z=.15*Math.sin(t*2.2);
 const u=t/d;pohlad(kA,[mix(-.5,.4,u),2.8,mix(10.8,10.0,u)],[0,1.65,0],-140);return[A,kA]},text:t=>titul(t+1,['Darca aj','bez podpisu?'],440,108)},
{veta:1,kres:(t,d)=>{const k=os(t,.2,.9);pB.z(mix(.1,1,os(t,.7,1.2)),t,1);pB.h.rotation.set(.16*os(t,.5,1)*(1-os(t,2,2.6))-.04,0,.04*Math.sin(t*2));poza(pB,[.15,.25+.45*os(t,1.6,2.4),.2],[.15,.25+.45*os(t,1.6,2.4),.2]);sB.g.scale.setScalar(.72*pruz(t,.2,.5)*tep(t)+.001);sB.g.visible=t>.2;sB.z.material.opacity=.55*k;
 PB.forEach((e,i)=>{const u=(t*.2+R(i))%1,a=R(i+9)*6.28+t*.3,r=.75+.75*R(i+5);e.position.set(Math.cos(a)*r,.3+2.9*u,Math.sin(a)*r*.6-.2);e.material.opacity=.8*Math.sin(PI*u)*k});
 const u=t/d;pohlad(kB,[mix(.6,-.4,u),2.4,mix(10.8,9.9,u)],[0,1.55,0],-140);return[B,kB]},text:t=>{titul(t,['áno, zákon','s tým počíta'],440,104);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const pise=os(t,.3,1.6);podpis.forEach((e,i)=>e.visible=i<pise*80);const w=os(t,1.8,2.2);pC.z(t>2.8?1:.2,t,0);pC.h.rotation.set(.1,-.1,.03*Math.sin(t*2));poza(pC,[.3,.2,.3],[mix(1.15,.5,w),-.05,mix(.6,.4,w)+.05*Math.sin(t*14)*(1-w)]);const h=ruk(pC,1);peroC.position.set(h.x+.03,h.y+.1,h.z+.08);peroC.rotation.z=-.5+.1*Math.sin(t*12)*(1-w);
 const k=os(t,2.0,2.55)-os(t,2.75,3.2);urC.z(1,t,1);urC.h.rotation.set(.1*k,-.05,.03*Math.sin(t*2.2));poza(urC,[.4,.25,.4],[1.2-.3*k,.0,.8-.4*k]);const r=ruk(urC,1);doc.updateMatrixWorld(true);const cie=doc.localToWorld(new T.Vector3(.24,-.36,.1));pec.position.lerpVectors(new T.Vector3(r.x,r.y-.2,r.z+.08),cie,k);pec.rotation.x=(PI/2-.28)*k;const o=doc.userData;o.visible=t>2.6;o.scale.setScalar(t>2.6?mix(1.4,1,os(t,2.6,2.85)):1);
 const u=t/d;pohlad(kC,[mix(-.4,.4,u),2.8,mix(11,10.4,u)],[0,1.65,0],-150);return[C,kC]},text:t=>{titul(t,['nechceš?','napíš nesúhlas'],440,104);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,.55,1.7),po=os(t,1.7,2.0);pD.z(1,t,0);pD.h.rotation.set(-.05,.1,.04*Math.sin(t*2));const hod=os(t,.4,.7);poza(pD,[.2,.2],[mix(.9,1.6,hod),.15,mix(.9,.3,hod)]);const h=ruk(pD,1),a=new T.Vector3(h.x+.12,h.y+.1,h.z+.1),b=new T.Vector3(.85,1.27,.75);
 obalka.position.lerpVectors(a,b,k);obalka.position.y+=Math.sin(PI*k)*.12;obalka.position.z-=po*.14;obalka.rotation.set(-PI/2*os(t,1.35,1.7),.0,.35*Math.sin(k*PI*2));obalka.scale.setScalar(1-.3*po);obalka.visible=t<1.98;
 stopa.forEach((e,i)=>{const q=k-(i+1)*.055;e.visible=q>0&&k<.99;e.position.lerpVectors(a,b,Math.max(0,q));e.position.y+=Math.sin(PI*Math.max(0,q))*.12;e.scale.setScalar(.2-.018*i)});
 vlajocka.rotation.z=-PI/2*(1-pruz(t,2.0,.45));
 const u=t/d;pohlad(kD,[mix(-.6,.5,u),2.6,mix(11.2,10.5,u)],[0,1.6,0],-130);return[D,kD]},text:t=>{titul(t,['potom ho','pošli'],440,104);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const x=1-os(t,.4,.65)+os(t,1.15,1.4);gombik.position.x=mix(-.62,.62,x);draha.color.set(0xd8574a).lerp(new T.Color(0x17a377),x);pE.z(1,t,0);pE.h.rotation.set(-.08,-.1,.05*Math.sin(t*3));
 poza(pE,[.2,.25,.3],[1.35,.25+.25*(1-x),.25]);
 const u=t/d;pohlad(kE,[mix(-.35,.35,u),2.5,mix(11,10.5,u)],[0,1.8,0],-130);return[E,kE]},text:t=>{titul(t,['rozmyslieť sa dá'],440,96);riadok('kedykoľvek',64,560,112,'#3df5b0',700,os(t,.35,.6))}},
{veta:5,kres:(t,d)=>{ROD.forEach((p,i)=>{p.z(1,t,i);const w=Math.max(0,Math.sin(t*3+i*1.7));p.h.rotation.set(.03*Math.sin(t*4+i),[.25,.05,-.05,-.25][i],.05*Math.sin(t*2+i*2));poza(p,[.5,.1,.9],[.5+(i===0?.3*w:0),.1+(i===0?.3*w:0),.9])});
 sF.g.position.set(0,2.45+.05*Math.sin(t*3),-.2);sF.g.rotation.y=.3*Math.sin(t*1.8);sF.g.scale.setScalar(.95*pruz(t,.1,.45)*tep(t)+.001);
 paraF.forEach((e,i)=>{const u=(t*.5+i/6)%1;e.position.set(.05*Math.sin(u*7+i),1.15+u*.35,.48);e.material.opacity=.4*Math.sin(PI*u)});
 const u=t/d;pohlad(kF,[mix(-.45,.45,u),3.3,mix(11,10.4,u)],[0,1.55,0],-130);return[F,kF]},text:t=>{titul(t+.15,['povedz to','aj doma'],440,108)}},
{veta:6,kres:(t,d)=>{dG.z(t);const s=1-.6*os(t,2.6,3.6);dG.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*s;poza(dG,[.25,.5],[.2,2.85+.22*Math.sin(t*8),.1]);pG.z(1,t,1);pG.h.rotation.set(-.05,.1,.05*Math.sin(t*2.4));poza(pG,[.3,.2,.3],[1.0,-.05,.7]);const h=ruk(pG,1);sG.g.position.set(h.x+.06,h.y+.18,h.z+.08);sG.g.scale.setScalar(.6*tep(t));
 SR.forEach((e,i)=>{const u=(t*.22+R(i))%1;e.g.position.set(-1.8+3.6*R(i+9)+.15*Math.sin(t*2+i),1.9+1.4*u,-1.8);e.g.scale.setScalar(.3*Math.sin(PI*u)+.001);e.z.material.opacity=.4});
 const u=t/d;pohlad(kG,[mix(-.6,.6,u),2.5,mix(10.6,9.9,u)],[0,1.25,0],-70);return[G,kG]},text:t=>{titul(t,['Viac o zdraví?','Nájdeš u nás'],440,96);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
