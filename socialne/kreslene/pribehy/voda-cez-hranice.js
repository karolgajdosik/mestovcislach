import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{navrh,sien,obcan,DR}from'../svet-fakticka.js';
const Z='Zdroj: Ústava SR, čl. 4 ods. 2';
const ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const fajka=(g,c=0x1fd870,m=1)=>{const f=new T.Group();kus(f,kv(.1,.24,.06,.025),sv(c),-.1,-.05,0,0,0,.75);kus(f,kv(.1,.44,.06,.025),sv(c),.08,.04,0,0,0,-.65);f.scale.setScalar(m);g.add(f);return f};
const krizik=(g,m=1)=>{const f=new T.Group();for(const s of[-1,1]){kus(f,kv(.2,1.25,.08,.04),sv(0xffffff),0,0,-.02,0,0,s*.8);kus(f,kv(.12,1.18,.1,.04),sv(0xe8102e),0,0,.03,0,0,s*.8)}f.scale.setScalar(m);g.add(f);return f};
const kvet=(s,x,z,m=1,y=0)=>{const g=new T.Group();kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
const chod=(p,t,ide,r=10)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.55*Math.sin(t*r+i*PI):0);
const skok=(t,f=4,a=.07)=>a*Math.abs(Math.sin(t*f));
// ---------- pozvanie ----------
const pozvanie=m=>{const F=sien({R0:7}),kF=kam(),mF=m(),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.7,2.7])kvet(F,x,-2.5,1.5);
 return veta=>({veta,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.75+.18*Math.sin(t*8),.1]);mF.ru[1].a.scale.setScalar(1.4);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.2,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}})};

// ---------- hranica: cesta ide ku kamere, závora je vpredu ----------
const A=svet({R0:10,n:['#1c3f9a','#5c8fe0','#ffc88a'],hm:0xd8a890,si:2.9,sl:[-6,9,8]}),kA=kam();
kus(A,new T.BoxGeometry(4,.08,60),mat(0x3a4254,{roughness:1}),0,.0,-16).castShadow=false;for(let i=0;i<30;i++)kus(A,new T.BoxGeometry(.1,.02,.8),mat(0xffffff),0,.05,8-i*1.6).castShadow=false;for(const x of[-2.05,2.05])kus(A,new T.BoxGeometry(.1,.1,60),mat(0xf0ead8),x,.03,-16);
for(const[x,z,s]of[[-3.6,-1,1.1],[3.9,-2.4,1.3],[-4.4,-6,1.4],[4.6,-7,1.5],[-3,-10,1.3],[3.3,-12,1.4]])smrek(A,x,z,s);for(const[x,z,s,i]of[[-5,-3,1.2,1],[5.2,0,1.1,2]])strom(A,x,z,s,i);
const zav=new T.Group();zav.position.set(2.05,0,1.7);A.add(zav);kus(zav,kv(.36,1.2,.36,.06),lesk(0xf0bf45),0,.6,0);kus(zav,gu(.1),sv(0xff3b3b),0,1.32,0);const maj=svit(zav,0xff3b3b,0,1.32,.15,1.2,.6);
const rameno=new T.Group();rameno.position.set(0,1.0,.2);zav.add(rameno);for(let i=0;i<10;i++)kus(rameno,kv(.42,.17,.1,.02),lesk(i%2?0xffffff:0xe8102e),-.2-i*.42,0,0);
kus(A,kv(.2,.85,.2,.04),mat(0x20283a),-2.35,.42,1.9);
{const g=new T.Group();for(const x of[-.55,.55])kus(g,va(.04,.04,2.4,10),mat(0xb9c3d0),x,1.2,0);kus(g,kv(1.5,.55,.08,.05),lesk(0x2757c4),0,2.55,0);napis(g,'HRANICA',0,2.55,.05,1.4,{v:110,f:'#fff',pomer:3});g.position.set(-1.35,0,-2.6);A.add(g)}
// cisterna (v smere +x)
const cist=(farba,nadpis)=>{const g=new T.Group(),K=[],b=lesk(0x2757c4),tm=mat(0x222a38);kus(g,kv(3.5,.18,.9,.05),tm,0,.52,0);
 kus(g,kv(.95,1.2,1.15,.18),b,1.35,1.18,0);kus(g,kv(.06,.46,.95,.02),mat(0x9fd4ee,{roughness:.1,envMapIntensity:1.4}),1.84,1.4,0);kus(g,kv(.5,.42,.04,.02),mat(0x9fd4ee,{roughness:.1}),1.42,1.4,.58);for(const s of[-.36,.36])kus(g,gu(.09),sv(0xfff0b8),1.85,.85,s);kus(g,kv(.1,.2,1.2,.04),ZL(),1.83,.62,0);
 kus(g,va(.62,.62,2.25,36),lesk(farba),-.45,1.25,0,0,0,PI/2);for(const x of[-1.575,.675])kus(g,gu(.62),lesk(farba),x,1.25,0,0,0,0,[.35,1,1]);for(const x of[-1.25,.35])kus(g,new T.TorusGeometry(.625,.035,8,40),ZL(),x,1.25,0,0,PI/2);kus(g,va(.17,.17,.16,20),ZL(),-.45,1.92,0);
 platno(g,1.5,.62,600,248,q=>{obd(q,0,0,600,248,50,'#ffffff');pis(q,nadpis[0],300,76,92,'#1c2c55');pis(q,nadpis[1],300,180,108,'#1668d8')},-.45,1.25,.66);
 for(const x of[1.35,-.55,-1.3])for(const s of[-.56,.56]){const k=new T.Group();k.position.set(x,.36,s);kus(k,new T.TorusGeometry(.23,.12,12,28),mat(0x14181f));kus(k,va(.17,.17,.16,20),lesk(0xb9c3d0),0,0,0,PI/2);for(let i=0;i<4;i++)kus(k,kv(.05,.3,.18,.01),mat(0x59657a),0,0,0,0,0,i*PI/4);g.add(k);K.push(k)}return{g,K}};
