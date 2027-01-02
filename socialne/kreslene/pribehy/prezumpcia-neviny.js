import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{zakonnik,sien,obcan,DR,TD}from'../svet-fakticka.js';
const ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t);
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const pis=(q,s,x,y,v,f,a='center')=>{q.fillStyle=f;q.font=`700 ${v}px SG`;q.textAlign=a;q.textBaseline='middle';q.fillText(s,x,y)};
const obd=(q,x,y,w,h,r,f)=>{q.fillStyle=f;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const skup=(s,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);return g};
const fajka=(g,c=0x1fd870,m=1)=>{const f=new T.Group();kus(f,kv(.1,.24,.06,.025),sv(c),-.1,-.05,0,0,0,.75);kus(f,kv(.1,.44,.06,.025),sv(c),.08,.04,0,0,0,-.65);f.scale.setScalar(m);g.add(f);return f};
const krizik=(g,m=1)=>{const f=new T.Group();for(const s of[-1,1]){kus(f,kv(.2,1.25,.08,.04),sv(0xffffff),0,0,-.02,0,0,s*.8);kus(f,kv(.12,1.18,.1,.04),sv(0xe8102e),0,0,.03,0,0,s*.8)}f.scale.setScalar(m);g.add(f);return f};
const otaznik=(g,c=0xffd23e)=>{const o=new T.Group(),m=lesk(c);kus(o,new T.TorusGeometry(.3,.1,16,40,PI*1.45),m,0,.38,0,0,0,-PI*.5);kus(o,gu(.1),m,-.297,.42,0);kus(o,gu(.1),m,0,.08,0);kus(o,ka(.095,.16),m,0,-.04,0);kus(o,gu(.13),m,0,-.38,0);g.add(o);return o};
const chod=(p,t,ide,r=10)=>p.nohy.forEach((n,i)=>n.rotation.x=ide?.55*Math.sin(t*r+i*PI):0);
const skok=(t,f=4,a=.07)=>a*Math.abs(Math.sin(t*f));
const clo=(s,x,y,z,m,o)=>{const p=clovek(o);p.g.position.set(x,y,z);p.g.scale.setScalar(m);s.add(p.g);return p};
/** Sudca v talári s bielou náprsenkou. */
const sudca=(s,x,y,z,m)=>{const p=clo(s,x,y,z,m,{tr:0x1d1d28,no:0x15151e,sukna:true,typ:'sedive',vl:0xb9bcc2,ok:true});for(const q of[-1,1])kus(p.te,kv(.08,.26,.02,.01),mat(0xffffff),q*.045,.4,.21,-.12,0,q*.17);for(const q of[-1,1])kus(p.te,kv(.035,.5,.02,.008),mat(0xb0243c),q*.17,.25,.19,-.05,0,q*.05);return p};
const kufrik=p=>{const a=new T.Group();kus(a,kv(.5,.36,.15,.05),lesk(0x8a4a22),0,-.2,0);kus(a,new T.TorusGeometry(.09,.022,8,20,PI),lesk(0x3a1a12),0,-.02,0);kus(a,kv(.08,.06,.03,.01),ZL(),0,-.1,.085);a.position.set(0,-.36,0);p.ru[0].b.add(a);return a};
const advokat=(s,x,y,z,m)=>{const p=clo(s,x,y,z,m,{tr:0x26305a,no:0x1a2036,vl:0x2a1a12,typ:'dlhe',ok:true});kus(p.te,kv(.09,.3,.02,.008),mat(0xffffff),0,.42,.2,-.15);kus(p.te,kv(.05,.28,.025,.008),lesk(0xe8344a),0,.4,.215,-.15);kufrik(p);return p};
const pozvanie=(Z)=>{const F=sien({R0:7}),kF=kam(),mF=zakonnik('SR',{c:0x2450b0,tm:0x14245a,nadpis:'ÚSTAVA',vn:[110,3.6]}),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);mF.g.scale.setScalar(.92);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.55:-1.55,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});
 return veta=>({veta,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+skok(t,3.6,.1);mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.7+.18*Math.sin(t*8),.1]);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.2,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}})};
