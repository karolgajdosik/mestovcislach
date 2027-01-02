import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,strom,smrek,trava,chodnik,lampa,plot,strecha,okno,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const Z='Zákon č. 543/2002 Z. z., § 47',ZL='#ffd23e',V3=(x,y,z)=>new T.Vector3(x,y,z);
const urad=(s,x,z,m=1,ny=2.14)=>{const g=new T.Group(),c=mat(0xf4cf7a,{roughness:.9}),b=mat(0xfff6e2,{roughness:.9});kus(g,kv(5,3.2,2.4,.06),c,0,1.6,0);kus(g,kv(5.16,.4,2.56,.04),mat(0x8d7f74),0,.2,0);kus(g,kv(5.16,.16,2.56,.04),b,0,1.85,0);kus(g,kv(5.2,.22,2.6,.05),b,0,3.25,0);strecha(g,0xb8442f,5.5,3,1.1,3.3);
 for(const q of[-1.85,-.95,.95,1.85])for(const y of[1.05,2.55]){kus(g,kv(.62,.82,.08,.1),b,q,y,1.2);kus(g,new T.PlaneGeometry(.46,.66),sv(0xffd98a),q,y,1.245).castShadow=false;kus(g,kv(.04,.66,.02,.005),b,q,y,1.255);kus(g,kv(.46,.04,.02,.005),b,q,y,1.255)}
 kus(g,kv(.92,1.5,.1,.3),b,0,.78,1.2);kus(g,kv(.72,1.34,.1,.25),mat(0x6a3a22),0,.72,1.24);kus(g,kv(1.5,.14,.6,.03),mat(0xb9b0a4),0,.07,1.5);napis(g,'OBECNÝ ÚRAD',0,ny,ny>3?1.72:1.3,2.5,{v:72,f:'#1c2a50',bg:'#fff6e2',pomer:5.6});svit(g,0xffc070,0,1.6,1.6,1.8,.3);
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const okolie=(s,domy=true)=>{for(const[x,z,v]of[[-4.6,-3.5,1.1],[4.7,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(domy){domcek(s,-4.9,-7.2,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5,-7.6,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const zahrada=(o={})=>{const s=svet({sl:[-6,10,9],R0:10,n:['#28468c','#78a0d8','#ffd0a0'],hm:0xc0b8c4,si:2.8,...o});trava(s,2400,-7,7,-3,9);for(let i=0;i<150;i++)kus(s,gu(.05,8),mat([0xffe25a,0xffffff,0xff7aa0,0xb59cff][i%4]),mix(-6,6,R(i+11)),.08,mix(1.8,7,R(i+511)));return s};
/** Hrubý strom s kmeňom polomeru r; koruna začína až nad h. Vracia korunu, aby sa dala hýbať. */
const hruby=(s,x,z,r=.5,h=3,m=1)=>{const g=new T.Group(),k=mat(0x7a4f34,{roughness:1}),t=mat(0x5a3824,{roughness:1});kus(g,va(r*.9,r,h,28),k,0,h/2,0);
 for(let i=0;i<14;i++){const a=i*2.4,y=.35+R(i)*(h-.8);kus(g,ka(.022,.22+.3*R(i+3)),t,Math.sin(a)*r*.95,y,Math.cos(a)*r*.95)}
 for(let i=0;i<6;i++){const a=i*1.05+.3;kus(g,ka(r*.2,r*.8),k,Math.sin(a)*r*.98,.1,Math.cos(a)*r*.98,PI/2-.25,a,0).rotation.order='YXZ'}
 for(const q of[-1,1])kus(g,va(r*.22,r*.4,1.3,12),k,q*r*.75,h+.25,0,0,0,-q*.65);
 const ko=new T.Group();ko.position.y=h+.85;g.add(ko);for(let j=0;j<16;j++){const a=j*2.4,q=j?1.35*Math.sqrt(j/16)+.15:0;kus(ko,new T.IcosahedronGeometry(.7+.2*R(j+5),5),mat([0x4f9b45,0x67b04c,0x3f8a48][j%3],{roughness:1}),Math.cos(a)*q,.25*Math.sin(j*1.7)+(j?0:.35),Math.sin(a)*q*.6)}
 g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return ko};
const tyc=(s,m,r=.02)=>{const e=kus(s,va(r,r,1,8),m);return(a,b)=>{const d=b.clone().sub(a),l=d.length();e.position.copy(a).addScaledVector(d,.5);e.scale.set(1,Math.max(.001,l),1);e.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize())}};
const drz=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.33,0))};
/** Páska okolo kmeňa s tabuľkou, voliteľne so zelenou fajkou. */
const paska=(s,x,z,r,y,text,fajka)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);kus(g,new T.CylinderGeometry(r*.97,r*.97,.16,32,1,true),mat(0xffd23e,{side:T.DoubleSide}));
 const t=new T.Group();t.position.set(0,-.46,r+.1);g.add(t);kus(t,kv(1.5,.62,.08,.08),lesk(0xffd23e));napis(t,text,0,0,.05,1.4,{v:150,f:'#1c2a50',pomer:2.7});
 let f;if(fajka){f=new T.Group();f.position.set(.78,.34,.09);t.add(f);kus(f,va(.28,.28,.08,32),lesk(0x1fa050),0,0,0,PI/2);kus(f,kv(.09,.2,.03,.01),sv(0xffffff),-.09,-.04,.06,0,0,.75);kus(f,kv(.09,.34,.03,.01),sv(0xffffff),.06,.02,.06,0,0,-.65)}return{g,t,f}};
const otaznik=s=>{const g=new T.Group();kus(g,va(.45,.45,.14,36),lesk(0xffd23e),0,0,0,PI/2);kus(g,new T.ConeGeometry(.15,.34,3),lesk(0xffd23e),-.22,-.48,0,PI,0,-.45,[1,1,.35]);napis(g,'?',0,0,.09,1.5,{v:330,f:'#1c2a50',pomer:1.1});s.add(g);return g};
const pila=()=>{const g=new T.Group(),sh=new T.Shape([[.1,.09],[1.05,.04],[1.05,-.07],[.98,-.13],[.91,-.08],[.84,-.14],[.77,-.09],[.7,-.15],[.63,-.1],[.56,-.16],[.49,-.11],[.42,-.17],[.35,-.12],[.28,-.18],[.21,-.13],[.1,-.18]].map(p=>new T.Vector2(...p))),e=new T.ExtrudeGeometry(sh,{depth:.025,bevelEnabled:false});kus(g,e,mat(0xdfe6ee,{roughness:.25,metalness:.6}),0,0,-.012);const d=lesk(0xe8642a);kus(g,new T.TorusGeometry(.13,.055,12,24),d,0,-.02,0);return g};
// ========== 0: postava s pílou pri hrubom strome ==========
const z0=(()=>{const s=zahrada();okolie(s);plot(s,-6,6,-2.9);const ko=hruby(s,.85,-.4,.55,2.7);const p=clovek({tr:0xe86a4a,typ:'kratke'});p.g.scale.setScalar(1.25);s.add(p.g);const pi=pila();pi.scale.setScalar(.95);s.add(pi);const ot=otaznik(s);return{s,ko,p,pi,ot}})(),k0=kam(35);
// ========== 1: meranie vo výške 130 cm ==========
const R1=.55,H1=1.82;
const z1=(()=>{const s=zahrada({n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0});okolie(s);plot(s,-6,6,-3.4);const ko=hruby(s,.3,0,R1,2.75);
 const t=kan(256,32,q=>{q.fillStyle='#ffd23e';q.fillRect(0,0,256,32);q.fillStyle='#1c2030';for(let i=0;i<64;i++)q.fillRect(i*4,0,1.5,i%5?10:18)});t.wrapS=T.RepeatWrapping;t.repeat.set(2,1);
 const pas=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({map:t,roughness:.6,side:T.DoubleSide}));pas.position.set(.3,H1,0);s.add(pas);const zv=tyc(s,mat(0xffd23e),.028);
 const p=clovek({tr:0x3fae8a,typ:'dlhe',vl:0x7a3a1c});p.g.scale.setScalar(1.22);p.g.position.set(1.72,.02,.35);p.g.rotation.y=-.35;s.add(p.g);
 const m=sv(0xffffff),cz=R1+.15,li=tyc(s,m,.028),hr=tyc(s,m,.024),dol=tyc(s,m,.024);const sp=[kus(s,new T.ConeGeometry(.085,.2,16),m),kus(s,new T.ConeGeometry(.085,.2,16),m,0,0,0,PI)];
 const st=new T.Group();st.position.set(-1.32,.95,cz);s.add(st);kus(st,kv(1.2,.56,.08,.08),lesk(0x1c3a66));napis(st,'130 cm',0,0,.05,1.14,{v:130,f:'#ffd23e',pomer:2.5});return{s,ko,pas,zv,p,li,hr,dol,sp,st,cz}})(),k1=kam(35);
