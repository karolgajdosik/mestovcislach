import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,poza,clovek,izba,svet,chodnik,strom,smrek,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{sien,sala,obcan,zakonnik,obklad,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: Ústava SR, čl. 141a',ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t),DEN={n:['#2b62c0','#8cc4f0','#ffe0b8'],hm:0xcfe0ee,si:2.7,sl:[-6,10,8]};
const platno=(g,w,h,pw,ph,f,x=0,y=0,z=0)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return e};
const maskot=m=>{const z=zakonnik('ÚSTAVA',{nadpis:'SLOVENSKEJ REPUBLIKY',vn:[40,6],vr:[140,3]});z.g.scale.setScalar(m);return z};
const podlaha=(s,c,y=-.05)=>{kus(s,new T.BoxGeometry(30,.1,30),mat(c,{roughness:1}),0,y,2).castShadow=false};
const luster=(s,x,y,z,m=1)=>{const g=new T.Group();kus(g,va(.02,.02,2,8),ZL(),0,1,0);kus(g,new T.TorusGeometry(.55,.035,10,40),ZL(),0,0,0,PI/2);for(let i=0;i<8;i++){const a=i/8*2*PI;kus(g,gu(.07,10),sv(0xffe6a8),.55*Math.cos(a),.1,.55*Math.sin(a));svit(g,0xffc060,.55*Math.cos(a),.1,.55*Math.sin(a),.6,.4)}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
const kvet=(s,x,z,m=1,y=0)=>{const g=new T.Group();kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<9;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.52+.3*R(i),.17*Math.sin(a),0,0,0,[1,1.4,1])}g.position.set(x,y,z);g.scale.setScalar(m);s.add(g)};
// ---------- 1: okrúhly stôl, 18 ľudí ----------
const A=izba({bg:['#0b1236','#2a3a78','#5468b4'],kon:0x86a8ff,R0:8,si:2.5}),kA=kam();podlaha(A,0x2f4f9a);obklad(A,-6.5);
kus(A,va(3.5,3.5,.04,72),mat(0x8c2f45,{roughness:1}),0,.01,0).castShadow=false;kus(A,new T.TorusGeometry(3.3,.04,8,90),ZL(),0,.05,0,PI/2);
kus(A,va(1.78,1.78,.12,72),mat(DR,{roughness:.4}),0,.74,0);kus(A,new T.TorusGeometry(1.78,.05,10,90),ZL(),0,.8,0,PI/2);kus(A,va(1.62,1.7,.68,72),mat(TD),0,.34,0);kus(A,va(1.05,1.05,.02,60),mat(0x2757c4),0,.81,0);
const RA=[...Array(18)].map((_,i)=>{const a=(i+.5)/18*2*PI,p=obcan(i);p.g.position.set(Math.sin(a)*2.12,.22,Math.cos(a)*2.12);p.g.scale.setScalar(.68);p.g.rotation.y=a+PI;A.add(p.g);
 const st=new T.Group();kus(st,kv(.46,.1,.4,.04),mat(0x24305c),0,.45,0);kus(st,kv(.46,.55,.1,.04),mat(0x2757c4),0,.72,-.22);kus(st,va(.05,.07,.45,10),mat(0x24305c),0,.22,0);st.position.set(Math.sin(a)*2.3,0,Math.cos(a)*2.3);st.rotation.y=a+PI;A.add(st);
 const l=new T.Group();kus(l,kv(.3,.015,.4,.004),mat(0xfffdf4),0,0,0);l.position.set(Math.sin(a)*1.48,.81,Math.cos(a)*1.48);l.rotation.y=a;A.add(l);return p});
