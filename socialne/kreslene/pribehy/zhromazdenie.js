import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{navrh,sien,obcan,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 84/1990 Zb., § 1, 3, 5 a 10';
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

// ---------- obrázky na transparentoch ----------
const ikona=(q,co)=>{if(co===0){q.fillStyle='#e8244a';q.beginPath();q.moveTo(150,205);q.bezierCurveTo(20,120,60,20,150,85);q.bezierCurveTo(240,20,280,120,150,205);q.fill()}
 if(co===1){obd(q,137,125,26,95,8,'#7a4a24');for(const[x,y,r]of[[150,75,58],[105,110,45],[195,110,45],[150,115,48]]){q.fillStyle='#2f9a4a';q.beginPath();q.arc(x,y,r,0,7);q.fill()}}
 if(co===2){q.strokeStyle='#1c2c55';q.lineWidth=11;for(const x of[78,222]){q.beginPath();q.arc(x,155,52,0,7);q.stroke()}q.strokeStyle='#1668d8';q.beginPath();q.moveTo(78,155);q.lineTo(120,85);q.lineTo(195,85);q.lineTo(145,155);q.closePath();q.moveTo(120,85);q.lineTo(145,155);q.moveTo(222,155);q.lineTo(185,55);q.lineTo(215,55);q.moveTo(100,75);q.lineTo(135,75);q.stroke()}
 if(co===3){q.fillStyle='#ffb300';q.beginPath();q.arc(150,120,55,0,7);q.fill();q.strokeStyle='#ffb300';q.lineWidth=13;for(let i=0;i<8;i++){const a=i*PI/4;q.beginPath();q.moveTo(150+75*Math.cos(a),120+75*Math.sin(a));q.lineTo(150+102*Math.cos(a),120+102*Math.sin(a));q.stroke()}}};
const transp=(co,bg)=>{const g=new T.Group();kus(g,va(.035,.035,1.2,10),mat(0x9a6a45),0,-.55,0);kus(g,kv(1,.8,.07,.04),lesk(bg),0,.3,0);platno(g,.86,.68,300,238,q=>{obd(q,0,0,300,238,24,'#fffdf4');ikona(q,co)},0,.3,.045);return g};
// ---------- námestie ----------
const namestie=(n)=>{const C=svet({R0:10,n});chodnik(C,-.5,13);
 for(let i=0;i<9;i++){const h=2+1.5*R(i+5),x=(i-4)*1.65,c=[0xf4a259,0x8ecae6,0xf2cc8f,0x81b29a,0xd4a5c9][i%5];kus(C,kv(1.55,h,1,.04),mat(c,{roughness:.9}),x,h/2,-6.2);kus(C,new T.ConeGeometry(1.15,.8,4),mat(0x9a4a3a),x,h+.4,-6.2,0,PI/4,0,[1,1,.65]);for(let r=0;r<Math.floor(h/.6)-1;r++)for(const s of[-.34,.34])kus(C,kv(.3,.36,.03,.01),sv(0xffd98a),x+s,.75+r*.6,-5.68)}
 const g=new T.Group(),k2=mat(0xd9ccb0);kus(g,va(1.15,1.25,.36,40),k2,0,.18,0);kus(g,va(1.02,1.02,.06,40),lesk(0x6ac8f0),0,.37,0);kus(g,va(.18,.26,1.1,20),k2,0,.8,0);kus(g,va(.55,.3,.16,32),k2,0,1.42,0);kus(g,gu(.16),ZL(),0,1.66,0);g.position.set(0,0,-3.6);C.add(g);
 const voda=[...Array(10)].map(()=>kus(C,gu(.07,10),sv(0x8fd8ff),0,0,0));for(const x of[-3.3,3.3]){strom(C,x,-3.4,.95,x+5);lampa(C,x*.78,-1.6,x<0?0:PI)}C.traverse(o=>{if(o.isSprite)o.material.opacity=.2});
 return{C,zije:t=>voda.forEach((e,i)=>{const u=(t*.9+i/10)%1,a=i*2.4;e.position.set(Math.cos(a)*u*.8,1.7+1.1*u-2.3*u*u,-3.6+Math.sin(a)*u*.8)})}};
const N=namestie(['#2a4fb0','#7fa8ee','#ffc07a']),A=N.C,kA=kam();
const LU=[[-1.75,-1.3,0,0xffd23e],[-.6,-2,1,0x8ecae6],[.7,-1.8,2,0xff7a59],[1.8,-1.1,3,0x81e29a],[-1.15,.15,2,0xd4a5ff],[1.15,.25,0,0x8ecae6]].map(([x,z,co,bg],i)=>{const p=obcan(i);p.g.position.set(x,.06,z);p.g.scale.setScalar(.8);p.g.rotation.y=-x*.1;A.add(p.g);const tr=transp(co,bg);tr.scale.setScalar(i>3?.72:.85);tr.position.set(.52,2.35,.12);p.g.add(tr);return{p,tr}});
const org=clovek({tr:0xe8344a,no:0x2b3550,vl:0x3b2418,typ:'dlhe'});org.g.position.set(-.35,.06,1.7);org.g.scale.setScalar(.95);org.g.rotation.y=.25;A.add(org.g);
const meg=new T.Group();kus(meg,new T.ConeGeometry(.24,.5,24,1,true),new T.MeshStandardMaterial({color:0xffd23e,side:T.DoubleSide,roughness:.4}),0,0,.22,-PI/2);kus(meg,va(.06,.06,.2,14),mat(0x20283a),0,0,-.1,PI/2);A.add(meg);
const vlny=[0,1,2].map(()=>kus(A,new T.TorusGeometry(.2,.022,8,24,PI*.7),sv(0xffffff),0,0,0,0,0,-PI*.35));
const pov=new T.Group();kus(pov,kv(1.5,1.9,.08,.04),mat(0xfffdf4));platno(pov,1.42,1.82,400,512,q=>{obd(q,0,0,400,512,10,'#fffdf4');pis(q,'POVOLENIE',200,64,60,'#1c2c55');for(let i=0;i<7;i++){q.fillStyle='#9aa6c4';q.fillRect(40,130+i*44,i===6?180:320-(i%3)*30,14)}q.strokeStyle='#8a96b8';q.lineWidth=8;q.beginPath();q.arc(290,440,48,0,7);q.stroke()},0,0,.05);const povX=krizik(pov,1.55);povX.position.z=.14;A.add(pov);
const konf=[...Array(60)].map((_,i)=>kus(A,new T.PlaneGeometry(.11,.07),sv([0xffd23e,0xff5a6a,0x5ad0ff,0x6ef0a0,0xd49bff][i%5]),0,0,0));konf.forEach(e=>{e.material.side=T.DoubleSide;e.castShadow=false});
const namA=(t,radost)=>{N.zije(t);LU.forEach(({p,tr},i)=>{p.z(1,t,i);const h=skok(t+i*.23,radost?8:4,radost?.14:.05);p.g.position.y=.06+h;tr.rotation.z=.14*Math.sin(t*3.2+i*1.7);p.h.rotation.y=.15*Math.sin(t*1.7+i);poza(p,[.15,.25],[.3,2.6+.06*Math.sin(t*5+i),.25])});
 org.z(1,t,7);org.g.position.y=.06+skok(t,5,.06);poza(org,[.3,2+.4*Math.sin(t*6),.6],[1.45,.1,1]);meg.position.set(.02,1.48+skok(t,5,.06),2.3);meg.rotation.y=.55+.08*Math.sin(t*2);vlny.forEach((e,i)=>{const u=(t*1.3+i/3)%1;e.position.set(.35+u*.6,1.48,2.75+u*.35);e.scale.setScalar(.6+u*1.5);e.rotation.y=-.7})};
// ---------- kto môže zvolať ----------
const B=izba({bg:['#3a1055','#7a2f8a','#d06a90'],kon:0xffb0e0,R0:8,si:2.4,am:.6,hem:[0xffe8f8,0x4a2a54]}),kB=kam();
kus(B,new T.BoxGeometry(30,.1,30),mat(0x4a2458,{roughness:.9}),0,-.6,0).castShadow=false;
const police=[['OBČAN',0x2757c4],['FIRMA',0x1f8a7a],['SKUPINA',0xc2573c]].map(([n,c],i)=>{const g=new T.Group();g.position.set(0,[2.75,1.25,-.25][i],0);B.add(g);kus(g,kv(4.7,.16,1.3,.06),lesk(c),0,-.08,0);const s=new T.Group();napis(s,n,0,0,0,1.5,{v:100,f:'#1c2c55',bg:'#ffffff',pomer:3.2});s.position.set(-1.38,.62,.55);g.add(s);return g});
const obc=obcan(0);obc.g.scale.setScalar(.66);obc.g.position.set(.45,0,0);police[0].add(obc.g);
const vek=new T.Group();napis(vek,'nad 18 rokov',0,0,0,1.5,{v:90,f:'#06251b',bg:'#7ff0b0',pomer:3.6});vek.position.set(1.5,.75,.5);police[0].add(vek);
const firma=new T.Group();kus(firma,kv(1.5,1,.6,.05),mat(0xf2e4c4),0,.5,0);kus(firma,kv(1.62,.14,.72,.04),lesk(0x24305c),0,1.07,0);for(const x of[-.48,.48])for(const y of[.32,.74])kus(firma,kv(.3,.26,.04,.02),sv(0x8fd8ff),x,y,.31);kus(firma,kv(.34,.62,.04,.02),mat(0x7a3f22),0,.31,.31);firma.position.set(.7,0,0);police[1].add(firma);
const sk=[0,1,2].map(i=>{const p=obcan([1,3,6][i]);p.g.scale.setScalar(.62);p.g.position.set([-.05,.65,1.35][i],0,i===1?.2:0);police[2].add(p.g);return p});
// ---------- obecný úrad a 5 dní ----------
const C=svet({R0:10,n:['#1c3f9a','#5c9ae0','#ffd0a0']}),kC=kam();chodnik(C,0,10);
{const g=new T.Group();g.position.set(0,0,-2.6);C.add(g);kus(g,kv(3.9,3.2,1,.06),mat(0xf2cc8f,{roughness:.9}),0,1.6,0);kus(g,new T.ConeGeometry(2.8,.9,4),mat(0x9a4a3a),0,3.65,0,0,PI/4,0,[1,1,.4]);for(const x of[-1.4,-.5,.5,1.4])kus(g,kv(.5,.6,.05,.02),sv(0xffe0a0),x,1.95,.52);kus(g,kv(3,.52,.1,.05),lesk(0x2757c4),0,2.8,.55);napis(g,'OBECNÝ ÚRAD',0,2.8,.62,2.9,{v:84,f:'#fff',pomer:5.8})}
for(const x of[-3,3])strom(C,x,-2.6,.9,x+4);
const tab=new T.Group();for(const x of[-2,2])kus(tab,va(.06,.06,.6,10),mat(TD),x,.3,0);kus(tab,kv(4.5,1.45,.12,.07),mat(0x141c44),0,1.22,0);kus(tab,kv(4.58,.1,.16,.04),lesk(0xe8344a),0,1.98,0);tab.position.set(0,0,.9);C.add(tab);
const DNI=[1,2,3,4,5].map(i=>{const g=new T.Group();g.position.set((i-3)*.86,1.2,.08);tab.add(g);kus(g,kv(.76,1.05,.05,.05),mat(0xfffdf4));platno(g,.72,1,216,300,q=>{obd(q,8,8,200,72,18,'#e8344a');pis(q,'DEŇ',108,46,50,'#fff');pis(q,String(i),108,150,120,'#1c2c55')},0,0,.028);const f=fajka(g,0x1fa860,1);f.position.set(0,-.33,.08);return{g,f}});if(DNI.length!==5)throw new Error('dní nie je 5');
const obalka=()=>{const g=new T.Group();kus(g,kv(.9,.6,.06,.02),mat(0xfffdf4));for(const d of[-1,1])kus(g,kv(.54,.025,.02,.005),mat(0xb08a4a),d*.215,.1,.035,0,0,-d*.55);kus(g,va(.09,.09,.03,20),lesk(0xe8344a),0,-.03,.05,PI/2);return g};
const list=obalka();C.add(list);const pis1=clovek({tr:0xe8344a,no:0x2b3550,vl:0x3b2418,typ:'dlhe'});pis1.g.scale.setScalar(.72);C.add(pis1.g);
// ---------- tlačivo ----------
const D=izba({bg:['#063a3a','#11756a','#3ab8a0'],kon:0x86ffe0,R0:8,si:2.3}),kD=kam();
kus(D,new T.BoxGeometry(30,.1,30),mat(0x1d4a48,{roughness:.9}),0,-.6,0).castShadow=false;
const tl=new T.Group();tl.position.set(0,1.65,0);D.add(tl);kus(tl,kv(4,3.9,.14,.08),mat(0x8b5a2b),0,0,-.08);kus(tl,kv(3.76,3.66,.05,.03),mat(0xfffdf4),0,-.04,.02);kus(tl,kv(1.2,.28,.14,.06),lesk(0xb9c3d0),0,1.93,.04);napis(tl,'OZNÁMENIE OBCI',0,1.38,.06,2.9,{v:80,f:'#1c2c55',pomer:6,sv:false});
const RIAD=['PREČO?','KDE?','KEDY?'].map((n,i)=>{const y=.52-i*.94;kus(tl,kv(3.4,.8,.02,.06),mat([0xffe8c8,0xd8eaff,0xdcf6dc][i]),0,y,.055);const s=new T.Group();napis(s,n,0,0,0,1.3,{v:130,f:'#1c2c55',pomer:2.8,sv:false});s.position.set(-.98,y,.08);tl.add(s);const c=[0,1].map(k=>kus(tl,kv(1.5-k*.4,.09,.02,.01),mat(0x2757c4),0,y+.13-k*.27,.08));const f=fajka(tl,0x1fa860,.8);f.position.set(1.5,y,.1);return{y,c,f}});
const pero=new T.Group();kus(pero,va(.07,.07,.9,14),lesk(0xe8344a),0,.52,0);kus(pero,new T.ConeGeometry(.07,.18,14),ZL(),0,-.02,0,PI);tl.add(pero);
const konec=pozvanie(()=>navrh('ZÁKON'));
film('fakticka',[
{kres:(t,d)=>{namA(t,false);pov.visible=false;konf.forEach(e=>e.visible=false);const v=t/d;pohlad(kA,[mix(-1.5,1,v),mix(4.4,3.8,v),mix(16.4,15,v)],[0,1.7,0],-215);return[A,kA]},text:t=>{titul(t+1,['Zhromaždenie','na námestí'],440,104);riadok('Treba ti povolenie?',64,662,64,'#ffd76a',700,os(t,1.6,1.9));zdroj(Z)}},
{veta:1,kres:(t,d)=>{namA(t,true);pov.visible=true;const p=pruz(t,0,.35),pad=os(t,1.9,2.8);pov.position.set(.75+pad*1.6,2.15+.06*Math.sin(t*4)-pad*1.4,2.4);pov.rotation.set(0,.25*Math.sin(t*2.2),-.08-pad*1.2);pov.scale.setScalar(k0(p)*(1-.3*pad)*.85);povX.visible=t>.4;povX.scale.setScalar(1.55*k0(pruz(t,.4,.3)));
 konf.forEach((e,i)=>{e.visible=t>.7;const u=(t*(.28+.16*R(i))+R(i+5))%1;e.position.set(-2.6+5.2*R(i+2)+.2*Math.sin(t*3+i),4.6*(1-u),-1+3*R(i+8));e.rotation.set(t*4+i,t*3+i*2,t+i)});
 const v=t/d;pohlad(kA,[mix(.9,-.6,v),3.7,mix(15,13.8,v)],[0,1.65,0],-215);return[A,kA]},text:t=>{titul(t,['Nie.'],500,170,'#7ff0b0');riadok('povolenie netreba,',64,612,60,'#fff',700,os(t,.4,.7));riadok('právo máš zo zákona',64,690,60,'#fff',700,os(t,1.2,1.5));zdroj(Z)}},
{veta:2,kres:(t,d)=>{[0,2.7,3.6].forEach((a,i)=>{police[i].position.x=mix(i%2?6:-6,0,os(t,a-.3,a+.25))});
 obc.z(1,t,1);poza(obc,[.3,.4],[.6,2.2+.3*Math.sin(t*7),.4]);obc.g.position.y=skok(t,5,.06);vek.scale.setScalar(k0(pruz(t,1.5,.35))*(1+.05*Math.sin(t*6)));vek.visible=t>1.5;
 firma.scale.setScalar(1+.04*Math.sin(t*5));sk.forEach((p,i)=>{p.z(1,t,i);p.g.position.y=skok(t+i*.3,6,.1);poza(p,[.3,.5],i===1?[.4,2.5+.2*Math.sin(t*8),.2]:[.3,.5])});
 const v=t/d;pohlad(kB,[mix(-1.4,1.1,v),mix(3.6,3.1,v),mix(15.8,14.8,v)],[0,1.8,0],-215);return[B,kB]},text:t=>{titul(t,['Kto ho','môže zvolať?'],440,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const let_=os(t,.5,1.8);list.visible=t<1.85;list.position.set(mix(-1.5,.0,let_),mix(2.3,1.9,let_)+1.3*Math.sin(let_*PI),mix(2,-1.9,let_));list.rotation.set(0,0,(1-let_)*.25*Math.sin(t*6)+let_*2*PI);list.scale.setScalar(1-.45*os(t,1.5,1.85));
 pis1.z(1,t,2);pis1.g.visible=t<1.75;pis1.g.position.set(-1.7-2.2*os(t,1,1.7),.05+skok(t,4,.05),2.2);pis1.g.rotation.y=.5;poza(pis1,[.3,.4],t<.6?[1.5,.5,.4]:[.4,2.3+.3*Math.sin(t*8),.3]);
 DNI.forEach((k,i)=>{const a=1.5+i*.35;k.f.visible=t>a;k.f.scale.setScalar(k0(pruz(t,a,.25)));k.g.scale.setScalar(1+.1*Math.sin(clamp((t-a)/.4)*PI))});
 const v=t/d;pohlad(kC,[mix(1.2,-.8,v),mix(4.2,3.7,v),mix(16,14.8,v)],[0,1.7,0],-215);return[C,kC]},text:t=>{titul(t,['Písomne','to oznám obci'],440,104);riadok('aspoň 5 dní vopred',64,662,64,'#ffd76a',700,os(t,1.7,2));zdroj(Z)}},
{veta:4,kres:(t,d)=>{let px=-.4,py=.9;RIAD.forEach((r,i)=>{const a=.1+i*.65;r.c.forEach((e,k)=>{const u=os(t,a+k*.25,a+k*.25+.3),w=1.5-k*.4;e.visible=u>0;e.scale.x=k0(u);e.position.x=-.3+w*u/2;if(u>0&&u<1){px=-.3+w*u;py=e.position.y}else if(u>=1){px=-.3+w;py=e.position.y}});r.f.visible=t>a+.5;r.f.scale.setScalar(.8*k0(pruz(t,a+.5,.25)))});
 pero.position.set(px+.04*Math.sin(t*30),py+.03*Math.sin(t*23),.16);pero.rotation.z=-.6;tl.rotation.y=.07*Math.sin(t*2);
 const v=t/d;pohlad(kD,[mix(-1,.8,v),2.8,mix(15.6,14.4,v)],[0,1.65,0],-220);return[D,kD]},text:t=>{titul(t,['Napíš'],480,140);riadok('prečo, kde a kedy',64,600,66,'#ffd76a',700,os(t,.2,.5));zdroj(Z)}},
konec(5)]);