const C=cist(0xe8f2ff,['SLOVENSKÁ','VODA']);A.add(C.g);const YAW=.78,SM=[Math.cos(YAW),Math.sin(YAW)];C.g.rotation.y=-YAW;
const stoj=d=>{C.g.position.set(-.25-SM[0]*d,.02,-.55-SM[1]*d);C.K.forEach(k=>k.rotation.z=d/.35)};
const U=navrh('ÚSTAVA');U.g.scale.setScalar(.66);A.add(U.g);
const stopZ=new T.Group();kus(stopZ,va(.55,.55,.08,8),lesk(0xe8102e),0,0,0,PI/2,PI/8);kus(stopZ,new T.TorusGeometry(.5,.035,8,8),sv(0xffffff),0,0,.05,0,0,PI/8);napis(stopZ,'STOP',0,0,.07,.95,{v:170,pomer:2});A.add(stopZ);
// výnimky: fľaša s nohami a turista s ruksakom
const flasa=new T.Group();{const skl=mat(0x9fdcff,{transparent:true,opacity:.7,roughness:.15,envMapIntensity:1.2});kus(flasa,va(.3,.3,.85,28),skl,0,.78,0);kus(flasa,new T.SphereGeometry(.3,28,12,0,2*PI,0,PI/2),skl,0,1.2,0);kus(flasa,va(.11,.11,.22,16),skl,0,1.55,0);kus(flasa,va(.13,.13,.1,16),lesk(0x1668d8),0,1.7,0);platno(flasa,.5,.34,300,200,q=>{obd(q,0,0,300,200,30,'#1668d8');pis(q,'PRAMENITÁ',150,66,50,'#fff');pis(q,'VODA',150,138,72,'#fff')},0,.8,.33);flasa.userData=[-1,1].map(x=>{const n=new T.Group();n.position.set(x*.13,.36,0);kus(n,ka(.05,.2),mat(0x1c2c55),0,-.14,0);kus(n,kv(.17,.1,.28,.05),lesk(0xffffff),0,-.3,.05);flasa.add(n);return n})}A.add(flasa);
const tur=clovek({tr:0xff7a45,no:0x2f4a7a,vl:0x4a2c1b,typ:'strapate'});A.add(tur.g);
{const r=new T.Group();kus(r,kv(.5,.6,.28,.13),lesk(0x2f9a6a),0,0,0);kus(r,kv(.36,.24,.08,.04),mat(0x1f6d53),0,-.12,-.16);const f=new T.Group();kus(f,va(.09,.09,.36,18),mat(0x9fdcff,{roughness:.15}),0,0,0);kus(f,va(.05,.05,.09,12),lesk(0x1668d8),0,.22,0);f.position.set(.3,.15,.02);r.add(f);r.position.set(0,.34,-.3);tur.te.add(r)}
const fj=[0,1].map(()=>fajka(A,0x1fd870,1.5));
// pomoc: auto s kanistrami
const pom=cist(0xffffff,['HUMANITÁRNA','POMOC']);A.add(pom.g);pom.g.rotation.y=-YAW;
const kanister=()=>{const g=new T.Group();kus(g,kv(.34,.44,.22,.07),lesk(0x1e88e5),0,.22,0);kus(g,new T.TorusGeometry(.09,.026,8,18,PI),lesk(0x1565c0),0,.44,0);kus(g,va(.045,.045,.08,10),sv(0xffffff),.12,.47,0);A.add(g);return g};
const KA=[0,1,2,3,4,5].map(kanister),LP=[obcan(0),obcan(3)];LP.forEach(p=>{p.g.scale.setScalar(.82);A.add(p.g)});
const srdce=(()=>{const s=new T.Shape();s.moveTo(0,-.3);s.bezierCurveTo(-.5,0,-.4,.38,-.17,.36);s.bezierCurveTo(-.05,.35,0,.25,0,.18);s.bezierCurveTo(0,.25,.05,.35,.17,.36);s.bezierCurveTo(.4,.38,.5,0,0,-.3);const g=new T.Group();kus(g,new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),lesk(0xff3b5c));A.add(g);return g})();
const vidno=(o,...l)=>l.forEach(x=>x.visible=o);
const priprav=t=>{zav.position.x=2.05;vidno(false,stopZ,flasa,tur.g,...fj,pom.g,...KA,...LP.map(p=>p.g),srdce);vidno(true,C.g,U.g);rameno.rotation.z=0;maj.material.opacity=.35+.35*Math.max(0,Math.sin(t*7))};
// ---------- tri cesty preškrtnuté ----------
const B=izba({bg:['#101a55','#2c3f9a','#6a6fd0'],kon:0x86a8ff,R0:8,si:2.4,am:.6,hem:[0xdfe8ff,0x4a3a54]}),kB=kam();
kus(B,new T.BoxGeometry(30,.1,30),mat(0x28366e,{roughness:.9}),0,-.6,0).castShadow=false;
const police=[2.75,1.3,-.15].map((y,i)=>{const g=new T.Group();g.position.set(0,y,0);B.add(g);kus(g,kv(4.7,.14,1.3,.05),lesk([0x2757c4,0x6a3fb8,0x1f8a7a][i]),0,-.07,0);const s=new T.Group();napis(s,['AUTO','VLAK','POTRUBIE'][i],0,0,0,1.25,{v:100,f:'#1c2c55',bg:'#ffffff',pomer:3.2});s.position.set(-1.55,.55,.55);g.add(s);return g});
const au=cist(0xe8f2ff,['','VODA']);au.g.scale.setScalar(.6);au.g.position.set(.7,0,0);police[0].add(au.g);
const vag=new T.Group();{for(const z of[-.28,.28])kus(vag,kv(3,.06,.06,.01),lesk(0xb9c3d0),0,.03,z);for(let i=0;i<10;i++)kus(vag,kv(.12,.04,.8,.01),mat(0x6b4630),-1.35+i*.3,.0,0);
 const w=new T.Group();kus(w,kv(2.2,.12,.62,.03),mat(0x222a38),0,.36,0);kus(w,va(.37,.37,1.75,32),lesk(0x2a3348),0,.76,0,0,0,PI/2);for(const x of[-.875,.875])kus(w,gu(.37),lesk(0x2a3348),x,.76,0,0,0,0,[.4,1,1]);for(const x of[-.55,.55])kus(w,new T.TorusGeometry(.375,.028,8,32),ZL(),x,.76,0,0,PI/2);kus(w,va(.13,.13,.14,16),ZL(),0,1.15,0);napis(w,'VODA',0,.76,.4,.8,{v:150,pomer:2.4});vag.userData=[];for(const x of[-.82,-.5,.5,.82])for(const z of[-.28,.28]){const k=new T.Group();kus(k,va(.17,.17,.08,20),lesk(0x8d97a5),0,0,0,PI/2);kus(k,kv(.05,.3,.1,.01),mat(0x20283a));k.position.set(x,.23,z);w.add(k);vag.userData.push(k)}for(const s of[-1,1])kus(w,va(.06,.06,.2,10),mat(0x20283a),s*1.2,.36,0,0,0,PI/2);vag.add(w);vag.w=w}