// ========== 2: záhrada pri dome ==========
const z2=(()=>{const s=zahrada();okolie(s,false);domcek(s,-1.55,-3.2,0xf6e6c2,0xb8442f,.35,1.75);domcek(s,3.7,-6.8,0xc7d6e8,0x8a3b2d,-.25,1.7);domcek(s,-4.8,-7.5,0xe8b4a0,0xa65a42,.25,1.7);plot(s,-6,6,-1.9,0xc08a58);
 const ko=hruby(s,.75,.2,.25,2.65,1);const pa=paska(s,.75,.2,.26,1.85,'do 80 cm',true);
 const p=clovek({tr:0x8a5ac8,typ:'strapate',vl:0x5a3418});p.g.scale.setScalar(1.05);p.g.position.set(-1.35,.02,1.1);p.g.rotation.y=.4;s.add(p.g);
 const vt=[0,1,2].map(i=>{const g=new T.Group();kus(g,gu(.05,10),mat(0x2b3550),0,0,0,0,0,0,[1,1,1.6]);const w=[-1,1].map(q=>{const a=new T.Group();kus(a,gu(.1,12),lesk([0xffa62b,0xff6f9a,0x6fd0ff][i]),q*.1,0,0,0,0,0,[1,.15,.8]);g.add(a);return a});s.add(g);return{g,w}});return{s,ko,pa,p,vt}})(),k2=kam(35);
