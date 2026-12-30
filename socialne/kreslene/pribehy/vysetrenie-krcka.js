import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,lampa,strom,smrek,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 577/2004 Z. z., § 2b',
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(new T.Vector3(0,-.3,0))},
podlaha=(s,c)=>{kus(s,new T.BoxGeometry(24,.1,24),mat(c,{roughness:.55}),0,-.05,3).castShadow=false},
stena=(s,c,z)=>{kus(s,new T.BoxGeometry(24,10,.2),mat(c,{roughness:.95}),0,5,z).castShadow=false},
stol=(s,w,x,y,z,d=1,c=0xc08a52)=>{const dr=mat(c,{roughness:.5});kus(s,kv(w,.1,d,.04),dr,x,y-.05,z);for(const a of[-1,1])for(const b of[-1,1])kus(s,va(.05,.04,y-.1,10),dr,x+a*(w/2-.14),(y-.1)/2,z+b*(d/2-.14))},
srdce=(c,s=1,d=.08)=>{const h=new T.Shape();h.moveTo(0,-.24);h.bezierCurveTo(-.08,-.14,-.3,0,-.28,.12);h.bezierCurveTo(-.26,.27,-.06,.28,0,.14);h.bezierCurveTo(.06,.28,.26,.27,.28,.12);h.bezierCurveTo(.3,0,.08,-.14,0,-.24);const g=new T.Group(),e=kus(g,new T.ExtrudeGeometry(h,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3}),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.35,roughness:.35}),0,0,0);e.castShadow=false;g.scale.setScalar(s);return g},
rastlina=(s,x,z,k=1)=>{const g=new T.Group();kus(g,va(.2,.15,.42,24),lesk(0xc9784a),0,.21,0);for(let i=0;i<11;i++){const a=i*2.4;kus(g,gu(.17,14),mat(i%2?0x3f9a54:0x55ab5c,{roughness:.9}),.22*Math.sin(a)*(1-i/16),.5+.075*i,.18*Math.cos(a)*(1-i/16),.5*Math.cos(a),0,.5*Math.sin(a),[.8,1.25,.45])}g.position.set(x,0,z);g.scale.setScalar(k);s.add(g)};
// A: obývačka, pozvánka a kalendár
const A=izba({bg:['#2a1c3a','#6a4668','#c98a80'],si:2.0,am:.38,hi:.6,R0:6,kon:0xffb0a0,hem:[0xfff0e4,0x4a3438]}),kA=kam(),zA=clovek({tr:0x2fae8c,no:0x33415c,typ:'dlhe',vl:0x5a2e18}),pozv=new T.Group(),kal=new T.Group();
podlaha(A,0xb98a62);stena(A,0x8a5a72,-1.9);
{for(let i=0;i<12;i++)kus(A,kv(.03,5,.01,.004),mat(0x996880),-3.3+i*.6,2.5,-1.79);kus(A,va(1.5,1.5,.03,48),mat(0x3f8f8a,{roughness:1}),0,.015,.2,0,0,0,[1,1,.6]).castShadow=false;
 const c=mat(0xe09a4c,{roughness:.9}),c2=mat(0xc8823a,{roughness:.9});kus(A,kv(2.0,.36,.75,.15),c,-.55,.34,-1.3);kus(A,kv(2.0,.85,.26,.13),c2,-.55,.82,-1.65);for(const x of[-1.55,.45])kus(A,kv(.28,.62,.8,.13),c2,x,.5,-1.3);kus(A,kv(.5,.42,.18,.09),mat(0xf4f1ea),-1.1,.75,-1.42,-.2,0,.18);
 rastlina(A,1.45,-1.25,1.15);
 const m=mat(0x2b3a48);kus(A,va(.02,.02,2.6,10),m,-1.55,1.3,-.9);kus(A,va(.22,.26,.06,30),m,-1.55,.03,-.9);kus(A,new T.ConeGeometry(.3,.34,28,1,true),mat(0xffe2a8,{side:T.DoubleSide,emissive:0xffc870,emissiveIntensity:.5}),-1.55,2.6,-.9);svit(A,0xffd08a,-1.55,2.45,-.8,1.7,.45);
 kus(kal,kv(1.2,1.3,.07,.05),mat(0xfffdf4));kus(kal,kv(1.2,.28,.085,.04),lesk(0x17a377),0,.51,0);for(const x of[-.35,.35]){kus(kal,new T.TorusGeometry(.06,.014,8,20),lesk(0xc9d2dc),x,.67,.03)}for(let j=0;j<4;j++)for(let i=0;i<5;i++)kus(kal,kv(.17,.17,.012,.02),mat(0xdfe8ea),-.44+i*.22,.23-j*.23,.04);kal.position.set(.95,2.55,-1.75);A.add(kal);
 kus(pozv,kv(.86,.56,.035,.03),mat(0xfffdf4,{roughness:.55}));kus(pozv,kv(.86,.1,.04,.01),lesk(0x17a377),0,.23,0);napis(pozv,'POZVÁNKA',0,.06,.025,.76,{v:96,f:'#0b3a2c',pomer:4.4,sv:false});napis(pozv,'na prehliadku',0,-.1,.025,.66,{v:60,f:'#3a5560',pomer:6,sv:false});kus(pozv,kv(.4,.018,.006,.002),mat(0x9aa8b4),0,-.2,.02);A.add(pozv)}
