import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,strom,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz,minca}from'../svet-doplatky.js';
const Z='Zdroj: zákony č. 581/2004 a 578/2004 Z. z.';
const V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.6}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
/** Plátno ako textúra plochy. */
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
fajka=(g,s=1,f='#17a377')=>{const o=new T.Group();plocha(o,.5*s,.5*s,200,200,q=>{q.fillStyle=f;q.beginPath();q.arc(100,100,94,0,7);q.fill();q.strokeStyle='#fff';q.lineWidth=24;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(52,104);q.lineTo(86,138);q.lineTo(150,70);q.stroke()},0,0,0,{svieti:true});g.add(o);return o};
const preukaz=()=>{const g=new T.Group();kus(g,kv(.5,.33,.03,.012),lesk(0x2f7fd6));plocha(g,.46,.29,460,290,q=>{q.fillStyle='#2f7fd6';q.fillRect(0,0,460,290);q.fillStyle='#fff';q.fillRect(0,0,460,84);q.fillStyle='#1c4f8a';q.font='700 56px SG';q.textAlign='center';q.fillText('PREUKAZ',230,62);q.fillStyle='#ffe7a8';q.fillRect(36,120,80,62);q.fillStyle='#fff';for(const[y,w]of[[130,250],[175,200],[230,380]])q.fillRect(y>200?36:150,y,w,20)},0,0,.018,{svieti:true});return g},
penazenka=()=>{const g=new T.Group(),k=mat(0x7a3f22,{roughness:.55});kus(g,kv(.46,.32,.1,.05),k);kus(g,kv(.47,.1,.11,.03),mat(0x5a2c18),0,.09,0);kus(g,gu(.035,10),lesk(0xe8c25a),0,.04,.065);kus(g,kv(.34,.18,.02,.008),mat(0x8ac88a),-.02,.2,-.01,0,0,.1);const m=minca(2);m.rotation.x=PI/2;m.scale.setScalar(.42);m.position.set(.13,.2,.02);g.add(m);return g},
telefon=()=>{const g=new T.Group();kus(g,kv(.13,.26,.045,.02),lesk(0x1c2230));kus(g,kv(.105,.2,.006,.003),sv(0x8fe8ff),0,.005,.025);return g},
pacient={tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b};
// A: dve ambulancie vedľa seba
const A=svet({sl:[-5,7,8],si:2.6,n:['#27357a','#8a6aa0','#ffb27a']}),kA=kam(),p1=clovek(pacient),p2=clovek({tr:0x7a5ac8,no:0x2f3f5a,typ:'dlhe',vl:0x2a1a12,ko:0xe8ad84}),kA1=preukaz(),pe=penazenka(),otA=new T.Group(),mince=[];
chodnik(A,.7,4);trava(A,250,-7,-3,-4,-1.2);trava(A,250,3,7,-4,-1.2);strom(A,-3.6,-2.4,1.1,1);strom(A,3.6,-2.6,1.15,2);
for(const[s,c,p,pis]of[[-1,0xbfe4d2,0x14785a,'A'],[1,0xf6d2a8,0xc4621f,'B']]){const x=s*1.02;
 kus(A,kv(2.02,3.5,.9,.05),mat(c,{roughness:.95}),x,1.75,-1.65);kus(A,kv(2.06,.2,1.05,.04),lesk(p),x,3.56,-1.65);
 kus(A,kv(1.28,2.35,.1,.03),mat(0xfaf4e8),x,1.17,-1.2);kus(A,kv(1.08,2.2,.08,.02),mat(p,{roughness:.6}),x,1.12,-1.15);kus(A,kv(.62,.85,.04,.02),sv(0xffe2a0),x,1.55,-1.1);kus(A,kv(.04,.85,.02,.008),mat(0xfaf4e8),x,1.55,-1.07);kus(A,gu(.05),lesk(0xe8c25a),x-s*.36,1.05,-1.07);
 svit(A,0xffd090,x,1.6,-.9,2.1,.22);
 napis(A,'AMBULANCIA',x,2.62,-1.18,1.6,{v:76,f:'#fff',bg:'#'+p.toString(16).padStart(6,'0'),pomer:5});
 kus(A,va(.27,.27,.07,32),lesk(p),x,3.12,-1.17,PI/2);napis(A,pis,x,3.12,-1.12,.5,{v:330,f:'#fff',pomer:1.3})}