// ========== 3: pozemok určený na výstavbu ==========
const z3=(()=>{const s=zahrada({n:['#2a4a9a','#80a8e0','#ffc8a0'],hm:0xc4b8c0});okolie(s);const ko=hruby(s,.8,-.4,.2,2.8);const pa=paska(s,.8,-.4,.21,2.55,'do 60 cm');
 kus(s,new T.BoxGeometry(3.4,.03,2.4),mat(0xb98a58,{roughness:1}),-.5,.02,.6).castShadow=false;
 const K=[[-2.1,-.5],[-.45,-.5],[1.15,-.5+.02],[1.15,1.75],[-.45,1.75],[-2.1,1.75]].filter((_,i)=>i!==2);K.splice(2,0,[.35,-.5]);K[3]=[.35,1.75];
 const R4=[[-2.1,-.5],[.35,-.5],[.35,1.75],[-2.1,1.75]];for(const[x,z]of R4){kus(s,va(.05,.035,.55,8),mat(0xc99a62),x,.27,z);kus(s,va(.056,.056,.1,8),lesk(0xd8152f),x,.55,z)}R4.forEach((a,i)=>{const b=R4[(i+1)%4];tyc(s,sv(0xffffff),.012)(V3(a[0],.45,a[1]),V3(b[0],.45,b[1]))});
 const v=new T.Group();v.position.set(-1.25,0,.35);v.rotation.y=.25;s.add(v);for(const x of[-.55,.55])kus(v,va(.035,.045,1.5,8),mat(0x6a4228),x,.72,-.06);kus(v,kv(1.45,1.05,.07,.04),mat(0x1b4f9a),0,1.55,0);const b=sv(0xe8f4ff),ln=(w,h,x,y)=>kus(v,kv(w,h,.012,.004),b,x,1.55+y,.042);ln(1.05,.025,0,-.32);ln(1.05,.025,0,.1);ln(.025,.42,-.52,-.11);ln(.025,.42,.52,-.11);ln(.025,.42,.06,-.11);ln(.64,.025,-.27,.25);ln(.64,.025,.27,.25);kus(v,kv(.62,.025,.012,.004),b,-.25,1.8,.043,0,0,.5);kus(v,kv(.62,.025,.012,.004),b,.25,1.8,.043,0,0,-.5);ln(.16,.2,-.25,-.21);ln(.16,.12,.3,-.1);
 const p=clovek({tr:0xffa62b,typ:'kratke',vl:0x2a1c14});p.g.scale.setScalar(.92);p.g.position.set(1.6,.02,1.25);p.g.rotation.y=-.5;s.add(p.g);const he=new T.Group();kus(he,new T.SphereGeometry(.375,28,14,0,2*PI,0,PI/2),lesk(0xffc814),0,.14,-.01);kus(he,va(.42,.42,.035,32),lesk(0xffc814),0,.15,.02);p.h.add(he);return{s,ko,pa,p,v}})(),k3=kam(35);