const srd=srdce(0xe8435f,.62,.06);srd.position.set(.95+.0,2.3,-1.69);A.add(srd);
zA.g.position.set(-.45,0,.25);zA.g.scale.setScalar(1.14);zA.g.rotation.y=.22;A.add(zA.g);
// B: ambulancia, skúmavka a kefka
const B=izba({bg:['#0b2a30','#1f6660','#8fd0ba'],am:.34,si:1.9,hi:.5,R0:6,kon:0x9ff0d8}),kB=kam(),lB=lekarka({vl:0x2a1a14}),paB=clovek({tr:0xe8647a,no:0x2f4a7a,typ:'dlhe',vl:0x8a4a1c}),sku=new T.Group(),kefka=new T.Group();
podlaha(B,0x93b0a6);stena(B,0x2f8f88,-1.8);
{kus(B,kv(1.1,.8,.06,.04),mat(0xf4f1ea),-.75,2.55,-1.67);for(let i=0;i<6;i++){const a=i*PI/3;kus(B,gu(.13),mat(0xf2a3b4),-.75+.17*Math.cos(a),2.6+.17*Math.sin(a),-1.63,0,0,0,[1,1,.2])}kus(B,gu(.09),mat(0xffc23d),-.75,2.6,-1.6,0,0,0,[1,1,.3]);kus(B,kv(.04,.25,.02,.008),mat(0x3f9a54),-.75,2.27,-1.63);
 const k=new T.Group();kriz(k,0,0,0,.34);k.position.set(1.05,2.75,-1.65);B.add(k);
 kus(B,kv(1.0,1.5,.45,.05),mat(0xf6faf8),1.5,.75,-1.45);for(const y of[.45,1.05]){kus(B,kv(.9,.5,.02,.02),mat(0xdbeae4),1.5,y,-1.21);kus(B,ka(.018,.2),lesk(0x8d97a5),1.5,y+.14,-1.18,0,0,PI/2)}rastlina(B,1.5,-1.45,.0001);kus(B,va(.1,.1,.25,20),lesk(0x35c98e),1.28,1.63,-1.4);kus(B,va(.1,.1,.18,20),lesk(0xf4f1ea),1.65,1.6,-1.4);
 stol(B,1.5,.5,.9,.45,.7,0xe8ddc8);
 kus(B,va(.02,.02,.06,8),mat(0x444444),.3,.93,.55);kus(B,kv(.45,.04,.32,.015),lesk(0x2b3a48),.62,.92,.45);kus(B,kv(.3,.07,.14,.02),mat(0xf4f1ea),.15,.93,.5);
 const c=mat(0x7a5fc0,{roughness:.8}),n=mat(0x8d97a5);kus(B,kv(.62,.14,.62,.06),c,-.95,.5,.3);kus(B,kv(.14,.9,.6,.06),c,-1.28,1.0,.3);for(const x of[-1.18,-.72])for(const z of[.06,.54])kus(B,va(.028,.028,.45,8),n,x,.22,z);
 const gl=new T.MeshPhysicalMaterial({color:0xdff6ff,roughness:.05,transparent:true,opacity:.42,envMapIntensity:1.8,depthWrite:false});kus(sku,ka(.085,.34),gl,0,0,0).castShadow=false;kus(sku,va(.07,.07,.16,20),lesk(0xf7d8e0),0,-.12,0);kus(sku,va(.1,.1,.11,20),lesk(0x17a377),0,.28,0);
 kus(kefka,va(.022,.022,.46,12),lesk(0xf4f1ea),0,.13,0);kus(kefka,va(.014,.014,.14,8),lesk(0xc9d2dc),0,.42,0);for(let i=0;i<8;i++)kus(kefka,new T.TorusGeometry(.055-.003*i,.014,8,16),mat(0x2f8fd8),0,.42+i*.028,0,PI/2);B.add(sku,kefka)}
