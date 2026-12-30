import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,strom,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 578/2004 Z. z., § 80',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.6}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
telefon=()=>{const g=new T.Group();kus(g,kv(.13,.26,.045,.02),lesk(0x1c2230));kus(g,kv(.105,.2,.006,.003),sv(0x8fe8ff),0,.005,.025);return g},
prst=g=>{const e=kus(g,ka(.026,.11),mat(0xf0b98f,{roughness:.55}),0,0,0);return e},
karta=(w=.5,h=.66)=>{const g=new T.Group();kus(g,kv(w,h,.05,.012),mat(0x17a377,{roughness:.6}));kus(g,kv(w*.86,h*.42,.012,.004),mat(0xfffdf4),0,-h*.12,.028);kriz(g,0,h*.27,.028,w*.24);for(let i=0;i<3;i++)kus(g,kv(w*.62,h*.028,.004,.001),mat(0x9aa8b4),0,h*(-.02-i*.1),.036);return g},
zamok=()=>{const g=new T.Group(),z=mat(0xf0bf45,{roughness:.3,metalness:.7,envMapIntensity:1.3}),o=mat(0xc9d2dc,{roughness:.25,metalness:.8,envMapIntensity:1.4}),sh=new T.Group();kus(g,kv(.5,.42,.16,.07),z,0,0,0);kus(g,va(.055,.055,.02,20),mat(0x3a2a10),0,.02,.085,PI/2);kus(g,kv(.038,.13,.02,.008),mat(0x3a2a10),0,-.05,.085);
 kus(sh,new T.TorusGeometry(.16,.045,14,32,PI),o,0,.17,0);for(const x of[-.16,.16])kus(sh,va(.045,.045,.2,14),o,x,.08,0);g.add(sh);return{g,sh}};
