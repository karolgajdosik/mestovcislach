import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,dom,strom,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,minca,kriz,pohar}from'../svet-doplatky.js';
import{sviecka}from'../svet-novyrok.js';
const Z='Zdroj: zákon č. 580/2004 Z. z., § 11',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.55}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
otaznik=(g,x,y,z,s)=>{const o=new T.Group();plocha(o,.6,.75,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=22;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,{svieti:true});o.userData={x,y,s};o.position.set(x,y,z);g.add(o);return o},
/** Štít s krížikom: štát platí. */
stit=()=>{const g=new T.Group(),sh=(k)=>{const s=new T.Shape();s.moveTo(-.25*k,.27*k);s.quadraticCurveTo(0,.34*k,.25*k,.27*k);s.lineTo(.25*k,.02*k);s.quadraticCurveTo(.22*k,-.22*k,0,-.34*k);s.quadraticCurveTo(-.22*k,-.22*k,-.25*k,.02*k);s.closePath();return new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2})};
 kus(g,sh(1.14),lesk(0xfffdf4),0,0,-.04);kus(g,sh(1),mat(0x17a377,{roughness:.35,emissive:0x0a4a34}),0,0,0);for(const[a,b]of[[.28,.09],[.09,.28]])kus(g,kv(a,b,.05,.02),sv(0xffffff),0,0,.075);svit(g,0x3df5b0,0,0,-.08,1.1,.45);return g},
babatko=()=>{const g=new T.Group(),p=mat(0x8fd0f2,{roughness:.9}),k=mat(0xf4c4a0,{roughness:.6});kus(g,ka(.15,.3),p,.03,0,0,0,0,PI/2);kus(g,new T.TorusGeometry(.152,.018,10,28),mat(0xfffdf4),.08,0,0,0,PI/2);kus(g,gu(.14),k,-.3,.07,.03);kus(g,new T.SphereGeometry(.152,24,14,0,2*PI,0,1.25),mat(0xfffdf4),-.3,.075,.015,-.2,0,.35);
 for(const x of[-.345,-.265])kus(g,new T.TorusGeometry(.022,.006,8,14,PI),mat(0x3a2416),x,.085,.165,0,0,PI);for(const x of[-.375,-.23])kus(g,gu(.022,10),mat(0xf08d7c),x,.045,.15,0,0,0,[1,.7,.4]);kus(g,new T.TorusGeometry(.022,.006,8,14,PI),mat(0x8c3a34),-.305,.03,.168,0,0,PI);return g},
medved=()=>{const g=new T.Group(),m=mat(0xc8843a,{roughness:.95}),b=mat(0xf0d0a0);kus(g,gu(.14),m,0,0,0,0,0,0,[1,1.1,.85]);kus(g,gu(.11),m,0,.2,0);for(const x of[-.08,.08]){kus(g,gu(.042),m,x,.29,0);kus(g,gu(.052),m,x*1.7,.03,.02);kus(g,gu(.058),m,x,-.14,.05);kus(g,gu(.014,8),mat(0x14100f),x*.5,.23,.1)}kus(g,gu(.05),b,0,.17,.085);kus(g,gu(.018,8),mat(0x14100f),0,.19,.135);return g};
// A: obývačka, dieťa, dedko, mama s bábätkom
const A=izba({bg:['#2a1c3a','#7a4a58','#e0a878'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,6,7],kon:0x8fb8ff}),kA=kam(),
 die=clovek({tr:0xffb02e,no:0x2f6fb8,typ:'strapate',vl:0x6a3a1a}),ded=clovek({tr:0x3f7a5a,no:0x4a4250,typ:'sedive',vl:0xd8d8de,ok:true,fuzy:true}),mam=clovek({tr:0xd8477a,no:0x3a3a6a,typ:'dlhe',vl:0x3b2012,sukna:true}),bab=babatko(),med=medved(),pal=new T.Group(),qA=new T.Group(),Q=[];