lB.g.position.set(.82,0,-.25);lB.g.scale.setScalar(1.17);lB.g.rotation.y=-.38;paB.g.position.set(-.95,-.12,.32);paB.g.scale.setScalar(1.08);paB.g.rotation.y=.85;paB.nohy.forEach(n=>n.rotation.x=-1.45);B.add(lB.g,paB.g);
// C: mikroskop a výrez okulára s bunkami
const POZ=[[0,0],[-.46,.1],[.45,.14],[-.2,.47],[.24,.5],[-.24,-.43],[.22,-.46],[-.62,-.3],[.64,-.28],[-.55,.5],[.62,.53],[0,-.8],[.02,.82]],FB=[0x7fd0e8,0x9fd98a,0xc6b0f0,0xf7b7c8,0x8fe0c8],
bunka=c=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:c,roughness:.45}),j=new T.MeshStandardMaterial({color:new T.Color(c).multiplyScalar(.45).getHex(),roughness:.5});kus(g,gu(.23),m,0,0,0,0,0,0,[1,.92,.4]).castShadow=false;kus(g,gu(.085,18),j,.03,.02,.09,0,0,0,[1,1,.55]).castShadow=false;return{g,m,j,c}},
C=izba({bg:['#10173a','#24406e','#4a7f98'],si:2.0,am:.42,hi:.65,R0:6,kon:0x9fb8ff}),kC=kam(),lab=lekarka({typ:'kratke',vl:0x1c1410,ok:true}),oko1=new T.Group(),BC=[],ramik=new T.Mesh(new T.TorusGeometry(.29,.035,10,40),sv(0xffd23e)),luce=[];
podlaha(C,0x3a5a74);stena(C,0x23406a,-1.9);
{for(const x of[-1.75,1.75]){for(const y of[1.2,2.1,3.0]){kus(C,kv(.7,.06,.3,.02),mat(0xd9e2ea),x,y,-1.65);for(let i=0;i<3;i++)kus(C,va(.07,.09,.24+.1*R(i+y*7),14),lesk([0x35c98e,0xf2a32c,0x7a6be0,0x3aa7e8][(i+Math.round(y))%4]),x-.2+i*.2,y+.17,-1.65)}}
 kus(oko1,va(1.18,1.18,.08,72),sv(0xe9fbff),0,0,-.07,PI/2);kus(oko1,new T.TorusGeometry(1.2,.11,14,90),lesk(0x1c2740),0,0,0);kus(oko1,new T.TorusGeometry(1.085,.02,8,90),sv(0x3df5b0),0,0,.04);
 POZ.forEach((p,i)=>{const b=bunka(FB[i%5]);b.g.position.set(p[0]*1.02,p[1],.02);b.g.scale.setScalar(.93+.14*R(i));oko1.add(b.g);BC.push(b)});ramik.position.set(BC[2].g.position.x,BC[2].g.position.y,.14);oko1.add(ramik);oko1.position.set(0,2.3,-.8);oko1.scale.setScalar(.94);C.add(oko1);
 stol(C,2.6,0,.62,.75,.75,0xe8eef2);
 const mk=new T.Group(),b=lesk(0xf4f6f8),t=lesk(0x27324a);kus(mk,kv(.7,.1,.5,.04),t,0,.05,0);kus(mk,kv(.14,.6,.16,.05),b,.22,.38,-.08,0,0,-.08);kus(mk,kv(.45,.05,.36,.02),t,0,.3,.04);kus(mk,kv(.18,.02,.1,.005),sv(0x9fe8ff),0,.335,.06);kus(mk,va(.09,.07,.34,20),b,.02,.62,.0,0,0,-.35);kus(mk,va(.04,.03,.12,14),t,-.05,.42,.02,0,0,-.35);kus(mk,va(.065,.065,.14,18),t,.1,.84,0,0,0,-.35);kus(mk,va(.08,.08,.08,18),lesk(0x35c98e),.33,.35,-.08,0,0,PI/2);mk.position.set(.38,.62,.75);mk.scale.setScalar(.95);C.add(mk);
 for(let i=0;i<3;i++){const x=.95+.2*i;kus(C,va(.055,.055,.26,14),new T.MeshPhysicalMaterial({color:0xdff6ff,transparent:true,opacity:.4,depthWrite:false}),x,.75,.85);kus(C,va(.045,.045,.12,14),lesk([0xf7b7c8,0x9fd98a,0x7fd0e8][i]),x,.69,.85)}
 for(let i=0;i<5;i++)luce.push(svit(C,0x9ff0ff,0,0,0,.16,.8))}