// A: rozdelený obraz, mama doma a lekárka v ambulancii
const A=izba({bg:['#141c3c','#3b3560','#7a5a66'],si:2.2,am:.36,hi:.6,R0:6,kon:0x8fb8ff}),kA=kam(),mA=clovek({tr:0xc8508a,no:0x4a3a6a,typ:'dlhe',vl:0x8a5a3a,sukna:true}),lA=lekarka({ok:true}),tA=telefon(),tB=telefon(),bub=new T.Group(),vlny=[];
podlaha(A,0x9a6a48,-6,12);podlaha(A,0x8fbdb0,6,12);stena(A,0xd99a72,-1.8,-6,12);stena(A,0x2f8f88,-1.8,6,12);
kus(A,kv(.09,9,.3,.02),sv(0xfff1c4),0,4.5,-1.6);svit(A,0xffe9b0,0,2,-1.3,1.6,.25);
for(let i=0;i<12;i++)kus(A,kv(.05,5,.02,.008),mat(0xe4ad84),-.25-i*.3,2.6,-1.69);
// domov: obraz, stojacia lampa, kreslo
kus(A,kv(.72,.56,.06,.02),mat(0x6b4630),-1.4,2.55,-1.65);kus(A,new T.PlaneGeometry(.6,.44),sv(0x9fd4ee),-1.4,2.55,-1.615);kus(A,new T.ConeGeometry(.2,.24,3),sv(0x4f9b45),-1.47,2.45,-1.6,0,0,0,[1,1,.1]);kus(A,gu(.06),sv(0xffd23e),-1.25,2.65,-1.6,0,0,0,[1,1,.2]);
kus(A,va(.025,.03,2,10),mat(0x3a2a20),-1.72,1,-1);kus(A,new T.ConeGeometry(.3,.34,24,1,true),mat(0xffd9a0,{side:T.DoubleSide,emissive:0xc08a40}),-1.68,2.08,-1);svit(A,0xffc878,-1.68,1.95,-.9,1.8,.45);
kus(A,kv(1.05,.45,.8,.14),mat(0x5a4a8a),-1.25,.42,-1.05);kus(A,kv(1.05,.9,.25,.12),mat(0x5a4a8a),-1.25,.95,-1.4);for(const x of[-1.72,-.78])kus(A,kv(.2,.4,.8,.09),mat(0x4a3a78),x,.72,-1.05);
// ambulancia: kríž, police, stolík s monitorom
kriz(A,1.35,2.85,-1.62,.44);for(const y of[1.95,2.3]){kus(A,kv(.95,.06,.3,.02),mat(0xd9a867),1.25,y,-1.55);for(let i=0;i<4;i++)kus(A,va(.07,.07,.2,14),lesk([0xf6f6f2,0xffc23d,0x3aa7e8,0x35c98e][(i+(y>2?1:0))%4]),.92+i*.22,y+.13,-1.53)}
kus(A,kv(.95,.08,.6,.03),mat(0xf7faf6),1.45,.95,-1);for(const x of[1.05,1.85])kus(A,va(.035,.035,.92,10),mat(0xc9d2dc),x,.46,-1);kus(A,kv(.52,.36,.06,.02),mat(0x222a38),1.6,1.3,-1.15);kus(A,kv(.45,.29,.008,.003),sv(0x9ff0d8),1.6,1.3,-1.11);kus(A,va(.03,.08,.14,10),mat(0x222a38),1.6,1.05,-1.15);
mA.g.position.set(-.82,0,.2);mA.g.scale.setScalar(1.18);mA.g.rotation.y=.25;lA.g.position.set(.82,0,.2);lA.g.scale.setScalar(1.18);lA.g.rotation.y=-.25;A.add(mA.g,lA.g,tA,tB,bub);
kus(bub,gu(.36,32),mat(0xffffff,{roughness:.6,emissive:0x666666}),0,0,0,0,0,0,[1.15,1,.45]);kus(bub,new T.ConeGeometry(.1,.26,16),mat(0xffffff,{emissive:0x666666}),-.22,-.36,0,0,0,PI+.55,[1,1,.4]);napis(bub,'?',0,0,.175,.5,{v:300,f:'#c8307a',pomer:1.25});
for(const s of[-1,1])for(let i=0;i<3;i++){const w=kus(A,new T.TorusGeometry(.09+i*.07,.012,8,24,PI*.55),new T.MeshBasicMaterial({color:0xfff1c4,transparent:true,toneMapped:false}),0,0,0,0,0,s<0?PI*.22:PI*.23);w.userData={s,i};vlny.push(w)}
// B: lekárka s prstom na ústach, ceduľa so zámkom na dverách
const B=izba({bg:['#0f3a40','#2a7f7a','#a8e0cc'],si:2,am:.36,hi:.55,R0:6,kon:0x9ff0d8}),kB=kam(),lB=lekarka({ok:true}),pB=new T.Group(),ced=new T.Group(),zB=zamok();
podlaha(B,0x9fbab0);stena(B,0x2a7f7a,-1.3);
kus(B,kv(1.5,3.35,.1,.03),mat(0xfaf4e8),.78,1.67,-1.2);kus(B,kv(1.3,3.2,.1,.03),mat(0x9c6f42),.78,1.6,-1.15);kus(B,gu(.06),lesk(0xe8c25a),.24,1.35,-1.06);napis(B,'AMBULANCIA',.78,2.98,-1.08,1.05,{v:80,f:'#fff',bg:'#14584c',pomer:5});
kus(B,gu(.045),lesk(0xc9d2dc),.78,2.65,-1.06);
ced.position.set(.78,2.65,-.98);for(const x of[-1,1]){const e=kus(ced,va(.008,.008,.52,6),mat(0x3a2a20),x*.22,-.19,0,0,0,x*1.02)}
{const d=new T.Group();d.position.y=-.82;kus(d,kv(1.02,.9,.07,.07),mat(0xfffdf4,{roughness:.6}));kus(d,kv(.9,.78,.008,.003),mat(0xffd23e),0,0,.037);zB.g.position.set(0,-.09,.11);zB.g.scale.setScalar(1.05);d.add(zB.g);
 const zad=new T.Group();zad.rotation.y=PI;kus(zad,kv(.9,.78,.008,.003),mat(0x2a9d8a),0,0,.037);kriz(zad,0,0,.05,.34);d.add(zad);ced.add(d);ced.userData=d}B.add(ced);
