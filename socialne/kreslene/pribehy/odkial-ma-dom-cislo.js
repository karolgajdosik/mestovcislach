import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,maskot,poza,svet,dom,strom,smrek,trava,chodnik,lampa,plot,strecha,hranol,okno,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film,kresli}from'stavebnica';
import{domcek,balik}from'../svet-mesto.js';
import{stitok}from'../svet-svetielka.js';
const ZL='#ffd23e',MO='#9fd4ff',Z1='Zákon č. 369/1990 Zb., § 2c',Z2='Vyhláška č. 31/2003 Z. z., § 4 a § 5';
const ZLATO=lesk(0xffc23d),V=new T.Vector3();
const okolie=(s,hl=true)=>{for(const[x,z,v]of[[-4.8,-3.5,1.1],[4.9,-3.2,1],[-6,-9,1.5],[6.2,-9.5,1.6]])strom(s,x,z,v,Math.round(x+15));if(hl){domcek(s,-5,-7.5,0xc7d6e8,0x8a3b2d,.3,1.7);domcek(s,5.1,-7.8,0xe8b4a0,0xa65a42,-.3,1.7)}for(let i=0;i<12;i++)smrek(s,-18+i*3.2,-15-3*R(i),1.6+R(i+2))};
const FAR=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2],[0x8a5ac8,'strapate',0x5a3418],[0xe86a4a,'dlhe',0x1f1814],[0x4a9a4a,'kratke',0xc79a55]];
const osoba=(s,i,o={})=>{const[tr,typ,vl]=FAR[i%6],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],ok:i%6===2,sukna:i%6===4,...o});s.add(p.g);return p};
const ruka=(p,i=1,v=new T.Vector3())=>{p.g.updateMatrixWorld(true);v.set(0,-.33,0);return p.ru[i].b.localToWorld(v)};
/** Tabuľka na dom: modrá s bielym rámom. */
const tabulka=(t,w=.9,h=.55,v=200,pom)=>{const g=new T.Group();kus(g,kv(w+.09,h+.09,.07,.05),lesk(0xf6f4ee));kus(g,kv(w,h,.05,.03),lesk(0x1d4f9a),0,0,.025);[].concat(t).forEach((r,i,o)=>napis(g,r,0,(o.length-1)*h*.19-i*h*.38,.056,w*.94,{v,pomer:pom??w/h*(o.length>1?2.3:1.05)}));for(const x of[-1,1])kus(g,gu(.022,8),ZLATO,x*(w/2-.05),h/2-.05,.055);return g};
/** Dom s bielym rámom okien a dverami na prednej stene (z = 0). */
const chalupa=(s,x,z,c,k,m=1,ry=0)=>{const g=new T.Group(),f=mat(c,{roughness:.95});kus(g,kv(2.5,1.7,1.6,.04),f,0,.85,-.8);kus(g,kv(2.56,.26,1.66,.03),mat(0x8d7f74),0,.13,-.8);kus(g,hranol(2.49,1.6,.95),f,0,1.69,-.8);strecha(g,k,2.85,2,1.08,1.66);g.children.slice(-3).forEach(e=>e.position.z-=.8);kus(g,kv(.28,.75,.28,.02),mat(0xa65a42),.6,2.65,-1.1);for(const q of[-.78,.78])okno(g,q,.98,.02,0,.62);kus(g,kv(.6,1.2,.08,.03),mat(0xfaf4e8),0,.6,0);kus(g,kv(.48,1.1,.08,.02),mat(0x7a3f22),0,.56,.03);kus(g,gu(.035,8),ZLATO,.15,.55,.09);kus(g,kv(.85,.1,.4,.02),mat(0xb9b0a4),0,.05,.2);g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(m);s.add(g);return g};
const otaznik=()=>{const g=new T.Group(),m=lesk(0xffc21a);const k=new T.CatmullRomCurve3([[-.3,.62,0],[-.2,.86,0],[.08,.94,0],[.32,.78,0],[.3,.52,0],[.04,.34,0],[0,.14,0]].map(p=>new T.Vector3(...p)));kus(g,new T.TubeGeometry(k,48,.11,14),m);for(const u of[0,1])kus(g,gu(.11,14),m,...k.getPoint(u).toArray());kus(g,gu(.14,18),m,0,-.16,0);return g};
// ========== 0: veľký dom a otáznik ==========
const z0=(()=>{const s=svet({sl:[-6,9,9],R0:10,n:['#1c2c70','#8a5aa0','#ffb070'],hm:0xc89890,si:2.8});const h=chalupa(s,0,-1,0xf4cf7a,0xb8442f,1.7);okolie(s);chodnik(s,1,2.4,30);plot(s,-4,-2.4,.4);plot(s,2.4,4,.4);trava(s,2000,-7,7,2.3,9);lampa(s,-3.4,-.4);
 const t=tabulka('?',1,.66,210,1.6);t.position.set(0,2.4,-.62);t.scale.setScalar(1.15);s.add(t);
 const o=otaznik();o.position.set(-.55,4.6,0);s.add(o);
 const p=osoba(s,3);p.g.position.set(-1.55,.06,1.5);p.g.rotation.y=.45;p.g.scale.setScalar(1.15);const m=maskot();m.g.position.set(1.55,.06,1.6);m.g.scale.setScalar(.95);m.g.rotation.y=-.4;s.add(m.g);return{s,t,o,p,m}})(),k0=kam(35);