lab.g.position.set(-.82,0,.35);lab.g.scale.setScalar(.82);lab.g.rotation.y=.75;C.add(lab.g);
// D: miska s bunkami, jedna sa odoberie v bubline
const D=izba({bg:['#0a2230','#155a5a','#2f8f7a'],si:1.8,am:.42,hi:.7,R0:6,kon:0x6fffd0}),kD=kam(),BD=[],miska=new T.Group(),bub=new T.Group(),ziary=[];
podlaha(D,0x1f4a50);
{kus(miska,va(1.5,1.5,.1,72),mat(0xeafaf6,{roughness:.3}),0,0,-.1,PI/2);kus(miska,new T.TorusGeometry(1.52,.075,12,90),new T.MeshPhysicalMaterial({color:0xcfeef5,roughness:.05,transparent:true,opacity:.65,envMapIntensity:2}),0,0,0);
 [[0,0],...[...Array(6)].map((_,i)=>[.52*Math.cos(i*PI/3),.52*Math.sin(i*PI/3)]),...[...Array(12)].map((_,i)=>[1.08*Math.cos(i*PI/6+.26),1.08*Math.sin(i*PI/6+.26)])].forEach((p,i)=>{const b=bunka(FB[i%5]);b.g.position.set(p[0],p[1],.05);b.g.scale.setScalar(1.08);miska.add(b.g);BD.push(b);ziary.push(svit(miska,0x2fe890,p[0],p[1],.2,.8,0))});
 miska.position.set(-.12,1.75,0);miska.rotation.x=-.12;D.add(miska);
 kus(D,va(.95,1.15,.22,48),mat(0x2b4a55),-.12,.11,-.1);kus(D,va(.09,.11,.2,20),lesk(0xc9d2dc),-.12,.3,-.3);
 kus(bub,gu(.33,40),new T.MeshPhysicalMaterial({color:0xbfeaff,roughness:.02,transparent:true,opacity:.3,envMapIntensity:2.4,depthWrite:false})).castShadow=false;kus(bub,gu(.045,12),sv(0xffffff),-.14,.17,.25);D.add(bub)}
const fajka=(c=0x17a377)=>{const g=new T.Group();kus(g,va(.36,.36,.08,40),lesk(c),0,0,0,PI/2);kus(g,ka(.04,.14),sv(0xffffff),-.09,-.05,.08,0,0,.8);kus(g,ka(.04,.32),sv(0xffffff),.07,.02,.08,0,0,-.7);return g},
faj=fajka();D.add(faj);
// E: štyri ženy rôzneho veku
const E=svet({n:['#161a50','#6a4a86','#f0a070'],hm:0xb08088,si:2.2,R0:7}),kE=kam(),ZE=[
 [-1.2,.82,{tr:0xffc23d,typ:'dlhe',vl:0xd29a3c,no:0x3a4a78,sukna:true}],[-.42,.93,{tr:0x2fae8c,typ:'dlhe',vl:0x2a1a12,no:0x7a3f62,sukna:true,ko:0xc98a62}],[.42,.94,{tr:0x4a6fb8,typ:'dlhe',vl:0x9a5a2a,no:0x2b3550,ok:true}],[1.2,.86,{tr:0xc0587a,typ:'sedive',vl:0xe2e6ea,no:0x4a3f58,sukna:true,ok:true}]].map(([x,s,o],i)=>{const p=clovek(o);p.g.position.set(x,.06,i%2?.35:0);p.g.scale.setScalar(s);E.add(p.g);const h=srdce(0x2fd890,.55);E.add(h);return{p,h,x,s,i}});
