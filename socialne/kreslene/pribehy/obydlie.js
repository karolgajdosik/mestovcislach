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
const Z='Zdroj: Ústava SR, čl. 21';
const konec=pozvanie(Z);
const karta=(s,txt,bg,f,w=2,h=.75)=>{const g=new T.Group();kus(g,kv(w+.1,h+.1,.08,.06),lesk(0xffffff),0,0,-.03);platno(g,w,h,512,Math.round(512*h/w),q=>{const H=Math.round(512*h/w);obd(q,0,0,512,H,30,bg);let v=120;q.font=`700 ${v}px SG`;while(q.measureText(txt).width>470)q.font=`700 ${--v}px SG`;pis(q,txt,256,H/2+6,v,f)},0,0,.02);s.add(g);return g};
const domaci={tr:0xffc53d,no:0x2f4a7a,vl:0x4a2c1b,typ:'dlhe'},host={tr:0x8a6bd1,no:0x2b3550,vl:0x1f1814,typ:'strapate'};
const policajt=(s,x,y,z,m)=>{const p=clo(s,x,y,z,m,{tr:0x1e3f8a,no:0x16244a,vl:0x2a1a12,typ:'kratke'});kus(p.h,va(.3,.32,.16,28),lesk(0x16244a),0,.34,0);kus(p.h,kv(.42,.04,.22,.02),lesk(0x0a1230),0,.28,.24);kus(p.h,gu(.055),ZL(),0,.35,.31);napis(p.te,'POLÍCIA',0,.32,.225,.38,{v:120,pomer:3});return p};
const kluc=g=>{const a=new T.Group();kus(a,new T.TorusGeometry(.13,.045,10,28),ZL(),0,.2,0);kus(a,va(.035,.035,.42,12),ZL(),0,-.13,0);for(const y of[-.24,-.33])kus(a,kv(.14,.05,.05,.015),ZL(),.08,y,0);g.add(a);return a};
/** Chodba bytového domu s dverami bytu. */
const chodbaB=(bg,stena)=>{const s=izba({bg,kon:0xffd0a0,R0:8,si:2.6,am:.6,hem:[0xfff0dd,0x5a4050]});kus(s,new T.BoxGeometry(24,.1,24),mat(0xb07a52,{roughness:.7}),0,-.05,2).castShadow=false;for(const x of[-5.75,5.75])kus(s,kv(9.9,8,.2,.02),mat(stena,{roughness:.9}),x,4,-1);kus(s,kv(1.6,4.9,.2,.02),mat(stena,{roughness:.9}),0,5.45,-1);
 kus(s,kv(2.4,3,.1,.02),sv(0xffdc9a),0,1.5,-1.8);kus(s,kv(.7,.55,.05,.02),mat(0x3a8ad8),-.35,1.9,-1.7);kus(s,va(.25,.18,.4,20),lesk(0xc2573c),.4,.25,-1.6);kus(s,gu(.34),mat(0x3f8a48),.4,.75,-1.6,0,0,0,[1,1.3,1]);
 for(const x of[-.88,.88])kus(s,kv(.18,3.1,.3,.04),mat(0xfaf4e8),x,1.5,-.92);kus(s,kv(1.94,.18,.3,.04),mat(0xfaf4e8),0,3.05,-.92);
 const dv=skup(s,-.8,0,-.9);kus(dv,kv(1.58,2.94,.1,.03),lesk(0x2a7a6a),.79,1.48,0);for(const y of[.75,2.15])kus(dv,kv(1.1,1.05,.04,.03),lesk(0x338a78),.79,y,.06);kus(dv,gu(.08),ZL(),1.38,1.4,.12);kus(dv,gu(.04),mat(0x101418),.79,2.25,.1);napis(dv,'BYT 7',.79,2.62,.09,.65,{v:130,f:'#ffd76a',pomer:2.6});
 const zv=skup(s,1.25,1.6,-.86);kus(zv,kv(.34,.5,.1,.06),lesk(0xf4efe2));const tl=kus(zv,va(.1,.1,.1,24),sv(0xff5a3a),0,0,.08,PI/2);const vl=[0,1,2].map(()=>kus(zv,new T.TorusGeometry(.25,.025,8,40),sv(0xffe27a),0,0,.14));
 kus(s,kv(1.7,.04,.7,.02),mat(0xc2433c),0,.03,-.35);
 return{s,dv,zv,tl,vl,zvon(t){const c=(t+.25)%.8;tl.position.z=c<.25?.04:.08;vl.forEach((e,i)=>{const u=(t*1.4+i/3)%1;e.scale.setScalar(.5+u*1.6);e.visible=u<.85})}}};