// ========== 1: úradník pripevňuje tabuľku ==========
const z1=(()=>{const s=svet({sl:[-6,8,10],R0:8,n:['#243478','#7a78c0','#ffc890'],hm:0xc8a8a0,si:2.6});
 // stena domu zblízka
 kus(s,kv(5,4.6,.5,.05),mat(0xf6dca0,{roughness:.95}),0,2.3,-.3);for(let i=0;i<14;i++)kus(s,kv(.34,.12,.04,.02),mat(0xeacb8a),(R(i)-.5)*4.4,.8+3.4*R(i+7),-.05);kus(s,kv(5.1,.55,.6,.04),mat(0x8d7f74),0,.28,-.3);strecha(s,0xb8442f,5.6,1.6,.9,4.5);
 okno(s,-1.55,2.35,0,0,1.15);kus(s,kv(1.05,2.3,.1,.05),mat(0xfaf4e8),1.75,1.15,-.02);kus(s,kv(.88,2.16,.1,.03),mat(0x7a3f22),1.75,1.08,.02);kus(s,gu(.05,10),ZLATO,1.45,1.15,.1);
 const tab=tabulka(['SÚPISNÉ','ČÍSLO'],1.3,.82,150);s.add(tab);
 const sk=[[-.58,.32],[.58,.32],[-.58,-.32],[.58,-.32]].map(([x,y])=>{const g=new T.Group();kus(g,va(.04,.04,.05,12),lesk(0xc9ccd2),0,0,0,PI/2);kus(g,kv(.06,.012,.01,.002),mat(0x2b3550),0,0,.03);s.add(g);g.userData=[x,y];return g});
 const u=clovek({tr:0x1f8a6a,typ:'kratke',vl:0x2a1c14,no:0x2b3040});s.add(u.g);napis(u.te,'OBEC',0,.34,.23,.34,{v:170,f:'#fff',bg:'#1c3a66',pomer:2.4});kus(u.h,new T.SphereGeometry(.355,28,14,0,2*PI,0,1.25),lesk(0xffc21a),0,.09,-.02,-.2);kus(u.h,va(.4,.4,.035,32),lesk(0xffc21a),0,.19,.02,-.12);
 const naradie=new T.Group();kus(naradie,kv(.14,.3,.16,.05),lesk(0xf0861c),0,-.08,0);kus(naradie,kv(.14,.14,.38,.05),lesk(0xf0861c),0,.08,.1);kus(naradie,va(.022,.022,.22,10),lesk(0xc9ccd2),0,.08,.39,PI/2);kus(naradie,kv(.16,.1,.18,.03),mat(0x222a38),0,-.26,0);s.add(naradie);
 // kufrík s náradím a mincami
 kus(s,kv(1,.34,.55,.06),lesk(0xd8152f),-1.3,.17,1.4);kus(s,new T.TorusGeometry(.18,.03,8,20,PI),mat(0x222a38),-1.3,.34,1.4);
 const mi=[...Array(5)].map(()=>{const g=new T.Group();kus(g,va(.13,.13,.04,20),ZLATO,0,0,0,PI/2);kus(g,va(.085,.085,.05,18),lesk(0xe8a820),0,0,0,PI/2);s.add(g);return g});
 kus(s,kv(12,.1,8,.02),mat(0xbcae9e,{roughness:1}),0,-.04,3);for(const[x,z,v]of[[-4.2,-1,1],[4.3,-1.2,1.1],[-4,-5,1.4],[4.4,-5,1.5]])strom(s,x,z,v,Math.round(x+9));trava(s,600,-5,-2.4,.3,3);trava(s,600,2.4,5,.3,3);
 return{s,u,tab,sk,naradie,mi}})(),k1=kam(35);
