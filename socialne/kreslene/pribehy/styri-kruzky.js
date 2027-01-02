import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,poza,izba,kam,pohlad,napis,riadok,titul,zdroj,adresa,film}from'stavebnica';
import{urna,sala,obcan,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 180/2014 Z. z., § 58, 62 a 68',ZL=()=>lesk(0xf0bf45),k0=t=>Math.max(.001,t),PERO='#1f3fd0';
const skup=(s,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);s.add(g);return g};
const podklad=(s,c,h,kruh)=>{kus(s,new T.BoxGeometry(30,.1,30),mat(c,{roughness:.9}),0,-.05,2).castShadow=false;kus(s,va(2.7,2.7,.02,64),mat(h,{roughness:.9}),0,.01,.2).castShadow=false;kus(s,new T.TorusGeometry(2.7,.035,8,90),kruh??ZL(),0,.03,.2,PI/2)};
/** Plátno, ktoré sa dá prekresľovať. */
const plocha=(g,w,h,pw,ph,x,y,z)=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}),x,y,z);e.castShadow=e.receiveShadow=false;return fn=>{q.clearRect(0,0,pw,ph);q.save();fn(q);q.restore();t.needsUpdate=true}};
const silueta=(q,x,y,m,f='#9aa6c4')=>{q.fillStyle=f;q.beginPath();q.arc(x,y-12*m,15*m,0,7);q.fill();q.beginPath();q.arc(x,y+30*m,27*m,PI,2*PI);q.fill()};
/** Ukážkový hlasovací lístok strany A s číslami 1 až 8. kr: {číslo: [koľko je nakreslené 0..1, sýtosť]} */
const PW=600,PH=800,RY=n=>190+(n-1)*78,kruzok=(q,x,y,r,k,a=1,hr=9)=>{if(k<=0||a<=0)return;q.globalAlpha=a;q.strokeStyle=PERO;q.lineWidth=hr;q.lineCap='round';q.beginPath();q.arc(x,y,r,-PI*.6,-PI*.6+2*PI*1.08*k);q.stroke();q.globalAlpha=1};
const kresliListok=(q,kr={})=>{q.fillStyle='#fffdf4';q.fillRect(0,0,PW,PH);q.fillStyle='#2757c4';q.fillRect(0,0,PW,128);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='700 82px SG';q.fillText('STRANA A',300,70);
 for(let n=1;n<=8;n++){const y=RY(n);if(n%2){q.fillStyle='#eef1f8';q.fillRect(14,y-37,572,74)}q.fillStyle='#1c2c55';q.font='700 50px SG';q.fillText(n+'.',84,y+3);silueta(q,184,y-2,.95);q.fillStyle='#b8c4dc';q.fillRect(236,y-16,230+60*R(n),14);q.fillRect(236,y+10,130+80*R(n+9),10);if(kr[n])kruzok(q,84,y,36,...kr[n])}};
