import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,dom,strom,smrek,lampa,plot,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekarka,kriz,skatulka}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 576/2004 Z. z., § 9',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.55}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
otaznik=(g,x,y,z,s)=>{const o=new T.Group();plocha(o,.6,.75,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=22;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,{svieti:true});o.userData={x,y,s};o.position.set(x,y,z);g.add(o);return o},
/** Fajka v krúžku. */
fajka=()=>{const g=new T.Group();plocha(g,.6,.6,240,240,q=>{q.fillStyle='#17a377';q.beginPath();q.arc(120,120,108,0,7);q.fill();q.lineWidth=12;q.strokeStyle='#fff';q.stroke();q.lineWidth=30;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(66,124);q.lineTo(106,164);q.lineTo(178,82);q.stroke()},0,0,0,{svieti:true});return g},
/** Sediaca postava: stehná dopredu, lýtka dole. Sedadlo je .58*s nad zemou. */
seda=(p,c)=>{p.nohy.forEach(n=>n.visible=false);const m=mat(c,{roughness:.9});for(const x of[-.115,.115]){kus(p.g,ka(.095,.3),m,x,.64,.18,PI/2);kus(p.g,gu(.1),m,x,.64,.36);kus(p.g,ka(.085,.42),m,x,.35,.37);kus(p.g,kv(.17,.11,.3,.055),lesk(0xf3f0ea),x,.07,.42)}return p},
pacient=()=>clovek({tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b}),
posPostel=(s,x,y,z,w=2.4)=>{const k=lesk(0xc9d2dc),bi=mat(0xf6f8fa,{roughness:.85}),de=mat(0x6fb0d8,{roughness:.9});kus(s,kv(w,.13,1.05,.04),k,x,y-.25,z);kus(s,kv(w-.05,.22,1,.09),bi,x,y-.1,z);for(const a of[-1,1])for(const b of[-.45,.45])kus(s,va(.045,.045,y-.3,10),k,x+a*(w/2-.1),(y-.3)/2,z+b);for(const a of[-1,1])kus(s,kv(.09,a<0?1:.7,1.1,.04),mat(0xd9a867),x+a*(w/2+.04),y-.25+(a<0?.3:.15),z);kus(s,kv(.5,.18,.8,.09),bi,x-w/2+.38,y+.08,z);kus(s,kv(.6,.1,1.04,.05),de,x+w/2-.4,y+.02,z)},
stojan=(s,x,z)=>{const k=lesk(0xc9d2dc);kus(s,va(.025,.025,2.3,10),k,x,1.15,z);kus(s,va(.25,.28,.06,24),k,x,.03,z);kus(s,kv(.4,.035,.035,.01),k,x,2.3,z);kus(s,kv(.2,.34,.08,.07),new T.MeshPhysicalMaterial({color:0xbfe8f5,transparent:true,opacity:.55,roughness:.1}),x+.14,2.04,z)},
taska2=()=>{const g=new T.Group(),m=mat(0x2a9d8a,{roughness:.8}),d=mat(0x17594e);kus(g,kv(.82,.38,.42,.13),m,0,.19,0);kus(g,kv(.6,.04,.3,.015),mat(0x0d3a33),0,.37,0);for(const x of[-.2,.2])kus(g,new T.TorusGeometry(.14,.025,10,22,PI),d,x,.37,.17);kus(g,kv(.5,.16,.02,.008),d,0,.15,.215);return g},
kalendar=(w,h,pw,ph)=>{const k=document.createElement('canvas');k.width=pw;k.height=ph;const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false,color:0xe8e8e8}));return{m,t,q:k.getContext('2d')}};
// A: izba ráno, pacient sedí na posteli a balí tašku
const A=izba({bg:['#2a3a6a','#8ab0d0','#ffd8a0'],si:2.2,am:.34,hi:.55,R0:6,sl:[-6,6,7],kon:0x8fc8ff}),kA=kam(),pA=seda(pacient(),0x2b3550),tA=taska2(),tri=new T.Group(),slnko=[];
podlaha(A,0x8fa8ac);stena(A,0x6aa8ac,-2);
{const g=new T.Group();kus(g,kv(1.45,1.5,.08,.03),mat(0xfaf4e8));plocha(g,1.3,1.35,520,540,q=>{const a=q.createLinearGradient(0,0,0,540);a.addColorStop(0,'#6ab4f0');a.addColorStop(.7,'#ffd8a0');a.addColorStop(1,'#ffb060');q.fillStyle=a;q.fillRect(0,0,520,540);q.fillStyle='#fff2b0';q.beginPath();q.arc(330,330,70,0,7);q.fill();for(const[c,x,y,r]of[['#4f9b55',90,620,230],['#3f8a4a',430,640,220]]){q.fillStyle=c;q.beginPath();q.arc(x,y,r,0,7);q.fill()}},0,0,.045,{svieti:true});kus(g,kv(.05,1.36,.03,.01),mat(0xfaf4e8),0,0,.07);kus(g,kv(1.32,.05,.03,.01),mat(0xfaf4e8),0,0,.07);kus(g,kv(1.6,.08,.24,.02),mat(0xe9dfcb),0,-.79,.09);g.position.set(-.95,2.3,-1.86);A.add(g);svit(A,0xffe0a0,-.95,2.2,-1.5,3,.3)}
{const g=new T.Group();kus(g,kv(1.02,1.16,.05,.02),mat(0x27324a));plocha(g,.94,1.08,470,540,q=>{q.fillStyle='#fffdf6';q.fillRect(0,0,470,540);q.fillStyle='#c8102e';q.fillRect(0,0,470,130);q.fillStyle='#fff';q.font='700 80px SG';q.textAlign='center';q.fillText('ZAJTRA',235,94);q.fillStyle='#14305c';q.font='700 90px SG';q.fillText('domov',235,270);q.strokeStyle='#17a377';q.lineWidth=28;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(135,380);q.lineTo(235,310);q.lineTo(335,380);q.moveTo(165,370);q.lineTo(165,480);q.lineTo(305,480);q.lineTo(305,370);q.stroke()},0,0,.035);g.position.set(.92,2.42,-1.86);A.add(g);A.userData2=g}
posPostel(A,0,.74,-.45,2.7);stojan(A,1.65,-1.2);
kus(A,kv(.5,.8,.45,.04),mat(0xf2f6f8),-1.72,.4,-1.2);kus(A,va(.09,.07,.26,18),lesk(0x6fc3ff),-1.72,.93,-1.15);for(let i=0;i<6;i++){kus(A,gu(.07,10),mat([0xff4d6d,0xffc53d][i%2]),-1.72+.1*Math.cos(i*1.05),1.2+.07*Math.sin(i*2),-1.15+.08*Math.sin(i*1.05));kus(A,va(.01,.01,.22,6),mat(0x3f8f4e),-1.72+.04*Math.cos(i),1.1,-1.15)}
pA.g.position.set(-.5,.02,-.12);pA.g.scale.setScalar(1.18);pA.g.rotation.y=.28;tA.position.set(.66,.75,-.2);tA.rotation.y=-.2;A.add(pA.g,tA,tri);
{const g=tri;kus(g,kv(.44,.09,.32,.03),mat(0x7a5ac8,{roughness:.95}));kus(g,kv(.45,.03,.1,.01),mat(0xfffdf4),0,.04,.1)}
const zlozene=new T.Group();A.add(zlozene);[0xffc23d,0x6fc3ff].forEach((c,i)=>kus(zlozene,kv(.34,.07,.26,.025),mat(c,{roughness:.95}),.22,.8+i*.075,.02,0,.2*i,0));
for(let i=0;i<12;i++)slnko.push(svit(A,0xfff1c4,0,0,0,.1,.7));
// B: lekárka ukazuje obrázky na tabuli
const B=izba({bg:['#122a44','#3a6a80','#b8d8d8'],si:2.1,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x9fc8ff}),kB=kam(),lB=lekarka({ok:true}),pB=seda(pacient(),0x2b3550),pal=new T.Group(),tab=kalendar(2.5,1.05,1000,420);
podlaha(B,0x9fb4b0);stena(B,0x3a7a8a,-1.8);
kus(B,kv(2.64,1.19,.08,.04),lesk(0xc9d2dc),.05,2.93,-1.2);tab.m.position.set(.05,2.93,-1.155);B.add(tab.m);
for(const x of[-1.1,1.2])kus(B,va(.035,.035,2.2,10),lesk(0x8d97a5),x,1.1,-1.25);
{const d=mat(0xd9a867),x=.95;kus(B,kv(.72,.09,.7,.03),d,x,.62,.05,0,-.5);kus(B,kv(.72,.95,.08,.04),d,x+.17,1.1,-.26,0,-.5);for(const a of[-.27,.27])for(const b of[-.27,.27])kus(B,va(.035,.035,.6,8),d,x+a,.3,.05+b)}
lB.g.position.set(-1.05,0,.05);lB.g.scale.setScalar(1.1);lB.g.rotation.y=.55;pB.g.position.set(.92,.04,.12);pB.g.scale.setScalar(1.05);pB.g.rotation.y=-.6;B.add(lB.g,pB.g,pal);
kus(pal,va(.016,.016,1,8),lesk(0x8a5a34),0,0,0);kus(pal,gu(.038),sv(0xffd23e),0,.5,0);
kus(B,va(.2,.15,.4,24),mat(0xc8643a),-1.85,.2,-.9);for(let i=0;i<9;i++)kus(B,gu(.14,12),mat([0x3f8a48,0x67b04c][i%2]),-1.85+.16*Math.cos(i*2.4),.55+.07*i,-.9+.12*Math.sin(i*2.4),0,0,i,[.55,1.5,.4]);
const kresliTab=(k)=>{const q=tab.q;q.fillStyle='#fffdf6';q.fillRect(0,0,1000,420);const n=['čaj','chôdza','tabletka'];for(let i=0;i<3;i++){const x=25+i*325,on=Math.round(k)===i;q.fillStyle=on?'#ffe9a0':'#e6f3ee';q.beginPath();q.roundRect(x,22,300,376,34);q.fill();q.strokeStyle=on?'#e89a10':'#9fc8b8';q.lineWidth=on?14:6;q.stroke();q.save();q.translate(x+150,170);q.lineCap=q.lineJoin='round';
  if(i===0){q.fillStyle='#2f7fd6';q.beginPath();q.roundRect(-70,-20,130,110,[8,8,50,50]);q.fill();q.strokeStyle='#2f7fd6';q.lineWidth=18;q.beginPath();q.arc(68,24,34,-1.4,1.4);q.stroke();q.strokeStyle='#8fa8c0';q.lineWidth=12;for(const a of[-40,0,40]){q.beginPath();q.moveTo(a,-40);q.quadraticCurveTo(a+22,-65,a,-85);q.quadraticCurveTo(a-20,-105,a,-118);q.stroke()}}
  if(i===1){q.fillStyle=q.strokeStyle='#17a377';q.beginPath();q.arc(10,-90,30,0,7);q.fill();q.lineWidth=28;for(const l of[[[0,-45],[-12,30]],[[-12,30],[-55,100]],[[-12,30],[35,55],[40,100]],[[-4,-35],[-55,5]],[[-4,-35],[50,0]]]){q.beginPath();l.forEach(([a,b],j)=>j?q.lineTo(a,b):q.moveTo(a,b));q.stroke()}}
  if(i===2){q.rotate(-.7);q.fillStyle='#e8503a';q.beginPath();q.roundRect(-110,-48,110,96,[48,0,0,48]);q.fill();q.fillStyle='#ffd23e';q.beginPath();q.roundRect(0,-48,110,96,[0,48,48,0]);q.fill()}
  q.restore();q.fillStyle='#10262a';q.font='700 58px SG';q.textAlign='center';q.fillText(n[i],x+150,362)}tab.t.needsUpdate=true};