// ========== 2: poštár na ulici ==========
const z2=(()=>{const s=svet({sl:[-5,10,10],R0:12,n:['#1c2c66','#5f7fc4','#ffc79a'],hm:0xb9b4cc,si:2.7});
 const D=[[-3.3,0xf4d9a8,0xb8442f,'1'],[0,0xc7d6e8,0x8a3b2d,'3'],[3.3,0xe8b4a0,0xa65a42,'5']].map(([x,c,k,n])=>{chalupa(s,x,-1.6,c,k,1.12);const t=tabulka(n,.6,.55,230,1.15);t.position.set(x,1.66,-1.28);t.scale.setScalar(1.25);s.add(t);return{x,t}});
 chalupa(s,-6.6,-1.6,0xdfe6d2,0xa65a42,1.12);chalupa(s,6.6,-1.6,0xf6e6c2,0xb8442f,1.12);
 chodnik(s,-.2,2,40);kus(s,kv(40,.05,2.6,.01),mat(0x50566a,{roughness:1}),0,.02,2.2);for(let i=-12;i<13;i++)kus(s,kv(.7,.02,.12,.005),mat(0xf4f1ea),i*1.3,.055,2.2);
 for(const x of[-5,-1.65,1.65,5]){plot(s,x-.35,x+.35,-1);strom(s,x,-4.3,1,Math.round(x+9))}okolie(s,false);trava(s,1400,-9,9,3.7,8);lampa(s,-1.65,.55,PI/2);
 const p=clovek({tr:0x1d4f9a,typ:'kratke',vl:0x4a2f1c,no:0x222a3a});s.add(p.g);kus(p.h,va(.3,.33,.16,28),lesk(0x1d4f9a),0,.3,-.02,-.12);kus(p.h,kv(.36,.03,.2,.012),mat(0x14284a),0,.23,.3,.1);kus(p.te,kv(.34,.36,.2,.06),mat(0x8a5a2a),-.33,.06,.05);kus(p.te,kv(.05,.75,.03,.01),mat(0x8a5a2a),-.02,.3,.22,0,0,.78);
 const b=balik(1.15);s.add(b);const sip=new T.Group();kus(sip,new T.ConeGeometry(.28,.45,4),sv(0xffd23e),0,0,0,PI,PI/4);kus(sip,kv(.17,.34,.17,.02),sv(0xffd23e),0,.38,0);s.add(sip);const zi=svit(s,0xffd23e,3.3,1.7,-1.2,2.4,0);
 return{s,D,p,b,sip,zi}})(),k2=kam(35);
