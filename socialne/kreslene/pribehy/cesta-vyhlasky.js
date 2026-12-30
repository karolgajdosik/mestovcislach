import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,maskot,poza,clovek,izba,svet,chodnik,strom,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{navrh,sien,sala,obcan,zakonnik,kniznica,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: Ústava SR, čl. 123; zákon č. 400/2015 Z. z.',k0=t=>Math.max(.001,t),ZL=()=>lesk(0xf0bf45);
const plocha=(g,w,h,pw,ph,x,y,z,f)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;const q=c.getContext('2d');f?.(q);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return fn=>{q.clearRect(0,0,pw,ph);fn(q);t.needsUpdate=true}};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const chod=(p,t,ide,a=.55)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?a*Math.sin(t*10+i*PI):0);
const vyhl=()=>navrh('VYHLÁŠKA');
// ---------- A: sála s prázdnymi kreslami, vyhláška víta ľudí ----------
const sA=sala(.05,()=>false),A=sA.s,kA=kam(),vA=vyhl(),lA=[0,1,3,5].map(i=>obcan(i));A.add(vA.g);lA.forEach(p=>A.add(p.g));
const konf=[...Array(46)].map((_,i)=>{const e=kus(A,kv(.07,.11,.01,.003),sv([0xffd76a,0x8ab4ff,0xff7a7a,0x7ff0c0][i%4]));e.castShadow=false;return e});
// ---------- B: ministerstvo, závora a kľúč zákona ----------
const B=svet({R0:9,n:['#2b62c0','#8cc4f0','#ffe0b8'],hm:0xcfe0ee,si:2.7,sl:[-6,10,8]}),kB=kam();chodnik(B,1,5);for(const[x,i]of[[-3.6,2],[3.7,4]])strom(B,x,-3,1.2,i);lampa(B,-2.7,-1.4);
{const m=mat(0xf2e3c4,{roughness:.9});kus(B,kv(5.4,3.2,.9,.05),m,0,1.6,-3.6);kus(B,kv(5.7,.28,1.2,.04),mat(0xc9a878),0,3.3,-3.55);kus(B,new T.ConeGeometry(2.6,1,4),mat(0xc9b184),0,3.9,-3.6,0,PI/4,0,[1.55,1,.35]);
 for(let i=0;i<6;i++){const x=-2.25+i*.9;kus(B,va(.11,.13,2.4,20),mat(0xffffff),x,1.3,-2.95);kus(B,kv(.34,.12,.34,.02),mat(0xffffff),x,2.55,-2.95)}for(const x of[-1.8,-.9,.9,1.8])for(const y of[.8,1.85])kus(B,kv(.42,.6,.05,.02),sv(0x9fd8ff),x,y,-3.13);kus(B,kv(.8,1.5,.08,.03),mat(0x7a3f22),0,.8,-3.12);
 const n=new T.Group();kus(n,kv(2.9,.48,.1,.05),lesk(0x1f3f8a));napis(n,'MINISTERSTVO',0,0,.06,2.7,{v:96,pomer:5.6});n.position.set(0,2.9,-2.75);B.add(n)}