if(RA.length!==18)throw new Error('ľudí nie je 18');
const mA=maskot(.78);A.add(mA.g);for(const x of[-4,4])kvet(A,x,-3.5,1.8);
// ---------- 2: 9 sudcov ----------
const B=izba({bg:['#2a0f22','#5a2038','#8c3a48'],kon:0xffb080,R0:8,si:2.6,hem:[0xffe8d0,0x4a2a2a]}),kB=kam();podlaha(B,0x6a4434);
kus(B,kv(16,9,.3,.02),mat(0x6e2a3c,{roughness:.9}),0,4.5,-3.6);for(const x of[-3.4,-1.15,1.15,3.4]){kus(B,va(.2,.24,6,24),mat(0xf4efe2),x,3,-3.25);kus(B,kv(.65,.2,.5,.04),ZL(),x,6,-3.25);kus(B,kv(.65,.2,.5,.04),mat(0xf4efe2),x,.1,-3.25)}
for(let r=0;r<3;r++){const h=.2+r*.85;kus(B,kv(4.3,h,.95,.05),mat(r%2?0x8a5a3a:0x7a4a30,{roughness:.6}),0,h/2,1-r*1);kus(B,kv(4.34,.06,.06,.02),ZL(),0,h-.05,1.48-r*1)}
const talar=i=>{const p=clovek({tr:0x17161f,no:0x101018,ko:[0xf0b98f,0xe5ab82,0xf6c9a4][i%3],typ:['kratke','dlhe','sedive','dlhe','kratke','strapate','dlhe','sedive','kratke'][i],vl:[0x4a2c1b,0x7a3a1c,0xc9ccd2,0x1f1814,0xc79a55,0x3b2418,0x8a4a22,0xd5d8de,0x2a1d14][i],ok:i%3===1});
 kus(p.te,new T.LatheGeometry([[0,.575],[.15,.56],[.24,.47],[.265,.3],[.3,.02],[.37,-.55],[0,-.53]].reverse().map(q=>new T.Vector2(...q)),32),mat(0x17161f,{roughness:.85,side:T.DoubleSide}),0,0,0,0,0,0,[1,1,.85]);
 for(const s of[-1,1])kus(p.te,kv(.085,.56,.03,.012),lesk(0xb81f35),s*.095,.2,.235,-.12,0,s*.09);kus(p.te,kv(.11,.2,.03,.012),mat(0xffffff),0,.48,.205,-.3);return p};
const SU=[...Array(9)].map((_,i)=>{const r=Math.floor(i/3),p=talar(i);p.g.position.set((i%3-1)*1.3+(r===1?.2:r===2?-.2:0),.2+r*.85,1-r*1);p.g.scale.setScalar(.8);B.add(p.g);return p});if(SU.length!==9)throw new Error('sudcov nie je 9');
const mB=maskot(.46);B.add(mB.g);luster(B,0,5.6,-1.5,.9);
// ---------- 3: tri skupiny po 3 ----------
const C=sien({R0:9}),kC=kam();
const SK=[['parlament',0x2f78e0],['prezident',0xc4487a],['vláda',0x2f9a6a]].map(([n,c],j)=>{const g=new T.Group(),y=(2-j)*1.75;C.add(g);g.position.set(0,y,.6);
 kus(g,kv(3.2,.46,.9,.07),lesk(c),0,.23,0);kus(g,kv(3.3,.07,1,.03),ZL(),0,.49,0);napis(g,n,0,.23,.47,2,{v:110,f:'#ffffff',bg:'#141c44',pomer:4.8});
 const l=[0,1,2].map(i=>{const p=obcan(i+j*3);p.g.position.set((i-1)*.95,.52,0);p.g.scale.setScalar(.6);g.add(p.g);return p});const s=svit(g,0xffe6a8,0,1.1,-.4,3.4,0);return{l,s}});