// ========== 3: ulica od námestia – vľavo nepárne, vpravo párne ==========
const kostol=(s,x,z,m=1)=>{const g=new T.Group(),b=mat(0xfbf0d2);kus(g,kv(1,2,1,.05),b,0,1,0);kus(g,new T.ConeGeometry(.8,1.1,4),mat(0xa8452f),0,2.55,0,0,PI/4);kus(g,va(.025,.025,.45,6),ZLATO,0,3.25,0);kus(g,kv(.24,.045,.045,.01),ZLATO,0,3.32,0);kus(g,gu(.2,16),sv(0xffe2a0),0,1.5,.52,0,0,0,[1,1,.2]);kus(g,kv(.4,.7,.06,.02),mat(0x7a3f22),0,.35,.52);g.position.set(x,0,z);g.scale.setScalar(m);s.add(g);return g};
const RZ=[2.2,.1,-2,-4.1];
const z3=(()=>{const s=svet({sl:[-4,12,9],R0:13,n:['#1c2c66','#6a7ac0','#ffc08a'],hm:0xc0aab8,si:2.6});
 kus(s,kv(1.5,.08,16,.02),mat(0x50566a,{roughness:1}),0,.02,-2);for(let i=0;i<15;i++)kus(s,kv(.09,.02,.5,.005),mat(0xf4f1ea),0,.07,-9+i);for(const x of[-.92,.92])kus(s,kv(.34,.1,16,.02),mat(0xcfc4b4),x,.04,-2);
 const C=[0xf4d9a8,0xc7d6e8,0xe8b4a0,0xf6e6c2,0xdfe6d2,0xe9c7a0],K=[0xb8442f,0x8a3b2d,0xa65a42];
 const domy=[];for(let i=0;i<4;i++)for(const k of[-1,1]){const j=i*2+(k<0?0:1),g=domcek(s,k*1.95,RZ[i],C[j%6],K[j%3],-k*.62,1.1);domy.push({g,k,i,cis:k<0?2*i+1:2*i+2})}
 // námestie s kostolom = stred obce, odtiaľ sa pozeráme
 kus(s,va(2.3,2.35,.1,48),mat(0xd8c8a4,{roughness:1}),0,.03,4.9);const fo=new T.Group();fo.position.set(1.15,.08,4.3);kus(fo,va(.55,.6,.22,28),mat(0xb9b4ae),0,.11,0);kus(fo,va(.46,.46,.05,28),lesk(0x6fd0ff),0,.23,0);kus(fo,va(.08,.11,.55,12),mat(0xb9b4ae),0,.4,0);const kv_=[...Array(16)].map(()=>kus(fo,gu(.04,6),sv(0xbfeaff),0,0,0));s.add(fo);kostol(s,-1.45,4.5,.62);
 const sip=[0,1,2,3].map(i=>{const g=new T.Group();for(const k of[-1,1])kus(g,kv(.42,.04,.14,.02),sv(0xffd23e),k*.14,0,0,0,k*.75);g.position.set(0,.12,2.9-i*1.45);s.add(g);return g});
 for(const[x,z,v]of[[-4.2,1,.9],[4.3,2.5,.9],[-4.3,-4,1.1],[4.3,-3,1.1],[-3.6,-8,1.3],[3.6,-8.4,1.3],[-1.4,-10.5,1.2],[1.6,-10.8,1.2],[-4.6,6,.8],[4.6,6,.8]])strom(s,x,z,v,Math.round(x*3+30));for(let i=0;i<14;i++)smrek(s,-20+i*3,-17-3*R(i),1.6+R(i+2));trava(s,3000,-8,8,-11,9,(x,z)=>Math.abs(x)<1.15||Math.hypot(x,z-4.9)<2.4);
 const ch=osoba(s,1);ch.g.scale.setScalar(.62);return{s,domy,sip,ch,kv_}})(),k3=kam(32);