vag.position.set(.6,0,0);police[1].add(vag);
const kvapky=[];{const p=police[2];kus(p,va(.24,.24,2.9,28),new T.MeshStandardMaterial({color:0x9fdcff,transparent:true,opacity:.45,roughness:.15}),.65,.5,0,0,0,PI/2);for(const x of[-.75,.2,1.15,2.05]){kus(p,va(.31,.31,.14,28),lesk(0xb9c3d0),x,.5,0,0,0,PI/2)}for(const x of[-.3,1.6])kus(p,kv(.16,.3,.4,.03),mat(0x222a38),x,.13,0);for(let i=0;i<8;i++)kvapky.push(kus(p,gu(.14,16),sv(0x2a9dff),0,.5,0,0,0,0,[1.4,1,1]))}
const xx=police.map(p=>{const k=krizik(p,.95);k.position.set(.65,.6,.9);return k});
const uB=navrh('ÚSTAVA');
const konec=pozvanie(()=>navrh('ÚSTAVA'));
film('fakticka',[
{kres:(t,d)=>{priprav(t);const u=os(t,-1.2,2.6);stoj(mix(5.2,0,u));C.g.position.y=.02+.015*Math.sin(t*22)*(1-u);
 U.z(t);U.g.position.set(-1.2,.06+skok(t,5,.08),3.6);U.g.rotation.y=.25+.1*Math.sin(t*2);poza(U,[.3,.5],[.5,1.6+.35*Math.sin(t*6),.6]);
 const v=t/d;pohlad(kA,[mix(-1.2,.6,v),mix(4.6,4.1,v),mix(17.4,15.8,v)],[0,1.5,0],-210);return[A,kA]},text:t=>{titul(t+1,['Voda v cisterne','za hranice?'],440,104);zdroj(Z)}},
{veta:1,kres:(t,d)=>{priprav(t);stoj(0);C.g.position.x+=.05*Math.sin(t*30)*(1-os(t,.2,.9));rameno.rotation.z=.04*Math.sin(t*18)*(1-os(t,0,.8));
 stopZ.visible=t>.15;stopZ.position.set(.9,2.85+.06*Math.sin(t*4),1.4);stopZ.scale.setScalar(k0(pruz(t,.15,.35))*(1+.05*Math.sin(t*7)));
 U.z(t);U.g.scale.setScalar(.8);const k=os(t,0,.5);U.g.position.set(mix(-1.2,-.75,k),.06+skok(t,4,.06),mix(3.6,3.7,k));U.g.rotation.y=.15+.08*Math.sin(t*2);poza(U,[.3,.5],[1.5,.4+.25*Math.sin(t*8),.2]);
 const v=t/d;pohlad(kA,[mix(.8,-.2,v),3.9,mix(15.6,14.4,v)],[0,1.6,0],-205);return[A,kA]},text:t=>{titul(t,['Nie.'],500,170,'#ff6b6b');riadok('zakazuje to priamo ústava',64,622,60,'#fff',700,os(t,.4,.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{U.g.scale.setScalar(.66);
 au.g.position.x=.7+.06*Math.sin(t*5);au.K.forEach(k=>k.rotation.z=-t*7);au.g.position.y=.012*Math.sin(t*20);
 vag.w.position.x=.12*Math.sin(t*2.4);vag.userData.forEach(k=>k.rotation.z=-t*6);
 kvapky.forEach((e,i)=>e.position.x=-.65+((t*.9+i*.325)%2.6));
 [.9,1.7,2.35].forEach((a,i)=>{xx[i].visible=t>a;xx[i].scale.setScalar(k0(pruz(t,a,.3))*(.9+.04*Math.sin(t*8+i)))});
 police.forEach((p,i)=>p.position.x=mix(i%2?6:-6,0,os(t,-.35+i*.15,.25+i*.15)));
 const v=t/d;pohlad(kB,[mix(-1.4,1,v),mix(3.4,3,v),mix(15.6,14.8,v)],[0,1.8,0],-215);return[B,kB]},text:t=>{titul(t,['Nesmie ísť'],450,118);riadok('ani jednou z týchto ciest',64,576,52,'#ffd76a',700,os(t,.4,.7));zdroj(Z)}},
{veta:3,kres:(t,d)=>{priprav(t);vidno(false,C.g);rameno.rotation.z=-1.35*os(t,-.1,.6);maj.material.opacity=0;
 flasa.visible=true;const a=os(t,.1,2.4);flasa.position.set(mix(-.9,-.75,a),.05+skok(t,8,.08)*(1-os(t,2.3,2.6))+skok(t,4,.04),mix(-2.5,2.9,a));flasa.scale.setScalar(1.05);flasa.rotation.z=.06*Math.sin(t*8);flasa.userData.forEach((n,i)=>n.rotation.x=a<1?.6*Math.sin(t*10+i*PI):0);
 tur.g.visible=t>1.7;const b=os(t,2,4.3);tur.z(1,t,2);tur.g.position.set(mix(.9,.75,b),.05,mix(-3.2,2.6,b));tur.g.scale.setScalar(1.05);tur.g.rotation.y=mix(-.5,-.75,os(t,3.6,4.3));chod(tur,t,b<1,8);poza(tur,[.3*Math.sin(t*8),.15],b<1?[-.3*Math.sin(t*8),.15]:[.3,2.4+.25*Math.sin(t*8),.3]);
 fj[0].visible=t>2;fj[0].position.set(-.95,2.0+.05*Math.sin(t*4),2.9);fj[0].scale.setScalar(1.5*k0(pruz(t,2,.35)));fj[1].visible=t>3.6;fj[1].position.set(.8,2.75+.05*Math.sin(t*4+2),2.6);fj[1].scale.setScalar(1.5*k0(pruz(t,3.6,.35)));
 U.z(t);U.g.scale.setScalar(.5);U.g.position.set(1.6,.06+skok(t,4,.05),3.3);U.g.rotation.y=-.45;poza(U,[.3,.5],[.6,2+.3*Math.sin(t*6),.3]);
 const v=t/d;pohlad(kA,[mix(-1,.8,v),mix(4.5,4,v),mix(16,14.6,v)],[0,1.5,0],-210);return[A,kA]},text:t=>{titul(t,['Výnimka'],450,128,'#7ff0b0');riadok('balená voda z obchodu',64,582,60,'#fff',700,os(t,.3,.6));riadok('a voda, ktorú si berieš na cestu',64,662,52,'#fff',700,os(t,2.2,2.5));zdroj(Z)}},
{veta:4,kres:(t,d)=>{priprav(t);vidno(false,C.g,U.g);zav.position.x=2.45;rameno.rotation.z=-1.35;maj.material.opacity=0;
 pom.g.visible=true;const o=os(t,2.3,4.6),dd=mix(1.5,-1.4,o);pom.g.position.set(-.25-SM[0]*dd,.02,-.55-SM[1]*dd);pom.K.forEach(k=>k.rotation.z=dd/.35);
 LP.forEach((p,i)=>{p.g.visible=true;p.z(1,t,i);p.g.position.set(i?1.5:-1.55,.05+skok(t+i,5,.06),i?1.0:2.5);p.g.rotation.y=i?-.55:.35;const w=.2*Math.sin(t*7+i*2);poza(p,[1.3+w,.15,.5],[1.3-w,.15,.5])});
 KA.forEach((k,i)=>{k.visible=true;const n=i%2,kde=[(n?1.35:-1.4)+(Math.floor(i/2)-1)*.36*(n?1:1),.04,(n?1.6:2.75)];const a=.2+i*.33,u=os(t,a,a+.7);k.visible=t>a;const zo=[C.g.position.x,1.9,-.2];k.position.set(mix(-.3,kde[0],u),mix(1.9,kde[1],u)+.9*Math.sin(u*PI),mix(.2,kde[2],u));k.rotation.set(0,(R(i)-.5)*.5,(1-u)*(i%2?2:-2))});
 srdce.visible=true;srdce.position.set(.15,2.95+.08*Math.sin(t*3),.6);srdce.scale.setScalar(1.15*k0(pruz(t,.1,.4))*(1+.08*Math.sin(t*6)));srdce.rotation.y=.4*Math.sin(t*2);
 const v=t/d;pohlad(kA,[mix(1,-.8,v),mix(4.6,4.2,v),mix(16.4,15,v)],[0,1.5,0],-210);return[A,kA]},text:t=>{titul(t,['Aj ako pomoc'],450,112,'#7ff0b0');riadok('ľuďom v núdzi',64,574,62,'#fff',700,os(t,.4,.7));zdroj(Z)}},
konec(5)]);