const mC=maskot(.5);C.add(mC.g);
// ---------- 4: posudzovanie ----------
const D=izba({bg:['#06302f','#0f5a58','#2a8a78'],kon:0x86ffe0,R0:8}),kD=kam();podlaha(D,0x1d5a58);
for(let v=0;v<4;v++){kus(D,kv(9,.1,.5,.02),mat(TD),0,.9+v*1.35,-3.6);for(let i=0;i<28;i++){const h=.7+.35*R(i+v*31);kus(D,kv(.25,h,.4,.03),mat([0x2757c4,0x7c2f3c,0x2f7a5a,0xc48e1f,0x55628c][Math.floor(R(i*5+v*3)*5)]),-4.1+i*.3,.95+v*1.35+h/2,-3.6)}}kus(D,kv(12,9,.2,.02),mat(0x123c44),0,4,-4);
kus(D,va(.85,.95,.3,48),mat(DR,{roughness:.5}),-.45,.15,.2);kus(D,new T.TorusGeometry(.86,.04,10,60),ZL(),-.45,.31,.2,PI/2);
const KA=obcan(6);KA.g.position.set(-.45,.3,.2);KA.g.scale.setScalar(1.15);D.add(KA.g);
const LU=new T.Group();kus(LU,new T.TorusGeometry(.55,.075,14,48),ZL());kus(LU,new T.CircleGeometry(.52,40),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.2,depthWrite:false}));kus(LU,va(.09,.1,.8,16),lesk(0x5d3a26),.62,-.62,0,0,0,PI/4);kus(LU,kv(.22,.035,.02,.01),sv(0xffffff),-.2,.28,.02,0,0,.6);D.add(LU);
const TA=new T.Group();TA.position.set(1.3,1.95,.1);TA.rotation.y=-.22;D.add(TA);kus(TA,kv(1.5,2.2,.1,.05),mat(0x8b5a2b));kus(TA,kv(1.34,1.98,.04,.02),mat(0xfffdf4),0,-.05,.06);kus(TA,kv(.55,.18,.1,.04),lesk(0xb9c3d0),0,1.08,.07);
napis(TA,'PREDPOKLADY',0,.7,.09,1.22,{v:74,f:'#1c2c55',pomer:5,sv:false});
const FA=[0,1,2].map(i=>{const y=.22-i*.5;kus(TA,kv(.3,.3,.03,.04),mat(0x9aa6c4),-.42,y,.08);kus(TA,kv(.24,.24,.04,.03),mat(0xffffff),-.42,y,.09);for(const[w,d]of[[.66,.05],[.45,-.08]])kus(TA,kv(w,.05,.02,.01),mat(0x9aa6c4),-.17+w/2,y+d,.09);const g=new T.Group();kus(g,kv(.08,.2,.04,.02),sv(0x1fa860),-.08,-.04,0,0,0,.75);kus(g,kv(.08,.34,.04,.02),sv(0x1fa860),.06,.03,0,0,0,-.65);g.position.set(-.4,y+.03,.14);TA.add(g);return g});
kus(D,va(.05,.05,1,12),mat(TD),1.3,.45,0);const mD=maskot(.62);D.add(mD.g);
// ---------- 5: návrh pred palácom ----------
const E=svet({R0:9,...DEN}),kE=kam();chodnik(E,.6,5);
{const P=new T.Group(),b=mat(0xf6eedc),tm=mat(0xd9ccb0);P.position.set(0,0,-4.6);P.scale.setScalar(.9);E.add(P);kus(P,kv(7.4,3.2,1.2,.05),b,0,1.6,-.4);for(let i=0;i<8;i++){const x=-3.15+i*.9;kus(P,kv(.45,.75,.05,.03),mat(0x3a4a6a),x,2.25,.22);if(i<2||i>5)kus(P,kv(.45,.75,.05,.03),mat(0x3a4a6a),x,.95,.22)}
 kus(P,kv(3.3,.3,1.1,.04),tm,0,.15,.5);for(let i=0;i<4;i++)kus(P,va(.12,.15,2.6,20),b,-1.2+i*.8,1.6,.75);kus(P,kv(3.3,.35,1,.04),b,0,3.05,.5);const s=new T.Shape([new T.Vector2(-1.75,0),new T.Vector2(1.75,0),new T.Vector2(0,.85)]);kus(P,new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false}),tm,0,3.22,0);kus(P,kv(.9,1.6,.08,.03),mat(TD),0,1.1,.25);kus(P,kv(7.6,.25,1.4,.04),mat(0x9a4a3a),0,3.3,-.45)}