const kruh=(k,p,s,far,a,v=44)=>{if(a<=0)return;const o=V.set(...p).project(k),x=(o.x+1)/2*1080,y=(1-o.y)/2*1920;kresli(x,y,a<1?.6+.4*a:1,q=>{q.globalAlpha=Math.min(1,a*2);q.shadowColor='#0009';q.shadowBlur=16;q.fillStyle=far;q.beginPath();q.arc(0,0,v,0,7);q.fill();q.shadowBlur=0;q.lineWidth=6;q.strokeStyle='#fff';q.stroke();q.fillStyle='#fff';q.font=`700 ${v*1.25}px SG`;q.textAlign='center';q.textBaseline='middle';q.fillText(s,0,4)})};
// ========== 4: nový dom, 30 dní ==========
const z4=(()=>{const s=svet({sl:[-6,9,9],R0:10,n:['#1a2660','#8a5a98','#ffaa70'],hm:0xc09898,si:2.7});const h=chalupa(s,-.9,-2.4,0xfbfaf6,0x3f8a78,1.45);
 // zvyšok lešenia a stuha
 for(const x of[-3.1,-2.6])for(const z of[-2.3,-1.85])kus(s,va(.035,.035,3.3,8),lesk(0x8d97a5),x,1.65,z);for(const y of[1.1,2.2,3.2])kus(s,kv(.7,.07,.6,.01),mat(0xc99a62),-2.85,y,-2.08);
 const stuha=kus(s,kv(2.4,.12,.03,.01),lesk(0xd8152f),-.9,1.05,-1.7);const masla=new T.Group();masla.position.set(-.9,1.05,-1.65);for(const k of[-1,1]){kus(masla,new T.TorusGeometry(.15,.055,8,18),lesk(0xd8152f),k*.16,.03,0,0,0,k*.4,[1,.65,1]);kus(masla,kv(.09,.34,.03,.01),lesk(0xd8152f),k*.1,-.19,0,0,0,k*.4)}s.add(masla);
 const kal=new T.Group();kal.position.set(.95,.75,-.7);kal.rotation.y=-.2;s.add(kal);for(const x of[-.6,.6])kus(kal,va(.05,.05,2.7,8),mat(0x6a4228),x,.5,-.15,.1);kus(kal,kv(1.65,1.75,.12,.07),lesk(0xfffdf6),0,2,0);kus(kal,kv(1.67,.42,.15,.06),lesk(0xd8152f),0,2.82,.01);napis(kal,'LEHOTA',0,2.82,.1,1.3,{v:110,pomer:4});for(const x of[-.5,.5])kus(kal,new T.TorusGeometry(.1,.028,8,18),lesk(0xc9ccd2),x,3.04,0,0,PI/2);
 napis(kal,'30',0,1.93,.08,1.45,{v:300,f:'#1c2a50',pomer:1.33});
 const p=osoba(s,0);p.g.scale.setScalar(1.1);const u=osoba(s,5,{ok:true});u.g.scale.setScalar(1.1);
 const zia=new T.Group();kus(zia,kv(.6,.78,.04,.01),mat(0xfffaf0,{emissive:0x555555}));napis(zia,'ŽIADOSŤ',0,.25,.025,.54,{v:110,f:'#1d4f9a',pomer:3.6});for(let i=0;i<5;i++)kus(zia,kv(.42,.022,.005,.002),mat(0x8a90a8),0,.07-i*.085,.022);s.add(zia);
 // stolík obce
 kus(s,kv(1.3,.1,.7,.03),mat(0xa5673f),1.45,.85,1.7);for(const x of[.9,2])kus(s,kv(.1,.82,.6,.02),mat(0x6a3a22),x,.42,1.7);napis(s,'OBEC',1.45,.55,2.06,.8,{v:140,bg:'#1c3a66',pomer:2.6});
 okolie(s,false);chodnik(s,1,3,30);trava(s,1500,-7,7,3,9);const konf=[...Array(70)].map((_,i)=>{const e=kus(s,kv(.09,.055,.012,.003),sv([0xff4d6d,0xffd23e,0x6fe0ff,0x9affb0,0xd09aff][i%5]),0,0,0);e.castShadow=false;return e});
 return{s,kal,p,u,zia,konf,masla,stuha}})(),k4=kam(35);
