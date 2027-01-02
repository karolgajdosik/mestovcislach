import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,chodnik,strom,smrek,lampa,kam,pohlad,napis,riadok,titul,zdroj,film,adresa}from'stavebnica';
import{urna,sien,obcan,DR,TD}from'../svet-fakticka.js';
const Z='Zdroj: zákon č. 180/2014 Z. z., § 23';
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

// ---------- volebná miestnosť ráno ----------
const A=izba({bg:['#2a3f8a','#c77a9a','#ffc98a'],kon:0xffd0a0,R0:8,si:2.6,am:.55,hem:[0xfff0dd,0x5a4050],sl:[-5,7,7]}),kA=kam();
const parket=kan(256,256,q=>{for(let i=0;i<8;i++){const v=120+40*R(i*3);q.fillStyle=`rgb(${v},${v*.68},${v*.45})`;q.fillRect(i*32,0,31,256);q.fillStyle='#0003';q.fillRect(i*32,(i*97)%256,31,4)}});parket.wrapS=parket.wrapT=T.RepeatWrapping;parket.repeat.set(8,8);
kus(A,new T.BoxGeometry(24,.1,24),new T.MeshStandardMaterial({map:parket,roughness:.5}),0,-.05,2).castShadow=false;
kus(A,new T.BoxGeometry(20,10,.2),mat(0x3f8a8a,{roughness:.9}),0,5,-4.2).castShadow=false;kus(A,kv(20,1.1,.1,.02),mat(0x8a5a3a),0,.55,-4.05);kus(A,kv(20,.1,.16,.02),ZL(),0,1.13,-4.04);
// okno s vychádzajúcim slnkom
const okno=new T.Group();okno.position.set(-1.75,2.55,-4.0);A.add(okno);kus(okno,kv(1.7,1.9,.12,.04),mat(0xfaf4e8));const oc=document.createElement('canvas');oc.width=300;oc.height=340;const oq=oc.getContext('2d'),ot=new T.CanvasTexture(oc);ot.colorSpace=T.SRGBColorSpace;{const e=kus(okno,new T.PlaneGeometry(1.5,1.7),new T.MeshBasicMaterial({map:ot,toneMapped:false}),0,0,.07);e.castShadow=e.receiveShadow=false}
for(const[w,h]of[[.06,1.7],[1.5,.06]])kus(okno,kv(w,h,.04,.01),mat(0xfaf4e8),0,0,.1);kus(okno,kv(1.85,.1,.3,.03),mat(0xe9dfcb),0,-.98,.08);svit(okno,0xffc070,0,-.2,.35,3,.3);
const rano=t=>{const g=oq.createLinearGradient(0,0,0,340);g.addColorStop(0,'#4a78d8');g.addColorStop(.6,'#ff9f7a');g.addColorStop(1,'#ffd78a');oq.fillStyle=g;oq.fillRect(0,0,300,340);const y=285-Math.min(t,18)*7;oq.fillStyle='#fff2b0';oq.beginPath();oq.arc(205,y,42,0,7);oq.fill();oq.fillStyle='#3a6a4a';oq.beginPath();oq.moveTo(0,340);oq.quadraticCurveTo(80,230,170,295);oq.quadraticCurveTo(240,250,300,290);oq.lineTo(300,340);oq.fill();oq.fillStyle='#fff9';for(let i=0;i<2;i++){const x=((t*14+i*170)%380)-60;oq.beginPath();oq.roundRect(x,60+i*55,75,22,11);oq.fill()}ot.needsUpdate=true};
// hodiny
const hod=(()=>{const h=new T.Group();h.position.set(-.15,3.35,-3.98);A.add(h);kus(h,va(.42,.42,.08,40),mat(0xfffdf4),0,0,0,PI/2);kus(h,new T.TorusGeometry(.42,.05,10,44),ZL(),0,0,.04);for(let i=0;i<12;i++){const a=i/12*2*PI;kus(h,kv(.02,.07,.02,.004),mat(0x20283a),Math.sin(a)*.32,Math.cos(a)*.32,.05,0,0,-a)}return[[.2,.05],[.3,.035],[.33,.014]].map(([d,w],i)=>{const p=new T.Group();kus(p,kv(w,d,.02,.005),mat(i===2?0xe8102e:0x20283a),0,d/2,0);p.position.z=.07+i*.012;h.add(p);return p})})();
// dvere
const DX=1.6;kus(A,kv(1.9,3.2,.06,.02),sv(0xffe3a8),DX,1.6,-4.08);svit(A,0xffdc9a,DX,1.5,-3.9,3.2,.2);for(const x of[-1.02,1.02])kus(A,kv(.16,3.3,.24,.04),ZL(),DX+x,1.65,-4);kus(A,kv(2.2,.16,.24,.04),ZL(),DX,3.3,-4);
const kridla=[-1,1].map(s=>{const g=new T.Group();g.position.set(DX+s*.94,0,-3.93);kus(g,kv(.93,3.18,.09,.03),mat(0x7a3f22,{roughness:.5}),-s*.465,1.6,0);for(const y of[.85,2.3])kus(g,kv(.65,1.15,.04,.02),mat(0x9a5a34),-s*.465,y,.06);kus(g,gu(.06,12),ZL(),-s*.8,1.55,.1);A.add(g);return g});
kvet(A,-3.1,-2.6,1.5);kvet(A,3.35,-2.8,1.5);
// stôl, komisia (predseda + 4) a priehľadná schránka
const K=new T.Group();A.add(K);
kus(K,kv(4,.13,1.4,.04),mat(DR,{roughness:.4}),0,1.04,0);kus(K,kv(3.8,.95,.12,.04),mat(0x2757c4,{roughness:.9}),0,.52,.6);kus(K,kv(3.84,.06,.03,.01),ZL(),0,.9,.68);for(const x of[-1.85,1.85])kus(K,kv(.14,1,1.2,.03),mat(TD),x,.5,0);
const NK=napis(K,'VOLEBNÁ KOMISIA',0,.54,.675,2.5,{v:70,f:'#fff',bg:'#141c44',pomer:6});
const pred=clovek({tr:0x24305c,no:0x1c2438,vl:0xc9ccd2,typ:'sedive',ok:true});pred.g.scale.setScalar(.92);K.add(pred.g);
const CL=[0,1,3,5].map((n,i)=>{const p=obcan(n);p.g.scale.setScalar(.8);K.add(p.g);return p});if(CL.length+1!==5)throw new Error('komisia');
const box=new T.Group();box.position.set(0,1.11,.15);K.add(box);const skl=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.14,roughness:.05,envMapIntensity:1.4,depthWrite:false}),mo=lesk(0x2f78e0);
kus(box,kv(1.4,.06,.85,.02),mo,0,.03,0);for(const x of[-.68,.68])for(const z of[-.41,.41])kus(box,kv(.07,.9,.07,.02),mo,x,.48,z);for(const z of[-.41,.41])kus(box,kv(1.43,.07,.07,.02),mo,0,.93,z);for(const x of[-.68,.68])kus(box,kv(.07,.07,.89,.02),mo,x,.93,0);
for(const z of[-.41,.41])kus(box,new T.PlaneGeometry(1.3,.86),skl,0,.48,z).castShadow=false;for(const x of[-.68,.68])kus(box,new T.PlaneGeometry(.76,.86),skl,x,.48,0,0,PI/2).castShadow=false;
const odlesk=[-.4,-.22].map((x,i)=>kus(box,new T.PlaneGeometry(.05-i*.02,.7),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false}),x,.52,.42,0,0,-.35));
const veko=new T.Group();box.add(veko);kus(veko,kv(1.5,.09,.95,.03),lesk(0x24305c));kus(veko,kv(.6,.02,.09,.008),mat(0x060a1c),0,.05,0);
const paska=new T.Group();box.add(paska);const cv_=lesk(0xe8102e);kus(paska,kv(.2,.02,.99,.006),cv_,.46,1.03,0);kus(paska,kv(.2,.34,.02,.006),cv_,.46,.87,.48);
const pecat=new T.Group();kus(pecat,va(.19,.19,.04,28),lesk(0xf0bf45),0,0,0,PI/2);kus(pecat,new T.TorusGeometry(.14,.022,8,28),lesk(0xc48e1f),0,0,.025);fajka(pecat,0x7c2f3c,.5).position.z=.05;pecat.position.set(.46,.86,.52);box.add(pecat);
const razidlo=new T.Group();kus(razidlo,va(.18,.18,.12,24),mat(TD),0,.06,0);kus(razidlo,va(.07,.09,.36,16),lesk(0xc2573c),0,.3,0);kus(razidlo,gu(.14),lesk(0xc2573c),0,.52,0);box.add(razidlo);
const lamp=new T.Group();kus(lamp,va(.15,.17,.07,20),ZL(),0,0,0);kus(lamp,va(.12,.12,.25,20),new T.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.9,toneMapped:false}),0,.16,0);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;kus(lamp,va(.012,.012,.27,6),mat(0x20283a),.13*Math.cos(a),.16,.13*Math.sin(a))}kus(lamp,new T.ConeGeometry(.18,.14,20),ZL(),0,.36,0);kus(lamp,new T.TorusGeometry(.1,.018,8,20,PI),ZL(),0,.42,0);const zL=svit(lamp,0xffd060,0,.16,.1,1,.3);const pl=new T.PointLight(0xffc860,1.2,3,1.5);pl.position.y=.16;lamp.add(pl);K.add(lamp);
const ok_=new T.Group();napis(ok_,'prázdna',0,0,0,1.25,{v:120,f:'#06251b',bg:'#7ff0b0',pomer:3});A.add(ok_);
const doska=new T.Group();kus(doska,kv(1.75,1.55,.08,.05),mat(0xfffdf4));const DF=['miestnosť','schránky','pečate'].map((n,i)=>{const y=.45-i*.45;const s=new T.Group();napis(s,n,0,0,0,1.15,{v:130,f:'#1c2c55',pomer:3.2,sv:false});s.position.set(-.2,y,.05);doska.add(s);const f=fajka(doska,0x1fa860,.7);f.position.set(.6,y,.08);return f});doska.position.set(-1.6,2.6,-2.2);A.add(doska);
const vol=clovek({tr:0xff7a45,no:0x2f4a7a,vl:0x7a3a1c,typ:'dlhe'});vol.g.scale.setScalar(1);A.add(vol.g);
const PX=[-1.75,-1.05,1.05,1.75];
const miest=(t,o={})=>{rano(window.cas);const c=window.cas;hod[0].rotation.z=-(6.75+c*.004)/12*2*PI;hod[1].rotation.z=-(.75+c*.004)*2*PI;hod[2].rotation.z=-Math.floor(c*2)/30*PI;
 K.position.x=0;kridla.forEach(g=>g.rotation.y=0);vol.g.visible=doska.visible=ok_.visible=razidlo.visible=false;paska.visible=pecat.visible=false;veko.position.set(0,.99,0);veko.rotation.set(0,0,0);odlesk.forEach((e,i)=>e.position.x=-.5+((c*.25+i*.18)%1));
 CL.forEach((p,i)=>{p.z(1,c,i);p.g.position.set(PX[i],.6,-.9);p.g.rotation.y=-PX[i]*.15;p.te.rotation.x=0;p.h.rotation.set(.06*Math.sin(c*2+i),.2*Math.sin(c*1.3+i*2),0);poza(p,[.4,.1,.8],[.4,.1,.8]);p.g.visible=true});
 pred.z(1,c,6);NK.visible=true;pred.g.position.set(0,.75,-.85);pred.g.rotation.y=0;pred.te.rotation.x=0;pred.h.rotation.set(0,0,0);lamp.position.set(.95,1.12,.25);zL.material.opacity=.28+.08*Math.sin(c*11)};