// A: zvoní
const A=chodbaB(['#6a4a9a','#e08a80','#ffd0a0'],0x3f6fa8),kA=kam();const ha=clo(A.s,1.65,0,.35,1.15,host),ot=otaznik(A.s);
// B: komu dovolíš + štít
const B=chodbaB(['#1a6a7a','#50b0a0','#ffe0a0'],0x4a8a6a),kB=kam();const dm=clo(B.s,-.75,0,-.35,1.2,domaci),hb=clo(B.s,1.45,0,.8,1.15,host),kl=kluc(B.s);
const S=svet({sl:[-6,9,8],R0:9,n:['#1c3f9a','#5c9ae0','#ffd0a0'],hm:0xbdb2cc,si:2.6}),kS=kam();chodnik(S,2.2,5);
const byt=skup(S,0,0,-.3);{kus(byt,kv(2.4,1.7,1.5,.05),mat(0xf2cc8f),0,.85,0);kus(byt,new T.ConeGeometry(1.95,1.05,4),mat(0xc2433c),0,2.22,0,0,PI/4,0,[1,1,.65]);kus(byt,kv(.5,.9,.06,.02),mat(0x7a3f22),0,.45,.76);for(const x of[-.75,.75]){kus(byt,kv(.52,.52,.05,.02),mat(0xffffff),x,1.05,.76);kus(byt,kv(.42,.42,.05,.02),sv(0xffd98a),x,1.05,.79)}}
for(const x of[-3.4,3.4])strom(S,x,-2.4,1,x+1);const dom_=clo(S,-1.5,0,1.5,.75,domaci);kluc(dom_.ru[1].b).position.set(0,-.5,.1);
const kupM=new T.MeshBasicMaterial({color:0x8fe8ff,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide});const kup=skup(S,0,0,-.3);kus(kup,new T.SphereGeometry(2.25,48,24,0,2*PI,0,PI/2),kupM).castShadow=false;for(let i=0;i<3;i++)kus(kup,new T.TorusGeometry(2.25*Math.cos(i*.42),.022,8,80),sv(0xbff4ff),0,2.25*Math.sin(i*.42),0,PI/2);kus(kup,new T.TorusGeometry(2.25,.035,8,80,PI),sv(0xffffff));
// C: trestné konanie
const C=chodbaB(['#0d1a4a','#2a4a9a','#7ab0ff'],0x56668a),kC=kam();const pc=policajt(C.s,1.15,0,.3,1.25);const spis=skup(C.s);{kus(spis,kv(1.55,1.2,.09,.05),lesk(0xe0a030));kus(spis,kv(.6,.2,.08,.04),lesk(0xe0a030),-.4,.66,0);const k=karta(spis,'TRESTNÉ','#fffdf4','#1c2c55',1.3,.36);k.position.set(0,.18,.1);const k2=karta(spis,'KONANIE','#fffdf4','#1c2c55',1.3,.36);k2.position.set(0,-.24,.1)}
const lupa=skup(C.s);{kus(lupa,new T.TorusGeometry(.33,.06,12,40),ZL());kus(lupa,new T.CircleGeometry(.31,40),new T.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:.35}));kus(lupa,ka(.06,.4),mat(0x5a2a1a),.38,-.38,0,0,0,PI/4)}
// D: príkaz sudcu
const D=sien({R0:7}),kD=kam();const sd=sudca(D,-1.5,0,-.2,1.15),pd=policajt(D,1.55,0,-.1,1.1);
const pri=skup(D);let dov;{kus(pri,kv(1.85,2.35,.06,.04),mat(0xfffdf4));platno(pri,1.8,2.3,512,654,q=>{obd(q,0,0,512,654,14,'#fffdf4');pis(q,'PRÍKAZ',256,70,92,'#1c2c55');pis(q,'SUDCU',256,165,92,'#1c2c55');for(let i=0;i<3;i++)obd(q,60,240+i*46,i===2?250:392-(i%2)*40,16,8,'#9aa6c4')},0,0,.035);dov=skup(pri,0,-.3,.06);platno(dov,1.5,.4,450,120,q=>{obd(q,0,0,450,120,20,'#ffd76a');pis(q,'DÔVOD',225,64,76,'#1c2c55')})}
const pecat=skup(pri,.35,-.85,.08);kus(pecat,va(.24,.24,.05,32),lesk(0xe8102e),0,0,0,PI/2);kus(pecat,new T.TorusGeometry(.17,.025,8,32),ZL(),0,0,.035);kus(pecat,new T.OctahedronGeometry(.09),ZL(),0,0,.05);
const raz=skup(D);kus(raz,va(.2,.2,.14,24),mat(TD),0,.07,0);kus(raz,va(.07,.09,.4,16),lesk(0xc2573c),0,.33,0);kus(raz,gu(.15),lesk(0xc2573c),0,.58,0);
// E: záchrana života
const E=svet({sl:[-6,9,8],R0:9,n:['#3a2a7a','#c0607a','#ffb070'],hm:0xbda2bc,si:2.6}),kE=kam();chodnik(E,1.5,8);
{kus(E,kv(4.4,3.6,1,.06),mat(0xf2cc8f),0,1.8,-2.2);kus(E,kv(4.6,.18,1.2,.04),mat(0x9a4a3a),0,3.65,-2.2);for(const x of[-1.35,1.35])for(const y of[1.2,2.55]){kus(E,kv(.85,.9,.06,.02),mat(0xffffff),x,y,-1.68);kus(E,kv(.72,.78,.06,.02),sv(x<0&&y>2?0xff8a2a:0x9fd4ee),x,y,-1.65)}kus(E,kv(.95,1.6,.08,.03),mat(0x7a3f22),0,.8,-1.68)}
const ohne=[...Array(9)].map((_,i)=>kus(E,new T.ConeGeometry(.17,.55,12),sv([0xff5a1a,0xff9a2a,0xffd23e][i%3]),-1.62+.27*(i%3)+.05*i%.2,2.35,-1.5));const dym=[...Array(10)].map(()=>kus(E,gu(.24,12),new T.MeshBasicMaterial({color:0x6a6478,transparent:true,opacity:.6,depthWrite:false}),0,0,0));dym.forEach(e=>e.castShadow=false);svit(E,0xff7a2a,-1.35,2.6,-1.4,2.6,.7);
const has=clo(E,0,0,.4,1.05,{tr:0xc8281e,no:0x3a2a2a,vl:0x2a1a12,typ:'kratke'});kus(has.h,new T.SphereGeometry(.37,32,16,0,2*PI,0,1.35),lesk(0xffc53d),0,.06,0);kus(has.h,new T.TorusGeometry(.36,.04,8,36),lesk(0xe0a020),0,.14,0,PI/2);for(const y of[.18,.34])kus(has.te,va(.23,.235,.05,32),sv(0xfff27a),0,y,0,0,0,0,[1,1,.82]);
const med=clo(E,0,0,.9,1,{tr:0xff7a1a,no:0x24305c,vl:0x7a3a1c,typ:'dlhe'});const taska=new T.Group();kus(taska,kv(.5,.38,.22,.07),lesk(0xe8102e),0,-.2,0);kus(taska,kv(.24,.08,.03,.01),sv(0xffffff),0,-.2,.12);kus(taska,kv(.08,.24,.03,.01),sv(0xffffff),0,-.2,.12);taska.position.y=-.36;med.ru[0].b.add(taska);
const zivot=karta(E,'ide o život','#fff0f0','#c8102e',1.9,.52);
film('fakticka',[
{kres:(t,d)=>{A.zvon(t);A.dv.rotation.y=0;ha.z(.7,t,1);ha.g.rotation.y=-.5+.1*Math.sin(t*4);ha.g.position.set(mix(2.1,1.6,os(t,-.5,.6)),skok(t,6,.06),.1);chod(ha,t,t<.6,10);poza(ha,[.2,.3],[1.5+.15*Math.sin(t*12),.15,.2]);ot.position.set(-.1,3.35+.1*Math.sin(t*5),-.4);ot.rotation.y=.6*Math.sin(t*3);ot.scale.setScalar(.65*(1+.08*Math.sin(t*7)));
 const u=t/d;pohlad(kA,[mix(-.6,.3,u),3,mix(14.6,13.8,u)],[.15,1.7,0],-205);return[A.s,kA]},text:t=>{titul(t+1,['Kto smie','do bytu?'],440,120);zdroj(Z)}},
{veta:1,kres:(t,d)=>{if(t<2.5){B.vl.forEach(e=>e.visible=false);const o=os(t,-.1,.8);B.dv.rotation.y=-1.75*o;dm.z(1,t,1);hb.z(1,t,3);dm.g.position.set(-.55,skok(t,4,.03),-.35);dm.g.rotation.y=.4;hb.g.rotation.y=-.45;const v=os(t,.9,2.3);hb.g.position.set(mix(1.6,.6,v),skok(t,8,.06),mix(1,.1,v));chod(hb,t,v>0&&v<1,9);poza(dm,[.3,.4],[.9,1.2+.25*Math.sin(t*6),.7]);poza(hb,[.3,.3],[.3,2.2+.2*Math.sin(t*8),.3]);
   kl.position.set(-1.35,2.7+.08*Math.sin(t*4),.3);kl.rotation.z=.4*Math.sin(t*4);kl.scale.setScalar(1.35);const u=t/2.5;pohlad(kB,[mix(1,-.4,u),3,mix(15,14,u)],[0,1.7,0],-200);return[B.s,kB]}
  const u=t-2.5,p=pruz(u,.15,.6);kup.scale.setScalar(k0(p)*(1+.012*Math.sin(t*6)));kup.visible=u>.15;kup.rotation.y=.2*Math.sin(t);dom_.z(1,t,2);dom_.g.position.y=skok(t,4,.06);poza(dom_,[.3,.4],[.5,2.1+.25*Math.sin(t*6),.4]);const v=u/(d-2.5);pohlad(kS,[mix(-1.6,1.2,v),mix(4.6,3.8,v),mix(17,15.6,v)],[0,1.4,0],-215);return[S,kS]},text:t=>{if(t<2.5){titul(t,['Len komu','to dovolíš'],440,112);zdroj(Z)}else{titul(t-2.5,['Obydlie je','nedotknuteľné'],440,104,'#7ff0b0');zdroj(Z)}}},
{veta:2,kres:(t,d)=>{C.zvon(t);C.dv.rotation.y=0;pc.z(0,t,1);pc.g.rotation.y=-.35;pc.g.position.y=skok(t,3,.03);poza(pc,[.2,.25],[1.35,.2,.5+.15*Math.sin(t*4)]);
 spis.position.set(-.8,2.0+.07*Math.sin(t*3),.5);spis.rotation.z=.06*Math.sin(t*2.4);spis.scale.setScalar(k0(.6+.4*pruz(t,0,.45)));lupa.position.set(-.8+.55*Math.sin(t*2.2),1.15+.25*Math.sin(t*3.3),1);
 const u=t/d;pohlad(kC,[mix(-.9,.8,u),3,mix(15,13.8,u)],[0,1.7,0],-200);return[C.s,kC]},text:t=>{titul(t,['Domová','prehliadka'],440,112);riadok('len v trestnom konaní',64,662,60,'#ffd76a',700,os(t,.9,1.2));zdroj(Z)}},
{veta:3,kres:(t,d)=>{sd.z(.4,t,2);pd.z(.6,t,4);sd.g.rotation.y=.35;pd.g.rotation.y=-.35;poza(sd,[.2,.3],[1.3+.1*Math.sin(t*4),.5,.5]);poza(pd,[1.2+.1*Math.sin(t*4+1),.3,.6],[.2,.3]);sd.h.rotation.x=.08*Math.sin(t*4);pd.h.rotation.x=.1*Math.sin(t*5);
 const p=os(t,-.3,.5);pri.position.set(mix(-1.2,0,p),mix(1.4,2.0,p)+.04*Math.sin(t*3),.5);pri.scale.setScalar(.6+.4*p);pri.rotation.set(0,.12*Math.sin(t*1.8),.03*Math.sin(t*2.6));
 const dole=os(t,.55,.95),hore=os(t,1.15,1.6);raz.visible=t>.3&&t<1.7;raz.position.set(.35+hore*1.2,1.15+hore*.7,.62+(1-dole)*1+hore*.5);raz.rotation.x=PI/2;pecat.visible=t>.95;pecat.scale.setScalar(k0(pruz(t,.95,.3)));
 dov.scale.setScalar(1+.14*Math.abs(Math.sin(t*5))*os(t,2,2.3));dov.visible=t>1.8;
 const u=t/d;pohlad(kD,[mix(1,-.7,u),3,mix(14.6,13.6,u)],[0,1.75,0],-195);return[D,kD]},text:t=>{titul(t,['Písomný','príkaz sudcu'],440,108);riadok('a v ňom dôvod',64,662,62,'#ffd76a',700,os(t,1.9,2.2));zdroj(Z)}},
{veta:4,kres:(t,d)=>{ohne.forEach((e,i)=>{e.scale.set(1,.7+.5*Math.abs(Math.sin(t*9+i*1.7)),1);e.position.set(-1.65+.075*i,2.35+.12*Math.abs(Math.sin(t*7+i)),-1.5+.02*(i%3))});dym.forEach((e,i)=>{const u=(t*.4+i/10)%1;e.position.set(-1.35+u*1.1+.2*Math.sin(i+t),2.9+u*1.6,-1.4);e.scale.setScalar(.4+u*1.2)});
 const a=os(t,-.4,1.6),b=os(t,.9,2.6);has.z(0,t,1);med.z(0,t,3);has.g.position.set(mix(-2.6,-.55,a),skok(t,9,.08)*(1-a),.4);has.g.rotation.y=.6*(1-a);chod(has,t,a<1,10);poza(has,[.5*Math.sin(t*9)*(1-a),.3],a<1?[-.5*Math.sin(t*9),.3]:[.6,2.2+.3*Math.sin(t*7),.3]);
 med.g.position.set(mix(2.8,.75,b),skok(t,9,.08)*(1-b),.9);med.g.rotation.y=-.5*(1-b);chod(med,t,b<1,10);poza(med,[.2,.3],[b<1?.5*Math.sin(t*9):.4,.4]);
 zivot.visible=t>1.8;zivot.position.set(0,.3,1.9);zivot.scale.setScalar(k0(pruz(t,1.8,.35))*(1+.06*Math.sin(t*8)));
 const u=t/d;pohlad(kE,[mix(-1.1,.9,u),3.6,mix(15.6,14.2,u)],[0,1.65,0],-130);return[E,kE]},text:t=>{titul(t,['Výnimky','zo zákona'],440,112);riadok('napríklad na záchranu života',64,662,52,'#ffd76a',700,os(t,1.4,1.7));zdroj(Z)}},
konec(5)]);