const listokA=(s,w)=>{const h=w*PH/PW,g=skup(s);kus(g,kv(w+.08,h+.08,.05,.015),mat(0xfffdf4));const kresli=plocha(g,w,h,PW,PH,0,0,.031);return{g,w,h,kresli,bod:(x,y)=>[(x/PW-.5)*w,(.5-y/PH)*h]}};
/** Pero s hrotom v počiatku. */
const pero=(g,m=1)=>{const p=new T.Group(),o=new T.Group();g.add(p);p.add(o);kus(o,new T.ConeGeometry(.05,.17,16),lesk(0x20283a),0,.085,0,PI);kus(o,va(.065,.065,.75,20),lesk(0x1f3fd0),0,.54,0);kus(o,va(.07,.07,.09,20),ZL(),0,.21,0);kus(o,gu(.066),ZL(),0,.92,0);kus(o,kv(.025,.3,.02,.008),ZL(),0,.72,.072);o.rotation.set(.55,0,-.65);p.scale.setScalar(m);return p};
/** Zástena vo volebnej miestnosti: závesy po stranách. */
const zavesy=(s,c,c2,x=2.35,z=-.9)=>{for(const d of[-1,1])for(let i=0;i<4;i++)kus(s,ka(.14,4.4),mat(i%2?c:c2,{roughness:.95}),d*(x+i*.22),2.5,z-(i%2)*.08);kus(s,va(.05,.05,6.4,12),ZL(),0,4.85,z,0,0,PI/2)};
// ---------- 0: štyri krúžky ----------
const A=izba({bg:['#0b1236','#2a3a78','#5468b4'],kon:0x86a8ff,R0:7,si:2.2}),kA=kam();podklad(A,0x2a3f80,0x3a5cb0);kus(A,kv(9,8,.2,.02),mat(0x22326a),0,4,-1.6);zavesy(A,0xa8323f,0xc2474f);
const LA=listokA(A,2.1);LA.g.position.set(-.42,1.82,0);kus(A,kv(2.7,.14,.8,.04),mat(TD,{roughness:.4}),-.42,.3,.1);for(const x of[-1.6,.76])kus(A,kv(.14,.3,.6,.03),mat(DR),x,.12,.1);
const peA=pero(LA.g,.9),uA=urna();A.add(uA.g);const KA=[2,3,5,7];if(KA.length!==4)throw new Error('krúžky nie sú 4');
// ---------- 1: zblízka ----------
const B=izba({bg:['#3a1c10','#8a4a2a','#d89a5a'],kon:0xffd090,R0:7,si:2.2,hem:[0xfff0d8,0x5a3a2a]}),kB=kam();podklad(B,0x7a5038,0x9a6a48);kus(B,kv(9,8,.2,.02),mat(0x8a4a34),0,4,-1.6);zavesy(B,0x1f6a68,0x2a8480,2.3);
const KAR=skup(B,0,2.05,0);kus(KAR,kv(3.28,2.32,.06,.02),mat(0xfffdf4));
const karK=plocha(KAR,3.2,2.24,1000,700,0,0,.036);const kartu=k=>karK(q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,1000,700);q.textAlign='center';q.textBaseline='middle';for(const[n,y]of[[2,100],[3,350],[4,600]]){const h=n===3;q.globalAlpha=h?1:.45;if(h){q.fillStyle='#fff1bd';q.fillRect(0,230,1000,240)}q.fillStyle='#1c2c55';q.font=`700 ${h?150:96}px SG`;q.fillText(n+'.',180,y+6);silueta(q,420,y-4,h?2.6:1.7);q.fillStyle='#8a98bc';q.fillRect(530,y-(h?44:28),360,h?36:22);q.fillRect(530,y+(h?22:16),230,h?26:16);q.globalAlpha=1}kruzok(q,180,350,112,k,1,22)});
const peB=pero(KAR,1.35),pred=skup(B,0,.62,.45);napis(pred,'PREDNOSTNÝ HLAS',0,0,0,2.5,{v:64,f:'#2a1a00',bg:'#ffd23e',pomer:6});
const uB=urna();B.add(uB.g);
kus(B,kv(3.9,.14,1.1,.04),mat(TD,{roughness:.4}),0,.22,.4);
{const k=skup(B,-1.6,.29,.55);kus(k,va(.17,.15,.34,24),lesk(0x2a8480),0,.17,0);for(let i=0;i<5;i++){const c=skup(k,(i-2)*.05,.42,(i%2)*.05-.02);c.rotation.z=(2-i)*.16;kus(c,va(.022,.022,.46,8),lesk([0xe8433f,0xffd23e,0x2f78e0,0x3fbf7f,0x8a6bd1][i]),0,0,0);kus(c,new T.ConeGeometry(.022,.07,8),mat(0xf0c89a),0,.26,0)}}
for(const[x,m]of[[-2.0,1.0],[2.05,.8]]){const g=skup(B,x,0,-.85);kus(g,va(.24,.17,.4,20),lesk(0xc2573c),0,.2,0);for(let i=0;i<10;i++){const a=i*2.4;kus(g,gu(.19,14),mat(i%2?0x3f8a48:0x57a34c),.17*Math.cos(a),.55+.55*R(i),.17*Math.sin(a),0,0,0,[1,1.5,1])}g.scale.setScalar(m*1.3)}
// ---------- 2: päť krúžkov, strane platí ----------
const C=izba({bg:['#06302f','#0f5a58','#2a8a78'],kon:0x86ffe0,R0:7,si:2.3}),kC=kam();podklad(C,0x1d5a58,0x2a7a72);kus(C,kv(12,9,.2,.02),mat(0x14504e),0,4.5,-2.2);
for(const x of[-1.75,1.75]){kus(C,kv(1.0,.09,.4,.02),mat(TD),x,2.55,-1.95);for(let i=0;i<5;i++)kus(C,kv(.14,.55+.2*R(i+x),.28,.02),mat([0x2757c4,0x7c2f3c,0xc48e1f,0x55628c][i%4]),x-.36+i*.18,2.9+.1*R(i+x),-1.95)}
const clA=obcan(1),clB=obcan(3);[clA,clB].forEach((p,i)=>{p.g.position.set(i?1.3:-1.3,.1,-.85);p.g.scale.setScalar(1.05);p.g.rotation.y=i?-.25:.25;C.add(p.g)});
kus(C,kv(3.8,.12,1.3,.04),mat(TD,{roughness:.4}),0,.95,.15);kus(C,kv(3.5,.85,1,.05),mat(DR,{roughness:.55}),0,.47,.1);
const kopa=skup(C,0,1.01,.25);for(let i=0;i<14;i++){const l=skup(kopa,(R(i)-.5)*.07,i*.032,(R(i+3)-.5)*.06);l.rotation.y=(R(i+7)-.5)*.14;kus(l,kv(1.15,.028,.82,.006),mat(i%2?0xfffdf4:0xe4e9f5));kus(l,kv(1.15,.03,.09,.006),mat(0x2757c4),0,0,-.34)}
const zar=svit(C,0xffd23e,0,1.45,.5,3.6,0);const cedA=skup(C,0,.52,.62);napis(cedA,'STRANA A',0,0,0,1.6,{v:110,f:'#ffffff',bg:'#2757c4',pomer:3.8});
const LC=listokA(C,1.7),plus=skup(C,0,1.95,.6);napis(plus,'+1',0,0,0,.72,{v:200,f:'#2a1a00',bg:'#ffd23e',pomer:2});
const KC=[1,3,4,6,8];if(KC.length!==5)throw new Error('krúžkov nie je 5');
const uC=urna();C.add(uC.g);
// ---------- 3: krúžky sa nerátajú ----------
const D=izba({bg:['#1e0814','#4a1830','#8a3448'],kon:0xff9ab0,R0:7,si:2.0,am:.45,hem:[0xffe0e0,0x3a1a2a]}),kD=kam();podklad(D,0x3a1428,0x5a2440);kus(D,kv(9,8,.2,.02),mat(0x40182e),0,4,-1.6);for(let i=-5;i<=5;i++)kus(D,kv(.3,7,.1,.02),mat(i%2?0x4c1e36:0x561f3a),i*.8,3.5,-1.45);
const LD=listokA(D,2.08);LD.g.position.set(-.42,1.8,0);kus(D,kv(2.7,.14,.8,.04),mat(TD,{roughness:.4}),-.42,.33,.1);for(const x of[-1.6,.76])kus(D,kv(.14,.32,.6,.03),mat(DR),x,.13,.1);
const PRS=KC.map(n=>{const e=kus(LD.g,new T.TorusGeometry(36/PW*LD.w,.019,10,40),new T.MeshBasicMaterial({color:0x6a8aff,transparent:true,toneMapped:false}),...LD.bod(84,RY(n)),.05);e.castShadow=false;return e});
const uD=urna();D.add(uD.g);
// ---------- 4: tri percentá ----------
const E=izba({bg:['#141c58','#4a4a9e','#c87a8a'],kon:0xffd0a0,R0:7,si:2.5}),kE=kam();podklad(E,0x34346a,0x4a4a8a);
for(let i=0;i<11;i++){const x=(i-5)*.75;kus(E,kv(.1,7,.1,.02),mat(0x4a4a9a),x,3.5,-2.4)}for(let i=0;i<22;i++){const e=kus(E,gu(.035,8),sv([0xffd76a,0x8ab4ff,0xffffff][i%3]),(R(i)-.5)*5,.8+4*R(i+5),-2);e.castShadow=false}
const SX=i=>-1.6+i*.64,SY=i=>1.95-i*.24;for(let i=0;i<6;i++){kus(E,kv(.62,SY(i),.95,.035),mat(i?0x7a6ac0:0xd8a030,{roughness:.6}),SX(i),SY(i)/2,0);kus(E,kv(.64,.06,.98,.02),ZL(),SX(i),SY(i),0);napis(E,(i+1)+'.',SX(i),SY(i)-.15,.485,.46,{v:200,f:'#ffffff',pomer:2})}
const KN=[0,1,2,3,4,5].map(i=>{const p=obcan(i);p.g.scale.setScalar(.6);E.add(p.g);const b=skup(p.te,0,.27,.27);kus(b,va(.17,.17,.03,32),mat(0xffffff),0,0,0,PI/2);napis(b,String(i+1),0,0,.02,.3,{v:330,f:'#1c2c55',pomer:1});return p});
const troj=skup(E);napis(troj,'3 %',0,0,0,.95,{v:170,f:'#2a1a00',bg:'#ffd23e',pomer:2.3});const tsp=kus(troj,new T.ConeGeometry(.1,.2,3),sv(0xffd23e),0,-.27,0,0,0,PI);tsp.scale.z=.1;
const stopa=[...Array(12)].map(()=>{const e=kus(E,gu(.045,10),sv(0xffd23e));e.castShadow=false;return e});
const uE=urna();E.add(uE.g);
// ---------- 5: záver ----------
const F=sala(.05),kF=kam(),mF=urna();F.s.add(mF.g);const OF=[obcan(1),obcan(4)];OF.forEach((p,i)=>{p.g.position.set(i?1.35:-1.35,0,.9);p.g.rotation.y=i?-.3:.3;F.s.add(p.g)});
const sad=(u,o)=>{u.g.position.set(...o.p);u.g.scale.setScalar(o.s);u.g.rotation.y=o.r??0};
film('fakticka',[
{kres:(t,d)=>{const a0=.7,dl=.85,kr={};let akt=0;KA.forEach((n,i)=>{kr[n]=[clamp((t-a0-i*dl)/.5),1];if(t>a0+i*dl-.3)akt=i});LA.kresli(q=>kresliListok(q,kr));
 const[cx,cy]=[84,RY(KA[akt])],k=kr[KA[akt]][0],u=-PI*.6+2*PI*1.08*k,[px,py]=LA.bod(cx+36*Math.cos(u),cy+36*Math.sin(u));let x=px,y=py;const od=os(t,a0+akt*dl-.3,a0+akt*dl);if(akt){const[ox,oy]=LA.bod(84,RY(KA[akt-1]));x=mix(ox,px,od);y=mix(oy,py,od)}else{x=mix(.3,px,od);y=mix(py-.6,py,od)}const prec=os(t,4.2,4.7);peA.position.set(mix(x,.55,prec),mix(y,-.9,prec),.06+.15*prec);
 uA.z(t);sad(uA,{p:[1.45,.02+.05*Math.abs(Math.sin(t*4)),.7],s:.68,r:-.42});poza(uA,[.3,.5],[.5,mix(.6,2.2,os(t,4,4.4))+.15*Math.sin(t*5)]);
 const v=t/d;pohlad(kA,[mix(-.9,.6,v),2.7,mix(13.6,12.8,v)],[0,1.65,0],-205);return[A,kA]},text:t=>{titul(t+1,['Najviac','4 krúžky'],440,124);riadok('kandidátom na lístku strany',64,706,48,'#ffd76a',700,os(t,2,2.3));zdroj(Z)}},
{veta:1,kres:(t,d)=>{const k=os(t,.5,1.8);kartu(k);const u=-PI*.6+2*PI*1.08*k,S=3.2/1000,px=(180+112*Math.cos(u)-500)*S,py=(350-350-112*Math.sin(u))*S,pr=os(t,.05,.5),po=os(t,1.9,2.5);peB.position.set(mix(mix(.6,px,pr),.9,po),mix(mix(-1,py,pr),-.85,po),.08+.1*po);
 KAR.rotation.set(0,.07*Math.sin(t*1.2),.012*Math.sin(t*1.7));KAR.position.y=2.02+.03*Math.sin(t*2);pred.scale.setScalar(k0(pruz(t,2.5,.4))*(1+.04*Math.sin(t*5)));
 uB.z(t);sad(uB,{p:[1.6,.31+.05*Math.abs(Math.sin(t*4)),.6],s:.45,r:-.45});poza(uB,[.5,.9],[.3,.6+.3*Math.sin(t*5)]);
 const v=t/d;pohlad(kB,[mix(.9,-.7,v),2.6,mix(12.6,11.6,v)],[0,1.75,0],-190);return[B,kB]},text:t=>{titul(t,['Prednostný','hlas'],440,124);riadok('krúžok na čísle kandidáta',64,706,50,'#ffd76a',700,os(t,.6,.9));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const kr={};KC.forEach((n,i)=>kr[n]=[clamp((t-.05-i*.17)/.2),1]);LC.kresli(q=>kresliListok(q,kr));const let_=os(t,1.6,2.45);LC.g.visible=t<2.5;LC.g.position.set(0,mix(2.5,1.5,let_)+.45*Math.sin(let_*PI)+.03*Math.sin(t*4)*(1-let_),mix(.75,.25,let_));LC.g.rotation.set(-PI/2*os(t,1.85,2.45),0,.03*Math.sin(t*3)*(1-let_));LC.g.scale.setScalar(mix(1,.48,let_));
 const zs=os(t,2.45,2.75);zar.material.opacity=zs*(.55+.15*Math.sin(t*7));cedA.scale.setScalar(1+.18*Math.sin(clamp((t-2.45)/.5)*PI));plus.visible=t>2.5;plus.scale.setScalar(k0(pruz(t,2.5,.35)));plus.position.y=1.95+.25*os(t,2.5,3.5);kopa.scale.y=1-.15*Math.sin(clamp((t-2.45)/.35)*PI);
 [clA,clB].forEach((p,i)=>{p.z(t>2.6?1:.1,t,i);p.h.rotation.set(.12*(1-zs),(i?-.2:.2)*(1-zs),0);const w=os(t,2.6+i*.1,3+i*.1);poza(p,i?[.4,.15,.8]:[mix(.4,.3,w),mix(.15,2.4,w),.8*(1-w)],i?[mix(.4,.3,w),mix(.15,2.4,w),.8*(1-w)]:[.4,.15,.8])});
 uC.z(t);sad(uC,{p:[1.55,.02+.05*Math.abs(Math.sin(t*4)),.9],s:.5,r:-.45});poza(uC,[.3,.6],[.3,mix(.6,2.3,zs)+.15*Math.sin(t*6)*zs]);
 const v=t/d;pohlad(kC,[mix(-.9,.7,v),3.5,mix(13.4,12.7,v)],[0,1.65,0],-195);return[C,kC]},text:t=>{titul(t,['Päť krúžkov?','Strane platí'],440,108);riadok('lístok sa ráta strane A',64,696,52,'#7ff0d0',700,os(t,2.3,2.6));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const kr={};KC.forEach((n,i)=>kr[n]=[1,1-os(t,.55+i*.2,.85+i*.2)]);LD.kresli(q=>kresliListok(q,kr));
 PRS.forEach((e,i)=>{const u=clamp((t-.55-i*.2)/1.1),[x,y]=LD.bod(84,RY(KC[i]));e.visible=t>.55+i*.2&&u<1;e.position.set(x-.6*u,y+.22*u,.05+.5*u);e.material.opacity=1-os(u,.45,1);e.scale.setScalar(1+.35*u);e.rotation.set(u*1.6,u*1.2,0)});LD.g.rotation.z=.012*Math.sin(t*2);
 uD.z(t);sad(uD,{p:[1.45,.02,.7],s:.68,r:-.42+.18*Math.sin(t*5)*(1-os(t,2,2.5))});uD.te.rotation.x=.08;poza(uD,[.3,.6+.5*os(t,1.3,1.7)],[.3,.6+.5*os(t,1.3,1.7)]);
 const v=t/d;pohlad(kD,[mix(.8,-.6,v),2.7,mix(13.2,12.6,v)],[0,1.65,0],-205);return[D,kD]},text:t=>{titul(t,['Krúžky','sa nerátajú'],440,116);riadok('ani jeden z piatich',64,706,54,'#ff9ab0',700,os(t,1,1.3));zdroj(Z)}},
{veta:4,kres:(t,d)=>{const sk=clamp((t-1.5)/.9),e=os(sk,0,1),posun=os(t,1.75,2.35);KN.forEach((p,i)=>{let x,y,z=0;if(i<5){x=mix(SX(i),SX(i+1),posun);y=mix(SY(i),SY(i+1),posun)+.14*Math.sin(posun*PI)}else{x=mix(SX(5),SX(0),e);y=mix(SY(5),SY(0),e)+.6*Math.sin(e*PI);z=.6*Math.min(1,3*Math.sin(e*PI))}p.g.position.set(x,y+.02,z);p.z(i===5?(t>.5?1:0):(t>2.3?0:.7),t,i);const vr=i===5&&t>2.4;poza(p,vr?[.3,2.5+.2*Math.sin(t*8),.3]:[.15,.2],vr?[.3,2.5-.2*Math.sin(t*8),.3]:i===5&&sk>0&&sk<1?[2.6,.3,.2]:[.15,.2]);p.h.rotation.y=i<5?mix(0,-.35,os(t,2.3,2.7)):0});
 const j=KN[5].g.position;troj.scale.setScalar(k0(pruz(t,.45,.4))*(1+.05*Math.sin(t*6)));troj.position.set(Math.min(j.x,1.45),Math.min(j.y+1.5,3.54),.75);
 stopa.forEach((b,i)=>{const u=i/12;b.visible=t>1.5&&u<e&&t<3.3;b.position.set(mix(SX(5),SX(0),u),mix(SY(5),SY(0),u)+.6*Math.sin(u*PI)+.55,.1)});
 uE.z(t);sad(uE,{p:[1.0,.02+.05*Math.abs(Math.sin(t*4)),1.05],s:.38,r:-.25});poza(uE,[.5,1.1],[.3,.6+1.6*os(t,2.4,2.8)]);
 const v=t/d;pohlad(kE,[mix(-.7,.7,v),3.2,mix(14,13.3,v)],[0,1.85,0],-195);return[E,kE]},text:t=>{titul(t,['S 3 %','postúpi dopredu'],440,108);riadok('3 % z hlasov pre jeho stranu',64,688,48,'#ffd76a',700,os(t,.7,1));riadok('ukážka poradia',64,1556,34,'#ffffff',500);zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);sad(mF,{p:[0,.06+.09*Math.abs(Math.sin(t*3.6))*(1-.5*os(t,2.5,4)),1.4],s:1.05,r:.13*Math.sin(t*1.6)});poza(mF,[.3,.6+.15*Math.sin(t*4)],[.3,2.8+.14*Math.sin(t*8),.15]);OF.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);const w=.22*Math.sin(t*7+i*2);poza(p,i?[.3,.3]:[1,.2,.6],i?[.3,.6+w,.6]:[.3,.3])});F.zap(i=>[.35+.65*Math.max(0,Math.sin(t*3-i*.12)),0x8ab4ff]);const v=t/d;pohlad(kF,[mix(.8,-.7,v),3,mix(12.6,11.8,v)],[0,1.35,0],10);return[F.s,kF]},text:t=>{titul(t,['Ako pracuje','parlament?'],440,108);riadok('Faktická poznámka',64,676,72,'#8ab4ff',700,os(t,.6,.9));adresa(t-1,'fakticka');zdroj('Hlas: umelá inteligencia',os(t,1.2,1.5))}}]);