podlaha(A,0xa06a44);stena(A,0xd98a62,-1.9);for(let i=-12;i<13;i++)kus(A,kv(.06,8,.02,.008),mat(0xe29c74),i*.42,4,-1.79);
kus(A,va(1.75,1.75,.03,56),mat(0x2a8a9a,{roughness:1}),0,.012,.1);kus(A,va(1.3,1.3,.035,56),mat(0xf2d9a0,{roughness:1}),0,.015,.1);
{const m=mat(0x3a5aa8,{roughness:.9});kus(A,kv(2.5,.45,.75,.14),m,0,.42,-1.3);kus(A,kv(2.5,.85,.26,.12),m,0,.96,-1.6);for(const x of[-1.3,1.3])kus(A,kv(.26,.62,.8,.11),m,x,.6,-1.3);for(const[x,c]of[[-.85,0xffc23d],[.9,0xf2645a]])kus(A,kv(.4,.38,.16,.08),mat(c,{roughness:.95}),x,.86,-1.36,-.15,0,.18*Math.sign(x))}
okno(A,-1.05,2.35,-1.75,0,1);
kus(A,kv(1,.78,.07,.02),mat(0x6b4630),.95,2.4,-1.76);plocha(A,.88,.66,440,330,q=>{const g=q.createLinearGradient(0,0,0,330);g.addColorStop(0,'#7ac0f0');g.addColorStop(1,'#ffe0a0');q.fillStyle=g;q.fillRect(0,0,440,330);q.fillStyle='#ffd23e';q.beginPath();q.arc(330,90,44,0,7);q.fill();for(const[c,x,y,r]of[['#3f8f4e',110,380,190],['#5aa85a',330,390,170]]){q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,7);q.fill()}},.95,2.4,-1.715);
kus(A,va(.025,.035,2.1,10),mat(0x3a2a20),1.62,1.05,-1.1);kus(A,new T.ConeGeometry(.3,.36,24,1,true),mat(0xffd9a0,{side:T.DoubleSide,emissive:0xc08a40}),1.62,2.18,-1.1);svit(A,0xffc878,1.62,2.05,-.95,2.2,.45);
kus(A,va(.2,.15,.4,24),mat(0xc8643a),-1.72,.2,-.75);for(let i=0;i<9;i++)kus(A,gu(.14,12),mat([0x3f8a48,0x67b04c][i%2]),-1.72+.16*Math.cos(i*2.4),.55+.07*i,-.75+.12*Math.sin(i*2.4),0,0,i,[.55,1.5,.4]);
{for(let i=0;i<3;i++)kus(A,kv(.2,.2,.2,.03),mat([0xf2645a,0x3aa7e8,0x35c98e][i]),-.72+i*.13+(i===2?-.2:0),i===2?.33:.12,1.05,0,.4*i,0)}
die.g.position.set(-1.1,.02,.45);die.g.scale.setScalar(.84);die.g.rotation.y=.22;ded.g.position.set(-.08,0,-.35);ded.g.scale.setScalar(1.22);mam.g.position.set(1.02,0,.2);mam.g.scale.setScalar(1.18);mam.g.rotation.y=-.25;
A.add(die.g,ded.g,mam.g,bab,med,pal,qA);
kus(pal,va(.03,.03,1.02,10),mat(0x6b4630),0,-.48,0);kus(pal,new T.TorusGeometry(.085,.03,10,20,PI),mat(0x6b4630),-.085,.03,0);
[[-1.1,2.2,.75,.5],[-.1,2.98,.9,-.35],[1.0,3.0,.85,.1]].forEach(([x,y,s,z])=>Q.push(otaznik(qA,x,y,z,s)));
// B: budova štátu, mince k trom ľuďom a štíty
const B=izba({bg:['#122a5c','#3a6ab0','#ffc89a'],si:2.6,am:.36,hi:.65,R0:7,sl:[-6,8,7],kon:0x9fc8ff}),kB=kam(),
 d2=clovek({tr:0xffb02e,no:0x2f6fb8,typ:'strapate',vl:0x6a3a1a}),g2=clovek({tr:0x3f7a5a,no:0x4a4250,typ:'sedive',vl:0xd8d8de,ok:true,fuzy:true}),m2=clovek({tr:0xd8477a,no:0x3a3a6a,typ:'dlhe',vl:0x3b2012,sukna:true}),b2=babatko(),stity=[],mince=[],drahy=[],vlajka=[];
