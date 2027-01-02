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
const Z=['Zdroj: Ústava SR, čl. 127','zákon č. 314/2018 Z. z., § 34, 124 a 132'];
const konec=pozvanie(Z);
const karta=(s,txt,bg,f,w=2,h=.75)=>{const g=new T.Group();kus(g,kv(w+.1,h+.1,.08,.06),lesk(0xffffff),0,0,-.03);platno(g,w,h,512,Math.round(512*h/w),q=>{const H=Math.round(512*h/w);obd(q,0,0,512,H,30,bg);let v=120;q.font=`700 ${v}px SG`;while(q.measureText(txt).width>470)q.font=`700 ${--v}px SG`;pis(q,txt,256,H/2+6,v,f)},0,0,.02);s.add(g);return g};
const sud=(s,x,y,z,m)=>{const g=skup(s,x,y,z),b=mat(0xf4efe2,{roughness:.8});for(let i=0;i<3;i++)kus(g,kv(4.2-i*.3,.16,1.6-i*.2,.03),b,0,.08+i*.16,0);kus(g,kv(3.2,1.5,.6,.04),mat(0xd8d0c0),0,1.23,-.3);for(let i=0;i<6;i++)kus(g,va(.11,.13,1.5,18),b,(i-2.5)*.6,1.23,.3);kus(g,kv(3.7,.46,1.1,.04),b,0,2.2,0);napis(g,'ÚSTAVNÝ SÚD',0,2.2,.57,3,{v:74,f:'#1c2c55',pomer:7,sv:false});const sh=new T.Shape([new T.Vector2(-1.9,0),new T.Vector2(1.9,0),new T.Vector2(0,.7)]);kus(g,new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false}),b,0,2.43,-.45);kus(g,gu(.17),ZL(),0,2.75,.47,0,0,0,[1,1,.4]);kus(g,kv(.7,1.05,.1,.03),lesk(0x24305c),0,1,.02);g.scale.setScalar(m);return g};
const ja={tr:0x2fa86a,no:0x2b3550,vl:0x7a3a1c,typ:'dlhe'};
const obalka=s=>{const g=new T.Group();kus(g,kv(.95,.66,.05,.02),mat(0xfffdf4));platno(g,.91,.62,364,248,q=>{obd(q,0,0,364,248,8,'#fffdf4');q.strokeStyle='#b08a4a';q.lineWidth=9;q.beginPath();q.moveTo(8,8);q.lineTo(182,120);q.lineTo(356,8);q.stroke();pis(q,'SŤAŽNOSŤ',182,180,56,'#c8102e')},0,0,.03);s.add(g);return g};
const deň=()=>svet({sl:[-6,9,8],R0:9,n:['#2a4fb0','#7fa8ee','#ffc596'],hm:0xbdb2cc,si:2.6});
// A: cesta k súdu
const A=deň(),kA=kam();chodnik(A,1,9);sud(A,.1,0,-4.4,1.08);for(const x of[-3.6,3.6])strom(A,x,-3.4,1.05,x+5);const pa=clo(A,0,.06,1.3,1.15,ja),ob=obalka(A),ot=otaznik(A);
// B: základné práva
const B=izba({bg:['#3a1050','#8a2f7a','#f08a80'],kon:0xffb0e0,R0:8,si:2.5,am:.6}),kB=kam();kus(B,new T.BoxGeometry(30,.1,30),mat(0x5a2250,{roughness:.9}),0,-.05,0).castShadow=false;
const pb=clo(B,-.95,0,.2,1.3,ja),stit=skup(B,.75,1.75,.1);{const tvarS=(m,c,z,d)=>{const s=new T.Shape();s.moveTo(-.8,.8);s.quadraticCurveTo(0,1.05,.8,.8);s.quadraticCurveTo(.85,-.35,0,-.95);s.quadraticCurveTo(-.85,-.35,-.8,.8);kus(stit,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),lesk(c),0,0,z,0,0,0,[m,m,1])};tvarS(1,0xf0bf45,-.1,.12);tvarS(.86,0x2450b0,.04,.1);napis(stit,'TVOJE',0,.35,.22,1.1,{v:150,pomer:2.8});napis(stit,'PRÁVA',0,-.03,.22,1.2,{v:150,f:'#ffd76a',pomer:2.8})}
const sip=skup(B);{kus(sip,kv(.75,.22,.14,.05),lesk(0xe8102e),.5,0,0);kus(sip,new T.ConeGeometry(.27,.4,4),lesk(0xe8102e),-.02,0,0,0,0,PI/2)}
const blesk=[...Array(7)].map((_,i)=>kus(B,kv(.34,.06,.04,.02),sv(0xffe27a),0,0,0));
// C: schody
const C=deň(),kC=kam();chodnik(C,1,9);for(const x of[-3.5,3.5])strom(C,x,-3,.95,x+2);
const SCH=[[-1.35,.45,'ÚRAD',0x3a8ad8],[0,.95,'ODVOLANIE',0xe8843a],[1.35,1.45,'ÚSTAVNÝ SÚD',0x2450b0]].map(([x,h,n,c],i)=>{kus(C,kv(1.34,h,1.2,.06),lesk(c),x,h/2,.4);kus(C,kv(1.38,.08,1.24,.03),ZL(),x,h,.4);const k=karta(C,n,'#ffffff','#1c2c55',1.22,.34);k.position.set(x,h-.24,1.07);return[x,h]});
const mini=sud(C,1.35,1.49,.05,.3);const pc=clo(C,0,0,.65,.82,ja),oc=obalka(C);
// D: 2 mesiace a advokát
const D=izba({bg:['#063a4a','#11808a','#70d0c0'],kon:0x86ffe0,R0:8,si:2.4,am:.6}),kD=kam();kus(D,new T.BoxGeometry(30,.1,30),mat(0x14525a,{roughness:.9}),0,-.05,0).castShadow=false;
const pd=clo(D,-.85,0,.5,1.1,ja),adv=advokat(D,.85,0,.5,1.1);
const LIS=[1,2].map(i=>{const g=skup(D);kus(g,kv(1.25,1.3,.06,.05),mat(0xfffdf4));platno(g,1.21,1.26,300,312,q=>{obd(q,0,0,300,312,18,'#fffdf4');obd(q,0,0,300,80,18,'#e8344a');pis(q,'MESIAC',150,44,50,'#fff');pis(q,String(i),150,200,170,'#1c2c55')},0,0,.035);for(const x of[-.35,.35])kus(g,new T.TorusGeometry(.07,.022,8,18),lesk(0xb9c3d0),x,.66,0,0,PI/2);const f=fajka(g,0x1fa860,1.1);f.position.set(.4,-.42,.1);return{g,f}});if(LIS.length!==2)throw new Error('mesiace');
const kad=karta(D,'ADVOKÁT','#ffd76a','#1c2c55',1.4,.44);const od=obalka(D);
// E: zrušenie rozhodnutia
const E=sien({R0:7}),kE=kam();const se=sudca(E,-1.55,0,-.6,1.15),pe=clo(E,1.6,0,.3,1.05,ja);
const polR=s=>{const g=skup(E);platno(g,.85,1.9,256,572,q=>{q.save();q.beginPath();const zub=i=>256*(s<0?1:0)+(i%2?-18:0)*(s<0?1:-1);if(s<0){q.moveTo(0,0);q.lineTo(256,0);for(let i=1;i<=13;i++)q.lineTo(256-(i%2?26:0),i*44);q.lineTo(0,572)}else{q.moveTo(256,0);q.lineTo(0,0);for(let i=1;i<=13;i++)q.lineTo(i%2?0:26,i*44);q.lineTo(256,572)}q.closePath();q.clip();q.fillStyle='#fffdf4';q.fillRect(0,0,256,572);q.fillStyle='#24305c';q.fillRect(0,0,256,80);q.font='700 52px SG';q.fillStyle='#fff';q.textBaseline='middle';q.textAlign='center';q.fillText('ROZHODNUTIE',s<0?256:0,44);for(let i=0;i<9;i++)obd(q,s<0?40:0,130+i*46,216,16,8,'#9aa6c4');q.restore()},s*.425,0,0);return g};
const HL=polR(-1),HP=polR(1),kx=krizik(E,1.5);
const konf=[...Array(44)].map((_,i)=>{const e=kus(E,kv(.09,.14,.015,.004),sv([0xffd76a,0x8ab4ff,0xffffff,0x6bf0a0][i%4]));e.castShadow=false;return e});
film('fakticka',[
{kres:(t,d)=>{const u=t/d;pa.z(.3,t,1);pa.g.position.set(.1*Math.sin(t*2),.06+skok(t,8,.08),mix(1.1,-.4,os(t,-.4,d)));pa.g.rotation.y=.12*Math.sin(t*2.4);chod(pa,t,true,8);poza(pa,[.4*Math.sin(t*8),.25],[1.2,.3,.6]);
 ob.position.set(.72,1.35+skok(t,8,.08),pa.g.position.z+.55);ob.rotation.z=.12*Math.sin(t*5);ob.scale.setScalar(.95);ot.position.set(-1.25,1.75+.14*Math.sin(t*4),1);ot.rotation.y=.6*Math.sin(t*2.6);ot.scale.setScalar(.8*(1+.08*Math.sin(t*7)));
 pohlad(kA,[mix(-1.3,.9,u),mix(4,3.3,u),mix(16,14.4,u)],[0,1.75,0],-160);return[A,kA]},text:t=>{titul(t+1,['Až na','Ústavný súd?'],440,112);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const c=(t+.5)%1.25,ud=c<.6?os(c,0,.6):1-os(c,.75,1.25),zas=c>.6&&c<.95?Math.sin((c-.6)*50)*.07*(1-(c-.6)/.35):0;pb.z(-.4,t,1);pb.h.rotation.set(0,.4,.06*Math.sin(t*3));pb.g.position.y=skok(t,4,.04);poza(pb,[.2,.3],[1,1.2+.15*Math.sin(t*5),.4]);
 stit.position.set(.55+zas-.05,1.9+.05*Math.sin(t*3),.1);stit.rotation.set(0,-.15+.12*Math.sin(t*1.8),zas*.6);sip.position.set(mix(2.9,1.42,ud),1.9+.05*Math.sin(t*3),.35);
 blesk.forEach((e,i)=>{const w=c>.6&&c<.95,a=-1.5+i*.5;e.visible=w;e.position.set(1.42+Math.cos(a)*(.2+(c-.6)),1.9+Math.sin(a)*(.3+(c-.6)*1.5),.6);e.rotation.z=a});
 const u=t/d;pohlad(kB,[mix(1,-.8,u),3.1,mix(14.8,13.6,u)],[0,1.75,0],-195);return[B,kB]},text:t=>{titul(t,['Áno.'],500,170,'#7ff0b0');riadok('ak niekto zasiahol',64,606,60,'#fff',700,os(t,.4,.7));riadok('do základných práv',64,680,60,'#fff',700,os(t,.9,1.2));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const skoky=[[-1.35,.49],[0,.99]];pc.z(.6,t,2);const s=os(t,1.6,2.3),x=mix(-1.35,0,s),y=mix(.49,.99,s)+.55*Math.sin(s*PI);const prich=os(t,-.2,.7);
 pc.g.position.set(mix(-2.2,x,prich),mix(0,y,prich)+.5*Math.sin(prich*PI)+skok(t,6,.05),.55);pc.g.rotation.y=.25*Math.sin(t*2);chod(pc,t,(s>0&&s<1),10);poza(pc,[.4,.3],[.4,2.2+.25*Math.sin(t*7),.3]);
 oc.position.set(pc.g.position.x+.48,pc.g.position.y+1.75,.9);oc.scale.setScalar(.55);oc.rotation.z=.15*Math.sin(t*5);mini.position.y=1.49+.05*Math.abs(Math.sin(t*4));
 const u=t/d;pohlad(kC,[mix(-1,.8,u),3.4,mix(15,14,u)],[0,1.5,0],-215);return[C,kC]},text:t=>{titul(t,['Najprv','iné cesty'],440,112);riadok('napríklad odvolanie',64,662,62,'#ffd76a',700,os(t,.9,1.2));zdroj(Z)}},
{veta:3,kres:(t,d)=>{pd.z(.8,t,1);adv.z(1,t,4);const pr=os(t,2,2.8);adv.g.position.x=mix(3.4,.9,pr);adv.g.rotation.y=-.25;chod(adv,t,pr>0&&pr<1,11);pd.g.position.set(-.85,skok(t,4,.04),.5);pd.g.rotation.y=.2;pd.h.rotation.set(-.15*(1-pr),.3*pr,0);poza(pd,[.3,.3],[1.1,.3,.6]);poza(adv,[.2,.35],[.5,2+.25*Math.sin(t*6),.5]);
 LIS.forEach(({g,f},i)=>{const a=.1+i*.55,p=pruz(t,a,.35);g.visible=t>a-.01||i===0;g.position.set((i?1:-1)*.75,3.0+.05*Math.sin(t*3+i*2),0);g.scale.setScalar(k0(i?p:.6+.4*p));g.rotation.z=.05*Math.sin(t*2.5+i*3);f.visible=t>a+.6;f.scale.setScalar(1.1*k0(pruz(t,a+.6,.25)))});
 od.position.set(-.35,1.2+skok(t,4,.04),1.15);od.scale.setScalar(.7);od.rotation.z=.1*Math.sin(t*4);kad.visible=t>2.6;kad.position.set(.95,.32,1.7);kad.scale.setScalar(k0(pruz(t,2.6,.35))*(1+.05*Math.sin(t*7)));
 const u=t/d;pohlad(kD,[mix(1,-.8,u),3.3,mix(15.2,14.2,u)],[0,1.75,0],-205);return[D,kD]},text:t=>{titul(t,['2 mesiace'],460,120,'#ffd76a');riadok('a musí ho zastupovať',64,560,56,'#fff',700,os(t,1.6,1.9));riadok('advokát',64,636,64,'#fff',700,os(t,2,2.3));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const r=os(t,1.7,2.5);se.z(.5,t,2);pe.z(os(t,1.8,2.3),t,5);se.h.rotation.y=.35;poza(se,[.3,.3],[1.2+.5*Math.abs(Math.sin(t*3)),.6,.4]);pe.g.position.y=skok(t,7,.14)*os(t,2,2.4);poza(pe,[.3,.4+1.8*r,.3],[.3,.4+1.8*r,.3]);
 HL.position.set(-r*.5,2.15-r*r*.25+.05*Math.sin(t*4),.3);HL.rotation.z=r*.28+.03*Math.sin(t*3);HP.position.set(r*.5,2.15-r*r*.45+.05*Math.sin(t*4),.3);HP.rotation.z=-r*.34+.03*Math.sin(t*3);
 kx.visible=t>.9;kx.position.set(0,2.05+.05*Math.sin(t*4),.55);kx.scale.setScalar(k0(pruz(t,.9,.3))*1.5*(1-os(t,1.7,2.2)*.55));if(t>1.7)kx.position.set(0,mix(2.05,.75,os(t,1.7,2.4)),1);
 konf.forEach((e,i)=>{e.visible=t>2.2;const y=5-((R(i+2)*5+(t-2.2)*(.9+.5*R(i)))%5);e.position.set(mix(-3,3,R(i+7))+.2*Math.sin(t*2+i),y,mix(-1,1,R(i+13)));e.rotation.set(t*3+i,t*2+i,i)});
 const u=t/d;pohlad(kE,[mix(-.9,.9,u),3,mix(15,13.8,u)],[0,1.75,0],-195);return[E,kE]},text:t=>{titul(t,['Keď','uspeje'],440,120,'#7ff0b0');riadok('súd ho môže zrušiť',64,680,58,'#fff',700,os(t,.8,1.1));zdroj(Z)}},
konec(5)]);