const Z='Zdroj: Ústava SR, čl. 50';
const konec=pozvanie(Z);
const karta=(s,txt,bg,f,w=2,h=.75)=>{const g=new T.Group();kus(g,kv(w+.1,h+.1,.08,.06),lesk(0xffffff),0,0,-.03);platno(g,w,h,512,Math.round(512*h/w),q=>{const H=Math.round(512*h/w);obd(q,0,0,512,H,30,bg);let v=120;q.font=`700 ${v}px SG`;while(q.measureText(txt).width>470)q.font=`700 ${--v}px SG`;pis(q,txt,256,H/2+6,v,f)},0,0,.02);s.add(g);return g};
const list=(s,nadpis,c='#1668d8')=>{const g=new T.Group();kus(g,kv(.9,1.15,.05,.03),mat(0xfffdf4));platno(g,.86,1.11,344,444,q=>{obd(q,0,0,344,444,12,'#fffdf4');obd(q,0,0,344,90,12,c);pis(q,nadpis,172,50,48,'#fff');for(let i=0;i<7;i++)obd(q,36,140+i*40,i===6?160:272-(i%3)*26,14,7,'#9aa6c4')},0,0,.03);s.add(g);return g};
const vinny={tr:0xff8a3d,no:0x2f4a7a,vl:0x4a2c1b,typ:'kratke'};
// A: obvinenie
const A=sien({R0:7}),kA=kam();const ob=clo(A,.25,0,.5,1.35,vinny),pol=clo(A,-1.55,0,.6,1.15,{tr:0x1e3f8a,no:0x16244a,vl:0x2a1a12,typ:'kratke'});
kus(pol.h,va(.3,.32,.16,28),lesk(0x16244a),0,.34,0);kus(pol.h,kv(.42,.04,.22,.02),lesk(0x0a1230),0,.28,.24);kus(pol.h,gu(.055),ZL(),0,.35,.31);napis(pol.te,'POLÍCIA',0,.32,.225,.38,{v:120,pomer:3});
const obv=list(A,'OBVINENIE','#c8283a'),ot=otaznik(A);
// B: nevinný
const B=izba({bg:['#0d3a4a','#12807a','#6ad0b0'],kon:0x86ffe0,R0:8,si:2.4,am:.6}),kB=kam();kus(B,new T.BoxGeometry(30,.1,30),mat(0x175a58,{roughness:.9}),0,-.05,0).castShadow=false;
const obB=clo(B,0,.18,0,1.3,vinny);kus(B,va(.9,1,.18,44),ZL(),0,.09,0);const vin=skup(B);karta(vin,'VINNÝ?','#fff0f0','#c8102e',1.9,.75);const kr=krizik(vin,.95);kr.position.z=.15;const nev=karta(B,'NEVINNÝ','#c8ffdc','#06451f',2.1,.72);const fj=fajka(B,0x1fd870,2);
const svetla=[...Array(18)].map((_,i)=>kus(B,gu(.05,8),sv([0xffd23e,0x7ff0b0,0xffffff][i%3]),0,0,0));
// C: rozhoduje súd
const C=sien({R0:7}),kC=kam();const su=sudca(C,0,.72,-.7,1.3);kus(C,kv(3.9,1.15,.9,.07),mat(TD,{roughness:.45}),0,.57,.15);kus(C,kv(4.05,.12,1,.04),ZL(),0,1.18,.15);napis(C,'SÚD',0,.62,.62,1.3,{v:150,f:'#ffd76a',pomer:2.6});
const hlv=new T.Group();{const d=mat(0xb06a38,{roughness:.35});kus(C,va(.34,.38,.12,32),mat(0x8a5a3a),.5,1.3,.4);kus(hlv,va(.17,.17,.5,24),d,-.6,0,0,PI/2);for(const s of[-1,1])kus(hlv,va(.185,.185,.07,24),ZL(),-.6,0,s*.19,PI/2);kus(hlv,va(.05,.06,.9,14),d,-.05,0,0,0,0,PI/2);hlv.position.set(1.15,1.57,.4);C.add(hlv)}
const vaha=skup(C,-1.35,1.24,.25),ram=new T.Group();kus(vaha,va(.22,.26,.08,28),ZL(),0,0,0);kus(vaha,va(.035,.05,1.1,16),ZL(),0,.55,0);kus(ram,kv(1.15,.06,.06,.02),ZL());ram.position.y=1.1;vaha.add(ram);const misky=[-1,1].map(s=>{const m=new T.Group();kus(m,va(.25,.17,.07,28),ZL(),0,-.5,0);for(const x of[-1,1])kus(m,va(.007,.007,.53,6),ZL(),x*.11,-.25,0,0,0,x*.43);vaha.add(m);return m});
const vlny=[0,1].map(()=>kus(C,new T.TorusGeometry(.35,.03,8,40),sv(0xffe27a),.55,1.4,.75));
// D: obhajoba
const D=izba({bg:['#3a1a60','#7a3f9a','#e08aa0'],kon:0xffb0e0,R0:8,si:2.5,am:.6}),kD=kam();kus(D,new T.BoxGeometry(30,.1,30),mat(0x542a62,{roughness:.9}),0,-.05,0).castShadow=false;
const obD=clo(D,-.75,0,0,1.25,vinny),adv=advokat(D,.95,0,0,1.25);const spis=list(D,'OBHAJOBA','#6a3fb8');
const hod=skup(D,0,3.05,-.3),zrn=[];{const skl=new T.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.35,roughness:.05,depthWrite:false});for(const y of[-.52,.52])kus(hod,va(.42,.42,.1,32),ZL(),0,y,0);for(const x of[-.36,.36])kus(hod,va(.025,.025,1,10),ZL(),x,0,0);kus(hod,new T.ConeGeometry(.3,.46,28,1,true),skl,0,.24,0,PI);kus(hod,new T.ConeGeometry(.3,.46,28,1,true),skl,0,-.24,0);}
const hore=kus(hod,new T.ConeGeometry(.24,.36,24),sv(0xffc53d),0,.22,0,PI),dole=kus(hod,new T.ConeGeometry(.28,.36,24),sv(0xffc53d),0,-.29,0),prud=kus(hod,va(.015,.015,.4,8),sv(0xffc53d),0,-.2,0);
const sam=karta(D,'SÁM','#fff','#3a1a60',.95,.5),sobh=karta(D,'S OBHAJCOM','#ffd76a','#3a1a60',1.75,.5);
// E: môže mlčať
const E=izba({bg:['#12205a','#2f57a8','#7ab0ff'],kon:0x9fc0ff,R0:8,si:2.5,am:.6}),kE=kam();kus(E,new T.BoxGeometry(30,.1,30),mat(0x23386e,{roughness:.9}),0,-.05,0).castShadow=false;
const obE=clo(E,-.65,0,.3,1.5,vinny);const mik=skup(E);{kus(mik,va(.06,.07,.75,14),mat(0x20283a),.38,0,0,0,0,PI/2);kus(mik,gu(.22),lesk(0x8d97a5),-.08,0,0);kus(mik,new T.TorusGeometry(.22,.03,8,30),mat(0x20283a),-.08,0,0,0,PI/2);kus(mik,kv(.26,.26,.26,.04),lesk(0xe8344a),.22,0,0)}
const bub=skup(E,.7,2.8,.2);kus(bub,kv(2.2,1.05,.14,.4),lesk(0xffffff));kus(bub,new T.ConeGeometry(.2,.5,3),lesk(0xffffff),-.75,-.62,0,0,0,PI*.8);const zuby=[...Array(17)].map((_,i)=>kus(bub,kv(.07,.16,.05,.01),mat(0x3a4458),-.88+i*.11,0,.09));const jazdec=skup(bub,0,0,.16);kus(jazdec,kv(.24,.34,.1,.06),ZL());kus(jazdec,new T.TorusGeometry(.09,.028,8,20),ZL(),0,-.27,0);
const nik=karta(E,'nik nenúti','#c8ffdc','#06451f',1.8,.5);
film('fakticka',[
{kres:(t,d)=>{ob.z(-.5,t,1);pol.z(0,t,3);const p=os(t,-.3,1.1);obv.position.set(mix(-1.2,-.62,p),mix(1.55,1.65,p)+.5*Math.sin(p*PI)+.04*Math.sin(t*5),1.25);obv.rotation.set(0,.15,.1*Math.sin(t*4)-(1-p)*.6);obv.scale.setScalar(.82);
 ob.h.rotation.set(0,.3*Math.sin(t*3),.1*Math.sin(t*2.2));ob.g.position.y=skok(t,6,.06);poza(ob,[.3,.6+.15*Math.sin(t*6),.5],[.3,.6-.15*Math.sin(t*6),.5]);poza(pol,[.2,.25],[1.3+.1*Math.sin(t*5),.1,.3]);
 ot.position.set(.55,3.05+.14*Math.sin(t*4),.5);ot.rotation.y=.6*Math.sin(t*2.6);ot.scale.setScalar(.85*(1+.08*Math.sin(t*7)));
 const u=t/d;pohlad(kA,[mix(-1,.4,u),3.2,mix(15.4,14,u)],[0,1.75,0],-195);return[A,kA]},text:t=>{titul(t+1,['Obvinený.','Už vinný?'],440,112);zdroj(Z)}},
{veta:1,kres:(t,d)=>{obB.z(os(t,.3,1),t,1);obB.g.position.y=.18+skok(t,5,.07)*os(t,.8,1.2);poza(obB,[.3,.4+1.7*os(t,2,2.6),.4],[.3,.4+1.7*os(t,2,2.6),.4]);obB.h.rotation.z=.08*Math.sin(t*3);
 const odch=os(t,2,2.6);vin.position.set(-.1-odch*.9,3.05+odch*.2,.2);vin.rotation.z=.06*Math.sin(t*5)-odch*.35;vin.scale.setScalar((1-odch)*.95+.001);vin.visible=odch<.98;kr.visible=t>.35;kr.scale.setScalar(.95*k0(pruz(t,.35,.3)));
 nev.visible=t>2.2;nev.position.set(0,3.0+.07*Math.sin(t*4),.3);nev.scale.setScalar(k0(pruz(t,2.2,.4)));fj.visible=t>2.7;fj.position.set(1.35,1.5+skok(t,5,.1),.6);fj.scale.setScalar(2*k0(pruz(t,2.7,.35)));
 svetla.forEach((e,i)=>{const u=(t*(.2+.1*R(i))+R(i+3))%1;e.position.set(-2.6+5.2*R(i+1),4*u,-1.5+R(i+9))});
 const u=t/d;pohlad(kB,[mix(1.1,-.8,u),3.1,mix(14.6,13.4,u)],[0,1.75,0],-200);return[B,kB]},text:t=>{titul(t,['Nie.'],500,170,'#7ff0b0');riadok('nevinný, kým súd',64,606,58,'#fff',700,os(t,.4,.7));riadok('právoplatne nerozhodne',64,680,58,'#fff',700,os(t,.8,1.1));zdroj(Z)}},
{veta:2,kres:(t,d)=>{su.z(.3,t,2);su.h.rotation.set(.08*Math.sin(t*4),.15*Math.sin(t*2),0);const c=(t+.2)%.9,u1=c<.55?os(c,0,.55):c<.68?1-(c-.55)/.13:0;hlv.rotation.z=-u1*.9;poza(su,[.5,.3,.6],[.9+.7*u1,.4,.5]);vlny.forEach((e,i)=>{const w=c>.68?(c-.68)*3+i*.2:-1;e.visible=w>=0;e.scale.setScalar(.5+Math.max(0,w));});
 const a=.2*Math.sin(t*3);ram.rotation.z=a;misky.forEach((m,i)=>{const s=i?1:-1;m.position.set(s*.55*Math.cos(a),1.1+s*.55*Math.sin(a),0)});
 const u=t/d;pohlad(kC,[mix(-1.1,.9,u),3.2,mix(15,13.8,u)],[0,1.8,0],-190);return[C,kC]},text:t=>{titul(t,['Rozhoduje','len súd'],440,112);riadok('o vine aj o treste',64,662,60,'#ffd76a',700,os(t,.3,.6));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const pr=os(t,2.2,2.9);obD.z(.7,t,1);adv.z(1,t,4);obD.g.position.x=mix(0,-.8,pr);adv.g.position.x=mix(3.4,.9,pr);adv.g.rotation.y=-.25;chod(adv,t,pr>0&&pr<1,11);obD.h.rotation.set(.14*(1-pr)+.04*Math.sin(t*3),.35*pr,0);obD.g.position.y=skok(t,3,.03);
 poza(obD,[1.1+.1*Math.sin(t*5),.1,.8],[1.1-.1*Math.sin(t*5),.1,.8]);poza(adv,[.2,.35],[.6,1.5+.25*Math.sin(t*6),.8]);
 spis.position.set(obD.g.position.x,.95+.03*Math.sin(t*4),.65);spis.rotation.set(-.2,0,.08*Math.sin(t*3));spis.scale.setScalar(.72);
 hod.rotation.z=.08*Math.sin(t*2);hod.rotation.y=.3*Math.sin(t*1.5);const p=(t/d);hore.scale.setScalar(k0(1-p*.8));hore.position.y=.04+.18*(1-p*.8);dole.scale.setScalar(k0(.25+p*.75));dole.position.y=-.47+.18*(.25+p*.75);prud.visible=t>0;
 sam.position.set(mix(0,-1.1,pr),.45,1.7);sam.scale.setScalar(k0(pruz(t,1,.3))*(t<2.4?1+.05*Math.sin(t*7):.85));sam.visible=t>1;sobh.position.set(.85,.45,1.75);sobh.visible=t>2.7;sobh.scale.setScalar(k0(pruz(t,2.7,.35))*(1+.05*Math.sin(t*7)));
 const u=t/d;pohlad(kD,[mix(1,-.8,u),3.3,mix(15.6,14.4,u)],[0,1.75,0],-140);return[D,kD]},text:t=>{titul(t,['Čas na','obhajobu'],440,112);zdroj(Z)}},
{veta:4,kres:(t,d)=>{obE.z(.5,t,2);const bliz=os(t,0,.9),prec=os(t,1.9,2.5);mik.position.set(mix(1.9,.35,bliz)+prec*1.4,1.5+.05*Math.sin(t*6),.75);mik.rotation.z=.08*Math.sin(t*5);mik.scale.setScalar(1.15);
 obE.h.rotation.set(0,.28*Math.sin(t*6)*os(t,1,1.3)*(1-os(t,2.2,2.6)),0);obE.g.position.y=skok(t,3,.03);poza(obE,[.2,.3],[.3,.3+.2*Math.sin(t*4),.3]);
 const z=os(t,.5,1.7);jazdec.position.x=mix(-.9,.9,z);jazdec.rotation.z=.15*Math.sin(t*9);zuby.forEach((e,i)=>{const zav=-.88+i*.11<jazdec.position.x;e.position.y=zav?((i%2)*2-1)*.035:((i%2)*2-1)*.2});bub.position.y=2.85+.08*Math.sin(t*3);bub.scale.setScalar(.92*(1+.02*Math.sin(t*5)));bub.rotation.z=.03*Math.sin(t*2);
 nik.visible=t>2.2;nik.position.set(1.05,.75+.05*Math.sin(t*4),1.1);nik.scale.setScalar(k0(pruz(t,2.2,.4)));
 const u=t/d;pohlad(kE,[mix(-.9,.8,u),3,mix(14.6,13.4,u)],[0,1.75,0],-195);return[E,kE]},text:t=>{titul(t,['Môže','mlčať'],440,130);riadok('výpoveď môže odmietnuť',64,686,54,'#ffd76a',700,os(t,.4,.7));zdroj(Z)}},
konec(5)]);