const odkry=()=>{veko.position.set(1.45,.03,0)};
const konec=pozvanie(urna);
film('fakticka',[
{kres:(t,d)=>{miest(t);CL.forEach((p,i)=>{const u=os(t,-.8+i*.25,.9+i*.25);p.g.position.x=mix(PX[i]+(i<2?-2:2),PX[i],u);p.g.position.y=.6+skok(t,7,.08)*(1-u)+skok(t+i*.3,3,.03)});
 const u=os(t,-.6,2.2);pred.g.position.set(mix(-2.6,0,u),.75+skok(t,8,.07)*(1-u),-.85);pred.g.rotation.y=mix(.8,0,u);poza(pred,[.4,.2],[1.35,.15,.5]);lamp.position.set(mix(-2,.62,u),mix(1.95,1.7,u)+.07*Math.sin(t*5),mix(-.3,-.3,u));lamp.rotation.z=.18*Math.sin(t*4.5);
 const v=t/d;pohlad(kA,[mix(-1.4,.7,v),mix(4.2,3.8,v),mix(15.6,14.4,v)],[0,1.75,0],-220);return[A,kA]},text:t=>{titul(t+1,['Kým príde','prvý volič'],440,112);riadok('Čo sa deje v miestnosti?',64,672,56,'#ffd76a',700,os(t,1.2,1.5));zdroj(Z)}},
{veta:1,kres:(t,d)=>{miest(t);odkry();NK.visible=false;const k=os(t,.1,.8),m=Math.sin(t*2.3);pred.te.rotation.x=.3*k+.05*Math.sin(t*3);pred.h.rotation.set(.3,.3*m,0);poza(pred,[.5,.2,.6],[1.6,.15,.5]);
 lamp.position.set(.38*m*k+mix(.9,0,k),mix(2.6,1.55,k)+.05*Math.sin(t*5),.1);lamp.rotation.z=.15*m;CL.forEach((p,i)=>{p.g.position.x=PX[i]*1.08});
 ok_.visible=t>1.9;ok_.position.set(.95,3.0,.2);ok_.scale.setScalar(k0(pruz(t,1.9,.35))*(1+.04*Math.sin(t*6)));
 const v=t/d;pohlad(kA,[mix(1.1,-.6,v),mix(4.9,4.6,v),mix(11.6,10.4,v)],[0,1.8,0],-395);return[A,kA]},text:t=>{titul(t,['Je schránka','prázdna?'],440,112);riadok('kontroluje predseda komisie',64,672,52,'#ffd76a',700,os(t,.4,.7));zdroj(Z)}},
{veta:2,kres:(t,d)=>{miest(t);odkry();const k=os(t,0,.9);pred.te.rotation.x=.25;pred.h.rotation.x=.25;poza(pred,[.5,.2,.6],[1.6,.15,.5]);lamp.position.set(.3*Math.sin(t*2),1.55+.05*Math.sin(t*5),.1);lamp.rotation.z=.15*Math.sin(t*2);
 CL.forEach((p,i)=>{const s=i<2?1:-1,u=os(t,i*.18,.8+i*.18);p.g.position.set(PX[i]*mix(1.08,.92,u),.6+skok(t+i*.4,3,.03),-.9+.25*u);p.te.rotation.x=.3*u;p.te.rotation.z=-s*.12*u;p.h.rotation.set(.25*u+.06*Math.sin(t*3+i),s*.4*u,0)});
 const v=t/d;pohlad(kA,[mix(-1.5,1.2,v),mix(4.8,4.4,v),mix(14.6,13.6,v)],[0,1.8,0],-230);return[A,kA]},text:t=>{titul(t,['Pozerajú sa','aj ostatní'],440,112);riadok('členovia komisie',64,672,60,'#ffd76a',700,os(t,.5,.8));zdroj(Z)}},
{veta:3,kres:(t,d)=>{miest(t);NK.visible=false;const u=os(t,-.1,.4);veko.position.set(mix(1.45,0,u),mix(.03,.99,u)+.5*Math.sin(u*PI),0);paska.visible=t>.4;paska.scale.set(1,1,k0(os(t,.4,.65)));
 razidlo.visible=t>.5;const dole=os(t,.65,.9),hore=os(t,1.05,1.4);razidlo.position.set(.46,.86+mix(1,0,dole)*.9+hore*.75,.68);razidlo.rotation.x=PI/2;razidlo.position.z=.54+(1-dole)*.9+hore*.8;razidlo.position.y=.86+hore*.35;pecat.visible=t>.9;pecat.scale.setScalar(1.25*k0(pruz(t,.9,.3)));
 pred.te.rotation.x=.2;poza(pred,[.5,.2,.6],[1.3,.4,.3]);lamp.position.set(-1.25,1.12,.2);
 const v=t/d;pohlad(kA,[mix(1,0,v),mix(3.9,3.7,v),mix(10.6,9.8,v)],[0,1.85,0],-310);return[A,kA]},text:t=>{titul(t+.15,['Potom ju','zapečatí'],440,112);zdroj(Z)}},
{veta:4,kres:(t,d)=>{miest(t);paska.visible=pecat.visible=true;pecat.scale.setScalar(1.25);K.position.x=-.75;
 CL.forEach((p,i)=>{p.g.position.set([-1.5,-.9,.62,1.18][i],.6+skok(t+i*.3,3,.03),-.9);p.g.rotation.y=.2*os(t,1.7,2.2);p.h.rotation.y=.5*os(t,1.7+i*.1,2.2+i*.1)});pred.g.position.x=-.12;
 const h=os(t,1.4,1.9);pred.h.rotation.y=.35*h;poza(pred,[.4,.2],[mix(.4,1,h),mix(.2,2.3+.15*Math.sin(t*8),h),.3]);lamp.position.set(-1.35,1.12,.2);
 doska.visible=t<2.3;doska.position.set(-1.45-3*os(t,1.9,2.3),2.75+.04*Math.sin(t*3),-2.2);DF.forEach((f,i)=>{const a=.25+i*.4;f.visible=t>a;f.scale.setScalar(.7*k0(pruz(t,a,.25)))});
 const o=os(t,1.4,2.2);kridla.forEach((g,i)=>g.rotation.y=(i?1:-1)*1.7*o);const u=os(t,1.9,4);vol.g.visible=t>1.8;vol.z(1,t,2);vol.g.position.set(mix(DX,1.55,u),skok(t,9,.07)*(1-u),mix(-4.2,1.5,u));vol.g.rotation.y=-.5*os(t,3.4,4);chod(vol,t,u<1,8);poza(vol,[.3*Math.sin(t*8)*(1-u),.15],u<.95?[-.3*Math.sin(t*8),.15]:[.5,2.2+.25*Math.sin(t*8),.3]);
 const v=t/d;pohlad(kA,[mix(-1.1,.5,v),mix(4.3,3.9,v),mix(15.4,14.4,v)],[0,1.7,0],-220);return[A,kA]},text:t=>{const a=1-os(t,1.7,1.95);if(a>0){riadok('Všetko v poriadku?',64,470,84,'#fff',700,a)}if(t>=1.85)titul(t-1.85,['Hlasovanie','sa začalo'],440,112,'#7ff0b0');zdroj(Z)}},
konec(5)]);