podlaha(B,0x8a93a8);for(let i=-6;i<7;i++)for(let j=0;j<8;j++)if((i+j)%2)kus(B,kv(.68,.012,.68,.004),mat(0x9aa3b8),i*.7,.004,-1.2+j*.7);
{const k=mat(0xf6efdd,{roughness:.85}),k2=mat(0xd9ccb0,{roughness:.9}),z=-2.6;for(let i=0;i<3;i++)kus(B,kv(3.6-i*.22,.13,1.5-i*.2,.02),k2,0,.065+i*.13,z+.1-i*.04);
 kus(B,kv(3,1.75,.7,.03),mat(0xe8dcc0),0,1.26,z-.25);for(const x of[-1.25,-.75,-.25+-.05,.3,.75,1.25]){kus(B,va(.11,.13,1.6,20),k,x,1.2,z+.3);kus(B,kv(.34,.09,.34,.02),k2,x,.43,z+.3);kus(B,kv(.34,.09,.34,.02),k2,x,2.03,z+.3)}
 for(const x of[-1,-.52,.52,1]){kus(B,kv(.24,.55,.04,.01),sv(0xffd98a),x,1.35,z+.12)}kus(B,kv(.5,1,.06,.02),mat(0x7a3f22),0,.9,z+.13);
 kus(B,kv(3.1,.38,1.05,.03),k,0,2.27,z+.02);const t=new T.Shape([new T.Vector2(-1.6,0),new T.Vector2(1.6,0),new T.Vector2(0,.6)]);kus(B,new T.ExtrudeGeometry(t,{depth:1.05,bevelEnabled:false}),k,0,2.46,z-.5);napis(B,'ŠTÁT',0,2.68,z+.58,1.25,{v:150,f:'#14305c',pomer:3,sv:false});for(const x of[-.9,-.45,0,.45,.9])kus(B,va(.075,.075,.03,20),lesk(0xe8c25a),x,2.27,z+.57,PI/2)}
{kus(B,va(.022,.022,1.25,10),lesk(0xc9d2dc),.0,3.5,-2.6);const t=kan(450,300,q=>{['#fff','#0b4ea2','#ee1c25'].forEach((c,i)=>{q.fillStyle=c;q.fillRect(0,i*100,450,100)});const stit=(k)=>{q.beginPath();q.moveTo(150-72*k,150-88*k);q.lineTo(150+72*k,150-88*k);q.lineTo(150+72*k,150+10*k);q.quadraticCurveTo(150+70*k,150+70*k,150,150+96*k);q.quadraticCurveTo(150-70*k,150+70*k,150-72*k,150+10*k);q.closePath()};q.fillStyle='#fff';stit(1.09);q.fill();q.fillStyle='#ee1c25';stit(1);q.fill();q.fillStyle='#fff';q.fillRect(141,72,18,140);q.fillRect(121,94,58,17);q.fillRect(108,130,84,17);q.save();stit(1);q.clip();q.fillStyle='#0b4ea2';for(const[x,y,r]of[[105,230,38],[195,230,38],[150,218,44]]){q.beginPath();q.arc(x,y,r,0,7);q.fill()}q.restore()});
 const e=new T.PlaneGeometry(.9,.6,24,8),m=kus(B,e,new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8,emissive:0x222222,emissiveMap:t}),.47,3.8,-2.6);m.castShadow=false;vlajka.push({e,X:e.attributes.position.array.filter((v,i)=>i%3===0)})}
for(const x of[-2.1,2.1]){kus(B,va(.16,.2,.3,20),mat(0xc8643a),x,.15,-1.6);kus(B,new T.ConeGeometry(.28,.8,16),mat(0x2d6e4a),x,.68,-1.6)}
[[d2,-1.1,.82],[g2,0,.95],[m2,1.1,.95]].forEach(([p,x,s],i)=>{p.g.position.set(x,0,i===1?.95:.65);p.g.scale.setScalar(s);p.g.rotation.y=-x*.18;B.add(p.g)});B.add(b2);
[d2,g2,m2].forEach((p,i)=>{const s=stit();B.add(s);stity.push(s);const c=new T.QuadraticBezierCurve3(V3((i-1)*.15,.55,-1.9),V3((i-1)*1.0,1.0,-.6),V3(p.g.position.x*1.02,.05,p.g.position.z-.1));
 const tr=kus(B,new T.TubeGeometry(c,40,.04,8),sv(0xffd23e));tr.castShadow=false;drahy.push({c,m:[...Array(4)].map(()=>{const m=minca(50);m.scale.setScalar(.6);B.add(m);return m}),z:[...Array(10)].map(()=>svit(B,0xffd23e,0,0,0,.28,.8))})});
// C: študentka v lavici a muž pri okienku úradu práce
const C=izba({bg:['#141c3c','#3b3560','#7a5a66'],si:2.3,am:.34,hi:.6,R0:6,sl:[-5,6,7],kon:0x8fb8ff}),kC=kam(),
 stu=clovek({tr:0x7a5ac8,no:0x2f3f5a,typ:'dlhe',vl:0x1f140e,ko:0xe8ad84}),hla=clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),ura=clovek({tr:0x3a7ac0,no:0x2b3550,typ:'kratke',vl:0x8a5a3a,ok:true}),pero=new T.Group(),fasc=new T.Group(),sC1=stit(),sC2=stit();