chodnik(E,.4,3.4);for(const[x,z,s,i]of[[-2.9,-3.5,1.1,1],[2.9,-3.8,1.2,4],[.3,-6.5,1.15,2]])strom(E,x,z,s,i);lampa(E,-2.1,-1.4);lampa(E,2.1,-1.8,PI);for(let i=0;i<40;i++){const x=-3+6*R(i),z=-1.2-2*R(i+50);kus(E,gu(.05,8),mat([0xff6a8a,0xffd23e,0xffffff][i%3]),x,.12,z)}
// F: záver pri pláne mesta
const F=svet({n:['#0a1440','#2c4a7a','#c07a86'],hm:0x3a4a70,si:1.8,R0:7}),kF=kam(),dF=kapsula(),zF=clovek({tr:0x2fae8c,no:0x33415c,typ:'dlhe',vl:0x5a2e18}),spendliky=[],tel=new T.Group();
chodnik(F,.6,4.5);for(const[x,z,s,i]of[[-2.7,-3.5,1.15,1],[2.8,-4,1.3,4]])strom(F,x,z,s,i);lampa(F,-2,-1.3);lampa(F,2.1,-2,PI);
{const t=kan(768,512,q=>{q.fillStyle='#dcefd9';q.fillRect(0,0,768,512);q.fillStyle='#a9dcef';q.beginPath();q.moveTo(0,380);q.bezierCurveTo(200,300,420,520,768,390);q.lineTo(768,440);q.bezierCurveTo(420,570,200,350,0,430);q.fill();q.fillStyle='#b9dca8';for(let i=0;i<7;i++)q.fillRect(40+i*105,40+(i%3)*110,70,60);q.strokeStyle='#fff';q.lineWidth=22;for(const y of[130,250]){q.beginPath();q.moveTo(0,y);q.lineTo(768,y+40);q.stroke()}for(const x of[150,390,620]){q.beginPath();q.moveTo(x,0);q.lineTo(x-60,512);q.stroke()}});
 kus(F,kv(2.7,1.9,.12,.07),mat(0x1f6d53),0,2.05,-.9);kus(F,new T.PlaneGeometry(2.52,1.72),new T.MeshBasicMaterial({map:t,color:0xd8e0dc,toneMapped:false}),0,2.05,-.835);for(const x of[-1.1,1.1])kus(F,va(.05,.05,1.2,12),mat(0x27324a),x,.6,-.95);
 [[-.8,2.4],[.05,1.95],[.8,2.45],[.55,1.55]].forEach(([x,y])=>{const g=new T.Group();kus(g,new T.ConeGeometry(.12,.28,20),lesk(0x17a377),0,.14,0,PI);kus(g,gu(.17,22),lesk(0x17a377),0,.34,0);for(const[a,b]of[[.18,.06],[.06,.18]])kus(g,kv(a,b,.04,.015),sv(0xffffff),0,.34,.16);g.position.set(x,y,-.78);F.add(g);spendliky.push({g,y})});
 kus(tel,kv(.26,.46,.04,.04),lesk(0x1c2430));kus(tel,new T.PlaneGeometry(.21,.38),sv(0x9ff0c8),0,0,.022);F.add(tel)}