lB.g.position.set(-.68,0,.35);lB.g.scale.setScalar(1.38);lB.g.rotation.y=.22;B.add(lB.g,pB);prst(pB);
kus(B,va(.24,.18,.45,24),mat(0xc87b4a),-1.75,.23,-.6);for(let i=0;i<9;i++)kus(B,gu(.16,12),mat([0x3f8a48,0x67b04c][i%2]),-1.75+.2*Math.cos(i*2.4),.66+.07*i,-.6+.15*Math.sin(i*2.4),0,0,i,[.55,1.5,.4]);
// C: kartotéka so zdravotnou kartou a visiaci zámok
const C=izba({bg:['#0a1830','#1c3a5a','#3f6a80'],si:2.3,am:.34,hi:.55,R0:6,sl:[-5,6,7],kon:0x6fffd0}),kC=kam(),lC=lekarka({ok:true}),sC=clovek({tr:0x6fd0c0,no:0x2f7a72,typ:'kratke',vl:0x2a1a12}),tC=clovek({tr:0x4f7fd0,no:0x2b3a66,typ:'strapate',vl:0x14100f,ko:0xc98a62}),kkC=karta(.62,.8),zC=zamok(),zas=new T.Group(),pC=new T.Group(),pS=new T.Group(),isk=[];
podlaha(C,0x54687a);stena(C,0x1c3450,-1.9);
for(const s of[-1,1])for(let j=0;j<4;j++){kus(C,kv(.85,.6,.4,.03),mat(0x40607e),s*1.75,.4+j*.64,-1.65);kus(C,kv(.3,.06,.04,.015),lesk(0xc9d2dc),s*1.75,.4+j*.64,-1.43)}
{const m=mat(0x8fa2b4,{roughness:.4,envMapIntensity:.8}),m2=mat(0xa9bac9,{roughness:.4});kus(C,kv(1.3,2.75,.6,.05),m,0,1.38,-1.05);for(const y of[.45,1.05]){kus(C,kv(1.14,.52,.05,.02),m2,0,y,-.74);kus(C,kv(.42,.07,.06,.02),lesk(0x222a38),0,y+.1,-.7)}
 kus(C,kv(1.14,1.2,.03,.01),mat(0x14202c),0,2.02,-.745);kkC.position.set(0,2.02,-.7);C.add(kkC);
 // presklené dvierka sa zavrú
 zas.position.set(-.6,2.02,-.62);const sk=new T.MeshPhysicalMaterial({color:0xbfe8f5,transparent:true,opacity:.18,roughness:.05,depthWrite:false});kus(zas,kv(1.2,1.26,.02,.008),sk,.6,0,0).castShadow=false;for(const y of[-.62,.62])kus(zas,kv(1.22,.08,.07,.02),m2,.6,y,0);for(const x of[.02,1.18])kus(zas,kv(.08,1.28,.07,.02),m2,x,0,0);C.add(zas)}