podlaha(C,0xb8895a,-6,12);podlaha(C,0x7f9aa8,6,12);stena(C,0xe2ab74,-1.8,-6,12);stena(C,0x2f7f90,-1.8,6,12);kus(C,kv(.08,9,.3,.02),sv(0xfff1c4),0,4.5,-1.55);svit(C,0xffe9b0,0,2,-1.25,1.5,.25);
kus(C,kv(1.55,1,.07,.02),mat(0x8a5a34),-.92,2.3,-1.69);plocha(C,1.43,.88,715,440,q=>{q.fillStyle='#1d5a44';q.fillRect(0,0,715,440);q.fillStyle='#e8fff4';q.font='500 78px SG';q.fillText('a² + b² = c²',90,120);q.strokeStyle='#e8fff4';q.lineWidth=7;q.beginPath();q.moveTo(110,370);q.lineTo(360,370);q.lineTo(110,200);q.closePath();q.stroke();q.beginPath();q.arc(540,290,90,0,7);q.stroke();q.beginPath();q.moveTo(540,290);q.lineTo(605,228);q.stroke()},-.92,2.3,-1.645);
{const d=mat(0xc98a4a,{roughness:.55}),t=mat(0x8a5a34);kus(C,kv(1.45,.09,.7,.03),d,-.9,.98,.42);kus(C,kv(1.3,.8,.06,.02),t,-.9,.52,.68);for(const x of[-1.55,-.25])kus(C,kv(.07,.95,.6,.02),t,x,.47,.4)}
[[0xf2645a,.46],[0x35c98e,.42],[0x3aa7e8,.38]].forEach(([c,w],i)=>{const g=new T.Group();kus(g,kv(w,.11,.34,.015),lesk(c));kus(g,kv(w*.98,.075,.02,.004),mat(0xfffdf4),0,0,.17);g.position.set(-1.33,1.08+i*.115,.36);g.rotation.y=.15*(i-1);C.add(g)});
kus(C,kv(.46,.012,.34,.003),mat(0xfffdf4,{emissive:0x333322}),-.78,1.032,.52,0,.12,0);for(let i=0;i<4;i++)kus(C,kv(.3,.004,.018,.001),mat(0x8b98a6),-.79,1.041,.43+i*.06,0,.12,0);
stu.g.position.set(-.88,0,-.02);stu.g.scale.setScalar(1.18);stu.g.rotation.y=.12;kus(pero,va(.018,.018,.25,8),lesk(0x2f7fd6),0,0,0);kus(pero,new T.ConeGeometry(.018,.05,8),mat(0x14181f),0,-.15,0,PI);C.add(stu.g,pero);
{const s=mat(0xf4ead8,{roughness:.8}),d=mat(0x1d5a68);kus(C,kv(1.3,1.12,.3,.03),s,.82,.56,-.55);kus(C,kv(1.4,.08,.46,.02),mat(0xc98a4a),.82,1.14,-.5);for(const x of[.2,1.45])kus(C,kv(.1,1.5,.3,.02),s,x,1.9,-.55);kus(C,kv(1.4,.42,.34,.04),d,.82,2.66,-.55);napis(C,'ÚRAD PRÁCE',.82,2.66,-.375,1.24,{v:70,f:'#fff',pomer:4.6});
 kus(C,kv(1.16,1.4,.04,.01),mat(0x17404c),.82,1.9,-1.45);for(let i=0;i<6;i++)kus(C,kv(.12,.34,.18,.02),mat([0xffc23d,0x35c98e,0xf2645a][i%3]),.45+i*.15,2.2,-1.33);kus(C,kv(1.16,.04,.24,.01),mat(0xc98a4a),.82,2.0,-1.32)}
