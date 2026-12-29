import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,poza,izba,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,skatulka,euro}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 362/2011 Z. z., § 119 a § 121',ZE=0x2fe39a,
ty=()=>clovek({tr:0xffb52e,typ:'dlhe',vl:0x7a3a1c,no:0x2f4a7a}),
farm=()=>{const p=clovek({tr:0xf7fbfb,no:0x3f8f8a,typ:'dlhe',vl:0x2a1a14,ok:true});kus(p.te,kv(.05,.16,.02,.006),lesk(0x17a377),.12,.39,.197);kus(p.te,kv(.16,.05,.02,.006),lesk(0x17a377),.12,.39,.197);kus(p.te,kv(.15,.06,.02,.008),lesk(0x17a377),-.12,.4,.197);return p},
ruk=(p,i,y=-.3)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,y,0))},
V3=(x,y,z)=>new T.Vector3(x,y,z);
// A: lekárnička sa nadychuje, zákazník sa čuduje, Dopi pozerá z jedného na druhého
const A=lekaren(),kA=kam(),fA=farm(),oA=ty(),dA=kapsula(),bub=new T.Group(),bodky=[];
{const bi=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});kus(bub,kv(1.25,.72,.1,.34),bi);kus(bub,new T.ConeGeometry(.13,.3,3),bi,-.12,-.44,0,0,0,PI*1.08,[1,1,.3]);for(let i=0;i<3;i++)bodky.push(kus(bub,gu(.095),mat(0x1c6a55),(i-1)*.3,0,.08))}
const ot=new T.Group();kus(ot,va(.3,.3,.08,40),sv(0xffd23e),0,0,0,PI/2);napis(ot,'?',0,0,.05,.6,{v:250,f:'#3a2a00',pomer:1.5});
fA.g.position.set(-.8,0,-.95);fA.g.scale.setScalar(1.1);fA.g.rotation.y=.3;oA.g.position.set(.95,0,1.3);oA.g.rotation.y=-.6;oA.g.scale.setScalar(.92);dA.g.position.set(.08,1.12,.15);dA.g.scale.setScalar(.45);A.add(fA.g,oA.g,dA.g,bub,ot);
// B: tri krabičky s cenovkami, zákazník vyberá
const B=lekaren(),kB=kam(),fB=farm(),oB=ty(),CE=['2 €','1 €','0 €'],FB=[0x3a8df0,0xff7a59,0x2fbf84],XB=[-1.18,-.39,.4],
KR=FB.map((c,i)=>{const g=skatulka(c,.68);g.position.set(XB[i],1.12,.22);B.add(g);return g}),
CN=CE.map((s,i)=>{const g=new T.Group();kus(g,kv(.66,.46,.05,.06),lesk(FB[i]),0,0,0);kus(g,kv(.58,.38,.03,.04),mat(0xfffdf4),0,0,.022);napis(g,s,0,0,.042,.56,{v:235,f:'#16313a',pomer:1.5,sv:false});g.position.set(XB[i],.74,.7);B.add(g);return g});
if(KR.length!==3||CN.length!==3)throw new Error('krabičky nie sú 3');
fB.g.position.set(-.73,.34,-1.0);fB.g.scale.setScalar(1.14);fB.g.rotation.y=.25;oB.g.position.set(1.14,0,1.0);oB.g.rotation.y=-.75;oB.g.scale.setScalar(.84);B.add(fB.g,oB.g);
// C: poisťovňa prispieva na liek
const C=izba({bg:['#131a4a','#2b4aa0','#7aa6ee'],kon:0x9fc0ff,am:.4,si:2.3,hi:.55,R0:7}),kC=kam(),pC=clovek({tr:0x2b5fb8,no:0x1f2c4a,vl:0x2a1c14,ok:true}),kC1=skatulka(ZE,1),sti=new T.Group();
kus(pC.te,kv(.1,.3,.03,.02),lesk(0xe8433f),0,.36,.205);kus(pC.te,kv(.2,.13,.02,.01),mat(0xffffff),-.12,.36,.2);
kus(C,new T.BoxGeometry(24,9,.2),mat(0x3552a8,{roughness:.95}),0,4.5,-3);for(let i=-6;i<=6;i++)kus(C,kv(.07,8,.05,.02),mat(0x4565bd),i*.9,4,-2.88);kus(C,new T.BoxGeometry(24,.1,24),mat(0x23336e,{roughness:.8}),0,-.05,3).castShadow=false;kus(C,va(2,2,.03,60),mat(0x35b98c,{roughness:1}),0,.01,.5).castShadow=false;
for(const x of[-1.6,1.6])for(let v=0;v<2;v++){kus(C,kv(1.3,.08,.4,.02),mat(0xd9a867),x,.75+v*.75,-2.7);for(let i=0;i<6;i++)kus(C,kv(.15,.45+.14*R(i+v*7+x),.3,.02),mat([0xff7a59,0xffc23d,0x2fbf84,0x8a6bd1][(i+v)%4]),x-.45+i*.18,1.03+v*.75+.07*R(i+v*7+x),-2.7)}
napis(C,'POISŤOVŇA',-.95,2.75,-2.8,2,{v:88,f:'#fff',bg:'#14265e',pomer:4.2});
kus(C,va(.55,.62,.86,44),mat(0xf4f7ff,{roughness:.4}),.68,.43,.2);kus(C,va(.66,.66,.08,44),lesk(0xf0bf45),.68,.9,.2);kC1.position.set(.68,.94,.2);
{const t=new T.Shape();t.moveTo(0,.52);t.quadraticCurveTo(.25,.38,.46,.38);t.quadraticCurveTo(.48,-.2,0,-.52);t.quadraticCurveTo(-.48,-.2,-.46,.38);t.quadraticCurveTo(-.25,.38,0,.52);const e=new T.ExtrudeGeometry(t,{depth:.1,bevelEnabled:true,bevelSize:.04,bevelThickness:.03,bevelSegments:3});kus(sti,e,lesk(0x1fbf7f),0,0,-.05);const bi=lesk(0xffffff);kus(sti,ka(.052,.2),bi,-.14,-.04,.1,0,0,.75);kus(sti,ka(.052,.44),bi,.09,.03,.1,0,0,-.66)}
const zs=svit(C,0x7dffc8,.68,2.55,0,2.6,.35),MC=[...Array(9)].map(()=>{const m=euro();C.add(m);return m}),isk=[...Array(9)].map(()=>svit(C,0xffe28a,0,0,.6,.4,0));
pC.g.position.set(-.85,0,.45);pC.g.rotation.y=.55;C.add(pC.g,kC1,sti);
// D: ordinácia: lekár píše recept a ukáže pacientovi €
const D=izba({bg:['#2a2050','#6a5aa8','#f0c9b8'],kon:0xffc0d0,am:.36,si:2.2,hi:.55,R0:7}),kD=kam(),lk=clovek({tr:0xfbfdff,no:0x34507a,typ:'kratke',vl:0x3b2418}),pa=clovek({tr:0xe0564a,no:0x3a4460,typ:'sedive',vl:0xc9ccd2,ok:false,fuzy:true}),tab=new T.Group(),pero=new T.Group();
kus(D,new T.BoxGeometry(24,9,.2),mat(0x8f86c8,{roughness:.95}),0,4.5,-3);kus(D,kv(24,1.2,.06,.02),mat(0xf2e9da),0,.6,-2.87);{const m=mat(0xc9925e,{roughness:.6}),m2=mat(0xb57f4e,{roughness:.6});for(let i=-14;i<=14;i++)kus(D,new T.BoxGeometry(.49,.1,24),i%2?m:m2,i*.5,-.05,3).castShadow=false}
okno(D,-1.45,2.45,-2.82,0,1.25);
{const g=new T.Group();kus(g,kv(1.1,1.35,.06,.04),mat(0xfffdf6));kus(g,kv(1.18,1.43,.04,.04),mat(0x34507a),0,0,-.02);const h=new T.Shape();h.moveTo(0,-.34);h.bezierCurveTo(-.55,.02,-.36,.42,0,.18);h.bezierCurveTo(.36,.42,.55,.02,0,-.34);kus(g,new T.ShapeGeometry(h,24),lesk(0xe8433f),0,.1,.04);for(let i=0;i<3;i++)kus(g,kv(.7-.14*i,.04,.02,.008),mat(0xb8c4dc),0,-.36-i*.11,.04);g.position.set(.45,2.6,-2.84);D.add(g)}
{const g=new T.Group(),bi=lesk(0xf4f6fa),tm=mat(0x34405e);kus(g,kv(.75,.14,.65,.05),tm,0,.07,0);kus(g,va(.06,.07,1.7,16),bi,0,.95,-.22);kus(g,kv(.6,.07,.07,.02),bi,0,1.82,-.22);kus(g,va(.25,.25,.1,40),bi,0,1.5,-.14,PI/2);kus(g,new T.TorusGeometry(.25,.025,10,40),tm,0,1.5,-.08);kus(g,kv(.02,.18,.02,.008),mat(0xe8433f),.04,1.55,-.07,0,0,-.5);g.position.set(1.55,0,-1.7);D.add(g)}
{const dr=mat(0xd9a867,{roughness:.55});kus(D,kv(1.9,.1,.85,.04),dr,-.62,1.0,.25);kus(D,kv(1.75,.78,.06,.02),mat(0xb8854f),-.62,.55,.6);for(const x of[-1.5,.26])kus(D,kv(.1,.96,.75,.03),mat(0xb8854f),x,.48,.25);
 const mo=new T.Group();kus(mo,kv(.62,.46,.06,.03),lesk(0x1d2436),0,.4,0);kus(mo,new T.PlaneGeometry(.54,.38),sv(0x8fd8ff),0,.4,.034);for(let i=0;i<3;i++)kus(mo,kv(.36-.07*i,.03,.01,.004),mat(0x2a5a8a),-.06+.03*i,.49-i*.09,.04);kus(mo,kv(.07,.18,.05,.02),lesk(0x1d2436),0,.1,-.02);kus(mo,kv(.3,.03,.2,.01),lesk(0x1d2436),0,.015,0);mo.position.set(-1.32,1.05,.2);mo.rotation.y=.45;D.add(mo);
 kus(D,kv(.38,.014,.3,.004),mat(0xfffdf4),-.5,1.058,.42,0,.12);for(let i=0;i<3;i++)kus(D,kv(.24,.006,.018,.002),mat(0x8b9ac4),-.5,1.068,.35+i*.065,0,.12);kus(D,va(.08,.065,.17,20),lesk(0x2fbf84),.08,1.135,.35)}
{const c=mat(0x2f9f8a,{roughness:.8}),n=mat(0x34405e);kus(D,kv(.56,.12,.54,.05),c,1.08,.5,.72,0,-.8);kus(D,kv(.56,.7,.11,.05),c,1.31,.88,.5,0,-.8);kus(D,va(.05,.05,.46,12),n,1.08,.23,.72);kus(D,va(.25,.28,.05,28),n,1.08,.03,.72)}
kus(lk.te,new T.LatheGeometry([[.255,.1],[.29,-.04],[.32,-.34],[.3,-.35]].map(p=>new T.Vector2(...p)),36),mat(0xfbfdff,{side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.82]);for(const x of[-1,1])kus(lk.te,ka(.013,.2),mat(0x24313a),x*.09,.4,.21,0,0,x*.45);kus(lk.te,ka(.013,.13),mat(0x24313a),0,.24,.22);kus(lk.te,va(.055,.055,.04,20),lesk(0xc9d2dc),0,.14,.23,PI/2);for(const y of[.15,.05])kus(lk.te,gu(.016,8),mat(0x9aa6b8),.1,y,.2);
kus(tab,kv(.86,.66,.06,.06),lesk(0x1d2436));kus(tab,kv(.76,.56,.02,.02),sv(0xfffdf4),0,0,.032);napis(tab,'€',0,0,.046,.78,{v:250,f:'#0f8f63',pomer:1.45});
kus(pero,va(.022,.022,1,10),lesk(0x2757c4),0,.5,0);kus(pero,new T.ConeGeometry(.022,.07,10),mat(0x1d2436),0,-.035,0,PI);
lk.g.position.set(-.55,0,-.45);lk.g.rotation.y=.25;lk.g.scale.setScalar(1.12);pa.g.position.set(1.08,-.04,.72);pa.g.rotation.y=-.8;pa.g.scale.setScalar(.95);pa.nohy.forEach(n=>n.rotation.x=-1.42);D.add(lk.g,pa.g,tab,pero);
// E: doma na gauči
const E=izba({bg:['#241640','#6b3f78','#ffb08a'],kon:0x9a8cff,am:.38,si:2.2,hi:.55,R0:7}),kE=kam(),cl=ty(),dE=kapsula(),tel=new T.Group(),
KE=[0x3a8df0,0xff7a59,0x2fbf84,0x8a6bd1].map(c=>{const g=new T.Group(),k=skatulka(c,.36);k.position.y=-.11;g.add(k);E.add(g);return g}),ME=[...Array(5)].map(()=>{const m=euro();E.add(m);return m});
kus(E,new T.BoxGeometry(24,9,.2),mat(0x7a4a86,{roughness:.95}),0,4.5,-2.4);kus(E,new T.BoxGeometry(24,.1,24),mat(0x9a6a45,{roughness:.6}),0,-.05,3).castShadow=false;kus(E,va(2.1,2.1,.03,60),mat(0xe8a05a,{roughness:1}),0,.01,.5).castShadow=false;
{const g=mat(0x1f8f86,{roughness:.95}),g2=mat(0x2aa69a,{roughness:.95});kus(E,kv(3.1,.4,1.05,.12),g,0,.3,-.15);for(const x of[-.75,.75])kus(E,kv(1.46,.22,1,.1),g2,x,.55,-.12);kus(E,kv(3.1,1.15,.34,.16),g,0,1.0,-.72);for(const x of[-1.65,1.65]){kus(E,kv(.36,.78,1.12,.16),g2,x,.55,-.14);kus(E,va(.05,.04,.14,10),mat(0x5a3a22),x,.07,.25)}kus(E,kv(.55,.5,.18,.1),mat(0xffc23d),-1.22,.95,-.45,-.15,.2,.2);kus(E,kv(.55,.5,.18,.1),mat(0xe0564a),1.25,.95,-.45,-.15,-.2,-.2)}
okno(E,1.25,2.75,-2.25,0,1.15);{const g=new T.Group();kus(g,kv(1.1,.86,.05,.03),lesk(0xf0bf45));kus(g,new T.PlaneGeometry(.96,.72),sv(0x9fdcff),0,0,.03);kus(g,gu(.1,16),sv(0xffd23e),.24,.17,.04,0,0,0,[1,1,.2]);for(const[x,h,c]of[[-.2,.42,0x2f8a5a],[.16,.3,0x57b06a]])kus(g,new T.ConeGeometry(.3,h,4),mat(c),x,-.36+h/2,.05,0,PI/4,0,[1,1,.1]);g.position.set(-1.3,2.75,-2.27);E.add(g)}
{const m=mat(0x27324a);kus(E,va(.035,.035,2.3,10),m,-2.0,1.15,-1.2);kus(E,new T.ConeGeometry(.42,.45,28,1,true),mat(0xffd98a,{side:T.DoubleSide,emissive:0xffb040,emissiveIntensity:.5}),-2.0,2.45,-1.2);svit(E,0xffc060,-2.0,2.3,-1,2.6,.5);kus(E,va(.22,.17,.4,20),mat(0xc2573c),2.0,.2,-.8);for(let i=0;i<9;i++){const a=i*2.4;kus(E,gu(.2,14),mat([0x3f8a48,0x67b04c][i%2]),2.0+Math.cos(a)*.18,.6+i*.09,-.8+Math.sin(a)*.18,.4*Math.sin(a),0,.4*Math.cos(a),[.6,1.4,.4])}}
kus(tel,kv(.27,.46,.04,.04),lesk(0x141c2c));kus(tel,new T.PlaneGeometry(.22,.39),sv(0xbfffe6),0,0,.023);for(let i=0;i<3;i++)kus(tel,kv(.15,.055,.005,.002),sv([0x3a8df0,0xff7a59,0x2fbf84][i]),0,.1-i*.1,.027);
cl.g.position.set(-.48,.02,.02);cl.g.scale.setScalar(1.15);cl.g.rotation.y=.12;cl.nohy.forEach(n=>n.rotation.x=-1.45);dE.g.position.set(.72,.47,.1);dE.g.scale.setScalar(.62);dE.g.rotation.y=-.3;dE.nohy.forEach(n=>n.rotation.x=-1.45);E.add(cl.g,dE.g,tel);
film('doplatky',[
{kres:(t,d)=>{const n=.5-.5*Math.cos(t*3.6);fA.z(.5,t,0);fA.te.scale.set(1+.07*n,1+.035*n,1+.09*n);fA.h.rotation.set(-.16*n,.15,.05*Math.sin(t*2));poza(fA,[.25+.2*n,.25+.35*n,.3],[.25+.2*n,.25+.35*n,.3]);
 oA.z(t<.3?0:-.95,t,1);oA.h.rotation.set(-.08,-.1,.13*Math.sin(t*2.6));oA.g.position.y=.12*Math.abs(Math.sin(clamp(t/.6)*PI));poza(oA,[.5+.1*Math.sin(t*5),.55,1.5],[.5-.1*Math.sin(t*5),.55,1.5]);
 const g=mix(.55,1.12,os(t,0,3.6))*(.6+.4*pruz(t+.25,0,.45));bub.scale.setScalar(g);bub.position.set(-.82,2.8+.13*Math.abs(Math.sin(t*4.2)),-.6);bub.rotation.z=.05*Math.sin(t*3);bodky.forEach((b,i)=>{b.position.y=.1*Math.max(0,Math.sin(t*7-i*.9))});
 ot.scale.setScalar(pruz(t,.35,.4)+.001);ot.position.set(1.0,2.35+.07*Math.sin(t*5),1.2);ot.rotation.z=.15*Math.sin(t*4);
 dA.z(t);dA.g.rotation.y=.8*Math.tanh(3*Math.sin(t*2.6-1.2))*-1;dA.g.position.y=1.12+.05*Math.abs(Math.sin(t*4.4));poza(dA,[.3,.6+.15*Math.sin(t*4)],[.3,.6-.15*Math.sin(t*4)]);
 const u=t/d;pohlad(kA,[mix(-.8,.6,u),2.7,mix(10.8,9.9,u)],[0,1.75,0],-180);return[A,kA]},text:t=>titul(t+1,['Čo ti musí','lekárnik povedať?'],450,94)},
{veta:1,kres:(t,d)=>{const s=Math.floor(t/.75)%3;KR.forEach((g,i)=>{const k=clamp(1-Math.abs(((t/.75)%3)-(i+.5))*1.6),p=pruz(t,.05+i*.14,.4);g.scale.setScalar(.68*Math.max(.001,p));g.position.y=1.12+.3*os(k,0,.8);g.rotation.y=.35*Math.sin(t*3+i)*k;CN[i].scale.setScalar(Math.max(.001,pruz(t,.25+i*.16,.4))*(1+.12*k));CN[i].rotation.z=.05*Math.sin(t*3+i*2)});
 fB.z(1,t,0);fB.h.rotation.set(.03,.15+.18*Math.sin(t*2.1),.06*Math.sin(t*2.6));poza(fB,[.25,.3],[1.05+.12*Math.sin(t*5),.25+.35*Math.sin(t*4.2),.35]);
 oB.z(mix(0,1,os(t,.5,2)),t,1);oB.h.rotation.set(.1,-.2*Math.sin(t*2.6),.07*Math.sin(t*3));poza(oB,[1.0+.2*Math.sin(t*3.4),.1,.5],[.2,.2]);
 const u=t/d;pohlad(kB,[mix(.6,-.6,u),2.75,mix(10.7,9.9,u)],[0,1.6,0],-180);return[B,kB]},text:t=>{titul(t,['Máš na výber'],440,108);riadok('náhradný liek a jeho doplatok',64,530,50,'#fff',500,os(t,.5,.8));zdroj(['Sumy sú príklad','Zdroj: zákon č. 362/2011 Z. z., § 121'])}},
{veta:2,kres:(t,d)=>{pC.z(1,t,1);pC.h.rotation.set(.02,.2,.05*Math.sin(t*3));const hod=(t-.3)/.34,f=((hod%1)+1)%1;poza(pC,[.3,.25],[hod<0?.6:1.1+.8*f,.15,.9-.6*f]);const h=ruk(pC,1);
 let hit=0;MC.forEach((m,i)=>{const u=(t-.3-i*.34)/.62;m.visible=u>0&&u<1;if(m.visible){m.position.set(mix(h.x,.68,u),mix(h.y,1.55,u)+3.0*u*(1-u),mix(h.z,.3,u));m.rotation.set(u*5,u*8,0);m.scale.setScalar(.62)}const w=(t-.3-i*.34-.62)/.3;isk[i].material.opacity=w>0&&w<1?.9*(1-w):0;isk[i].position.set(.68+.3*Math.sin(i*2.4),1.62+.3*w,.5);if(w>0&&w<1)hit=Math.max(hit,1-w)});
 kC1.scale.set(1+.08*hit,1-.06*hit,1+.08*hit);kC1.rotation.y=.3*Math.sin(t*1.7);const k=pruz(t,.55,.5);sti.scale.setScalar(Math.max(.001,k)*(1+.04*Math.sin(t*5)));sti.position.set(.68,2.5+.08*Math.sin(t*3),.2);sti.rotation.y=.35*Math.sin(t*2);zs.material.opacity=.4*os(t,.6,.9)*(.8+.2*Math.sin(t*5));
 const u=t/d;pohlad(kC,[mix(-1,.8,u),2.6,mix(10.9,10,u)],[0,1.65,0],-185);return[C,kC]},text:t=>{titul(t,['Pri liekoch, na ktoré','prispieva poisťovňa'],440,78);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,1.35,1.9);lk.z(k>.5?1:.3,t,0);lk.h.rotation.set(mix(.22,.02,k),mix(.05,.45,k),.04*Math.sin(t*2.4));poza(lk,[mix(.55,.3,k),.2,mix(.7,.2,k)],[mix(.62+.04*Math.sin(t*13),1.0,k),mix(-.12+.07*Math.sin(t*9),.55,k),mix(.75,.65,k)]);const h=ruk(lk,1);
 const hr=V3(-.5+.07*Math.sin(t*9),1.07,.42+.03*Math.cos(t*13));pero.visible=t<1.45;pero.position.copy(hr);const v=h.clone().sub(hr);pero.quaternion.setFromUnitVectors(V3(0,1,0),v.clone().normalize());pero.scale.set(1,v.length()+.08,1);
 tab.visible=t>=1.35;tab.position.set(h.x+.3*k,h.y+.27,h.z+.12);tab.rotation.set(-.05,mix(PI,-.12,os(t,1.5,2.1)),.04*Math.sin(t*3));tab.scale.setScalar(1.08*Math.max(.001,pruz(t,1.35,.45)));
 pa.z(mix(0,1,os(t,2,2.5)),t,1);pa.h.rotation.set(-.05+.1*Math.max(0,Math.sin((t-2.3)*6))*os(t,2.3,2.5),-.1,.05*Math.sin(t*2.8));pa.te.rotation.x=.08*k;poza(pa,[.7,.1,.7],[.7+.08*Math.sin(t*3),.1,.7]);
 const u=t/d;pohlad(kD,[mix(.9,-.3,u),2.7,mix(11.2,10.3,u)],[0,1.65,0],-95);return[D,kD]},text:t=>{titul(t,['Doplatok ti povie','už lekár'],440,100);zdroj(Z)}},
{veta:4,kres:(t,d)=>{cl.z(1,t,0);cl.h.rotation.set(.04-.12*os(t,.9,1.3),.12*Math.sin(t*1.8),.06*Math.sin(t*2.4));const w=os(t,.9,1.4);poza(cl,[.55,.12,1.25],[mix(.55,.3,w),mix(.12,2.35+.28*Math.sin(t*8),w),mix(1.25,.15,w)]);const h=ruk(cl,0);tel.position.set(h.x+.04,h.y+.14,h.z+.1);tel.rotation.set(-.2,.1,.08);
 dE.z(t);dE.g.position.y=.47+.1*Math.abs(Math.sin(t*4.4));poza(dE,[.3,.5+.2*Math.sin(t*4)],[.3,2.3+.3*Math.sin(t*8),.15]);
 const let_=(g,i,n,s)=>{const u=(t*.42+i/n+.05)%1,L=i%2?-1:1,q=Math.pow(u,.3),r=1+.35*R(i*3+n);g.visible=t*.42+.35>i/n;g.position.set(tel.position.x+L*q*r*1.05+(L>0?.25*q:0),tel.position.y+u*(1.5+.35*R(i+2)),tel.position.z+.25*(1-q));g.scale.setScalar(Math.max(.001,os(u,0,.12)*(1-os(u,.85,1)))*s);g.rotation.set(0,Math.sin(t*3+i),.3*Math.sin(t*2+i*2))};
 KE.forEach((g,i)=>let_(g,i,4,1.05));ME.forEach((g,i)=>let_(g,i+1,5,.55));
 const u=t/d;pohlad(kE,[mix(.8,-.8,u),2.5,mix(11,10,u)],[0,1.6,0],-125);return[E,kE]},text:t=>{titul(t,['Povedali ti','to naposledy?'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