// ========== 5: záver – dedina ==========
const z5=(()=>{const s=svet({sl:[-6,10,9],R0:11,n:['#0f1a4e','#57479a','#ff9560'],hm:0xa58cb0,si:2.4});kostol(s,0,-6.4,1.35);
 [[-3.1,-4.6,.4,0xf4d9a8,0xb8442f],[3.1,-4.6,-.4,0xc7d6e8,0x8a3b2d],[-1.6,-6.8,.15,0xe8b4a0,0xa65a42],[1.7,-7,-.15,0xf6e6c2,0xb8442f],[-4.6,-7.6,.5,0xdfe6d2,0x8a3b2d],[4.7,-7.8,-.5,0xe9c7a0,0xa65a42]].forEach(([x,z,ry,c,k])=>domcek(s,x,z,c,k,ry,1.3));
 const D=[[-2.45,-1.5,.42,0xf4cf7a,0xb8442f,'1'],[2.45,-1.5,-.42,0xc7d6e8,0x8a3b2d,'2']].map(([x,z,ry,c,k,n])=>{const g=chalupa(s,x,z,c,k,.95,ry);const t=tabulka(n,.45,.42,240,1.15);t.position.set(0,1.55,.12);g.add(t);return t});
 kus(s,kv(1.8,.06,14,.01),mat(0xbcb4ac,{roughness:1}),0,0,-1);okolie(s,false);trava(s,2200,-7,7,-2,9,x=>Math.abs(x)<1);lampa(s,-1.35,-2.6);lampa(s,1.35,-2.6,PI);
 const m=maskot();m.g.position.set(0,.06,1.5);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,4),osoba(s,2,{fuzy:true})];lu.forEach((p,i)=>{p.g.position.set(i?1.65:-1.65,.06,.6);p.g.rotation.y=i?-.25:.25});
 const hv=[...Array(30)].map(()=>svit(s,0xffd860,0,0,0,.25,.8));return{s,m,lu,D,hv}})(),k5=kam(35);
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0;z.m.z(t);z.p.z(.2,t,0);z.p.h.rotation.z=.18+.08*Math.sin(t*3);z.p.h.rotation.x=-.2;poza(z.p,[.15,.2],[1.1,.75,2.1+.15*Math.sin(t*9)]);poza(z.m,[1.1,.3,.1],[1.1,.3,.1]);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*5));
  z.o.position.y=4.3+.14*Math.sin(t*4);z.o.rotation.y=.5*Math.sin(t*2.6);z.o.scale.setScalar(pruz(t+.35,0,.5)*1.05);z.t.scale.setScalar(1.15*(1+.07*Math.sin(t*6)));
  pohlad(k0,[mix(-2.6,.6,os(t,-.5,d)),mix(4,3.4,u),mix(15.6,13.8,u)],[0,2.4,0],-150);return[z.s,k0]},
 text:t=>{titul(t+1,['Odkiaľ má dom','svoje číslo?'],440,100);zdroj(Z1)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1,k=os(t,0,.9),T0=new T.Vector3(.25,2.35,.05);z.tab.position.set(mix(-.1,.25,k),mix(2.05,2.35,k),mix(.55,.05,k));z.tab.rotation.z=.22*(1-k);
  z.u.g.position.set(1.25,.02,.95);z.u.g.rotation.y=-2.35+1.45*os(t,2.3,2.9);z.u.g.scale.setScalar(1.18);z.u.z(1,t,0);const vrta=os(t,.8,1.1)*(1-os(t,2.3,2.7));z.u.h.rotation.y=.3*os(t,2.6,3);z.u.h.rotation.x=-.05;
  poza(z.u,[mix(.3,1.3,1-os(t,2.3,2.9)),.3,.5],[mix(.2,1.75,1-os(t,2.3,2.9))+.03*vrta*Math.sin(t*40),.1,.3]);ruka(z.u,1,z.naradie.position);const tool=z.naradie;tool.rotation.set(0,z.u.g.rotation.y-.2,.04*vrta*Math.sin(t*47));
  z.sk.forEach((g,i)=>{const[x,y]=g.userData,a=1.1+i*.3;g.position.set(T0.x+x,T0.y+y,mix(.45,.13,os(t,a,a+.25)));g.rotation.z=14*os(t,a,a+.25);g.visible=t>a-.1});
  z.mi.forEach((m,i)=>{const a=2.3+i*.17,f=os(t,a,a+.7);m.position.set(mix(1.3,-1.3+(i-2)*.14,f),mix(1.3,.42+i*.012,f)+.35*Math.sin(f*PI),mix(1.3,1.45,f));m.rotation.set(f<1?t*9:-PI/2,0,i);m.visible=t>a});
  pohlad(k1,[mix(-1.8,-.3,os(t,-.3,d)),mix(3.1,2.8,u),mix(11.6,10.6,u)],[0,2.05,0],-170);return[z.s,k1]},
 text:(t,d,v)=>{titul(t+.4,['Súpisné číslo','určí obec'],420,94);riadok('tabuľku zaplatí tiež obec',64,640,54,ZL,700,os(t,2.1,2.4));zdroj(Z1)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,k=os(t,.1,1.9),x=mix(-2.2,2.45,k),ide=1-os(t,1.7,1.95);z.p.g.position.set(x,.06+.05*Math.abs(Math.sin(t*9))*ide,.25);z.p.g.scale.setScalar(1.12);z.p.g.rotation.y=mix(1.1,-.35,os(t,1.7,2.1));z.p.nohy.forEach((n,i)=>n.rotation.x=.55*Math.sin(t*9+i*PI)*ide);z.p.z(1,t,0);z.p.h.rotation.y=-.7*ide*(.7+.3*Math.sin(t*4));
  const q=os(t,2,2.4);poza(z.p,[mix(1.1,.4,q),.05,mix(.5,.3,q)],[mix(1.1,2.3,q),mix(.05,.35,q),mix(.5,.1,q)]);ruka(z.p,0,z.b.position);z.b.position.y+=.18;z.b.position.x+=.16*(1-q);z.b.rotation.y=.4;
  z.D[2].t.scale.setScalar(1.25+.45*os(t,1.7,2)+.05*Math.sin(t*9)*os(t,1.7,2));z.sip.position.set(3.3,3.75+.18*Math.sin(t*7),-1.3);z.sip.scale.setScalar(Math.max(.001,pruz(t,1.7,.4)));z.sip.rotation.y=t*2.5;z.zi.material.opacity=.55*os(t,1.7,2);
  pohlad(k2,[mix(-3,1.5,os(t,-.3,d)),mix(4,3.6,u),mix(15,13.8,u)],[mix(-1.2,1.55,os(t,-.2,d*.85)),1.6,-.6],-130);return[z.s,k2]},
 text:t=>{titul(t,['Orientačné číslo','pomáha nájsť dom'],430,88);riadok('na ulici',64,636,56,MO,700,os(t,.5,.8));zdroj(Z2)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3;z.sip.forEach((g,i)=>g.scale.setScalar(1+.3*Math.max(0,Math.sin(t*6-i*1.2))));z.kv_.forEach((e,i)=>{const k=(t*.9+i/16)%1,a=i*2.4;e.position.set(Math.cos(a)*.38*k,.68+.35*Math.sin(k*PI)-.3*k,Math.sin(a)*.38*k)});
  z.ch.z(1,t,1);z.ch.g.position.set(0,.1+.04*Math.abs(Math.sin(t*9)),mix(3,.4,u));z.ch.g.rotation.y=PI;z.ch.nohy.forEach((n,i)=>n.rotation.x=.5*Math.sin(t*9+i*PI));poza(z.ch,[.4*Math.sin(t*9),.15],[-.4*Math.sin(t*9),.15]);
  z.domy.forEach(o=>{const a=o.k<0?.9+o.i*.16:2.2+o.i*.16;o.g.position.y=.3*Math.sin(clamp((t-a)/.45)*PI)});
  pohlad(k3,[mix(-.35,.35,u),mix(14.6,13.8,u),mix(21,20,u)],[0,0,-.3],-120);return[z.s,k3]},
 text:t=>{titul(t+.3,['V smere od stredu obce'],404,70);riadok('vľavo nepárne',64,492,54,ZL,700,os(t,.8,1.1));riadok('vpravo párne',618,492,54,MO,700,os(t,2.1,2.4),420);
  z3.domy.forEach(o=>{const a=o.k<0?.9+o.i*.16:2.2+o.i*.16;kruh(k3,[o.k*1.9,2.35,RZ[o.i]],String(o.cis),o.k<0?'#c8102e':'#1d5ab0',pruz(t,a,.35),50-o.i*3)});
  stitok(k3,[-1.45,1.9,4.5],'stred obce',{f:'#ffffff',v:38,dx:40,dy:50,a:os(t,.1,.4)});zdroj(Z2)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4;z.p.z(1,t,0);z.u.z(1,t,1);const k=os(t,.6,1.6);z.p.g.position.set(mix(-1.9,-.55,k),.06+.05*Math.abs(Math.sin(t*9))*(1-os(t,1.4,1.7)),1.7);z.p.g.rotation.y=.85;z.p.nohy.forEach((n,i)=>n.rotation.x=.45*Math.sin(t*9+i*PI)*os(t,.6,.8)*(1-os(t,1.4,1.7)));z.u.g.position.set(1.55,.06,1.05);z.u.g.rotation.y=-.75;
  poza(z.p,[.2,.15],[1.35,.05,.35]);poza(z.u,[mix(.2,1.3,os(t,1.3,1.8)),.05,.4],[.3,.3]);ruka(z.p,1,z.zia.position);z.zia.position.y+=.3;z.zia.position.x+=.1*os(t,1.6,2.2);z.zia.rotation.set(-.1,.25,.05*Math.sin(t*4));
  z.kal.scale.setScalar(1+.07*Math.sin(PI*os(t,1.5,1.95)));z.masla.rotation.z=.1*Math.sin(t*5);
  z.konf.forEach((e,i)=>{const k=(t*.3+R(i))%1;e.position.set(-.9+(R(i+1)-.5)*4.4,5.4-5.2*k,-1.4+(R(i+2)-.5)*1.5);e.rotation.set(t*4+i,t*3,i)});
  pohlad(k4,[mix(-1.6,1,os(t,-.3,d)),mix(3.6,3.2,u),mix(14.8,13.6,u)],[0,1.85,0],-180);return[z.s,k4]},
 text:t=>{titul(t,['Po kolaudácii','treba požiadať o číslo'],400,76);cislo(t-.25,'do 30 dní',650,170,ZL);zdroj(Z2)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.m.z(t);z.m.g.position.y=.06+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,3.4,4.4));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i?[.3,.3]:[.3,q,.1],i?[.3,q,.1]:[.3,.3])});z.D.forEach((e,i)=>e.scale.setScalar(1+.15*Math.max(0,Math.sin(t*4-i*2))));
  z.hv.forEach((h,i)=>{const k=(t*.18+R(i))%1;h.position.set((R(i+2)-.5)*9,.5+5*k,-4+R(i+5)*3);h.material.opacity=.8*Math.sin(k*PI)});
  pohlad(k5,[mix(1.6,-1.2,os(t,-.5,d)),mix(5,4.4,u),mix(16.6,14.8,u)],[0,2,0],-70);return[z.s,k5]},
 text:t=>{titul(t,['Koľko domov','má tvoja obec?'],440,100);adresa(t-2.4,'mesto',1475);zdroj([Z1,'Hlas: umelá inteligencia'])}}]);