const stlp=new T.Group();kus(stlp,kv(.34,.82,.34,.06),lesk(0xf0bf45),0,.41,0);kus(stlp,va(.08,.08,.06,20),mat(0x3a2a10),0,.52,.19,PI/2);kus(stlp,kv(.04,.14,.02,.005),mat(0x3a2a10),0,.44,.2);stlp.position.set(.95,.06,.75);B.add(stlp);
const zav=new T.Group();for(let i=0;i<9;i++)kus(zav,kv(.3,.14,.12,.03),lesk(i%2?0xffffff:0xe8433f),-.3-i*.29,0,0);zav.position.set(.95,.76,.75);B.add(zav);
const vB=vyhl(),zB=zakonnik('§',{nadpis:'ZÁKON',c:0x2450b0,tm:0x14245a,vn:[90,4.6],vr:[190,3]});B.add(vB.g,zB.g);
const kluc=new T.Group();kus(kluc,new T.TorusGeometry(.13,.045,10,28),ZL(),0,0,0);kus(kluc,kv(.42,.07,.06,.02),ZL(),.33,0,0);for(const x of[.42,.52])kus(kluc,kv(.06,.13,.055,.015),ZL(),x,-.08,0);B.add(kluc);
// ---------- C: obrazovka s pripomienkami ----------
const C=svet({R0:9,n:['#141c58','#5a4a9e','#ff9a6a'],hm:0x8a6a9a,si:2.6,sl:[-5,8,8]}),kC=kam();chodnik(C,1,5);for(const[x,i]of[[-3.8,1],[3.9,0]])strom(C,x,-3,1.1,i);lampa(C,-2.5,-1.6);lampa(C,2.5,-1.6,PI);
const obr=new T.Group();kus(obr,kv(3.1,2.15,.14,.08),lesk(0x1a2450));const obrF=plocha(obr,2.94,1.99,1180,800,0,0,.076);for(const x of[-1,1])kus(C,va(.07,.07,1.4,12),lesk(0x39456a),x,.7,-1.55);obr.position.set(0,2.15,-1.5);C.add(obr);
const lC=[1,3,4].map(i=>obcan(i));lC.forEach((p,i)=>{p.g.position.set([-1.35,-.35,.6][i],.06,[.7,1.15,.65][i]);p.g.scale.setScalar(.8);p.g.rotation.y=[PI-.55,PI+.15,PI+.6][i];C.add(p.g);const tel=new T.Group();kus(tel,kv(.17,.3,.04,.02),lesk(0x20283a));kus(tel,kv(.14,.24,.01,.004),sv(0x8fe0ff),0,0,-.026);tel.position.set(0,-.34,.09);p.ru[1].b.add(tel)});
const vC=vyhl();C.add(vC.g);
const bubl=[...Array(9)].map((_,i)=>{const g=new T.Group();kus(g,kv(.34,.22,.05,.08),sv([0xffffff,0xffd76a,0x8fe0ff][i%3]));kus(g,new T.ConeGeometry(.06,.12,3),sv([0xffffff,0xffd76a,0x8fe0ff][i%3]),-.08,-.14,0,0,0,PI*.9,[1,1,.3]);for(const x of[-.08,0,.08])kus(g,gu(.024,8),sv(0x1c2c55),x,0,.04);C.add(g);return g});
// ---------- D: minister podpisuje ----------
const D=izba({bg:['#3a1c2a','#7a3a48','#c07a68'],kon:0xffc890,R0:7,si:2.4,am:.5,hem:[0xfff1dc,0x5a3a30]}),kD=kam();
kus(D,new T.BoxGeometry(14,8,.2),mat(0x8a5a3a,{roughness:.8}),0,4,-2.2);for(let i=-5;i<=5;i++){kus(D,kv(.9,3,.08,.03),mat(0x7a4e33),i*1.15,1.6,-2.05);kus(D,kv(.6,2.5,.05,.02),mat(0x9a6a45),i*1.15,1.6,-2)}
for(const s of[-1,1])for(let i=0;i<4;i++)kus(D,ka(.14,4.2),mat(i%2?0x9a2a38:0xb83848),s*(1.75+i*.2),2.4,-1.75+.03*(i%2),0,0,0,[1,1,.6]);
const okn=new T.Group();kus(okn,kv(1.7,1.5,.08,.04),ZL());plocha(okn,1.56,1.36,400,350,0,0,.045,q=>{const g=q.createLinearGradient(0,0,0,350);g.addColorStop(0,'#5b9ae8');g.addColorStop(1,'#d8ecff');obd(q,0,0,400,350,0,g);for(let i=0;i<6;i++){obd(q,10+i*65,210-(i*37)%90,58,200,4,['#e76f51','#f2cc8f','#81b29a','#f4a259'][i%4])}obd(q,196,0,8,350,0,'#faf4e8');obd(q,0,171,400,8,0,'#faf4e8')});okn.position.set(0,2.55,-1.95);D.add(okn);
const mi=clovek({tr:0x26304e,no:0x1a2036,vl:0x4a2c1b,typ:'kratke'});mi.g.position.set(-.35,.38,-.55);mi.g.scale.setScalar(1.15);D.add(mi.g);for(const s of[-1,1])kus(mi.te,kv(.07,.24,.02,.008),mat(0xffffff),s*.04,.42,.21,-.12,0,s*.18);kus(mi.te,kv(.06,.3,.02,.008),lesk(0x3f6fd8),0,.3,.212,-.08);
kus(D,kv(3.1,.12,1.35,.03),mat(DR,{roughness:.4}),-.15,.93,.45);kus(D,kv(2.9,.86,.1,.03),mat(TD),-.15,.45,1.02);for(const x of[-.95,-.15,.65])kus(D,kv(.66,.6,.04,.02),mat(0x9a6a45),x,.46,1.08);
const lis=new T.Group();kus(lis,kv(1.2,.88,.03,.01),mat(0xfffdf4));const lisF=plocha(lis,1.14,.82,570,410,0,0,.017);lis.position.set(-.2,1.13,.98);lis.rotation.x=-.85;D.add(lis);
const pero=new T.Group();kus(pero,va(.04,.04,.55,12),lesk(0x1f3f8a),0,.34,0);kus(pero,new T.ConeGeometry(.04,.12,12),ZL(),0,.01,0,PI);kus(pero,gu(.045,10),ZL(),0,.62,0);D.add(pero);
kus(D,va(.11,.13,.14,20),mat(0x1c2c55),.9,1.06,.5);const lamp=new T.Group();kus(lamp,va(.16,.19,.05,20),ZL(),0,.03,0);kus(lamp,va(.02,.02,.55,8),ZL(),0,.3,0);kus(lamp,new T.ConeGeometry(.27,.26,24,1,true),mat(0x2f9f5a,{side:T.DoubleSide}),0,.65,0);svit(lamp,0xffd080,0,.55,.2,1.2,.5);lamp.position.set(-1.45,.99,.5);D.add(lamp);
const vD=vyhl();D.add(vD.g);
// ---------- E: Zbierka zákonov ----------
const E=kniznica(),kE=kam();
const kniha=new T.Group();for(const s of[-1,1]){const p=new T.Group();kus(p,kv(1.55,1.95,.1,.04),lesk(0x7c2f3c),s*.78,0,-.06);kus(p,kv(1.45,1.82,.1,.03),mat(0xfaf3df),s*.74,0,.02);p.rotation.y=-s*.16;kniha.add(p);plocha(p,1.36,1.7,544,680,s*.74,0,.076,q=>{if(s<0){pis(q,'ZBIERKA',272,200,100,'#7c2f3c');pis(q,'ZÁKONOV',272,310,100,'#7c2f3c');obd(q,100,385,344,10,5,'#c48e1f');pis(q,'Slovenskej republiky',272,450,40,'#5a3a22')}else{for(let i=0;i<13;i++)obd(q,50,60+i*46,i%4===3?250:440,17,8,'#c6bda4')}})}
kus(kniha,va(.05,.05,2,12),ZL(),0,0,-.05);kniha.position.set(0,1.75,-.55);E.add(kniha);kus(E,va(.9,1.1,.35,40),mat(TD),0,.17,-.55);kus(E,va(.14,.18,.5,20),ZL(),0,.55,-.55);
const vE=vyhl();E.add(vE.g);
const plati=new T.Group();kus(plati,va(.6,.6,.1,40),lesk(0x2fae5a),0,0,0,PI/2);kus(plati,new T.TorusGeometry(.5,.025,8,48),sv(0xffffff),0,0,.06);napis(plati,'PLATÍ',0,0,.07,.95,{v:170,pomer:2.6});E.add(plati);
const iskry=[...Array(14)].map(()=>{const e=kus(E,new T.OctahedronGeometry(.07),sv(0xffd76a));e.castShadow=false;return e});
// ---------- F: záver ----------
const F=sien({R0:7}),kF=kam(),mF=maskot(),vF=vyhl();F.add(mF.g,vF.g);
film('fakticka',[
{kres:(t,d)=>{const pr=os(t,0,1.6),ide=t<1.6;vA.z(t,false);vA.g.position.set(mix(.9,0,pr),.02+(ide?.16*Math.abs(Math.sin(t*9)):.04*Math.abs(Math.sin(t*4))),mix(-.3,1.25,pr));vA.g.scale.setScalar(1.12);vA.g.rotation.y=.12*Math.sin(t*1.6);chod(vA,t,ide);poza(vA,[.3,.6+.15*Math.sin(t*3)],t<4.3?[.3,2.5+.3*Math.sin(t*8),.2]:[.3,1.6,.2]);
 lA.forEach((p,i)=>{const k=os(t,.6+i*.25,2+i*.25),x=[-1.55,1.55,-.95,1][i],z=[.6,.55,-.55,-.6][i];p.z(1,t,i);p.g.position.set(mix(x*2.4,x,k),.06*Math.abs(Math.sin(t*9+i))*(k>0&&k<1?1:0),z);p.g.scale.setScalar(.85);p.g.rotation.y=-x*.25;chod(p,t+i,k>0&&k<1);const w=os(t,4.4,4.8);poza(p,[.2,mix(.3,2.3,w)+.15*Math.sin(t*7+i)*w],[.2,mix(.3,2.3,w)-.15*Math.sin(t*7+i)*w])});
 konf.forEach((e,i)=>{const u=(R(i)*4+t*(.5+.3*R(i+1)))%3.6;e.position.set(-2.2+4.4*R(i+2)+.15*Math.sin(t*3+i),3.7-u,-1.8+3*R(i+3));e.rotation.set(t*3+i,t*2,i)});
 const u=t/d;pohlad(kA,[mix(-.9,.7,u),mix(3.4,3,u),mix(10.8,12.4,os(t,0,d))],[0,1.45,0],-190);return[A,kA]},text:t=>{titul(t+1,['Platí pre všetkých.','Poslanci nehlasujú.'],440,88);riadok('Je to vyhláška.',64,668,66,'#ffd76a',700,os(t,4.4,4.7));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const otv=os(t,3.7,4.3),pr=os(t,.2,1.8),vy=os(t,4.2,d);zB.z(1,t);const kk=os(t,2.3,3.1);zB.g.position.set(mix(3.3,1.5,kk),.06+.08*Math.abs(Math.sin(t*10))*(kk>0&&kk<1?1:0),1.25);zB.g.scale.setScalar(.76);zB.g.rotation.y=-.35;chod(zB,t,kk>0&&kk<1);poza(zB,[.7,.8,.3],[.3,.5]);zB.g.visible=t>2.3;
 kluc.visible=t>2.6&&t<4.4;const kl=os(t,3.1,3.6);kluc.position.set(mix(.8,.95,kl),mix(1.45,.58,kl),mix(1.6,1.0,kl));kluc.rotation.set(0,mix(.3,PI/2,kl),t>3.5?1.2*os(t,3.5,3.8):0);
 zav.scale.x=1-.9*otv;
 vB.z(t);vB.g.position.set(mix(-1.9,-.2,pr)+.1*vy,.06+(t<1.8||vy>0&&vy<1?.11*Math.abs(Math.sin(t*9)):.02*Math.abs(Math.sin(t*4))),mix(-.9,-.1,pr)+1.5*vy);vB.g.rotation.y=mix(.8,0,pr)+.2*os(t,2.4,2.9)*(1-otv);chod(vB,t,t<1.8||vy>0&&vy<1);poza(vB,[.4,.5],t>4.1?[.3,2.3+.25*Math.sin(t*9),.2]:[.4,.5]);
 const u=t/d;pohlad(kB,[mix(1,-.6,u),3.1,mix(13.8,13,u)],[0,1.65,0],-185);return[B,kB]},text:t=>{titul(t,['Pripraví ju','ministerstvo'],440,100);riadok('len keď mu to dovolí zákon',64,668,58,'#ffd76a',700,os(t,3,3.3));zdroj(Z)}},
{veta:2,kres:(t,d)=>{obrF(q=>{obd(q,0,0,1180,800,30,'#eef4ff');obd(q,0,0,1180,130,30,'#1f4fa8');pis(q,'NÁVRH VYHLÁŠKY',590,68,72,'#fff');pis(q,'na internete',590,180,50,'#1c2c55');
  for(let i=0;i<4;i++){const a=pruz(t,.5+i*.6,.35);if(a<=0)continue;const y=235+i*135,x=60+(1-clamp(a))*500;q.save();q.globalAlpha=clamp(a);obd(q,x,y,1060,118,28,['#ffffff','#fff3cc','#dff3ff','#e4f7e6'][i]);q.fillStyle=['#2f78e0','#ff7a45','#8a6bd1','#3fbf7f'][i];q.beginPath();q.arc(x+68,y+59,36,0,7);q.fill();pis(q,'pripomienka',x+130,y+40,44,'#1c2c55','left');obd(q,x+130,y+74,620-(i%2)*150,18,9,'#9aa9c8');q.restore()}});
 obr.scale.setScalar(.94+.06*pruz(t,0,.4));lC.forEach((p,i)=>{p.z(1,t,i);poza(p,[.2,.25],[.95,.25,1.1+.07*Math.sin(t*9+i*2)]);p.h.rotation.x=.08*Math.sin(t*2+i)});
 bubl.forEach((e,i)=>{const u=((t-i*.3)%1.8)/1.8,j=i%3;e.visible=t>i*.3&&u<.92;const x0=[-1.1,.1,1.2][j];e.position.set(mix(x0,x0*.55+(R(i)-.5),u),mix(1.5,2.3+(R(i+4)-.5),u)+.45*Math.sin(u*PI),mix(.8,-1.3,u));e.scale.setScalar(.9*Math.sin(clamp(u*1.05)*PI)+.15)});
 vC.z(t,true);vC.g.position.set(1.55,.06+.07*Math.abs(Math.sin(t*4)),.6);vC.g.scale.setScalar(.6);vC.g.rotation.y=-.45;poza(vC,[.3,.5],[.3,2.2+.2*Math.sin(t*7),.2]);
 const u=t/d;pohlad(kC,[mix(-1.1,.8,u),mix(3.2,2.9,u),mix(13.4,12.6,u)],[0,1.6,0],-190);return[C,kC]},text:t=>{titul(t,['Návrh je','na internete'],440,100);riadok('pripomienku môže poslať každý',64,668,54,'#ffd76a',700,os(t,1.5,1.8));riadok('ukážka obrazovky',64,738,34,'#fff',500);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const p=os(t,.15,1.35);lisF(q=>{obd(q,0,0,570,410,0,'#fffdf4');obd(q,0,0,570,86,0,'#3f6fd8');pis(q,'VYHLÁŠKA',285,46,56,'#fff');for(let i=0;i<4;i++)obd(q,40,122+i*42,i===3?300:490,14,7,'#b8c4dc');obd(q,250,362,280,5,2,'#5a6a8a');pis(q,'podpis ministra',390,386,26,'#5a6a8a');
  q.strokeStyle='#1f3fa8';q.lineWidth=8;q.lineCap='round';q.beginPath();for(let i=0;i<=60*p;i++){const u=i/60,x=270+u*230+14*Math.sin(u*31),y=335+22*Math.sin(u*22)-u*10;i?q.lineTo(x,y):q.moveTo(x,y)}q.stroke()});
 const u0=p,hx=-.2+((270+u0*230+14*Math.sin(u0*31))/570-.5)*1.14,py=335+22*Math.sin(u0*22)-u0*10,v=(.5-py/410)*.82,hy=1.13+v*Math.cos(.85)+.02,hz=.98-v*Math.sin(.85)+.02,zd=os(t,1.45,1.8);
 pero.position.set(hx+.25*zd,hy+.2*zd,hz);pero.rotation.set(.35,0,-.35);
 mi.z(1,t);mi.h.rotation.set(.16-.2*zd,0,.03*Math.sin(t*3));poza(mi,[.75,.25,.9],[.8+.05*Math.sin(t*14)*(1-zd),mix(.15,.45,p),1.0]);
 vD.z(t,true);const sk=os(t,1.35,1.6);vD.g.position.set(1.22,.02+.2*Math.abs(Math.sin(t*(sk>0?9:4)))*(.3+.7*sk),1.45);vD.g.scale.setScalar(.72);vD.g.rotation.y=-.45;poza(vD,[.3,mix(.5,2.2,sk)],[.3,mix(.5,2.2,sk)]);
 const u=t/d;pohlad(kD,[mix(-.8,.3,u),3.5,mix(11.8,11,u)],[0,1.55,0],-165);return[D,kD]},text:t=>{titul(t,['Podpíše ju','minister'],440,108);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const sk=os(t,.2,1.15),dn=os(t,1.15,1.45);vE.z(t);const k=sk*sk*(3-2*sk);vE.g.position.set(mix(-1.9,.74,k),mix(.02,1.05,k)+.9*Math.sin(sk*PI),mix(1.3,-.3,k));vE.g.scale.setScalar(mix(.9,.66,k));vE.g.rotation.set(0,mix(.5,-.14,k),0);chod(vE,t,sk>0&&sk<1,.7);poza(vE,[.3,sk<1?1.4:.5],sk<1?[.3,1.4]:[.3,2.1+.25*Math.sin(t*8),.2]);
 const a=pruz(t,1.6,.4);plati.visible=a>0;plati.scale.setScalar(k0(a)*(1+.6*(1-clamp(a))));plati.position.set(.95,2.75,.1);plati.rotation.z=-.18+.04*Math.sin(t*4);
 iskry.forEach((e,i)=>{const u=clamp((t-1.7-.05*i)/1),g=i*PI/7;e.visible=u>0&&u<1;e.position.set(.95+Math.cos(g)*(.55+u*.8),2.75+Math.sin(g)*(.55+u*.8),.2);e.rotation.y=t*6});
 kniha.scale.setScalar(.94+.06*pruz(t,0,.4)+.03*Math.sin(dn*PI));
 const u=t/d;pohlad(kE,[mix(.9,-.6,u),2.9,mix(12.6,11.8,u)],[0,1.65,0],-175);return[E,kE]},text:t=>{titul(t,['Platiť začne,','až keď vyjde'],440,100);riadok('v Zbierke zákonov',64,668,66,'#ffd76a',700,os(t,.8,1.1));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);vF.z(t,true);mF.g.position.set(-.65,.02+.05*Math.abs(Math.sin(t*3.6)),1.2);mF.g.rotation.y=.12+.08*Math.sin(t*2);poza(mF,[.2,.5+.1*Math.sin(t*4)],[.25,2.85+.25*Math.sin(t*8),.2]);
 vF.g.position.set(.72,.02+.05*Math.abs(Math.sin(t*3.6+1)),1.15);vF.g.scale.setScalar(.92);vF.g.rotation.y=-.2+.08*Math.sin(t*2.5);poza(vF,[.3,.7+.2*Math.sin(t*5)],[.3,.7-.2*Math.sin(t*5)]);const u=t/d;pohlad(kF,[mix(.7,-.6,u),2.9,mix(12,11,u)],[0,1.35,0],30);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