// ========== 4: žiadosť na obecnom úrade ==========
const z4=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#1c2c70','#6a7ac0','#ffc090'],hm:0xc8a8a0,si:2.7});urad(s,-1.05,-4.6,.8,3.2);okolie(s,false);chodnik(s,.7,4.4,30);trava(s,900,-7,7,3,9);lampa(s,-3.1,-1);const ko=hruby(s,1.6,-.6,.48,2.6);
 const p=clovek({tr:0x3f7fd0,typ:'kratke',vl:0x3b2418});p.g.scale.setScalar(1.25);s.add(p.g);
 const li=new T.Group();s.add(li);kus(li,kv(1.12,.86,.04,.03),mat(0xfffaf0,{emissive:0x333333}));napis(li,'Žiadosť',0,.22,.028,1.02,{v:130,f:'#1c2a50',pomer:3.4});napis(li,'o súhlas',0,-.06,.029,1.02,{v:130,f:'#1c2a50',pomer:3.4});for(let i=0;i<2;i++)kus(li,kv(.8,.022,.006,.003),mat(0x8a96b8),0,-.25-i*.09,.024);return{s,ko,p,li}})(),k4=kam(35);
// ========== 5: záver ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:10,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});urad(s,0,-5.6,.95);okolie(s);chodnik(s,.8,7,30);trava(s,1500,-7,7,4.6,9);lampa(s,-2.9,-.8);lampa(s,2.9,-.8,PI);strom(s,-2,-.9,.75,3);strom(s,2.05,-1.1,.7,6);
 const m=maskot();m.g.position.set(0,.06,1.3);m.g.scale.setScalar(1.25);s.add(m.g);const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p;z.ko.rotation.z=.015*Math.sin(t*1.8);p.g.position.set(-1.15,.02,.65);p.g.rotation.y=.4;p.z(-.2,t);p.h.rotation.z=.12*Math.sin(t*1.9);p.h.rotation.y=.2*Math.sin(t*1.2);
  poza(p,[.15,.25,.2],[.55+.07*Math.sin(t*2.6),.22,.7]);const h=drz(p,1);z.pi.position.copy(h);z.pi.rotation.set(0,-.15,.22+.06*Math.sin(t*2.6));
  z.ot.position.set(-1.2,3.3+.07*Math.sin(t*3.5),.65);z.ot.scale.setScalar(Math.max(.001,pruz(t,.5,.45))*.9);z.ot.rotation.z=.1*Math.sin(t*2.6);
  pohlad(k0,[mix(-1.5,.8,os(t,-.5,d)),mix(4.4,3.8,u),mix(14.6,13.2,u)],[0,1.7,0],-170);return[z.s,k0]},
 text:(t,d)=>{titul(t+1,['Vyrúbať strom','na záhrade?'],440,96);riadok('Niekedy treba súhlas.',64,660,62,ZL,700,os(t,d*.6,d*.6+.3));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,p=z.p;z.ko.rotation.z=.012*Math.sin(t*1.8);const k=os(t,.2,2.2);z.pas.geometry.dispose();z.pas.geometry=new T.CylinderGeometry(R1+.01,R1+.01,.15,48,1,true,PI/2,Math.max(.05,2*PI*k));
  p.z(.6,t);poza(p,[.35,1.75,.15],[.1,.25+.05*Math.sin(t*2),.2]);p.h.rotation.z=.08*Math.sin(t*2.2);const h=drz(p,0);z.zv(new T.Vector3(.3+R1,H1,.04),h);
  const g=os(t,.1,1.2),y=mix(.25,H1,g),x=-.52;z.li(V3(x,.03,z.cz),V3(x,y,z.cz));z.dol(V3(x-.17,.03,z.cz),V3(x+.17,.03,z.cz));z.hr(V3(x-.17,y,z.cz),V3(.28,y,z.cz));z.sp[0].position.set(x,y-.11,z.cz);z.sp[1].position.set(x,.14,z.cz);
  z.st.scale.setScalar(1+.07*Math.max(0,Math.sin((t-1.6)*4))*os(t,1.6,2));
  pohlad(k1,[mix(-.9,.9,os(t,-.3,d)),mix(3,2.6,u),mix(13.8,12.6,u)],[0,1.55,0],-190);return[z.s,k1]},
 text:t=>{titul(t+.3,['Rozhoduje','obvod kmeňa'],430,94);riadok('meraný 130 cm nad zemou',64,654,62,ZL,700,os(t,1.4,1.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,p=z.p;z.ko.rotation.z=.02*Math.sin(t*2);p.z(1,t);const w=os(t,1,1.5);poza(p,[.1,.22,.15],[.2,mix(.22,2.5+.25*Math.sin(t*8),w),.25]);p.g.position.y=.02+.07*Math.abs(Math.sin(t*4))*w;
  z.pa.t.scale.setScalar(Math.max(.001,pruz(t+.15,.15,.4)));z.pa.f.scale.setScalar(Math.max(.001,pruz(t,1.6,.45))*(1+.06*Math.sin(t*5)));
  z.vt.forEach((v,i)=>{v.g.position.set(-.6+i*.9+.5*Math.sin(t*1.3+i*2),2.5+.35*Math.sin(t*2.1+i),.8+.2*Math.cos(t+i));v.g.rotation.x=.5;v.w.forEach((a,j)=>a.rotation.z=(j?1:-1)*.9*Math.sin(t*18+i))});
  pohlad(k2,[mix(1.4,-.9,os(t,-.3,d)),mix(4.4,3.9,u),mix(14.4,13,u)],[0,1.55,0],-180);return[z.s,k2]},
 text:t=>{titul(t+.3,['Súhlas netreba'],430,100);riadok('na záhrade v obci',64,540,70,ZL,700,os(t,.3,.6));riadok('obvod kmeňa vo výške 130 cm',64,616,44,'#fff',500,os(t,1.2,1.5));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,p=z.p;z.ko.rotation.z=.02*Math.sin(t*2);p.z(.5,t);poza(p,[.9,.2+.04*Math.sin(t*3),.5],[.15,.25,.2]);p.h.rotation.y=-.25*os(t,1,1.8)+.3*os(t,3,3.8);
  z.pa.t.scale.setScalar(Math.max(.001,pruz(t+.1,.5,.45))*(1+.05*Math.max(0,Math.sin(t*4-2))));
  pohlad(k3,[mix(-1.5,1.3,os(t,-.3,d)),mix(5.2,4.4,u),mix(14.6,13,u)],[0,1.35,0],-175);return[z.s,k3]},
 text:t=>{titul(t+.3,['Pozemok určený','na výstavbu'],430,88);riadok('podľa územného plánu obce',64,642,56,ZL,700,os(t,.5,.8));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4,p=z.p;z.ko.rotation.z=.015*Math.sin(t*2);const ide=os(t,0,1.7),go=t<1.7?1:0;p.g.position.set(mix(-1.55,-.55,ide),.07+.05*Math.abs(Math.sin(t*9))*go,mix(.2,1.2,ide));p.g.rotation.y=mix(.75,.12,os(t,1.3,1.9));p.nohy.forEach((n,j)=>n.rotation.x=.5*Math.sin(t*9+j*PI)*go);p.z(1,t);
  const up=os(t,1.5,2.1);poza(p,[mix(.7,1.05,up),.04,.55],[mix(.7,1.05,up),.04,.55]);const a=drz(p,0),b=drz(p,1);z.li.position.copy(a.add(b).multiplyScalar(.5)).add(V3(0,.06,.14));z.li.rotation.set(-.1,p.g.rotation.y*.6,.02*Math.sin(t*5));z.li.scale.setScalar(1.08);
  pohlad(k4,[mix(1.1,-.6,os(t,-.3,d)),mix(3.8,3.5,u),mix(14,12.8,u)],[0,1.65,0],-180);return[z.s,k4]},
 text:t=>{titul(t+.3,['Hrubší strom?'],440,104);riadok('Požiadaj o súhlas obec.',64,550,64,ZL,700,os(t,.4,.7));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.hv.forEach((h,i)=>{const q=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*q,-3+R(i+5)*3);h.material.opacity=.8*Math.sin(q*PI)});
  pohlad(k5,[mix(1.4,-1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.6,u)],[0,2,0],-50);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