p1.g.position.set(-.82,.06,.25);p1.g.scale.setScalar(1.18);p1.g.rotation.y=.18;p2.g.position.set(.82,.06,.25);p2.g.scale.setScalar(1.18);p2.g.rotation.y=-.18;A.add(p1.g,p2.g,kA1,pe,otA);
plocha(otA,.62,.8,240,310,q=>{q.font='700 300px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#14102a';q.strokeText('?',120,170);q.fillStyle='#ffd23e';q.fillText('?',120,170)},0,0,0,{svieti:true});
for(let i=0;i<3;i++){const m=minca([1,20,50][i]);m.scale.setScalar(.5);A.add(m);mince.push(m)}
// B: zmluva medzi ambulanciou a poisťovňou
const B=izba({bg:['#0c2038','#2a5a78','#d8b890'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9fb8ff}),kB=kam(),lB=lekarka({ok:true}),uB=clovek({tr:0x2b3a5e,no:0x1c2438,typ:'kratke',vl:0x6a4a2a,fuzy:true}),zm=new T.Group(),amb=new T.Group(),mB=[],fB=new T.Group(),iskB=[];
podlaha(B,0x8a6a52);stena(B,0x2f6a80,-1.9);
okno(B,-1.45,2.5,-1.75,0,.8);okno(B,1.45,2.5,-1.75,0,.8);
// kravata a golier
kus(uB.te,kv(.075,.27,.03,.01),lesk(0xc8102e),0,.36,.2,.06);for(const x of[-1,1])kus(uB.te,kv(.09,.13,.025,.008),mat(0xf6f6f2),x*.06,.5,.175,0,0,x*.5);
kus(B,kv(3.5,.12,1.15,.04),mat(0x9c5f36,{roughness:.55}),0,.98,.55);kus(B,kv(3.3,.8,.08,.02),mat(0x7a4626),0,.52,1.05);
napis(B,'POISŤOVŇA',0.82,.62,1.1,1.2,{v:78,f:'#fff',bg:'#1c3a6a',pomer:4.6});napis(B,'AMBULANCIA',-0.82,.62,1.1,1.2,{v:78,f:'#fff',bg:'#14785a',pomer:4.6});
kus(zm,kv(.74,.5,.02,.008),mat(0xfffdf4,{emissive:0x333322}));plocha(zm,.7,.46,700,460,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,700,460);q.fillStyle='#10262a';q.font='700 118px SG';q.textAlign='center';q.fillText('ZMLUVA',350,130);q.fillStyle='#b4bec8';for(let i=0;i<4;i++)q.fillRect(70,190+i*52,[560,520,540,240][i],18);q.strokeStyle='#2f4fa0';q.lineWidth=8;q.beginPath();q.moveTo(380,420);q.bezierCurveTo(430,360,450,450,490,400);q.bezierCurveTo(520,370,560,430,640,385);q.stroke()},0,0,.014);
zm.position.set(0,1.15,.98);zm.rotation.x=-.7;B.add(zm,fB);fajka(fB,.8);
kus(amb,kv(.5,.42,.35,.02),mat(0xe8f2ee),0,.21,0);kus(amb,kv(.58,.08,.42,.02),lesk(0x14785a),0,.45,0);kus(amb,kv(.14,.24,.02,.006),mat(0x0f5f4a),0,.12,.18);for(const x of[-.15,.15])kus(amb,kv(.11,.11,.02,.006),sv(0xffe2a0),x,.21,.18);{const k=new T.Group();kriz(k,0,0,0,.2);k.position.set(0,.62,.05);amb.add(k)}amb.position.set(-1.22,1.04,.72);B.add(amb);
for(let i=0;i<3;i++){const m=minca([2,50,20][i]);m.scale.setScalar(.62);B.add(m);mB.push(m)}
lB.g.position.set(-.8,0,-.1);lB.g.scale.setScalar(1.3);lB.g.rotation.y=.55;uB.g.position.set(.8,0,-.1);uB.g.scale.setScalar(1.3);uB.g.rotation.y=-.55;B.add(lB.g,uB.g);
for(let i=0;i<10;i++)iskB.push(svit(B,0xffd23e,0,0,0,.18,.9));
// C: ambulancia bez zmluvy, platba pri pulte
const C=izba({bg:['#3a1c20','#8a4a38','#e8a860'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fa8ff}),kC=kam(),pC=clovek(pacient),sC=lekarka({tr:0x6fc0d8,typ:'kratke',vl:0x14100f,ko:0xc98a62}),mC=[];
podlaha(C,0x8a5a48);stena(C,0xc8704a,-1.9);
kus(C,kv(1.5,1.75,.08,.03),mat(0x6b4630),-.78,2.3,-1.76);plocha(C,1.36,1.6,600,706,q=>{q.fillStyle='#fffaf0';q.fillRect(0,0,600,706);q.fillStyle='#c4621f';q.fillRect(0,0,600,150);q.fillStyle='#fff';q.font='700 110px SG';q.textAlign='center';q.fillText('CENNÍK',300,112);for(let i=0;i<4;i++){const y=250+i*112;q.fillStyle='#8b98a6';q.fillRect(50,y-14,[300,250,330,210][i],24);q.fillStyle='#10262a';q.font='700 62px SG';q.textAlign='right';q.fillText('… €',550,y+14);q.fillStyle='#e8d8c0';q.fillRect(40,y+52,520,5)}},-.78,2.3,-1.7);
for(const y of[1.75,2.3,2.85]){kus(C,kv(1.05,.06,.3,.02),mat(0xd9a867),1.0,y,-1.65);for(let i=0;i<4;i++)kus(C,kv(.19,.28+.08*R(i+y),.2,.02),mat([0x3aa7e8,0xf4f1ea,0xffc23d,0x35c98e][(i+Math.round(y*2))%4]),.64+i*.24,y+.18,-1.65)}
kus(C,kv(1.9,1.02,.75,.07),mat(0xfff4e4,{roughness:.45}),.55,.51,.15);kus(C,kv(2.05,.09,.9,.04),mat(0x9c5f36),.55,1.06,.15);kus(C,kv(1.92,.06,.02,.008),sv(0xffb050),.55,.82,.54);
kus(C,va(.17,.19,.06,28),lesk(0x8d97a5),.42,1.13,.4);
sC.g.position.set(.82,0,-.62);sC.g.scale.setScalar(1.24);sC.g.rotation.y=-.3;pC.g.position.set(-.88,0,.55);pC.g.scale.setScalar(1.24);pC.g.rotation.y=.75;C.add(sC.g,pC.g);
for(let i=0;i<6;i++){const m=minca([2,50,20,1,50,2][i]);m.scale.setScalar(.45);C.add(m);mC.push(m)}
const pe2=penazenka();C.add(pe2);
// D: čakáreň s vyveseným cenníkom
const D=izba({bg:['#0f2a40','#2a6a80','#b8e0d0'],si:2.2,am:.38,hi:.62,R0:6,sl:[-6,7,7],kon:0xffd9a0}),kD=kam(),pD=clovek({tr:0x3a9a6a,no:0x3a3a58,typ:'sedive',vl:0xc9c9ce,ok:true}),lupaS=[],hod=new T.Group();
podlaha(D,0x9ab0a8);stena(D,0x2f8088,-1.6);
for(let i=-9;i<10;i++)kus(D,kv(.04,1,.03,.01),mat(0x3f969c),i*.3,.55,-1.48);kus(D,kv(6,.09,.08,.02),mat(0xd9a867),0,1.08,-1.47);
kus(D,kv(2.14,2.14,.08,.03),mat(0x8a5a34),-.42,2.12,-1.46);plocha(D,2.0,2.0,800,800,q=>{q.fillStyle='#fffdf6';q.fillRect(0,0,800,800);q.fillStyle='#14785a';q.fillRect(0,0,800,180);q.fillStyle='#fff';q.font='700 140px SG';q.textAlign='center';q.fillText('CENNÍK',400,138);['vyšetrenie','kontrola','potvrdenie'].forEach((s,i)=>{const y=330+i*170;q.fillStyle='#10262a';q.font='700 84px SG';q.textAlign='left';q.fillText(s,56,y);q.textAlign='right';q.fillText('… €',744,y);q.fillStyle='#c6d8d0';q.fillRect(56,y+50,688,7)})},-.42,2.12,-1.4);
for(const x of[-1.2,.36]){kus(D,va(.012,.012,.34,8),mat(0x24313a),x,3.36,-1.35,PI/2-.6);kus(D,new T.ConeGeometry(.11,.14,20,1,true),lesk(0x35c98e),x,3.3,-1.22,-.5);svit(D,0xfff0c0,x,3.2,-1.15,1.1,.4)}
for(let i=0;i<3;i++){const x=-1.35+i*.62,m=mat(0xf2a040,{roughness:.5});kus(D,kv(.54,.09,.5,.04),m,x,.5,-.95);kus(D,kv(.54,.5,.09,.04),m,x,.87,-1.22);for(const k of[-.2,.2])for(const z of[-1.15,-.75])kus(D,va(.028,.028,.46,8),mat(0x5a6478),x+k,.23,z)}
kus(D,va(.22,.17,.4,24),mat(0xc87b4a),1.65,.2,-1.1);for(let i=0;i<10;i++)kus(D,gu(.15,12),mat([0x3f8a48,0x67b04c][i%2]),1.65+.17*Math.cos(i*2.4),.55+.075*i,-1.1+.14*Math.sin(i*2.4),0,0,i,[.55,1.5,.4]);
hod.position.set(1.25,2.95,-1.45);kus(hod,va(.3,.3,.07,36),lesk(0x27324a),0,0,0,PI/2);kus(hod,va(.26,.26,.075,36),mat(0xfffdf6),0,0,.005,PI/2);const ruc=new T.Group();ruc.position.z=.05;kus(ruc,kv(.025,.2,.01,.004),mat(0xc8102e),0,.09,0);hod.add(ruc);kus(hod,kv(.14,.03,.01,.004),mat(0x10262a),.06,0,.048);D.add(hod);
pD.g.position.set(1.12,0,-.15);pD.g.scale.setScalar(1.25);pD.g.rotation.y=-.6;D.add(pD.g);
// E: neodkladná pomoc
const E=svet({sl:[-5,7,8],si:2.2,n:['#101a4a','#3a3a7a','#c87a8a'],hm:0x6a5a80}),kE=kam(),au=(()=>{const g=new T.Group(),bi=lesk(0xf6f4ee),zl=lesk(0xffd21e),cr=lesk(0xd8152f),tm=mat(0x222a38),sk=new T.MeshPhysicalMaterial({color:0x8fc8e4,roughness:.08,envMapIntensity:1.4});
 kus(g,kv(2.1,1.8,1.2,.12),bi,-.4,1.3,0);kus(g,kv(1.0,1.1,1.18,.2),bi,1.08,.95,0);kus(g,kv(.1,.48,.95,.04),sk,1.55,1.2,0,0,0,.12);kus(g,kv(.55,.45,.04,.03),sk,1.02,1.22,.6);kus(g,kv(3.15,.2,1.25,.06),tm,.02,.45,0);
 for(const z of[.61,-.61]){kus(g,kv(2.12,.16,.02,.006),cr,-.4,.92,z);kus(g,kv(2.12,.16,.02,.006),zl,-.4,.74,z);kus(g,kv(.96,.16,.02,.006),cr,1.08,.92,z*.99)}
 napis(g,'AMBULANCIA',-.4,1.88,.62,1.9,{v:78,f:'#d8152f',pomer:5,sv:false});for(const[a,b]of[[.34,.11],[.11,.34]])kus(g,kv(a,b,.02,.006),cr,-.4,1.38,.625);
 for(const x of[-1.0,.95]){kus(g,new T.TorusGeometry(.25,.11,14,32),mat(0x14181f),x,.36,.62);kus(g,va(.17,.17,.12,24),lesk(0xb9c3d0),x,.36,.62,PI/2)}
 for(const[x,c]of[[.55,0x3a7bff],[1.05,0xff3040]]){kus(g,kv(.3,.16,.5,.06),sv(c),x,x<1?2.28:1.6,0);const e=svit(g,c,x,x<1?2.35:1.68,.3,1.5,.8);e.name='maj'}
 kus(g,va(.07,.07,.08,16),sv(0xfff0b8),1.6,.75,.4,0,0,PI/2);return{g}})(),zach=clovek({tr:0xf2701d,no:0xd85a10,typ:'kratke',vl:0x2a1a12}),pac=clovek({tr:0x4f7fd0,no:0x2b3550,typ:'sedive',vl:0xbfbfc4,fuzy:true}),stit=new T.Group(),majE=[],kufor=new T.Group(),nos=new T.Group();
chodnik(E,.5,4.4);trava(E,400,-7,7,-7,-3);strom(E,-3.4,-3.4,1.1,1);strom(E,3.5,-3.8,1.25,2);lampa(E,-2.3,-2);
au.g.scale.setScalar(1.08);au.g.position.set(-.1,0,-1.55);E.add(au.g);au.g.traverse(e=>{if(e.isSprite&&e.name==='maj')majE.push(e)});
// sedadlo s pacientom (skladacie lehátko)
{const k=lesk(0xc9d2dc);kus(nos,kv(.95,.12,.6,.04),mat(0xf2a32c),0,.5,0);kus(nos,kv(.95,.8,.12,.05),mat(0xf2a32c),0,.92,-.34,-.2);for(const x of[-.4,.4])for(const z of[-.24,.24]){kus(nos,va(.03,.03,.4,8),k,x,.27,z);kus(nos,va(.075,.075,.05,16),mat(0x15181e),x,.08,z,0,0,PI/2)}}
nos.position.set(-.64,0,.75);nos.rotation.y=.3;nos.scale.setScalar(.9);E.add(nos);
pac.g.position.set(-.62,.08,.82);pac.g.scale.setScalar(1.0);pac.g.rotation.y=.35;pac.nohy.forEach(n=>n.rotation.x=-1.25);E.add(pac.g);
zach.g.position.set(.5,.02,1.0);zach.g.scale.setScalar(1.06);zach.g.rotation.y=-.75;E.add(zach.g);
for(const y of[.2,.34]){kus(zach.te,new T.TorusGeometry(y<.3?.252:.238,.018,8,40),sv(0xe8f4a0),0,y,0,PI/2,0,0,[1,.8,1])}
{const k=new T.Group();kriz(k,0,0,0,.1);k.position.set(0,.4,.215);zach.te.add(k)}
kus(kufor,kv(.52,.34,.3,.06),lesk(0xc8102e),0,.17,0);for(const[a,b]of[[.2,.065],[.065,.2]])kus(kufor,kv(a,b,.02,.006),sv(0xffffff),0,.17,.16);kus(kufor,new T.TorusGeometry(.08,.02,8,20,PI),mat(0x24313a),0,.34,0);kufor.position.set(1.12,.06,1.3);E.add(kufor);
{const tvarS=new T.Shape();tvarS.moveTo(0,.5);tvarS.quadraticCurveTo(.25,.38,.46,.38);tvarS.quadraticCurveTo(.46,-.22,0,-.52);tvarS.quadraticCurveTo(-.46,-.22,-.46,.38);tvarS.quadraticCurveTo(-.25,.38,0,.5);const G=new T.ExtrudeGeometry(tvarS,{depth:.1,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3});G.translate(0,0,-.05);kus(stit,G,lesk(0x17a377));for(const[a,b]of[[.46,.15],[.15,.46]])kus(stit,kv(a,b,.06,.02),sv(0xffffff),0,.02,.11);svit(stit,0x3df5b0,0,0,-.2,2.2,.45)}E.add(stit);
// F: objednanie po telefóne
const F=izba({bg:['#141c3c','#3b3560','#7a5a66'],si:2.2,am:.36,hi:.6,R0:6,kon:0x8fb8ff}),kF=kam(),mF=clovek(pacient),sF=lekarka({ok:true}),tA=telefon(),tB=telefon(),bub=new T.Group(),vlny=[],fF=new T.Group();
podlaha(F,0x9a6a48,-6,12);podlaha(F,0x8fbdb0,6,12);stena(F,0xd99a72,-1.8,-6,12);stena(F,0x2f8f88,-1.8,6,12);kus(F,kv(.09,9,.3,.02),sv(0xfff1c4),0,4.5,-1.6);svit(F,0xffe9b0,0,2,-1.3,1.6,.25);
okno(F,-1.2,2.0,-1.62,0,.75);kus(F,va(.025,.03,2,10),mat(0x3a2a20),-1.78,1,-.9);kus(F,new T.ConeGeometry(.27,.32,24,1,true),mat(0xffd9a0,{side:T.DoubleSide,emissive:0xc08a40}),-1.74,2.05,-.9);svit(F,0xffc878,-1.74,1.95,-.8,1.6,.45);
kus(F,kv(1.05,.45,.8,.14),mat(0x5a4a8a),-1.2,.42,-1.05);kus(F,kv(1.05,.9,.25,.12),mat(0x5a4a8a),-1.2,.95,-1.4);
kriz(F,1.45,2.35,-1.62,.36);kus(F,kv(1.5,.98,.7,.06),mat(0xf7faf6,{roughness:.4}),1.15,.49,.75);kus(F,kv(1.62,.08,.82,.03),mat(0xd9a867),1.15,1.02,.75);napis(F,'RECEPCIA',1.12,.66,1.11,1.05,{v:80,f:'#fff',bg:'#14785a',pomer:4.6});
kus(F,kv(.42,.3,.05,.02),mat(0x222a38),1.62,1.33,.62,0,-.45);kus(F,va(.03,.07,.12,10),mat(0x222a38),1.62,1.12,.6);
mF.g.position.set(-.85,0,.35);mF.g.scale.setScalar(1.2);mF.g.rotation.y=.25;sF.g.position.set(.86,0,.05);sF.g.scale.setScalar(1.22);sF.g.rotation.y=-.25;F.add(mF.g,sF.g,tA,tB,bub);
kus(bub,kv(1.12,.86,.14,.2),mat(0xffffff,{roughness:.6,emissive:0x777777}));kus(bub,new T.ConeGeometry(.12,.3,16),mat(0xffffff,{emissive:0x777777}),.3,-.52,0,0,0,PI-.45,[1,1,.4]);
plocha(bub,.62,.7,360,406,q=>{q.fillStyle='#fffdf4';q.strokeStyle='#14785a';q.lineWidth=12;q.beginPath();q.roundRect(8,8,344,390,20);q.fill();q.stroke();q.fillStyle='#10262a';q.font='700 76px SG';q.textAlign='center';q.fillText('ZMLUVA',180,100);q.fillStyle='#b4bec8';for(let i=0;i<4;i++)q.fillRect(44,148+i*52,[270,230,260,140][i],18)},-.17,.01,.08,{svieti:true});
fF.position.set(.29,-.14,.12);bub.add(fF);fajka(fF,.85);
for(const s of[-1,1])for(let i=0;i<3;i++){const w=kus(F,new T.TorusGeometry(.09+i*.07,.012,8,24,PI*.55),new T.MeshBasicMaterial({color:0xfff1c4,transparent:true,toneMapped:false}));w.userData={s,i};vlny.push(w)}
// G: Dopi pri mape ambulancií na námestí
const G=svet({sl:[-6,8,8],si:2.6,n:['#2a4aa0','#c88aa0','#ffd090']}),kG=kam(),dG=kapsula(),tel=new T.Group(),piny=[];
chodnik(G,.6,4.4);trava(G,500,-7,7,-7,-2);strom(G,-2.7,-3,1.15,1);strom(G,2.8,-3.4,1.25,2);strom(G,0,-6,1.3,0);lampa(G,2.0,-1.2,PI);
for(const x of[-1.3,.62])kus(G,va(.06,.06,1.5,12),mat(0x27324a),x,.75,-.75);kus(G,kv(2.24,1.84,.12,.05),mat(0x27324a),-.34,2.08,-.75);
plocha(G,2.08,1.68,800,646,q=>{q.fillStyle='#e8f4e4';q.fillRect(0,0,800,646);q.fillStyle='#bfe0b0';for(const[x,y,w,h]of[[40,60,220,150],[520,380,240,210],[300,420,150,130]]){q.beginPath();q.roundRect(x,y,w,h,40);q.fill()}q.strokeStyle='#8ac8f0';q.lineWidth=40;q.beginPath();q.moveTo(0,520);q.bezierCurveTo(250,330,500,560,800,230);q.stroke();q.strokeStyle='#fff';q.lineWidth=26;for(const[a,b,c,d]of[[0,250,800,300],[270,0,340,646],[0,90,800,40],[600,0,520,646]]){q.beginPath();q.moveTo(a,b);q.lineTo(c,d);q.stroke()}},-.34,2.08,-.68);
[[-1.0,2.45],[-.35,1.9],[.3,2.5],[-.85,1.6],[.25,1.7]].forEach(([x,y],i)=>{const g=new T.Group();kus(g,new T.ConeGeometry(.11,.24,20),lesk(0xd8152f),0,.12,0,PI);kus(g,gu(.14,20),lesk(0xd8152f),0,.3,0);for(const[a,b]of[[.15,.048],[.048,.15]])kus(g,kv(a,b,.02,.006),sv(0xffffff),0,.3,.14);g.position.set(x,y,-.58);g.userData=y;G.add(g);piny.push(g)});
dG.g.position.set(.62,.06,.55);dG.g.scale.setScalar(1.0);dG.g.rotation.y=-.2;G.add(dG.g,tel);
kus(tel,kv(.32,.58,.06,.04),lesk(0x1c2230));plocha(tel,.27,.5,270,500,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,270,500);q.fillStyle='#17a377';q.fillRect(0,0,270,70);for(let i=0;i<4;i++){const y=95+i*98;q.fillStyle='#fff';q.fillRect(14,y,242,80);q.fillStyle='#d8152f';q.beginPath();q.arc(54,y+40,22,0,7);q.fill();q.fillStyle='#9fb4ac';q.fillRect(94,y+20,136,13);q.fillRect(94,y+48,96,11)}},0,0,.034,{svieti:true});
film('doplatky',[
{kres:(t,d)=>{p1.z(.5,t,0);p2.z(-.3,t,1);p1.h.rotation.set(.02,.1+.06*Math.sin(t*2),.04*Math.sin(t*1.7));p2.h.rotation.set(.04,-.1-.06*Math.sin(t*2.2),-.05*os(t,3,3.6));poza(p1,[0,.1],[0,.1]);poza(p2,[0,.1],[0,.1]);
 const k=os(t,1.6,2.3),C1=V3(-1.38,mix(1.15,1.68,k)+.02*Math.sin(t*4),mix(.7,.72,k));kA1.position.copy(C1);kA1.rotation.set(0,.15,.1+.05*Math.sin(t*3)*k);siahni(p1,0,C1.clone().add(V3(.16,-.17,-.05)),[-1,-1,0]);
 const k2=os(t,3.0,3.7),C2=V3(1.36,mix(1.15,1.6,k2),.72);pe.position.copy(C2);pe.rotation.set(0,-.15,-.08+.05*Math.sin(t*3.2));siahni(p2,1,C2.clone().add(V3(-.12,-.16,-.05)),[1,-1,0]);
 mince.forEach((m,i)=>{const u=(t-3.6-i*.3)/.8;m.visible=u>0&&u<1;m.position.set(C2.x+.1*(i-1),C2.y+.25+.35*u-.6*u*u,.75);m.rotation.set(PI/2+u*6,0,u*3)});
 const q=pruz(t,4.4,.45);otA.visible=t>4.4;otA.scale.setScalar(Math.max(.001,q));otA.position.set(0,2.06+.06*Math.sin(t*4),.5);otA.rotation.z=.1*Math.sin(t*3);
 const u=t/d;zaber(kA,u,[-.6,12],[.3,11],2.6,[0,1.8,0],-150);return[A,kA]},text:t=>titul(t+1,['Tu preukaz,','tam platíš?'],440,108)},
{veta:1,kres:(t,d)=>{lB.z(1,t,0);uB.z(1,t,1);lB.h.rotation.set(.08+.06*Math.sin(t*5)*os(t,1,1.4)*(1-os(t,2,2.4)),-.1,.03*Math.sin(t*2));uB.h.rotation.set(.08,.1,-.03*Math.sin(t*1.8));poza(lB,[0,.1],[0,.1]);poza(uB,[0,.1],[0,.1]);
 const k=os(t,.3,1.1),sh=.045*Math.sin(t*11)*os(t,1.1,1.3)*(1-os(t,2.6,3.0)),M=V3(0,1.62+sh,.18);
 siahni(lB,1,V3(-.55,1.15,.7).lerp(M.clone().add(V3(-.05,0,0)),k),[.2,-1,.4]);siahni(uB,0,V3(.55,1.15,.7).lerp(M.clone().add(V3(.05,0,0)),k),[-.2,-1,.4]);
 siahni(lB,0,V3(-1.25,1.12,.25));siahni(uB,1,V3(1.3,1.12+.06*Math.sin(t*3),.35));
 const f=pruz(t,2.3,.45);fB.visible=t>2.3;fB.scale.setScalar(Math.max(.001,f));fB.position.set(.4,1.02,1.2);
 iskB.forEach((e,i)=>{const u=(t-2.4)/.8;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(Math.cos(a)*(.25+.5*u),1.5+Math.sin(a)*(.2+.35*u),.7);e.material.opacity=1-u});
 mB.forEach((m,i)=>{const u=clamp((t-3.2-i*.45)/1.3);m.visible=t>3.2+i*.45&&u<1;m.position.set(mix(1.3,-1.22,u),mix(1.45,1.7,u)+1.55*Math.pow(Math.max(0,Math.sin(PI*u)),.35),mix(1.0,.75,u));m.rotation.set(PI/2,0,u*8)});
 const pri=Math.max(...[0,1,2].map(i=>1-Math.abs(t-(4.5+i*.45))/.2),0);amb.scale.setScalar(1+.18*pri);
 const u=t/d;zaber(kB,u,[-.5,11.2],[.4,10.4],2.8,[0,1.7,0],-150);return[B,kB]},text:t=>{titul(t,['So zmluvou','platí poisťovňa'],440,100);zdroj(Z)}},
{veta:2,kres:(t,d)=>{pC.z(-.6,t,0);sC.z(.2,t,1);pC.h.rotation.set(.12,-.2+.08*Math.sin(t*2.2),.04*Math.sin(t*3));sC.h.rotation.set(.1,-.05,.04*Math.sin(t*2));
 const P=V3(-.62,1.42,1.02);pe2.position.copy(P);pe2.rotation.set(0,.4,.05*Math.sin(t*4));siahni(pC,0,P.clone().add(V3(-.14,-.14,-.02)),[-1,-1,0]);
 const fi=(t*1.55)%1,H=V3(mix(-.45,.3,Math.sin(PI*Math.min(1,fi*1.15))),1.42+.08*Math.sin(PI*fi),mix(1.0,.55,Math.sin(PI*Math.min(1,fi*1.15))));siahni(pC,1,H,[.3,-1,.2]);
 siahni(sC,0,V3(.35,1.18,-.05),[-1,-.6,0]);siahni(sC,1,V3(1.3,1.2+.05*Math.sin(t*3),-.1),[1,-.6,0]);
 mC.forEach((m,i)=>{const t0=.15+i*.5,u=clamp((t-t0)/.35);m.visible=t>t0;m.position.set(.42+.07*Math.cos(i*2.4),mix(1.55,1.19+.03*i,u*u),.4+.07*Math.sin(i*2.4));m.rotation.set(0,i,0)});
 const u=t/d;zaber(kC,u,[.4,10.8],[-.3,10.1],2.8,[0,1.7,0],-150);return[C,kC]},text:t=>{titul(t,['Bez zmluvy','platíš sám'],440,112);zdroj(Z)}},
{veta:3,kres:(t,d)=>{pD.z(.3,t,0);pD.h.rotation.set(-.08+.07*Math.sin(t*3.2),-.12,.04*Math.sin(t*2));poza(pD,[0,.1],[0,.1]);
 const rk=V3(.55,mix(2.0,1.45,os(t,.1,d))+.03*Math.sin(t*5),-.75);siahni(pD,0,rk,[-1,-.8,.3]);siahni(pD,1,hl(pD,.12,-.36,.34),[1,-1,0]);ruc.rotation.z=-t*2.2;
 const u=t/d;zaber(kD,u,[-.5,11],[.1,10],2.5,[0,1.85,0],-130);return[D,kD]},text:t=>{titul(t,['Cenník musí','byť vyvesený'],440,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const bl=Math.sin(t*11)>0;majE.forEach((e,i)=>e.material.opacity=(i%2===0)===bl?.9:.15);
 pac.z(t>2.4?.5:-.6,t,1);zach.z(.6,t,0);pac.h.rotation.set(.1-.08*os(t,2.4,3),.2,.05*Math.sin(t*1.6));zach.h.rotation.set(.16,-.05+.08*Math.sin(t*2),.05*Math.sin(t*2.3));
 pac.te.rotation.x=-.06;zach.te.rotation.x=.14;
 siahni(pac,0,V3(-.96,.78,1.12),[-1,0,-.5]);siahni(pac,1,V3(-.36,.8,1.25),[1,-.5,-.2]);
 const s=hl(pac,.33,-.56,.08);siahni(zach,0,s.add(V3(.02,.02*Math.sin(t*4),.05)),[-.4,-1,.5]);siahni(zach,1,V3(.88,.9+.05*Math.sin(t*3),1.3),[1,-.5,-.2]);
 const k=pruz(t,2.3,.5);stit.visible=t>2.3;stit.scale.setScalar(Math.max(.001,.7*k));stit.position.set(.0,3.05+.04*Math.sin(t*3),-.3);stit.rotation.y=.25*Math.sin(t*2.2);
 const u=t/d;zaber(kE,u,[.6,11.8],[-.3,10.8],2.9,[0,1.6,0],-160);return[E,kE]},text:t=>{titul(t,['Neodkladná pomoc','je výnimka'],440,92);zdroj(Z)}},
{veta:5,kres:(t,d)=>{const ok=t>3.0;mF.z(ok?1:.1,t,0);sF.z(1,t,1);mF.h.rotation.set(.02,.12+.05*Math.sin(t*2),.05*Math.sin(t*2.7));sF.h.rotation.set(.04+.1*Math.sin(t*7)*os(t,2.4,2.7)*(1-os(t,3.4,3.8)),-.12,.02*Math.sin(t*2));
 const pm=hl(mF,-.385,-.03,.07),pl=hl(sF,.385,-.03,.07);tA.position.copy(pm);tA.rotation.set(0,mF.g.rotation.y,-.2);tB.position.copy(pl);tB.rotation.set(0,sF.g.rotation.y,.2);
 siahni(mF,0,hl(mF,-.43,-.14,.09),[-1,-.6,.3]);siahni(sF,1,hl(sF,.43,-.14,.09),[1,-.6,.3]);siahni(mF,1,V3(-.4,1.15+.1*Math.sin(t*3.2),.8));siahni(sF,0,V3(.5,1.12,.7+.04*Math.sin(t*5)));
 vlny.forEach(w=>{const{s,i}=w.userData,p=s<0?pm:pl;w.position.set(p.x-s*.06,p.y+.2,p.z+.05);w.rotation.z=PI*.22;const a=s<0?1-os(t,2.2,2.5):os(t,2.2,2.5);w.material.opacity=Math.max(0,Math.sin(t*7-i*1.2))*a});
 const k=pruz(t,1.4,.45);bub.visible=t>1.4;bub.scale.setScalar(Math.max(.001,k));bub.position.set(.02,2.94+.04*Math.sin(t*3),.1);bub.rotation.z=.04*Math.sin(t*2.4);
 const f=pruz(t,3.0,.4);fF.visible=t>3.0;fF.scale.setScalar(Math.max(.001,f));
 const u=t/d;zaber(kF,u,[-.3,11.2],[.3,10.6],2.4,[0,1.75,0],-150);return[F,kF]},text:t=>{titul(t,['Spýtaj sa','vopred'],440,112);zdroj(Z)}},
{veta:6,kres:(t,d)=>{dG.z(t);dG.g.position.y=.06+.09*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=-.2+.14*Math.sin(t*1.7);poza(dG,[.3,2.5+.15*Math.sin(t*5),.2],[.7,.7,.6]);
 const h=ruk(dG,1);tel.position.set(h.x+.03,h.y+.24,h.z+.08);tel.rotation.set(0,-.2+.12*Math.sin(t*2),-.1+.05*Math.sin(t*3));
 piny.forEach((g,i)=>{const k=pruz(t,.25+i*.35,.4);g.visible=t>.25+i*.35;g.scale.setScalar(Math.max(.001,k));g.position.y=g.userData+.06*Math.abs(Math.sin(t*3+i*1.3))});
 const u=t/d;zaber(kG,u,[.6,12],[-.5,11.2],2.7,[0,1.75,0],40);return[G,kG]},text:t=>{titul(t,['Nájdi svojho','lekára'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