zF.g.position.set(-.82,.06,.5);zF.g.scale.setScalar(.92);zF.g.rotation.y=.35;dF.g.position.set(.74,.06,.6);dF.g.scale.setScalar(.9);dF.g.rotation.y=-.25;F.add(zF.g,dF.g);
const stred=(s,y,v,f='#fff',a=1)=>{if(a<=0)return;const q=document.createElement('canvas').getContext('2d');q.font=`700 ${v}px SG`;riadok(s,540-q.measureText(s).width/2,y,v,f,700,a)};
film('doplatky',[
{kres:(t,d)=>{zA.z(t<1.9?.2:1,t,0);zA.h.rotation.set(.1-.14*os(t,1.8,2.4),.05+.3*os(t,1.8,2.4)*(1-os(t,3,3.4)),.05*Math.sin(t*1.7));poza(zA,[.7,-.02,.95+.05*Math.sin(t*2)],[.7,-.02,.95+.05*Math.sin(t*2)]);const a=ruk(zA,0),b=ruk(zA,1);pozv.position.set((a.x+b.x)/2,(a.y+b.y)/2+.06,(a.z+b.z)/2+.12);pozv.rotation.set(-.15,.22,.025*Math.sin(t*2.2));
 const k=pruz(t,1.2,.5);srd.scale.setScalar(.62*k*(1+.1*Math.max(0,Math.sin(t*6)))+.001);
 const u=t/d;pohlad(kA,[mix(-.5,.4,u),2.5,mix(10.8,10.0,u)],[0,1.6,0],-150);return[A,kA]},text:t=>{titul(t+1,['Tejto rakovine','sa dá predísť'],440,104)}},
{veta:1,kres:(t,d)=>{const k=os(t,.15,.9);lB.z(1,t,0);lB.h.rotation.set(.06,-.15,.04*Math.sin(t*2.2));poza(lB,[mix(.4,1.0,k),.55,mix(.4,1.0,k)],[mix(.4,1.0,os(t,.9,1.6)),.35,mix(.4,1.0,os(t,.9,1.6))]);const a=ruk(lB,0),b=ruk(lB,1);sku.position.set(a.x,a.y+.1,a.z+.09);sku.rotation.z=.12*Math.sin(t*2.6);kefka.position.set(b.x,b.y-.05,b.z+.09);kefka.rotation.z=-.15+.08*Math.sin(t*3.1);
 paB.z(.6,t,1);paB.h.rotation.set(.04*Math.sin(t*3)*os(t,1.5,2),.15,.04*Math.sin(t*1.6));poza(paB,[.45,.05,.9],[.45,.05,.9]);
 const u=t/d;pohlad(kB,[mix(.5,-.3,u),2.7,mix(11.2,10.5,u)],[0,1.5,0],-170);return[B,kB]},text:t=>titul(t,['pár buniek','z krčka maternice'],440,96)},
{veta:2,kres:(t,d)=>{const zm=os(t,2.3,3.1);BC.forEach((b,i)=>{const p=POZ[i];b.g.position.set(p[0]*1.02+.025*Math.sin(t*1.7+i),p[1]+.025*Math.cos(t*1.4+i*2),.02+(i===2?.05*zm:0));b.g.rotation.z=.2*Math.sin(t+i)});const b=BC[2];b.m.color.set(b.c).lerp(new T.Color(0xf07a1e),zm);b.j.color.set(new T.Color(b.c).multiplyScalar(.45)).lerp(new T.Color(0x7a2a5a),zm);b.g.scale.setScalar(1+.18*zm+.04*zm*Math.sin(t*7));
 ramik.position.set(b.g.position.x,b.g.position.y,.16);ramik.visible=t>2.8;ramik.scale.setScalar(pruz(t,2.8,.4)*(1+.07*Math.sin(t*6))+.001);
 lab.z(t<3?.6:.2,t,0);lab.h.rotation.set(-.12*os(t,2.6,3.1),.1,.04*Math.sin(t*2));poza(lab,[.8,.15,.7+.1*Math.sin(t*4)],[.5,.2,.5]);
 luce.forEach((e,i)=>{const u=(t*.6+i/5)%1;e.position.set(mix(.45,.05,u),mix(1.48,1.35,u),mix(.75,-.7,u));e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;pohlad(kC,[mix(-.4,.4,u),2.9,mix(11.2,10.4,u)],[0,1.85,0],-130);return[C,kC]},text:t=>{titul(t,['v laboratóriu','hľadajú zmeny'],440,100);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const k=os(t,.55,1.7),z=os(t,1.45,2.0);BD.forEach((b,i)=>{if(i){b.m.color.set(b.c).lerp(new T.Color(0x35d890),z);b.j.color.set(new T.Color(b.c).multiplyScalar(.45)).lerp(new T.Color(0x0f6a48),z);b.g.rotation.z=.25*Math.sin(t*1.5+i);b.g.scale.setScalar(1.08*(1+.06*z*Math.max(0,Math.sin(t*6-i*.4))));ziary[i].material.opacity=.26*z}});
 const b=BD[0];b.m.color.set(0xf07a1e);b.j.color.set(0x7a2a5a);miska.updateMatrixWorld(true);const s=miska.localToWorld(new T.Vector3(0,0,.12)),p=new T.Vector3(mix(s.x,1.12,k),mix(s.y,3.3,k)+.05*Math.sin(t*3)*k,mix(s.z,.9,k));bub.position.copy(p);bub.visible=t>.15;bub.scale.setScalar(pruz(t,.15,.4)*mix(1,.82,k)+.001);b.g.position.copy(miska.worldToLocal(p.clone()));b.g.scale.setScalar(mix(1.08,.8,k));
 faj.position.set(1.12,.62,.9);faj.scale.setScalar(pruz(t,1.7,.4)+.001);faj.visible=t>1.7;
 const u=t/d;pohlad(kD,[mix(.35,-.35,u),2.2,mix(11.4,10.8,u)],[0,1.95,0],-100);return[D,kD]},text:t=>{titul(t,['nájdené včas'],440,110);riadok('dá sa odstrániť',64,560,96,'#3df5b0',700,os(t,.8,1.05))}},
{veta:4,kres:(t,d)=>{ZE.forEach(({p,h,x,s,i})=>{const z=.5+i*.28,r=os(t,z,z+.35);p.z(mix(.3,1,r),t,i);p.h.rotation.set(-.05*r,0,.06*Math.sin(t*2.4+i*1.4));p.g.position.y=.06+.09*r*Math.abs(Math.sin((t-z)*6))*Math.max(0,1-(t-z)*.8);const m=i===1||i===2;poza(p,[.15,.18+(i===0?1.5*os(t,2.6,3):0),.2],[.15,.18+(i===3?1.5*os(t,2.9,3.3):0),.2+(m?.2*Math.sin(t*3):0)]);
  h.position.set(x,2.12*s+.3+.05*Math.sin(t*4+i),i%2?.35:0);h.visible=t>1.9+i*.15;h.scale.setScalar(.55*pruz(t,1.9+i*.15,.4)*(1+.08*Math.max(0,Math.sin(t*6-i)))+.001)});
 const u=t/d;pohlad(kE,[mix(-.55,.55,u),2.5,mix(10.8,10.1,u)],[0,1.4,0],-120);return[E,kE]},text:t=>{stred('od 23 rokov',500,132,'#ffd23e',os(t,.35,.6));stred('hradí poisťovňa',610,76,'#fff',os(t,2.3,2.55));zdroj(Z)}},
{veta:5,kres:(t,d)=>{dF.z(t);const s=1-.6*os(t,2.6,3.6);dF.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*s;poza(dF,[.3,.5],[.2,2.85+.22*Math.sin(t*8),.1]);
 zF.z(1,t,1);zF.h.rotation.set(-.04,.2*Math.sin(t*1.3),.05*Math.sin(t*2));poza(zF,[.3,.25,.3],[.75,.1,.9]);const h=ruk(zF,1);tel.position.set(h.x+.03,h.y+.14,h.z+.08);tel.rotation.set(-.2,.3,.05*Math.sin(t*3));
 spendliky.forEach((e,i)=>{const z=.3+i*.45;e.g.visible=t>z;e.g.scale.setScalar(pruz(t,z,.4)+.001);e.g.position.y=e.y+.07*Math.abs(Math.sin(t*4+i*1.3))});
 const u=t/d;pohlad(kF,[mix(-.6,.6,u),2.5,mix(10.8,10.2,u)],[0,1.4,0],-100);return[F,kF]},text:t=>{titul(t,['Lekára nájdeš','vo svojom okolí'],440,96);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