// C: predpis a kalendár s 28 políčkami
const C=izba({bg:['#241a40','#5a4a80','#d8a0a0'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kC=kam(),lC=lekarka({ok:true}),pC=pacient(),rec=new T.Group(),kal=kalendar(2.2,1.34,880,536),isk=[];
podlaha(C,0x8a6a80);stena(C,0x4a3a70,-1.8);
kus(C,kv(2.34,1.48,.08,.04),mat(0x27324a),0,2.93,-1.2);kal.m.position.set(0,2.93,-1.155);C.add(kal.m);
{const d=mat(0xd9a867,{roughness:.6});kus(C,kv(1.1,.09,.7,.03),d,0,.82,.05);for(const x of[-.45,.45])kus(C,va(.045,.045,.8,10),mat(0x8a5f3a),x,.4,.05);[[0x3aa7e8,-.3],[0x35c98e,.05],[0xffc23d,.36]].forEach(([c,x])=>{const b=skatulka(c,.3);b.position.set(x,.865,.18);C.add(b)})}
lC.g.position.set(-.98,0,.05);lC.g.scale.setScalar(1.0);lC.g.rotation.y=.55;pC.g.position.set(.98,0,.05);pC.g.scale.setScalar(1.0);pC.g.rotation.y=-.55;C.add(lC.g,pC.g,rec);
plocha(rec,.44,.56,330,420,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,330,420);q.fillStyle='#17a377';q.fillRect(0,0,330,86);q.fillStyle='#fff';q.font='700 56px SG';q.textAlign='center';q.fillText('PREDPIS',165,63);q.fillStyle='#8b98a6';for(let i=0;i<5;i++)q.fillRect(36,136+i*48,i%2?200:258,16)});
for(let i=0;i<10;i++)isk.push(svit(C,0x3df5b0,0,0,-.9,.18,.9));
const kresliKal=n=>{const q=kal.q;q.fillStyle='#fffdf6';q.fillRect(0,0,880,536);for(let i=0;i<28;i++){const x=20+(i%7)*121,y=20+Math.floor(i/7)*125,on=i<n;q.fillStyle=on?['#17a377','#2f7fd6','#d98a14','#c8307a'][Math.floor(i/7)]:'#e4e9ee';q.beginPath();q.roundRect(x,y,110,112,18);q.fill();q.fillStyle=on?'#fff':'#5a6a7a';q.font='700 58px SG';q.textAlign='center';q.textBaseline='middle';q.fillText(i+1,x+55,y+59)}kal.t.needsUpdate=true};
// D1: ruka píše správu, pohľad zhora na stôl
const D=izba({bg:['#3a2416','#8a5a34','#c8935a'],si:2.2,am:.34,hi:.6,R0:5,sl:[-4,6,8],kon:0x9ff0d8}),kD=kam(),list=kalendar(2.3,2.5,920,1000),pero=new T.Group();
kus(D,kv(12,12,.2,.02),mat(0xa8713f,{roughness:.6}),0,1.6,-.2);for(let i=-7;i<8;i++)kus(D,kv(.012,12,.004,.001),mat(0x8a5a34),i*.62,1.6,-.096);
kus(D,kv(2.46,2.7,.05,.06),mat(0x27324a),0,1.55,-.07);list.m.position.set(0,1.52,.0);D.add(list.m);kus(D,kv(.8,.2,.07,.04),lesk(0xc9d2dc),0,2.86,.02);
{const g=new T.Group();kus(g,va(.3,.27,.3,32),lesk(0xf2645a),0,0,0,PI/2);kus(g,va(.24,.24,.02,32),mat(0x5a3018),0,0,.16,PI/2);kus(g,new T.TorusGeometry(.13,.04,10,22),lesk(0xf2645a),-.33,0,0);g.position.set(-1.42,3.05,.05);D.add(g)}
{const m=mat(0x24313a);kus(D,new T.TorusGeometry(.34,.035,10,40),m,1.4,3.1,-.02);kus(D,va(.13,.13,.07,28),lesk(0xc9d2dc),1.15,2.82,0,PI/2);kus(D,va(.035,.035,.5,10),m,-1.6,.95,0,0,0,.25);kus(D,kv(.14,.6,.08,.03),lesk(0x3aa7e8),-1.45,1.6,-.02,0,0,.2)}
{const k=mat(0xf0b98f,{roughness:.55}),r=mat(0xf7fbfb,{roughness:.9});kus(pero,va(.045,.045,.95,14),lesk(0x2f7fd6),.25,.42,.14,0,0,-.54);kus(pero,new T.ConeGeometry(.045,.13,14),mat(0x14181f),-.02,-.02,.14,0,0,PI-.54);
 kus(pero,gu(.2,24),k,.5,.27,.12,0,0,0,[1.15,.95,.75]);kus(pero,ka(.065,.26),k,.27,.33,.22,0,0,.95);kus(pero,ka(.07,.24),k,.3,.17,.14,0,0,1.25);for(let i=0;i<3;i++)kus(pero,ka(.062,.18),k,.42-.01*i,.1-i*.085,.02-i*.02,0,0,1.15);
 kus(pero,va(.17,.19,.34,22),k,.72,.05,.1,0,0,.75);kus(pero,va(.23,.3,1.9,24),r,1.45,-.63,.1,0,0,.82);kus(pero,new T.TorusGeometry(.215,.045,10,28),lesk(0x17a377),.83,-.05,.1,PI/2,0,.82)}
D.add(pero);
const kresliList=k=>{const q=list.q;q.fillStyle='#fffdf4';q.fillRect(0,0,920,1000);q.fillStyle='#14584c';q.textAlign='center';q.font='700 112px SG';q.fillText('PREPÚŠŤACIA',460,190);q.fillText('SPRÁVA',460,310);q.fillStyle='#17a377';q.fillRect(80,360,760,10);q.fillStyle='#4a5a6a';for(let i=0;i<5;i++){const u=clamp(k*5-i);if(u>0)q.fillRect(80,450+i*92,(i===4?420:740)*u,26)}list.t.needsUpdate=true};
// D2: správa letí mestom k všeobecnému lekárovi
const E=svet({sl:[-6,8,8],si:2.3,n:['#0e1850','#4a3a80','#f08a70'],hm:0x7a5a90}),kE=kam(),lE=lekarka({typ:'kratke',vl:0x8a8a92,ok:true}),obal=new T.Group(),stopa=[],prijem=[];
chodnik(E,1.2,3);trava(E,500,-7,7,-8,-1);
{const g=new T.Group();kus(g,kv(2,2.5,1.1,.05),mat(0xe8f2ee,{roughness:.95}),0,1.25,0);kus(g,kv(2.15,.16,1.25,.04),mat(0x2f6fb8),0,2.55,0);for(let j=0;j<3;j++)for(let i=0;i<4;i++)kus(g,kv(.28,.38,.02,.008),sv(0xffd98a),-.66+i*.44,.5+j*.62,.56);napis(g,'NEMOCNICA',0,2.3,.57,1.7,{v:80,f:'#fff',bg:'#2f6fb8',pomer:6});g.position.set(-1.7,0,-2.2);g.rotation.y=.25;E.add(g)}
{const g=new T.Group();kus(g,kv(2.4,1.95,1,.05),mat(0xf6e6c4,{roughness:.95}),0,.975,0);kus(g,kv(2.55,.16,1.15,.04),mat(0x14584c),0,2.0,0);napis(g,'VŠEOBECNÝ LEKÁR',0,2.36,.6,2.25,{v:66,f:'#fff',bg:'#17a377',pomer:6});kus(g,kv(.82,1.45,.05,.02),sv(0xffe2a0),.45,.73,.5);for(const y of[1.0])kus(g,kv(.66,.56,.04,.01),sv(0xffd98a),-.66,y,.5);kriz(g,0,2.95,.3,.36);g.position.set(.9,0,-.5);g.rotation.y=-.12;E.add(g)}
dom(E,-4.6,-6,.3,0xf2b46a,0xb0432f,.6);dom(E,-.6,-6.5,0,0x9fd0c0,0x3a5a78,.62);dom(E,3.6,-6,-.3,0xf2a0a0,0x8a3b2d,.6);strom(E,-3.4,-3,1,1);strom(E,3.3,-2.6,1,2);smrek(E,.1,-3.4,.8);lampa(E,-1.2,.0);E.children.at(-1).scale.setScalar(.6);
lE.g.position.set(1.32,0,.55);lE.g.scale.setScalar(.92);lE.g.rotation.y=-.45;E.add(lE.g,obal);
kus(obal,kv(.66,.44,.06,.02),mat(0xfffdf4,{emissive:0x666655}));for(const s of[-1,1])kus(obal,kv(.4,.02,.01,.004),mat(0x17a377),s*.16,.07,.036,0,0,-s*.55);kriz(obal,0,-.08,.04,.1);const ziO=svit(obal,0xffe9a0,0,0,-.05,1.6,.6);
for(let i=0;i<22;i++)stopa.push(svit(E,[0xffd23e,0xfff1c4][i%2],0,0,0,.22,.9));for(let i=0;i<10;i++)prijem.push(svit(E,0x3df5b0,0,0,0,.18,.9));
const draha=new T.CubicBezierCurve3(V3(-1.75,1.9,-1.2),V3(-1.5,4.0,-.5),V3(.6,3.6,.6),V3(1.0,1.2,1.0));
// E: papier alebo obrazovka
const F=izba({bg:['#22103c','#5a2a70','#e07a90'],si:2.2,am:.34,hi:.6,R0:6,sl:[-6,7,7],kon:0x6fd0ff}),kF=kam(),pF=pacient(),papier=new T.Group(),tablet=new T.Group(),fF=fajka();
podlaha(F,0x6a3a6a);stena(F,0x3a1a5a,-2);kus(F,va(1.7,1.7,.03,56),mat(0x8a4a8a),0,.012,.1);
for(let i=-6;i<7;i++)kus(F,kv(.07,7,.02,.008),mat(0x4a2a6e),i*.5,3.5,-1.89);
[[-1.15,2.55,0xffc23d],[1.15,2.75,0x3aa7e8],[0,2.95,0x35c98e]].forEach(([x,y,c])=>{kus(F,kv(.8,.62,.06,.02),mat(0xfaf4e8),x,y,-1.84);kus(F,kv(.66,.48,.02,.008),mat(c),x,y,-1.8);kus(F,gu(.09),sv(0xfff0b0),x+.16,y+.09,-1.78,0,0,0,[1,1,.2]);kus(F,new T.ConeGeometry(.2,.26,3),mat(0x2d6e4a),x-.08,y-.09,-1.77,0,0,0,[1.3,1,.1])});
for(const x of[-1.95,1.95]){kus(F,va(.2,.15,.4,24),mat(0xc8643a),x*.95,.2,-1.3);for(let i=0;i<10;i++)kus(F,gu(.15,12),mat([0x3f8a48,0x67b04c][i%2]),x*.95+.16*Math.cos(i*2.4),.55+.09*i,-1.3+.12*Math.sin(i*2.4),0,0,i,[.55,1.5,.4])}
for(const x of[-1.12,1.12]){kus(F,va(.012,.012,1.6,6),mat(0x1a1030),x,4.3,.1);kus(F,new T.ConeGeometry(.3,.28,28,1,true),lesk(0xff7a9a),x,3.4,.1);kus(F,gu(.1),sv(0xfff0c4),x,3.3,.1);svit(F,0xffd0a0,x,3.25,.2,1.6,.35)}
for(const x of[-1.12,1.12]){kus(F,va(.34,.42,.95,32),mat(0xf7faf6,{roughness:.4}),x,.48,.2);kus(F,va(.44,.44,.08,32),lesk(x<0?0xffc23d:0x3aa7e8),x,.98,.2)}
plocha(papier,.62,.8,370,480,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,370,480);q.fillStyle='#14584c';q.font='700 70px SG';q.textAlign='center';q.fillText('SPRÁVA',185,86);q.fillStyle='#8b98a6';for(let i=0;i<7;i++)q.fillRect(40,136+i*44,i%3===2?190:290,16)});
kus(tablet,kv(.72,.96,.07,.05),lesk(0x1c2230),0,0,-.04);plocha(tablet,.62,.82,370,490,q=>{q.fillStyle='#dff4ff';q.fillRect(0,0,370,490);q.fillStyle='#2f7fd6';q.fillRect(0,0,370,120);q.fillStyle='#fff';q.font='700 70px SG';q.textAlign='center';q.fillText('SPRÁVA',185,86);q.fillStyle='#8ab0d0';for(let i=0;i<7;i++)q.fillRect(40,160+i*40,i%3===2?190:290,15)},0,0,.001,{svieti:true});
pF.g.position.set(0,0,-.05);pF.g.scale.setScalar(1.24);F.add(pF.g,papier,tablet,fF);
const blesk=[...Array(12)].map(()=>svit(F,0x6fe8ff,0,0,0,.16,.9));
// F: pri dverách nemocnice sa pýta sestry
const G=svet({sl:[-6,8,8],si:2.5,n:['#3a5aa0','#9ab0d8','#ffd0a0'],hm:0xd8b8a0}),kG=kam(),pG=pacient(),ses=lekarka({tr:0x8fd0e0,no:0x2f7a8a,vl:0x2a1a12}),tG=taska2(),QQ=[],FF=[];
chodnik(G,.6,4.5);trava(G,300,-7,7,-7,-2.5);
kus(G,kv(5.6,3.6,.8,.05),mat(0xf2ead8,{roughness:.95}),0,1.8,-2.2);kus(G,kv(5.8,.2,.95,.04),mat(0x2f6fb8),0,3.65,-2.2);napis(G,'NEMOCNICA',0,3.4,-1.77,2.2,{v:80,f:'#fff',bg:'#2f6fb8',pomer:5});
kus(G,kv(1.7,2.45,.08,.03),mat(0x9aa8b8),0,1.22,-1.8);for(const x of[-.4,.4]){kus(G,kv(.72,2.25,.04,.01),sv(0xcdeeff),x,1.18,-1.74);kus(G,kv(.04,.6,.05,.015),lesk(0x27324a),x*.25,1.15,-1.7)}
for(const x of[-1.75,1.75]){okno(G,x,1.5,-1.76,0,.95);kus(G,va(.22,.17,.45,20),mat(0xc8643a),x*.72,.22,-1.4);kus(G,gu(.3,14),mat(0x4f9b45),x*.72,.68,-1.4)}
{const m=mat(0xffffff);kus(ses.h,kv(.36,.13,.3,.05),m,0,.34,.02,-.25);kus(ses.h,kv(.1,.03,.02,.008),lesk(0x17a377),0,.35,.18,-.25);kus(ses.h,kv(.03,.1,.02,.008),lesk(0x17a377),0,.35,.18,-.25)}
pG.g.position.set(-.75,.06,.55);pG.g.scale.setScalar(1.18);pG.g.rotation.y=.55;ses.g.position.set(.82,.06,.35);ses.g.scale.setScalar(1.18);ses.g.rotation.y=-.55;tG.scale.setScalar(.8);G.add(pG.g,ses.g,tG);
[[-1.2,2.6],[-.75,2.8],[-.3,2.6]].forEach(([x,y])=>{QQ.push(otaznik(G,x,y,.4,.6));const f=fajka();f.userData={x,y};G.add(f);FF.push(f)});
// G: Dopi v parku
const H=svet({sl:[-6,8,8],si:2.6,n:['#1a3a70','#4aa0b8','#c8f0c0'],hm:0x9fd0b0}),kH=kam(),dH=kapsula(),tel=new T.Group(),hv=[];
chodnik(H,.7,2.4);trava(H,900,-6,6,-7,-.7);strom(H,-2.4,-3.6,1.25,1);strom(H,2.4,-4,1.3,2);strom(H,.2,-8,1.2,0);plot(H,-6,6,-3.0,0xf4ede0);
{const d=mat(0xb8794a,{roughness:.6}),n=mat(0x27324a);for(const z of[-1.15,-.93,-.71])kus(H,kv(2.2,.07,.19,.02),d,0,.55,z);for(const y of[.85,1.12])kus(H,kv(2.2,.19,.06,.02),d,0,y,-1.3);for(const x of[-.95,.95]){kus(H,kv(.08,.55,.6,.02),n,x,.27,-.93);kus(H,kv(.08,1.2,.08,.02),n,x,.6,-1.34)}}
for(let i=0;i<70;i++){const x=-3+6*R(i),z=1.9+1.5*R(i+80)>2.9?-1.7-1*R(i+3):1.9+.8*R(i+5);kus(H,gu(.055,8),mat([0xff4d6d,0xffc53d,0xffffff,0xb07aff][i%4]),x,.14,z)}
dH.g.position.set(.05,.06,.65);dH.g.scale.setScalar(1.08);H.add(dH.g,tel);kus(tel,kv(.34,.62,.06,.04),lesk(0x1c2230));plocha(tel,.29,.54,290,540,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,290,540);q.fillStyle='#17a377';q.fillRect(0,0,290,80);for(let i=0;i<4;i++){const y=110+i*105;q.fillStyle='#fff';q.fillRect(16,y,258,86);q.fillStyle='#3df5b0';q.beginPath();q.arc(62,y+43,24,0,7);q.fill();q.fillStyle='#9fb4ac';q.fillRect(106,y+22,140,14);q.fillRect(106,y+52,100,12)}},0,0,.034,{svieti:true});
for(let i=0;i<10;i++)hv.push(svit(H,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
film('doplatky',[
{kres:(t,d)=>{const per=1.7,n=(t+.4)/per,f=n%1,k=os(f,.15,.75);pA.z(.6,t,0);pA.h.rotation.set(.12-.1*os(t,2.6,3),.45*os(f,.1,.5)*(1-os(f,.75,1))+.05,.04*Math.sin(t*2));
 const P=V3(mix(-.28,.5,k),mix(1.02,1.14,k)+.22*Math.sin(PI*k),mix(.36,.02,k));if(f>.75){const b=os(f,.75,.99);P.set(mix(.5,-.28,b),mix(1.14,1.02,b),mix(.02,.36,b))}tri.position.copy(P);tri.rotation.set(.15,.2,.05*Math.sin(t*3));tri.visible=true;
 poza(pA,[0,0],[0,0]);siahni(pA,0,P.clone().add(V3(-.21,0,.03)),[-1,-.6,.2]);siahni(pA,1,P.clone().add(V3(.2,0,.03)),[1,-.6,.2]);
 A.userData2.rotation.z=.02*Math.sin(t*2);slnko.forEach((e,i)=>{const u=(R(i)+t*.08)%1;e.position.set(-1.8+1.9*R(i+7),3-2.2*u,-1.4+1.4*R(i+3));e.material.opacity=.7*Math.sin(PI*u)});
 const u=t/d;zaber(kA,u,[-.6,10.8],[.3,9.9],2.8,[0,1.7,0],-140);return[A,kA]},text:t=>titul(t+1,['Ideš domov.','Čo máš dostať?'],440,104)},
{veta:1,kres:(t,d)=>{const k=os(t,.9,1.3)+os(t,1.9,2.3);kresliTab(k);lB.z(.5,t,0);pB.z(1,t,1);lB.h.rotation.set(-.05,.1+.2*Math.sin(t*1.8),.03*Math.sin(t*2));
 const nod=Math.max(0,Math.sin(t*5.5))*.2*os(t,.5,.9);pB.h.rotation.set(-.12+nod,-.1,.03*Math.sin(t*2));
 const cil=V3(-.77+.813*k,2.68+.04*Math.sin(t*5),-1.12),H=V3(mix(-.68,-.4,k/2),1.62,.2);const v=cil.clone().sub(H),l=v.length();pal.position.copy(H).addScaledVector(v,.5);pal.scale.set(1,l,1);pal.quaternion.setFromUnitVectors(V3(0,1,0),v.normalize());pal.children[1].scale.set(1,1/l,1);
 poza(lB,[0,0],[0,0]);siahni(lB,1,H,[1,-.8,0]);siahni(lB,0,V3(-1.4,1.15,.4),[-1,-.4,-.3]);
 poza(pB,[.2,.1,.6],[.2,.1,.6]);siahni(pB,0,V3(.62,.95,.5),[-1,-.3,-.3]);siahni(pB,1,V3(1.02,.95,.55),[1,-.3,-.3]);
 const u=t/d;zaber(kB,u,[.3,10.9],[-.3,10.1],2.7,[0,1.85,0],-200);return[B,kB]},text:t=>{titul(t+.05,['Vysvetlí ti','liečbu'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const n=Math.round(28*clamp((t-.7)/2.0));kresliKal(n);lC.z(.6,t,0);pC.z(t>1.2?1:.4,t,1);
 const k=os(t,.2,1.1),P=V3(mix(-.42,.26,k),1.33+.12*Math.sin(PI*k),.55);rec.position.copy(P);rec.rotation.set(-.05,0,.06*Math.sin(t*3));
 lC.h.rotation.set(-.08*os(t,1.3,1.7),.15,.03*Math.sin(t*2));pC.h.rotation.set(.12-.3*os(t,1.3,1.7),-.15,.04*Math.sin(t*2.3));
 poza(lC,[0,0],[0,0]);poza(pC,[0,0],[0,0]);const o=os(t,1.3,1.8);siahni(lC,1,P.clone().add(V3(-.19,-.15,0)).lerp(V3(-.45,1.55,.4),o),[.6,-1,0]);siahni(lC,0,V3(-1.25,.95,.35),[-1,-.3,-.3]);
 siahni(pC,0,V3(.4,1.0,.5).lerp(P.clone().add(V3(.18,-.15,0)),os(t,.4,1.1)),[-.4,-1,0]);siahni(pC,1,V3(1.25,.95,.35),[1,-.3,-.3]);
 isk.forEach((e,i)=>{const u=(t-2.7)/.6;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(.91+Math.cos(a)*(.15+.3*u),2.45+Math.sin(a)*(.15+.3*u),-1.0);e.material.opacity=1-u});
 const u=t/d;zaber(kC,u,[-.35,10.7],[.3,10.1],2.7,[0,1.85,0],-200);return[C,kC]},text:t=>{titul(t,['Lieky najviac','na 28 dní'],440,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d;
 if(t<2.3){const k=clamp((t+.3)/2.4);kresliList(k);const r=Math.min(4.99,k*5),i=Math.floor(r),f=r-i,px=80+(i===4?420:740)*f,py=463+i*92;
  pero.position.set((px/920-.5)*2.3+.012*Math.sin(t*23),1.52+(.5-py/1000)*2.5+.018*Math.sin(t*17),.02);
  zaber(kD,t/2.3,[-.25,10.4],[.15,9.7],2.0,[0,1.85,0],-120);return[D,kD]}
 const s=t-2.3,k=os(s,.1,2.3),P=draha.getPoint(k);obal.position.copy(P);obal.rotation.set(0,0,.25*Math.sin(s*7)*(1-k));obal.scale.setScalar(1-.35*os(s,1.9,2.4));ziO.material.opacity=.6+.2*Math.sin(s*9);
 stopa.forEach((e,i)=>{const q=k-(i+1)*.022;e.visible=q>0&&k<.999;if(e.visible){e.position.copy(draha.getPoint(q));e.position.y+=.05*Math.sin(i*2+s*9);e.material.opacity=.85*(1-i/22)}});
 lE.z(s>2?1:.4,s,1);lE.h.rotation.set(-.2*(1-os(s,1.9,2.4)),.2*(1-k),.03*Math.sin(s*2));const r=os(s,1.2,2.0);poza(lE,[0,0],[0,0]);siahni(lE,0,V3(1.0,.8,.8).lerp(V3(.9,1.12,.95),r),[-1,-.5,0]);siahni(lE,1,V3(1.65,.8,.7).lerp(V3(1.3,1.1,1.0),r),[1,-.5,0]);
 prijem.forEach((e,i)=>{const q=(s-2.3)/.6;e.visible=q>0&&q<1;const a=i*2*PI/10;e.position.set(1+Math.cos(a)*(.3+.5*q),1.3+Math.sin(a)*(.3+.4*q),1.1);e.material.opacity=1-q});
 zaber(kE,s/(d-2.3),[-.4,14],[.2,13.2],3.5,[0,1.75,0],-100);return[E,kE]},text:t=>{titul(t,['Prepúšťacia','správa'],440,112);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const ch=os(t,2.4,2.9);pF.z(t>2.6?1:0,t,0);const po=Math.sin(t*3)*(1-ch);
 pF.h.rotation.set(.05+.16*Math.max(0,Math.sin((t-2.9)*8))*os(t,2.9,3.1)*(1-os(t,3.9,4.2)),-.4*po+.4*ch,.03*Math.sin(t*2));
 papier.position.set(-1.12,1.45+.05*Math.sin(t*2.6)-.02*ch,.25);papier.rotation.y=.25+.1*Math.sin(t*1.7);papier.scale.setScalar(1-.2*ch);
 tablet.position.set(1.12,1.54+.05*Math.sin(t*2.6+2),.25);tablet.rotation.y=-.25+.1*Math.sin(t*1.9);tablet.scale.setScalar(1+.1*ch);
 poza(pF,[0,0],[0,0]);siahni(pF,0,V3(-.5,1.2+.1*Math.max(0,po),.35).lerp(V3(-.3,1.35,.4),ch),[-1,-.6,0]);siahni(pF,1,V3(.5,1.2+.1*Math.max(0,-po),.35).lerp(V3(.9,1.35,.35),ch),[.4,-1,0]);
 fF.visible=t>2.9;fF.scale.setScalar(Math.max(.001,.95*pruz(t,2.9,.4)));fF.position.set(1.12,2.4+.04*Math.sin(t*3),.3);
 blesk.forEach((e,i)=>{const u=(i/12+t*.5)%1,a=i*2.4;e.visible=t>2.7;e.position.set(1.12+Math.cos(a+t)*(.45+.2*u),1.54+Math.sin(a+t)*(.55+.2*u),.3);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kF,u,[.4,10.8],[-.3,10],2.7,[0,1.75,0],-140);return[F,kF]},text:t=>{titul(t,['Len elektronicky?','Ak súhlasíš'],440,92);zdroj(Z)}},
{veta:5,kres:(t,d)=>{pG.z(t>1.8?1:0,t,0);ses.z(.8,t,1);pG.h.rotation.set(-.05+.12*Math.max(0,Math.sin(t*6))*os(t,2.2,2.5),.05,.08*(1-os(t,1.6,2)));ses.h.rotation.set(.05+.1*Math.max(0,Math.sin(t*5))*os(t,1,1.4),-.15,-.04*Math.sin(t*2));
 poza(pG,[0,0],[0,0]);poza(ses,[0,0],[0,0]);const H=V3(-1.22,.98+.02*Math.sin(t*3),.82);tG.position.set(H.x,H.y-.5,H.z);tG.rotation.y=.4;siahni(pG,0,H,[-1,-.3,-.3]);siahni(pG,1,V3(-.2,1.45+.08*Math.sin(t*5),.85),[1,-.8,0]);
 siahni(ses,0,V3(.2,1.45+.08*Math.sin(t*4+1)*os(t,.9,1.2),.75),[-1,-.8,0]);siahni(ses,1,V3(1.3,1.05,.6),[1,-.3,-.3]);
 QQ.forEach((g,i)=>{const{x,y}=g.userData,a=.1+i*.25,b=1.5+i*.5,f=FF[i];g.visible=t>a&&t<b;g.scale.setScalar(Math.max(.001,.7*pruz(t,a,.35)));g.position.y=y+.05*Math.sin(t*3+i);g.rotation.z=.1*Math.sin(t*2+i);f.visible=t>=b;f.scale.setScalar(Math.max(.001,.65*pruz(t,b,.35)));f.position.set(x,y+.05*Math.sin(t*3+i),.4)});
 const u=t/d;zaber(kG,u,[-.5,11],[.3,10.2],2.7,[0,1.8,0],-130);return[G,kG]},text:t=>{titul(t,['Pýtaj sa','pred odchodom'],440,108);zdroj(Z)}},
{veta:6,kres:(t,d)=>{dH.z(t);dH.g.position.y=.06+.1*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dH.g.rotation.y=.15*Math.sin(t*1.7);poza(dH,[.7,.7,.6],[.3,2.85+.2*Math.sin(t*8),.1]);
 const h=ruk(dH,0);tel.position.set(h.x-.03,h.y+.26,h.z+.08);tel.rotation.set(0,.2+.12*Math.sin(t*2),.1+.05*Math.sin(t*3));
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kH,u,[-.6,12],[.6,11.2],2.8,[0,1.7,0],80);return[H,kH]},text:t=>{titul(t,['Koľko','doplatíš?'],440,112);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