napis(C,'ZDRAVOTNÁ KARTA',0,2.94,-.74,1.25,{v:60,f:'#fff',bg:'#14584c',pomer:6});
zC.g.position.set(0,1.32,-.45);zC.g.scale.setScalar(1.15);C.add(zC.g);
for(let i=0;i<10;i++)isk.push(svit(C,0xffd23e,0,0,0,.16,.9));
lC.g.position.set(-1.08,0,.2);lC.g.scale.setScalar(1.2);lC.g.rotation.y=.3;sC.g.scale.setScalar(1.18);tC.g.scale.setScalar(1.3);
kus(sC.h,kv(.36,.13,.3,.05),mat(0xffffff),0,.34,.02,-.25);kus(sC.h,kv(.1,.03,.02,.008),lesk(0x17a377),0,.35,.18,-.25);kus(sC.h,kv(.03,.1,.02,.008),lesk(0x17a377),0,.35,.18,-.25);
kus(tC.te,new T.TorusGeometry(.14,.016,8,30,PI),mat(0x24313a),0,.5,.12,-.5,0,PI);kus(tC.te,va(.045,.045,.03,18),lesk(0xc9d2dc),0,.33,.215,PI/2);
C.add(lC.g,sC.g,tC.g,pC,pS);prst(pC);prst(pS);
// D: park, odovzdanie kľúča
const D=svet({sl:[-6,7,7],si:2.7,n:['#27357a','#b86a8a','#ffc07a']}),kD=kam(),oD=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),zD=clovek({tr:0x7a5ac8,no:0x2f3f5a,typ:'dlhe',vl:0x1f140e,ko:0xe8ad84}),kl=new T.Group(),zk=[];
chodnik(D,.6,4);trava(D,700,-6,6,-7,-1.6);trava(D,120,-5,5,3,5);strom(D,-2.4,-4,1.25,1);strom(D,2.5,-5,1.4,2);strom(D,.4,-9,1.2,0);lampa(D,-1.9,-1.7);plot(D,-6,6,-3.2);
{const d=mat(0xb8794a,{roughness:.6}),n=mat(0x27324a);for(const y of[.55,.65])kus(D,kv(1.7,.07,.18,.02),d,.4,y,-1.3+(y-.55)*2);for(const y of[.95,1.2])kus(D,kv(1.7,.18,.06,.02),d,.4,y,-1.5);for(const x of[-.35,1.15]){kus(D,kv(.08,.62,.08,.02),n,x,.31,-1.05);kus(D,kv(.08,1.34,.08,.02),n,x,.67,-1.52)}}
{const z=mat(0xffc93d,{roughness:.25,metalness:.6,envMapIntensity:1.4,emissive:0x8a5a00});kus(kl,new T.TorusGeometry(.13,.045,14,32),z,-.17,0,0);kus(kl,va(.035,.035,.38,14),z,.13,0,0,0,0,PI/2);kus(kl,kv(.055,.13,.05,.012),z,.28,-.08,0);kus(kl,kv(.05,.09,.05,.012),z,.18,-.065,0)}
const zkl=svit(D,0xffd23e,0,0,0,1.1,.6);for(let i=0;i<8;i++)zk.push(svit(D,0xfff1c4,0,0,0,.13,.9));
oD.g.position.set(-.68,.06,.3);oD.g.scale.setScalar(1.24);oD.g.rotation.y=.62;zD.g.position.set(.68,.06,.3);zD.g.scale.setScalar(1.2);zD.g.rotation.y=-.62;D.add(oD.g,zD.g,kl);
// E: nemocničná izba
const E=izba({bg:['#122a44','#3a6a80','#b8d8d8'],si:2,am:.38,hi:.6,R0:6,sl:[-5,8,7],kon:0x9fc8ff}),kE=kam(),oE=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),mE=clovek({tr:0xc8508a,no:0x4a3a6a,typ:'dlhe',vl:0x8a5a3a,sukna:true}),oti=clovek({tr:0x4a8a5a,no:0x3a3a44,typ:'sedive',vl:0xbfbfc4,fuzy:true}),lE=lekarka({ok:true}),harok=new T.Group(),zlozka=new T.Group(),vie=[],krivka=[];
podlaha(E,0x8fa8ac);stena(E,0x5a94a0,-2.2);okno(E,-1.45,2.75,-2.04,0,.85);
kus(E,kv(.85,.62,.08,.03),mat(0x222a38),1.35,2.75,-2.04);kus(E,kv(.76,.53,.008,.003),mat(0x0a1a18),1.35,2.75,-1.995);for(let i=0;i<30;i++)krivka.push(kus(E,kv(.03,.03,.01,.004),sv(0x3df5b0),1.0+i*.024,2.75,-1.98));
{const k=lesk(0xc9d2dc),bi=mat(0xf6f8fa,{roughness:.85}),de=mat(0x6fb0d8,{roughness:.9});kus(E,kv(1.3,.16,2.5,.05),k,0,.5,-.2);kus(E,kv(1.22,.2,2.4,.09),bi,0,.67,-.2);for(const x of[-.56,.56])for(const z of[-1.3,.9])kus(E,va(.045,.045,.45,10),k,x,.23,z);kus(E,kv(1.35,1.3,.09,.04),mat(0xd9a867),0,1.05,-1.5);
 kus(E,kv(.95,.95,.2,.1),bi,0,1.33,-1.3,-.55);kus(E,kv(1.16,.3,1.3,.14),de,0,.84,.38);kus(E,kv(1.18,.1,.2,.04),bi,0,1.0,-.24);kus(E,kv(1.36,.55,.09,.04),mat(0xd9a867),0,.7,1.08)}