ura.g.position.set(.6,.05,-.95);ura.g.scale.setScalar(1.15);ura.g.rotation.y=.4;hla.g.position.set(1.33,0,.3);hla.g.scale.setScalar(1.12);hla.g.rotation.y=-1.25;C.add(ura.g,hla.g,fasc,sC1,sC2);
kus(fasc,kv(.36,.46,.025,.008),mat(0x35c98e));plocha(fasc,.3,.4,240,320,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,240,320);q.fillStyle='#14305c';q.fillRect(30,34,130,22);q.fillStyle='#8b98a6';for(let i=0;i<5;i++)q.fillRect(30,90+i*40,i%2?150:180,12)},0,0,.015);
// D: promočná čiapka, torta s 30 a rebrík veku
const D=izba({bg:['#241040','#6a3a78','#f09a8a'],si:2.3,am:.34,hi:.6,R0:6,sl:[-6,7,7],kon:0xff9fd0}),kD=kam(),ab=clovek({tr:0x2a2f4a,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),vek=[],plam=[],konf=[],capD=new T.Group();
podlaha(D,0x7a4a7a);stena(D,0x5a2f70,-2.1);
for(let i=0;i<14;i++){const x=-2.1+i*.32,y=3.35-.2*Math.sin(i/13*PI);kus(D,new T.ConeGeometry(.1,.22,4),mat([0xffd23e,0xff7a9a,0x3df5b0,0x6fc3ff][i%4]),x,y,-1.9,PI,0,0,[1,1,.15])}
['22','26','30'].forEach((s,i)=>{const g=new T.Group(),b=kus(g,kv(.58,.6,.08,.07),mat(0xfffdf6,{roughness:.5,emissive:0x222222}));kus(g,kv(.6,.16,.09,.04),lesk(i===2?0xc8102e:0x2a9d8a),0,.23,0);napis(g,s,0,-.07,.046,.54,{v:230,f:'#0b3a2c',pomer:1.5,sv:false});g.position.set(.22+i*.64,2.5,-1.75);D.add(g);vek.push(g)});
napis(D,'VEK',.86,3.0,-1.9,.7,{v:110,f:'#fff',pomer:3});
const kru=kus(D,new T.TorusGeometry(.4,.035,12,44),sv(0xffd23e),.22,2.5,-1.68),kruS=svit(D,0xffd23e,.22,2.5,-1.6,1.3,.4);
kus(D,va(.72,.72,.09,48),lesk(0xf7faf6),.66,.96,.35);kus(D,va(.09,.14,.92,20),mat(0x8a5f9a),.66,.46,.35);kus(D,va(.44,.5,.07,32),mat(0x8a5f9a),.66,.04,.35);
{const g=new T.Group();kus(g,va(.55,.55,.05,48),lesk(0xe9eef6),0,0,0);kus(g,va(.46,.46,.34,48),mat(0xfff1dc,{roughness:.6}),0,.19,0);kus(g,va(.47,.47,.08,48),lesk(0xd8477a),0,.35,0);for(let i=0;i<14;i++){const a=i/14*2*PI;kus(g,ka(.03,.05+.08*R(i)),lesk(0xd8477a),Math.cos(a)*.465,.28,Math.sin(a)*.465);kus(g,gu(.042,12),lesk(i%2?0xffffff:0xffd23e),Math.cos(a)*.4,.42,Math.sin(a)*.4)}
 [['3',-.17],['0',.17]].forEach(([z,x])=>{const s=sviecka(z,0xd8152f,.62);s.g.position.set(x,.36,.05);g.add(s.g);plam.push(s)});g.position.set(.66,1.04,.35);D.add(g)}
ab.g.position.set(-.82,0,.15);ab.g.scale.setScalar(1.3);ab.g.rotation.y=.25;D.add(ab.g);
{const c=mat(0x1a1c2e,{roughness:.6});kus(capD,va(.25,.27,.16,28),c,0,0,0);kus(capD,kv(.7,.04,.7,.012),c,0,.1,0,0,PI/4+.15,0);kus(capD,gu(.035),lesk(0xffd23e),0,.14,0);kus(capD,va(.008,.008,.3,6),lesk(0xffd23e),.15,.13,.04,0,0,PI/2);kus(capD,va(.01,.01,.22,6),lesk(0xffd23e),.31,.03,.04);kus(capD,new T.ConeGeometry(.04,.12,12),lesk(0xffd23e),.31,-.13,.04);capD.position.set(0,.33,-.02);capD.rotation.set(-.12,0,-.06);ab.h.add(capD)}
kus(ab.te,kv(.06,.42,.02,.006),lesk(0xffd23e),-.09,.34,.19,-.08,0,-.28);kus(ab.te,kv(.06,.42,.02,.006),lesk(0xffd23e),.09,.34,.19,-.08,0,.28);
const zvit=new T.Group();kus(zvit,va(.055,.055,.46,16),mat(0xfffdf4),0,0,0,0,0,PI/2);kus(zvit,va(.062,.062,.07,16),lesk(0xc8102e),0,0,0,0,0,PI/2);D.add(zvit);
for(let i=0;i<26;i++)konf.push(kus(D,kv(.06,.035,.006,.002),sv([0xffd23e,0xff7a9a,0x3df5b0,0x6fc3ff][i%4]),0,0,0));
// E: sám pri stole, pokladnička POISTNÉ
const E=izba({bg:['#0a2030','#1d5560','#d8a878'],si:2.1,am:.34,hi:.55,R0:6,sl:[-5,6,7],kon:0xffd9a0}),kE=kam(),sam=clovek({tr:0x3a6ab0,no:0x2b3550,typ:'kratke',vl:0x6a3a1a}),sk=pohar(1.0,26,0xffd23e),mK=minca(1),karty=[],padne=[];
podlaha(E,0x8a6044);stena(E,0x2a6a70,-1.8);
[['DIEŤA',-.85],['ŠTUDENT',0],['DÔCHODCA',.85]].forEach(([s,x],i)=>{const g=new T.Group();kus(g,kv(.78,.5,.06,.05),mat(0xfffdf6,{roughness:.6,emissive:0x222222}));napis(g,s,0,.1,.035,.72,{v:90,f:'#0b3a2c',pomer:3.6,sv:false});const x2=new T.Group();for(const a of[.6,-.6])kus(x2,kv(.3,.055,.02,.01),sv(0xe8433f),0,0,0,0,0,a);x2.position.set(0,-.1,.045);g.add(x2);g.position.set(x,2.72,-1.66);g.userData=x2;E.add(g);karty.push(g)});
okno(E,-1.55,1.45,-1.66,0,.8);
kus(E,va(.012,.012,1.6,6),mat(0x24313a),1.1,4.1,-.3);kus(E,new T.ConeGeometry(.34,.3,28,1,true),lesk(0xffc23d),1.1,3.2,-.3);kus(E,gu(.11),sv(0xfff0c4),1.1,3.1,-.3);svit(E,0xffd98a,1.1,3.05,-.1,2,.4);
kus(E,kv(2.6,.1,1,.03),mat(0xd9a867,{roughness:.55}),0,1.0,.45);for(const x of[-1.15,1.15])for(const z of[.1,.8])kus(E,va(.05,.05,.96,10),mat(0x8a5f3a),x,.48,z);
{const d=mat(0x8a5f3a);kus(E,kv(.7,.9,.08,.04),d,-.5,1.25,-.42);kus(E,kv(.7,.08,.6,.03),d,-.5,.62,-.12);for(const x of[-.8,-.2])kus(E,va(.035,.035,.62,8),d,x,.31,.12)}
sk.g.position.set(.3,1.05,.5);sk.g.scale.setScalar(.82);E.add(sk.g);sk.o.visible=false;
{const g=new T.Group();kus(g,kv(.72,.27,.02,.008),mat(0xfffdf6,{roughness:.5,emissive:0x333333}));napis(g,'POISTNÉ',0,0,.012,.68,{v:120,f:'#0b3a2c',pomer:3,sv:false});g.position.set(.3,1.42,.99);E.add(g)}
kus(E,va(.11,.09,.2,20),lesk(0xf2645a),-.95,1.15,.55);kus(E,new T.TorusGeometry(.06,.017,8,18),lesk(0xf2645a),-1.07,1.15,.55);
[[20,-.42,.72],[50,-.2,.82],[1,-.6,.78]].forEach(([n,x,z])=>{const m=minca(n);m.scale.setScalar(.5);m.position.set(x,1.07,z);E.add(m)});
sam.g.position.set(-.48,0,-.05);sam.g.scale.setScalar(1.28);sam.g.rotation.y=.35;mK.scale.setScalar(.62);E.add(sam.g,mK);for(let i=0;i<3;i++){const m=minca(1);m.scale.setScalar(.6);E.add(m);padne.push(m)}
// F: Dopi na námestí pri západe slnka
const F=svet({sl:[-6,8,8],si:2.6,n:['#1c2a66','#8a5a9a','#ffb07a']}),kF=kam(),dF=kapsula(),tel=new T.Group(),hv=[];
chodnik(F,.3,6);trava(F,300,-7,7,-8,-4);dom(F,-2.7,-5,.35,0xf2b46a,0xb0432f,.62);dom(F,.6,-6.2,0,0xf6e6c4,0x8a3b2d,.66);dom(F,3.3,-4.8,-.4,0x9fd0c0,0x3a5a78,.6);strom(F,-4.4,-3.6,1.2,1);strom(F,1.95,-4,1,2);for(const s of[-1,1]){lampa(F,s*2.2,-3,s>0?PI:0);F.children.at(-1).scale.setScalar(.68)}
{kus(F,va(.95,1.05,.14,48),mat(0xc9bfae),0,.08,.6);kus(F,new T.TorusGeometry(.98,.025,8,56),sv(0x3df5b0),0,.16,.6,PI/2)}
dF.g.position.set(.05,.14,.6);dF.g.scale.setScalar(1.08);F.add(dF.g,tel);kus(tel,kv(.34,.62,.06,.04),lesk(0x1c2230));plocha(tel,.29,.54,290,540,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,290,540);q.fillStyle='#17a377';q.fillRect(0,0,290,80);for(let i=0;i<4;i++){const y=110+i*105;q.fillStyle='#fff';q.fillRect(16,y,258,86);q.fillStyle='#3df5b0';q.beginPath();q.arc(62,y+43,24,0,7);q.fill();q.fillStyle='#9fb4ac';q.fillRect(106,y+22,140,14);q.fillRect(106,y+52,100,12)}},0,0,.034,{svieti:true});
for(let i=0;i<10;i++)hv.push(svit(F,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
film('doplatky',[
{kres:(t,d)=>{die.z(.5,t,0);ded.z(.3,t,1);mam.z(.4,t,2);
 die.h.rotation.set(-.08,.2*Math.sin(t*1.6),.1*Math.sin(t*1.3));ded.h.rotation.set(.02,.14*Math.sin(t*1.1+1),-.06*Math.sin(t*1.5));mam.h.rotation.set(.18,-.05+.1*Math.sin(t*.9),.08+.03*Math.sin(t*2));
 const P=V3(.98,1.2*1+.04*Math.sin(t*3.1),.62);bab.position.copy(P);bab.rotation.set(.1,-.15,.08*Math.sin(t*3.1));bab.scale.setScalar(1.05);
 poza(mam,[0,0],[0,0]);siahni(mam,0,P.clone().add(V3(-.24,-.11,.02)),[-1,-.6,-.2]);siahni(mam,1,P.clone().add(V3(.2,-.14,.03)),[1,-.6,-.2]);
 poza(die,[0,0],[0,0]);const M=V3(-1.06,.86+.03*Math.sin(t*4),.78);med.position.copy(M);med.rotation.z=.12*Math.sin(t*2.4);siahni(die,0,M.clone().add(V3(-.13,-.02,0)),[-1,-.7,0]);siahni(die,1,M.clone().add(V3(.13,-.02,0)),[1,-.7,0]);
 poza(ded,[0,0],[0,0]);const H=V3(.34,1.08,.05);pal.position.copy(H);pal.rotation.z=.04*Math.sin(t*1.5);siahni(ded,1,H,[1,-.4,-.3]);siahni(ded,0,hl(ded,-.12,-.3,.3),[-1,-.7,0]);
 Q.forEach((g,i)=>{const{x,y,s}=g.userData,z=.15+i*.45;g.scale.setScalar(Math.max(.001,s*pruz(t,z,.4)));g.position.y=y+.06*Math.sin(t*2.6+i*2);g.rotation.z=.12*Math.sin(t*2+i)});
 const u=t/d;zaber(kA,u,[-.5,10.8],[.3,9.9],2.7,[0,1.75,0],-140);return[A,kA]},text:t=>titul(t+1,['Kto platí','poistenie?'],440,112)},
{veta:1,kres:(t,d)=>{[d2,g2,m2].forEach((p,i)=>{p.z(t>.6+i*.2?1:.3,t,i);p.h.rotation.set(-.12*os(t,.4+i*.2,.8+i*.2),.05*Math.sin(t*2+i),.04*Math.sin(t*2.5+i))});
 poza(d2,[.1,.3,.2],[.1,.3,.2]);d2.ru.forEach((r,i)=>r.a.rotation.z=(i?1:-1)*(.3+1.6*os(t,.9,1.3)));poza(g2,[.1,.18,.1],[.1,.18,.1]);
 const P=V3(1.07,.93,.95);b2.position.copy(P);b2.scale.setScalar(.85);b2.rotation.set(.1,-.2,.05*Math.sin(t*3));poza(m2,[0,0],[0,0]);siahni(m2,0,P.clone().add(V3(-.19,-.09,.02)),[-1,-.6,-.2]);siahni(m2,1,P.clone().add(V3(.17,-.11,.02)),[1,-.6,-.2]);
 drahy.forEach(({c,m,z},i)=>{m.forEach((e,j)=>{const u=(t*.75+j/4+i*.09)%1,p=c.getPoint(u);e.position.copy(p);e.position.y+=.12+.2*Math.sin(PI*u);e.rotation.set(PI/2,0,t*4+j)});z.forEach((s,j)=>{const u=(j/10+t*.9)%1;s.position.copy(c.getPoint(u));s.position.y+=.06;s.material.opacity=.8*Math.sin(PI*u)})});
 [[-1.1,1.92],[0,2.38],[1.1,2.34]].forEach(([x,y],i)=>{const s=stity[i],k=pruz(t,.3+i*.25,.4);s.visible=t>.3+i*.25;s.scale.setScalar(Math.max(.001,k*.95));s.position.set(x,y+.05*Math.sin(t*3+i),i===1?.95:.7);s.rotation.y=.35*Math.sin(t*2.4+i)});
 vlajka.forEach(({e,X})=>{const p=e.attributes.position;for(let i=0;i<p.count;i++){const x=X[i];p.setZ(i,.07*(x+.45)*Math.sin(x*7-t*6))}p.needsUpdate=true;e.computeVertexNormals()});
 const u=t/d;zaber(kB,u,[-.5,11.6],[.25,10.7],3.9,[0,1.85,0],-150);return[B,kB]},text:t=>{titul(t+.1,['Platí ho','štát'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{stu.z(t>1.2?1:.4,t,0);ura.z(t>2.4?1:.5,t,1);hla.z(t>2.5?1:.2,t,2);
 stu.h.rotation.set(.22-.3*os(t,.9,1.25),.05*Math.sin(t*2)+.1*os(t,.9,1.25),.06*Math.sin(t*1.8));ura.h.rotation.set(.06+.06*Math.sin(t*4)*os(t,2,2.3),.1,.03*Math.sin(t*2));hla.h.rotation.set(.02,.35*os(t,2.6,3),.04*Math.sin(t*2.2));
 poza(stu,[0,0],[0,0]);const H=V3(-.7+.08*Math.sin(t*9),1.14+.008*Math.sin(t*18),.5+.03*Math.sin(t*6));siahni(stu,1,H,[1,-.4,-.3]);pero.position.copy(H).add(V3(0,.02,.04));pero.rotation.set(.35,0,-.4+.08*Math.sin(t*9));siahni(stu,0,V3(-1.14,1.1,.55),[-1,-.3,-.3]);
 const k=os(t,1.4,2.3),P=V3(mix(1.0,.92,k),mix(1.25,1.42,k),mix(.62,-.12,k));fasc.position.copy(P);fasc.rotation.set(-.15,-.35,.06*Math.sin(t*2));
 poza(hla,[0,0],[.05,.1,.1]);siahni(hla,0,P.clone().add(V3(.17,-.12,.02)),[0,-1,.5]);ura.ru.forEach(r=>{});poza(ura,[0,0],[0,0]);const r=os(t,1.7,2.3);siahni(ura,1,V3(.95,1.24,-.55).lerp(P.clone().add(V3(-.12,-.1,-.02)),r),[.6,-1,-.2]);siahni(ura,0,V3(.35,1.24,-.55),[-1,-.4,-.2]);
 [[sC1,-.88,2.6,.5],[sC2,.72,.66,2.5]].forEach(([s,x,y,z])=>{s.visible=t>z;s.scale.setScalar(Math.max(.001,.8*pruz(t,z,.4)));s.position.set(x,y+.04*Math.sin(t*3),x>0?-.3:.1);s.rotation.y=.35*Math.sin(t*2.4)});
 const u=t/d;zaber(kC,u,[-.35,10.6],[.3,10.1],2.8,[0,1.7,0],-140);return[C,kC]},text:t=>{titul(t,['Aj študent či','nezamestnaný'],440,100);zdroj(Z)}},
{veta:3,kres:(t,d)=>{ab.z(1,t,0);ab.g.position.y=.05*Math.abs(Math.sin(t*4))*(1-os(t,.8,1.4));ab.h.rotation.set(.02,.15+.15*os(t,1,1.6)+.05*Math.sin(t*2),.05*Math.sin(t*2.4));
 const H=V3(-1.45,1.75+.06*Math.sin(t*5),.55);zvit.position.copy(H);zvit.rotation.z=1.1+.15*Math.sin(t*5);poza(ab,[0,0],[0,0]);siahni(ab,0,H,[-1,-.6,0]);siahni(ab,1,V3(-.18,1.45+.04*Math.sin(t*3),.6),[1,-.8,0]);
 const k=os(t,.7,1.6)+os(t,1.8,2.7),x=.22+.64*k;kru.position.x=x;kruS.position.x=x;kru.scale.setScalar(1+.07*Math.sin(t*7));vek.forEach((g,i)=>g.scale.setScalar(1+.14*clamp(1-Math.abs(k-i))));
 plam.forEach((e,i)=>e.z(t+i*.4));
 konf.forEach((e,i)=>{const u=(R(i)+t*(.16+.12*R(i+4)))%1;e.position.set(-1.9+3.8*R(i+9)+.1*Math.sin(t*3+i),3.6-3.4*u,-.9+.4*R(i+2));e.rotation.set(t*3+i,t*2,i)});
 const u=t/d;zaber(kD,u,[.5,10.8],[-.3,10],2.75,[0,1.75,0],-140);return[D,kD]},text:t=>{titul(t,['Najviac','do 30 rokov'],440,112);zdroj(Z)}},
{veta:4,kres:(t,d)=>{karty.forEach((g,i)=>{const z=.35+i*.5;g.userData.visible=t>z+.25;g.userData.scale.setScalar(Math.max(.001,pruz(t,z+.25,.35)));g.scale.setScalar(Math.max(.001,pruz(t,z-.3,.4)));g.rotation.z=.03*Math.sin(t*2+i)});
 const z0=2.0,per=.75,f=t<z0?0:((t-z0)/per)%1,n=t<z0?0:Math.floor((t-z0)/per);
 sam.z(t>3.4?1:t>1.2?0:.2,t,0);sam.h.rotation.set(t<z0?-.18*os(t,.3,.7)*(1-os(t,1.6,2)):.2,t<z0?.1*Math.sin(t*3):.22,.05*Math.sin(t*2));
 sk.sy(t<z0?.25:Math.min(1,.25+(t-z0)/(per*4.2)*.75));sk.g.children.forEach(c=>{if(c.isGroup&&c.position.y>1.15)c.visible=false});
 const H=V3(.14,2.04+.04*Math.sin(t*7),.5);const pred=V3(-.2,1.3,.7),h=pred.clone().lerp(H,os(t,1.4,2.0));
 poza(sam,[0,0],[0,0]);siahni(sam,1,h.clone().add(V3(-.07,.02,-.02)),[.4,-.3,-1]);siahni(sam,0,V3(-1.0,1.1,.5),[-1,-.3,-.3]);
 mK.visible=t<z0||f>.45;mK.position.copy(ruk(sam,1)).add(V3(.09,.0,.06));mK.rotation.set(PI/2,0,.3);
 padne.forEach((m,i)=>{const u=t<z0?-1:(t-z0-i*per/3)%per/per;m.visible=t>z0+i*per/3&&u<.55;m.position.set(.26,mix(2.0,1.55,u*u*3.3),.5);m.rotation.set(PI/2+u*5,0,.3)});
 const u=t/d;zaber(kE,u,[-.45,10.6],[.35,9.9],3.0,[0,1.7,0],-140);return[E,kE]},text:t=>{titul(t,['Inak si platíš','sám'],440,104);zdroj(Z)}},
{veta:5,kres:(t,d)=>{dF.z(t);dF.g.position.y=.14+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dF.g.rotation.y=.15*Math.sin(t*1.7);poza(dF,[.7,.7,.6],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dF,0);tel.position.set(h.x-.03,h.y+.26,h.z+.08);tel.rotation.set(0,.2+.12*Math.sin(t*2),.1+.05*Math.sin(t*3));
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kF,u,[-.6,12],[.6,11.2],2.7,[0,1.75,0],80);return[F,kF]},text:t=>{titul(t,['Hradené lieky?','Nájdeš tu'],440,100);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