kus(E,new T.BoxGeometry(1.5,.04,9),mat(0xb81f35,{roughness:1}),0,.08,-.4);for(const x of[-3,3]){strom(E,x*1.2,-2.6,1.05,x+4);for(let i=0;i<4;i++)kvet(E,x*.75,-2.4+i*1.1,.8)}
/** Neurčitá postava bez tváre. */
const NP=new T.Group();{const m=mat(0x55628c,{roughness:.55});kus(NP,new T.LatheGeometry([[0,0],[.34,.02],[.3,.5],[.36,1.05],[.3,1.3],[.1,1.42],[0,1.43]].map(q=>new T.Vector2(...q)),36),m,0,0,0,0,0,0,[1,1,.75]);kus(NP,gu(.3),m,0,1.72,0,0,0,0,[1,1.1,1]);kus(NP,ka(.08,.6),m,.42,.93,0,0,0,.18)}NP.position.set(1.05,.08,.4);NP.scale.setScalar(1.15);E.add(NP);
const rukaN=new T.Group();kus(rukaN,ka(.085,.55),mat(0x55628c),-.33,0,0,0,0,PI/2);rukaN.position.set(.75,1.22,.6);E.add(rukaN);
const DOK=new T.Group();kus(DOK,kv(.62,.82,.035,.012),mat(0xfffdf4));platno(DOK,.58,.78,290,390,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,290,390);q.fillStyle='#2757c4';q.fillRect(0,0,290,96);q.fillStyle='#fff';q.textAlign='center';q.font='700 62px SG';q.fillText('NÁVRH',145,70);q.fillStyle='#b8c4dc';for(let i=0;i<5;i++)q.fillRect(30,130+i*42,i===4?130:230,14);q.fillStyle='#f0bf45';q.beginPath();q.arc(220,344,28,0,7);q.fill()},0,0,.022);E.add(DOK);
const mE=maskot(.88);E.add(mE.g);
// ---------- 6: pozvanie ----------
const F=sien({R0:7}),kF=kam(),mF=maskot(.95),OF=[obcan(1),obcan(4)];mF.g.position.set(0,.2,.9);F.add(mF.g);kus(F,va(.85,.95,.2,40),mat(DR,{roughness:.5}),0,.1,.9);OF.forEach((p,i)=>{p.g.position.set(i?1.5:-1.5,0,-.2);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.3:.3;F.add(p.g)});for(const x of[-2.7,2.7])kvet(F,x,-2.5,1.5);
film('fakticka',[
{kres:(t,d)=>{RA.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.y=.25*Math.sin(t*2+i*1.7);const w=os(t,.1+i*.05,.5+i*.05)*(1-os(t,1.6,2.1)),h=os(t,3.3+i*.03,3.7+i*.03);poza(p,[.9,.2,.7],[mix(.9,.3,Math.max(w,h)),mix(.2,2.5,Math.max(w,h)),mix(.7,.2,Math.max(w,h))])});
 const sk=pruz(t,0,.6);mA.z(t);mA.g.position.set(0,.82+1.6*(1-clamp(t/.45))+.12*Math.abs(Math.sin(t*4))*os(t,.6,1),0);mA.g.rotation.y=.35*Math.sin(t*1.3);poza(mA,[.3,1.2+.2*Math.sin(t*5)],[.3,1.2-.2*Math.sin(t*5)]);
 const u=t/d,n=os(t,0,1.6),a=mix(-.55,.2,u),r=mix(12,16.2,n);pohlad(kA,[Math.sin(a)*r,mix(8,12.2,n),Math.cos(a)*r],[0,.8,0],-190);return[A,kA]},text:t=>{if(t<3.1){titul(t+1,['Kto navrhuje','sudcov?'],440,104);riadok('tých, ktorých vymenuje prezident',64,660,50,'#ffd76a',700,os(t,1.2,1.5))}else{titul(t-3.1,['18 ľudí'],470,150,'#ffd76a');riadok('v Súdnej rade',64,580,72,'#fff',700,os(t,3.4,3.7))}zdroj(Z)}},
{veta:1,kres:(t,d)=>{SU.forEach((p,i)=>{p.z(1,t,i);p.g.rotation.y=.1*Math.sin(t*2.4+i);p.h.rotation.z=.06*Math.sin(t*3+i*2);const h=os(t,.5+i*.07,.8+i*.07);poza(p,[.15,.25],[mix(.15,.5,h),mix(.25,2.2,h),mix(0,.3,h)])});
 mB.z(t,true);mB.g.position.set(1.45,.05*Math.abs(Math.sin(t*5)),2.2);mB.g.rotation.y=-.4;poza(mB,[.3,.4],[.4,2.2+.2*Math.sin(t*7),.2]);
 const u=t/d;pohlad(kB,[mix(-1.6,.6,u),3.6,mix(14.8,13.6,u)],[0,2,0],-200);return[B,kB]},text:t=>{titul(t+.2,['9 sudcov'],470,140,'#ffd76a');riadok('si volia sami sudcovia',64,580,62,'#fff',700,os(t,.3,.6));zdroj(Z)}},
{veta:2,kres:(t,d)=>{SK.forEach((sk,j)=>{const a=[.15,1.35,2.6][j],on=os(t,a,a+.25);sk.s.material.opacity=.5*on*(1-.6*os(t,a+1.1,a+1.4));sk.l.forEach((p,i)=>{p.z(1,t,i+j*3);const h=os(t,a+i*.07,a+.3+i*.07);p.g.position.y=.52+.18*Math.sin(clamp((t-a-i*.07)/.5)*PI);p.h.rotation.z=.07*Math.sin(t*3+i+j);poza(p,[.2,.25],[mix(.2,.35,h),mix(.25,2.6,h),.15])})});
 mC.z(t);mC.g.position.set(2.15,.08*Math.abs(Math.sin(t*5)),1.2);mC.g.rotation.y=-.45;poza(mC,[1.3,.3,.4],[.3,.6]);
 const u=t/d;pohlad(kC,[mix(1.4,-1.1,u),mix(3.6,4,u),mix(19,18.2,u)],[0,2.45,0],-205);return[C,kC]},text:t=>{titul(t+.2,['3 + 3 + 3'],470,130,'#ffd76a');riadok('parlament volí, prezident',64,565,52);riadok('a vláda vymenúvajú',64,628,52);zdroj(Z)}},
{veta:3,kres:(t,d)=>{KA.z(t<2.5?.2:1,t,2);KA.g.rotation.y=.25*Math.sin(t*1.4);KA.h.rotation.z=.05*Math.sin(t*3);poza(KA,[.15,.2],[.15,.2]);
 LU.position.set(-.45+.6*Math.sin(t*1.7+.6),2.05+.6*Math.sin(t*1.15),1.2);LU.rotation.z=.12*Math.sin(t*2);
 FA.forEach((g,i)=>{const k=pruz(t,1+i*.85,.35);g.visible=k>0;g.scale.setScalar(k0(k))});TA.position.y=1.95+.04*Math.sin(t*2.5);
 mD.z(t);mD.g.position.set(1.2,.04*Math.abs(Math.sin(t*4)),1.7);mD.g.rotation.y=-.5;poza(mD,[1.2,.3,.5],[.3,.5+.15*Math.sin(t*4)]);
 const u=t/d;pohlad(kD,[mix(-1.5,1,u),3.2,mix(14.2,13,u)],[0,1.85,0],-180);return[D,kD]},text:t=>{titul(t,['Posudzuje','kandidáta'],440,108);riadok('či spĺňa predpoklady',64,660,56,'#ffd76a',700,os(t,1.2,1.5));riadok('na funkciu sudcu',64,726,56,'#ffd76a',700,os(t,1.6,1.9));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const pr=os(t,0,1.4),daj=os(t,1.7,2.3),chod=pr<1;mE.z(t);mE.g.position.set(mix(-2.3,-.85,pr),.08+(chod?.12*Math.abs(Math.sin(t*10)):0),.7);mE.g.rotation.y=mix(.9,.4,pr);mE.nohy.forEach((n,i)=>n.rotation.x=chod?.55*Math.sin(t*10+i*PI):0);poza(mE,[.3,.5],daj<1?[1.5,.1,.2]:[mix(1.5,.3,os(t,2.4,2.9)),.5,.2]);
 DOK.position.set(mix(mE.g.position.x+.55,.28,daj),1.25+.25*Math.sin(daj*PI)+(chod?.1*Math.abs(Math.sin(t*10)):0),1.05);DOK.rotation.set(0,mix(.25,-.1,daj),mix(-.12,.05,daj)+.03*Math.sin(t*4));
 rukaN.visible=daj>.4;rukaN.position.x=mix(1,.85,os(t,1.9,2.4));rukaN.position.z=.9;rukaN.scale.x=k0(os(t,1.8,2.3));NP.rotation.y=-.2-.1*os(t,1,1.6);NP.position.y=.08+.01*Math.sin(t*2);
 const u=t/d;pohlad(kE,[mix(1.8,-.8,u),mix(3.6,3,u),mix(15,13.6,u)],[0,1.9,0],-190);return[E,kE]},text:t=>{titul(t,['Návrh ide','prezidentovi'],440,108);riadok('na vymenovanie sudcu',64,660,58,'#ffd76a',700,os(t,.8,1.1));zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);mF.g.position.y=.2+.1*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4));mF.g.rotation.y=.14*Math.sin(t*1.6);poza(mF,[.4,.5],[.4,2.75+.18*Math.sin(t*8),.1]);mF.ru[1].a.scale.setScalar(1.4);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});const u=t/d;pohlad(kF,[mix(1,-.9,u),2.8,mix(13.4,12.4,u)],[0,1.5,0],-105);return[F,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