oE.g.position.set(0,.27,.16);oE.g.rotation.x=-.86;oE.nohy.forEach(n=>n.visible=false);E.add(oE.g);oE.h.traverse(e=>{const p=e.geometry?.parameters;if(p&&p.radius===.108)vie.push(e)});
mE.g.position.set(-1.05,0,.25);mE.g.scale.setScalar(1.15);mE.g.rotation.y=.55;oti.g.position.set(-.86,.12,-1.25);oti.g.scale.setScalar(1.18);oti.g.rotation.y=.55;lE.g.position.set(1.12,0,.35);lE.g.scale.setScalar(1.18);lE.g.rotation.y=-.45;E.add(mE.g,oti.g,lE.g,harok,zlozka);
kus(harok,kv(.46,.6,.012,.004),mat(0xfffdf4,{roughness:.6,emissive:0x333322}));kus(harok,kv(.34,.05,.006,.002),mat(0x17a377),0,.19,.008);for(let i=0;i<4;i++)kus(harok,kv(.34,.022,.006,.002),mat(0x8b98a6),0,.07-i*.085,.008);
kus(zlozka,kv(.42,.52,.11,.02),mat(0x17a377));kus(zlozka,kv(.07,.53,.125,.02),lesk(0x14181f),.09,0,0);kus(zlozka,kv(.34,.46,.09,.008),mat(0xfffdf4),.05,0,0);
// F: Dopi pred ambulanciou
const F=svet({sl:[-6,8,8],si:2.6,n:['#18265a','#6a5a96','#f0a882']}),kF=kam(),dF=kapsula(),lupa=new T.Group();
chodnik(F,.5,3.6);trava(F,500,-6,6,-7,-2);
kus(F,kv(4.4,3.0,1.4,.06),mat(0xe8f2ee,{roughness:.95}),0,1.5,-2.9);kus(F,kv(4.6,.22,1.55,.05),mat(0x14584c),0,3.08,-2.9);napis(F,'AMBULANCIA',0,2.5,-2.18,2.4,{v:80,f:'#fff',bg:'#17a377',pomer:5});kriz(F,1.62,2.5,-2.12,.34);
for(const x of[-1.35,1.35])okno(F,x,1.35,-2.16,0,.95);kus(F,kv(.95,1.9,.08,.03),mat(0x0f5f4a),0,.95,-2.18);kus(F,kv(.6,.7,.02,.008),sv(0xfff0c9),0,1.3,-2.13);
strom(F,-3,-3.4,1.1,1);strom(F,3,-3.6,1.2,2);lampa(F,-2.0,-.9);
dF.g.position.set(.05,.06,.6);dF.g.scale.setScalar(1.08);F.add(dF.g,lupa);
kus(lupa,new T.TorusGeometry(.25,.045,14,40),lesk(0x27324a),0,.46,0);kus(lupa,new T.CircleGeometry(.23,32),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,.46,0).castShadow=false;kus(lupa,va(.038,.045,.34,12),mat(0x8a5a34),0,.06,0);
film('doplatky',[
{kres:(t,d)=>{mA.z(-.5,t,0);lA.z(.1,t,1);mA.h.rotation.set(.02,.12+.05*Math.sin(t*2),.05*Math.sin(t*2.7));lA.h.rotation.set(.02,-.12,-.06*os(t,1.6,2.2)+.02*Math.sin(t*2));
 const pm=hl(mA,-.385,-.03,.07),pl=hl(lA,.385,-.03,.07);tA.position.copy(pm);tA.rotation.set(0,mA.g.rotation.y,-.2);tB.position.copy(pl);tB.rotation.set(0,lA.g.rotation.y,.2);
 siahni(mA,0,hl(mA,-.43,-.14,.09),[-1,-.6,.3]);siahni(lA,1,hl(lA,.43,-.14,.09),[1,-.6,.3]);
 siahni(mA,1,V3(-.35,1.2+.09*Math.sin(t*3.2),.72));siahni(lA,0,V3(.35,1.15+.06*Math.sin(t*2.4+1),.72));
 vlny.forEach(w=>{const{s,i}=w.userData,p=s<0?pm:pl;w.position.set(p.x-s*.06,p.y+.2,p.z+.05);w.rotation.z=PI*.22;w.material.opacity=Math.max(0,Math.sin(t*7-i*1.2))*(s<0?1:os(t,1.2,1.6))});
 const k=pruz(t,1.5,.45);bub.visible=t>1.5;bub.scale.setScalar(Math.max(.001,k));bub.position.set(0,2.72+.05*Math.sin(t*3),.1);bub.rotation.z=.06*Math.sin(t*2.6);
 const u=t/d;pohlad(kA,[mix(-.3,.3,u),2.4,mix(10.6,10,u)],[0,1.6,0],-170);return[A,kA]},text:t=>titul(t+1,['Povie lekár','mame?'],440,108)},
{veta:1,kres:(t,d)=>{const k=os(t,.0,.45);lB.z(.1,t,0);lB.h.rotation.set(.02,.06+.1*Math.sin(t*5)*os(t,1.3,1.6)*(1-os(t,2,2.3)),.03*Math.sin(t*2));
 const u0=hl(lB,.015,-.17,.45),m=hl(lB,.05,-.3,.43);siahni(lB,1,V3(.0,1.35,.8).lerp(m,k),[1,-.7,.2]);pB.children[0].position.copy(ruk(lB,1).add(V3(-.03,.11,.03)));pB.children[0].rotation.z=.06;
 poza(lB,[.12,.16,.15],[0,0]);siahni(lB,1,V3(.0,1.35,.8).lerp(m,k),[1,-.7,.2]);
 const o=os(t,.55,1.15);ced.userData.rotation.y=PI*(1-o);ced.rotation.z=.07*Math.sin(t*5)*Math.max(0,1-Math.abs(t-1.2)/1.1);zB.sh.position.y=.09*(1-os(t,1.2,1.4));
 const u=t/d;pohlad(kB,[mix(.5,-.3,u),2.5,mix(10.6,9.9,u)],[0,1.75,0],-140);return[B,kB]},text:t=>{titul(t,['Bez súhlasu','nie'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const k=os(t,.5,1.5);zas.rotation.y=-1.75*(1-k);kkC.position.z=mix(-.35,-.7,os(t,0,.55));
 const n=os(t,1.7,1.95);zC.sh.position.y=.14*(1-n);zC.g.scale.setScalar(1.15*(1+.16*Math.max(0,1-Math.abs(t-2)/.2)));zC.g.rotation.z=.05*Math.sin(t*9)*Math.max(0,1-Math.abs(t-2.2)/.5);
 isk.forEach((e,i)=>{const u=(t-1.93)/.7;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(Math.cos(a)*(.3+.5*u),1.35+Math.sin(a)*(.3+.4*u),-.3);e.material.opacity=1-u});
 const s=os(t,2.3,3.1),q=os(t,3.5,4.4);sC.g.position.set(mix(2.6,.94,s),.04*Math.abs(Math.sin(t*9))*(s>0&&s<1?1:0),.25);sC.g.rotation.y=-.3;tC.g.position.set(mix(3,1.66,q),0,-.9);tC.g.rotation.y=-.35;
 const sn=(p,pr,h,kk)=>{const i=p===lC?1:0,sm=i?1:-1;siahni(p,i,V3(sm*.0+p.g.position.x+sm*.25,1.2,.8).lerp(hl(p,sm*.05,-.3,.43),kk),[sm,-.7,.2]);pr.visible=kk>.6;pr.children[0].position.copy(ruk(p,i).add(V3(-sm*.02,.1,.03)))};
 lC.z(.2,t,0);sC.z(.4,t,1);tC.z(.3,t,2);lC.h.rotation.set(.02,.3-.2*os(t,1.8,2.4),.03*Math.sin(t*2));sC.h.rotation.set(.02,-.15,.04*Math.sin(t*2.4));tC.h.rotation.set(.02,-.1,.05*Math.sin(t*2));
 poza(lC,[.1,.2,.2],[0,0]);poza(sC,[0,0],[.1,.18,.2]);poza(tC,[.1+.3*Math.sin(t*9)*(q>0&&q<1?1:0),.2,.2],[.1,.2,.2]);
 siahni(lC,0,V3(-1.3,1.05,.45));sn(lC,pC,0,t<1.6?0:os(t,2.0,2.6));if(t<1.6)siahni(lC,1,V3(-.62,1.3+.15*os(t,.3,1),-.25));sn(sC,pS,0,os(t,3.1,3.7));
 const u=t/d;pohlad(kC,[mix(-.2,.5,u),2.7,mix(13.2,12.7,u)],[mix(0,.3,u),1.6,0],-150);return[C,kC]},text:t=>titul(t,['Zdravotníci','mlčia'],440,112)},
{veta:3,kres:(t,d)=>{const k=os(t,.5,1.7),P=V3(mix(-.2,.2,k),1.5+.1*Math.sin(PI*k),mix(.72,.74,k));kl.position.copy(P);kl.rotation.set(.1*Math.sin(t*3),.15*Math.sin(t*2.2),-.05+.06*Math.sin(t*4));kl.scale.setScalar(1.15);
 zkl.position.copy(P);zkl.position.z-=.1;zkl.scale.setScalar(1+.25*Math.sin(t*6));zk.forEach((e,i)=>{const a=t*2+i*PI/4;e.position.set(P.x+Math.cos(a)*.45,P.y+Math.sin(a)*.3,P.z);e.material.opacity=.4+.5*Math.sin(t*5+i)});
 oD.z(1,t,0);zD.z(t>1.4?1:.4,t,1);oD.h.rotation.set(.04,-.12,.04*Math.sin(t*2));zD.h.rotation.set(.1-.08*os(t,1.5,2),.12,-.05*os(t,1.7,2.3)+.02*Math.sin(t*2.5));
 poza(oD,[.1,.18,.2],[0,0]);poza(zD,[0,0],[.1,.18,.2]);
 siahni(oD,1,k<.99&&t<2?V3(P.x-.2,P.y-.04,P.z-.04):V3(-.2,1.3,.7),[.3,-1,-.3]);if(t>=2){const o=os(t,2,2.5);siahni(oD,1,V3(P.x-.2,P.y-.04,P.z-.04).lerp(V3(-.4,1.15,.75),o),[.3,-1,-.3])}
 siahni(zD,0,V3(.45,1.1,.85).lerp(V3(P.x+.3,P.y-.11,P.z-.02),os(t,.2,1.5)),[-.3,-1,-.3]);
 const u=t/d;pohlad(kD,[mix(.6,-.5,u),2.5,mix(10,9.2,u)],[0,1.65,0],-150);return[D,kD]},text:t=>titul(t,['Komu povedať?','Určíš ty'],440,100)},
{veta:4,kres:(t,d)=>{oE.z(.3,t,0);vie.forEach(e=>e.rotation.x=.3);oE.g.scale.set(1,1+.006*Math.sin(t*2),1);oE.h.rotation.set(.3,.1,.12);poza(oE,[.1,.2],[.1,.2]);oE.ru.forEach(r=>r.a.visible=false);
 mE.z(-.4,t,1);oti.z(-.3,t,2);lE.z(.1,t,0);mE.h.rotation.set(.14,.15*os(t,1.6,2.4),.04*Math.sin(t*1.6));oti.h.rotation.set(.14,.1,-.04*Math.sin(t*1.4));lE.h.rotation.set(.06,-.1-.12*Math.sin(t*1.1),.03*Math.sin(t*2));
 siahni(mE,1,V3(-.52,1.0+.015*Math.sin(t*2),.55));siahni(mE,0,hl(mE,-.05,-.55,.3));poza(oti,[.12,.14,.2],[.12,.14,.2]);
 const k=os(t,1.4,2.6),Hr=V3(mix(.95,.55,k),mix(1.15,1.62,k),mix(.72,.95,k));harok.position.copy(Hr);harok.rotation.set(-.05,-.2,.04*Math.sin(t*2));siahni(lE,0,Hr.clone().add(V3(.2,-.26,-.02)),[-1,-.6,0]);
 zlozka.position.set(1.2,1.24,.73);zlozka.rotation.set(0,-.4,-.08);siahni(lE,1,V3(1.42,1.08,.68),[1,-.5,-.3]);
 krivka.forEach((e,i)=>{const x=(i/30*3+t*.9)%1;e.position.y=2.72+(x>.42&&x<.5?.16:x>=.5&&x<.56?-.08:0)});
 const u=t/d;pohlad(kE,[mix(-.6,.5,u),4.0,mix(10.6,9.8,u)],[0,1.4,0],-170);return[E,kE]},text:t=>{titul(t,['Keď nevieš:','len nevyhnutné'],440,96);zdroj('Zdroj: zákon č. 576/2004 Z. z., § 25')}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.15*Math.sin(t*1.7);poza(dF,[.45,.85+.08*Math.sin(t*2.5),.5],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dF,0);lupa.position.set(h.x,h.y-.02,h.z+.04);lupa.rotation.z=.28+.12*Math.sin(t*2.4);
 const u=t/d;pohlad(kF,[mix(-.6,.6,u),2.6,mix(12,11.2,u)],[0,1.75,0],50);return[F,kF]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
