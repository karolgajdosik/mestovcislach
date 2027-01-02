import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,strom,lampa,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,kriz}from'../svet-doplatky.js';
const Z='Zdroj: Trestný zákon č. 300/2005 Z. z., § 177',V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,svieti)=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7}),x,y,z);e.castShadow=false;return e},
/** Kľačiaca postava: kolená na zemi, lýtka dozadu. */
klak=(p,c)=>{p.nohy.forEach(n=>n.visible=false);const m=mat(c,{roughness:.9});p.te.position.y=.4;for(const x of[-.125,.125]){kus(p.g,ka(.098,.26),m,x,.27,.08,.55);kus(p.g,gu(.108),m,x,.11,.17);kus(p.g,ka(.088,.34),m,x,.1,-.04,PI/2);kus(p.g,kv(.17,.24,.11,.05),lesk(0xf3f0ea),x,.1,-.3)}return p},
pomocnik=()=>clovek({tr:0x17a377,no:0x2b3a66,typ:'dlhe',vl:0x3a2012}),
/** Muž leží na chrbte, hlava doľava, oči zatvorené. */
leziaci=()=>{const p=clovek({tr:0xd98a3a,no:0x3a4458,typ:'kratke',vl:0x8a8a92,fuzy:true}),o=new T.Group(),vie=[];o.add(p.g);p.g.rotation.x=-PI/2;p.g.position.z=.75;o.rotation.y=PI/2;p.h.traverse(e=>{if(e.geometry?.parameters?.radius===.108)vie.push(e)});return{o,p,z(t){p.z(0,0,0);p.h.rotation.set(0,-.95,0);vie.forEach(e=>e.rotation.x=.25);poza(p,[0,.28,.1],[0,.28,.1]);p.te.scale.y=1+.018*Math.sin(t*2.2)}}},
auto=(c)=>{const g=new T.Group(),b=lesk(c),t=mat(0x1b212c),k=[];kus(g,kv(2.1,.46,.95,.18),b,0,.48,0);kus(g,kv(1.15,.46,.9,.2),b,-.12,.88,0);for(const s of[-1,1]){kus(g,kv(.44,.28,.02,.01),lesk(0x9fd4ee),-.4,.9,s*.455);kus(g,kv(.44,.28,.02,.01),lesk(0x9fd4ee),.16,.9,s*.455)}kus(g,gu(.07),sv(0xfff0b8),1.04,.52,.3);kus(g,gu(.07),sv(0xff5050),-1.04,.52,.3);for(const x of[-.68,.68])for(const s of[-1,1]){const w=new T.Group();w.position.set(x,.26,s*.46);kus(w,va(.25,.25,.16,24),t,0,0,0,PI/2);kus(w,va(.12,.12,.18,16),lesk(0xc9d2dc),0,0,0,PI/2);kus(w,kv(.04,.2,.2,.01),mat(0x59657a),0,0,s*.01);g.add(w);k.push(w)}return{g,ide(x){g.position.x=x;k.forEach(w=>w.rotation.z=-x/.25)}}},
budova=(s,x,z,w,h,c,nap)=>{kus(s,kv(w,h,1.4,.04),mat(c,{roughness:.95}),x,h/2,z);kus(s,kv(w+.16,.16,1.56,.03),mat(new T.Color(c).multiplyScalar(.65).getHex()),x,h,z);const n=Math.floor(w/.62),r=Math.floor((h-1.5)/.8);for(let i=0;i<n;i++)for(let j=0;j<r;j++){const X=x+(i-(n-1)/2)*.62,Y=1.85+j*.8;kus(s,kv(.44,.56,.06,.02),mat(0xfaf4e8),X,Y,z+.71);kus(s,kv(.34,.46,.03,.008),R(i*7+j*13+x)>.55?sv(0xffd98a):mat(0x3a5a7a,{roughness:.25}),X,Y,z+.745);kus(s,kv(.5,.06,.16,.015),mat(0xe9dfcb),X,Y-.31,z+.76)}
 kus(s,kv(w-.3,.8,.06,.02),sv(0xffe2a0),x,.55,z+.71);for(let i=0;i<=n;i++)kus(s,kv(.07,.86,.08,.015),mat(0x33404e),x-(w-.3)/2+i*(w-.3)/n,.55,z+.75);kus(s,kv(w-.1,.14,.5,.04),lesk(nap?.[1]??0x2a9d8a),x,1.07,z+.9,.15);if(nap)napis(s,nap[0],x,1.35,z+.74,Math.min(w-.2,1.8),{v:82,f:'#fff',bg:'#14584c',pomer:5})},
ulica=(o={})=>{const s=svet({sl:[-6,9,8],si:2.5,n:['#3a5aa0','#a8a0d0','#ffd0a0'],hm:0xd8b8b0,...o});
 chodnik(s,.9,5.2);kus(s,new T.BoxGeometry(60,.06,3.6),mat(0x3d4450,{roughness:.9}),0,.01,-3.55).castShadow=false;kus(s,kv(60,.16,.14,.03),mat(0xd8d0c4),0,.04,-1.72);for(let i=-9;i<10;i++)kus(s,kv(.8,.01,.09,.003),sv(0xf4f0e0),i*1.5,.045,-3.55);chodnik(s,-6.1,1.6);
 [[-6.4,2.3,3.6,0xf2b46a],[-3.9,2.4,4.6,0x9fc8d8,['KAVIAREŇ',0xd9603a]],[-1.25,2.6,3.8,0xf2a0a0,['PEKÁREŇ',0xe8b23a]],[1.5,2.6,5.0,0xf6e6c4,['KNIHY',0x4f7fd0]],[4.1,2.3,4.0,0xa8d8b0],[6.6,2.4,4.8,0xc8b0e0]].forEach(([x,w,h,c,n])=>budova(s,x,-7.2,w,h,c,n));
 for(const x of[-2.7,2.8])lampa(s,x,-1.45,x<0?0:PI);strom(s,-3.3,-1.1,.9,1);strom(s,3.4,-1.2,.95,2);
 for(const x of[-2.0,2.0]){kus(s,va(.07,.07,.5,12),mat(0x27324a),x,.31,-1.55);kus(s,gu(.09),lesk(0xffc23d),x,.58,-1.55)}return s},
chodec=(p,x,z,t,v,smer,f=0)=>{const a=Math.sin(t*7+f);p.g.position.set(x+smer*v*t,.07+.025*Math.abs(Math.cos(t*7+f)),z);p.g.rotation.y=smer*PI/2*.92;p.nohy[0].rotation.x=a*.5;p.nohy[1].rotation.x=-a*.5;poza(p,[-a*.4,.08,.2],[a*.4,.08,.2])},
telefon=(w,ob)=>{const g=new T.Group(),h=w*1.9;kus(g,kv(w,h,w*.12,w*.14),lesk(0x1c2230));plocha(g,w*.9,h*.92,360,700,ob,0,0,w*.065,true);return g},
obr155=q=>{q.fillStyle='#eafff5';q.beginPath();q.roundRect(0,0,360,700,40);q.fill();q.fillStyle='#14584c';q.textAlign='center';q.font='700 46px SG';q.fillText('VOLÁM',180,110);q.fillStyle='#c8102e';q.font='700 190px SG';q.fillText('155',180,320);q.fillStyle='#14584c';q.font='700 40px SG';q.fillText('záchranka',180,395);q.fillStyle='#17a377';q.beginPath();q.arc(180,550,80,0,7);q.fill();q.strokeStyle='#fff';q.lineWidth=28;q.lineCap='round';q.beginPath();q.arc(180,510,62,.7,2.44);q.stroke()},
vlny=(s,n,c=0xfff1c4)=>[...Array(n)].map((_,i)=>kus(s,new T.TorusGeometry(.14+i*.1,.016,8,30,PI*.6),new T.MeshBasicMaterial({color:c,transparent:true,toneMapped:false,depthWrite:false}),0,0,0,0,0,PI*.2));
// A: rušná ulica, muž leží, ľudia chodia, pomocníčka pribehne
const A=ulica(),kA=kam(),mA=leziaci(),hA=pomocnik(),dA=kapsula(),
ch=[clovek({tr:0x7a5ac8,no:0x2b3550,typ:'strapate',vl:0x14100f,ko:0xc98a62}),clovek({tr:0xc8508a,no:0x4a3a6a,typ:'dlhe',vl:0xd8a040,sukna:true}),clovek({tr:0x4f7fd0,no:0x33333f,typ:'kratke',vl:0x2a1a12})],
aut=[auto(0xf2645a),auto(0x3aa7e8),auto(0xffc23d)],ot=new T.Group();
mA.o.position.set(0,.34,1.15);A.add(mA.o,hA.g,dA.g,ot);ch.forEach(p=>{p.g.scale.setScalar(1.05);A.add(p.g)});aut.forEach((a,i)=>{a.g.position.z=i===1?-4.3:-2.75;if(i===1)a.g.rotation.y=PI;A.add(a.g)});
plocha(ot,.6,.75,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,true);
const ulicaA=t=>{mA.z(t);chodec(ch[0],-2.3,-.55,t,.75,1,0);chodec(ch[1],2.2,-.95,t,.6,-1,2);chodec(ch[2],-.2-2.2,-1.25,t,.5,1,4);
 aut[0].ide(-4+2.6*t);aut[1].ide(3.5-2.4*t);aut[2].ide(-9+2.6*t)};
// B: pomocníčka kľačí, Dopi ukazuje zákon
const B=ulica({n:['#2a4080','#8a80c0','#ffc890']}),kB=kam(),mB=leziaci(),hB=klak(pomocnik(),0x2b3a66),dB=kapsula(),kniha=new T.Group(),aB=auto(0x35c98e),isk=[];
mB.o.position.set(0,.34,1.25);hB.g.position.set(-.35,.06,.45);hB.g.scale.setScalar(1.15);hB.g.rotation.y=.12;dB.g.position.set(1.02,.06,.15);dB.g.scale.setScalar(.95);dB.g.rotation.y=-.3;aB.g.position.z=-2.75;B.add(mB.o,hB.g,dB.g,kniha,aB.g);
{kus(kniha,kv(1.04,.72,.07,.03),mat(0x7d2b2b));for(const s of[-1,1]){const e=new T.Group();e.position.x=s*.245;e.rotation.y=-s*.12;kus(e,kv(.47,.65,.05,.015),mat(0xfffdf4));plocha(e,.43,.6,300,420,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,300,420);q.fillStyle='#14305c';q.textAlign='center';if(s<0){q.font='700 210px SG';q.fillText('§',150,260);q.font='700 52px SG';q.fillText('177',150,350)}else{q.font='700 58px SG';q.fillText('ZÁKON',150,90);q.fillStyle='#8b98a6';for(let i=0;i<6;i++)q.fillRect(36,130+i*44,i%3===2?160:228,16)}},0,0,.03);e.position.z=.05;kniha.add(e)}}
for(let i=0;i<10;i++)isk.push(svit(B,0xffd23e,0,0,0,.16,.9));
// C: bezpečie: štít okolo pomocníčky, auto ide po ceste
const C=ulica({n:['#1a3a70','#5a90b8','#d8f0d0'],hm:0xa8c8c0}),kC=kam(),hC=pomocnik(),mC=leziaci(),stit=new T.Group(),aC=auto(0xf2645a),aC2=auto(0x7a6be0);
hC.g.position.set(-.35,.07,.9);hC.g.scale.setScalar(1.4);mC.o.position.set(.95,.34,-.35);mC.o.rotation.y=PI/2-.35;aC.g.position.z=-2.75;aC2.g.position.z=-4.3;aC2.g.rotation.y=PI;C.add(hC.g,mC.o,stit,aC.g,aC2.g);
plocha(stit,.86,1,430,500,q=>{q.beginPath();q.moveTo(215,20);q.lineTo(405,90);q.quadraticCurveTo(400,370,215,480);q.quadraticCurveTo(30,370,25,90);q.closePath();q.fillStyle='#17a377';q.fill();q.lineWidth=22;q.strokeStyle='#fff';q.stroke();q.lineWidth=46;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(125,240);q.lineTo(195,310);q.lineTo(315,170);q.stroke()},0,0,0,true);
const kuzel=(s,x,z)=>{kus(s,kv(.34,.05,.34,.02),mat(0x27324a),x,.085,z);kus(s,new T.ConeGeometry(.13,.5,18),lesk(0xff7a2a),x,.35,z);kus(s,va(.058,.085,.09,18),lesk(0xffffff),x,.36,z)};for(const x of[-1.55,-.6,.4])kuzel(C,x+.15,-1.25);
// D: okoloidúci prejde popri ňom, potom súdna sieň
const dD=clovek({tr:0x6a5a80,no:0x2b3550,typ:'kratke',vl:0x14100f}),D0=ulica({n:['#20244a','#5a4a78','#c89090'],hm:0x8a6a80,si:1.8}),kD0=kam(),mD=leziaci(),wD=clovek({tr:0x6a5a80,no:0x2b3550,typ:'kratke',vl:0x14100f}),tD=telefon(.16,q=>{q.fillStyle='#bfefff';q.fillRect(0,0,360,700);q.fillStyle='#5a90c0';for(let i=0;i<8;i++)q.fillRect(30,60+i*75,300,40)});
mD.o.position.set(.1,.34,.4);wD.g.scale.setScalar(1.3);D0.add(mD.o,wD.g,tD);
const D=izba({bg:['#241830','#5a3a50','#b87a60'],si:2.3,am:.34,hi:.6,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kD=kam(),vahy=new T.Group(),rameno=new T.Group(),roky=[],kladivo=new T.Group();
kus(D,new T.BoxGeometry(24,.1,24),mat(0x6a4a3a,{roughness:.5}),0,-.05,3).castShadow=false;kus(D,new T.BoxGeometry(24,10,.2),mat(0x8a5a40,{roughness:.9}),0,5,-2);
for(let i=-7;i<8;i++){kus(D,kv(.55,1.5,.08,.02),mat(0x6a3f2c),i*.72,1.0,-1.86);kus(D,kv(.05,6,.03,.01),mat(0x9c6a48),i*.72+.36,4.6,-1.88)}kus(D,kv(24,.12,.14,.03),mat(0xc89a60),0,1.85,-1.82);
for(const x of[-1.75,1.75]){kus(D,va(.17,.2,4.6,20),mat(0xe8d8c0),x,2.3,-1.6);kus(D,kv(.52,.18,.52,.03),mat(0xe8d8c0),x,.09,-1.6)}
{const z=mat(0xe9b83c,{roughness:.3,metalness:.7,envMapIntensity:1.3});kus(vahy,va(.22,.3,.1,28),z,0,.05,0);kus(vahy,va(.035,.035,1.25,12),z,0,.68,0);kus(vahy,gu(.08),z,0,1.34,0);rameno.position.y=1.26;kus(rameno,kv(1.2,.05,.05,.02),z);for(const s of[-1,1]){const m=new T.Group();m.position.x=s*.58;for(const a of[-1,1])kus(m,va(.007,.007,.52,6),z,a*.11,-.24,0,0,0,a*.42);kus(m,new T.SphereGeometry(.25,28,12,0,2*PI,PI*.62,PI*.38),z,0,-.35,0);rameno.add(m)}vahy.add(rameno)}
kus(D,kv(1.25,.1,.6,.03),mat(0x9c6a48),.78,1.02,-.2);kus(D,kv(1.1,.98,.5,.04),mat(0x7a4a30),.78,.49,-.25);vahy.position.set(.8,1.07,-.2);vahy.scale.setScalar(.9);D.add(vahy,dD.g);
dD.g.position.set(-.85,0,.1);dD.g.scale.setScalar(1.25);dD.g.rotation.y=.3;
['1. ROK','2. ROK'].forEach((s,i)=>{const g=new T.Group();kus(g,kv(.78,.66,.34,.07),mat(0xfffdf6,{roughness:.5}));kus(g,kv(.79,.18,.35,.05),lesk(0xc8102e),0,.25,0);napis(g,s,0,-.08,.18,.7,{v:150,f:'#14305c',pomer:2.4,sv:false});g.position.set(-.05+i*.88,.34,.85);g.rotation.y=-.08;D.add(g);roky.push(g)});
// E: veľký telefón s číslom 155
const E=ulica({n:['#243a78','#8a70b0','#ffb888']}),kE=kam(),mE=leziaci(),hE=klak(pomocnik(),0x2b3a66),tE=telefon(.62,obr155),vE=vlny(E,3,0x3df5b0),aE=auto(0x3aa7e8);
mE.o.position.set(.15,.34,1.3);hE.g.position.set(-.5,.06,.45);hE.g.scale.setScalar(1.2);hE.g.rotation.y=.3;aE.g.position.z=-2.75;E.add(mE.o,hE.g,tE,aE.g);
// F: operátor na linke, prichádza sanitka
const F=ulica({n:['#26408a','#9a80b8','#ffc090']}),kF=kam(),mF=leziaci(),hF=klak(pomocnik(),0x2b3a66),dF=kapsula(),tF=telefon(.28,obr155),vF=vlny(F,3),op=new T.Group(),oP=clovek({tr:0xffb02a,no:0x2b3550,typ:'kratke',vl:0x5a3018}),san=new T.Group(),kol=[],majak=[],
zachr=[clovek({tr:0xe8532a,no:0x8a2f22,typ:'kratke',vl:0x2a1a12}),clovek({tr:0xe8532a,no:0x8a2f22,typ:'dlhe',vl:0x8a5a3a})];
mF.o.position.set(-.1,.34,1.6);hF.g.position.set(-.55,.06,.8);hF.g.scale.setScalar(1.12);hF.g.rotation.y=.2;dF.g.position.set(1.18,.06,1.0);dF.g.scale.setScalar(.82);F.add(mF.o,hF.g,dF.g,tF,op,san);
{const bi=lesk(0xfbfbf6),zl=lesk(0xffd23e),cr=lesk(0xe0342a),sk=lesk(0x7fb8d8);kus(san,kv(2.1,1.35,1.1,.14),bi,-.35,1.15,0);kus(san,kv(.85,.98,1.08,.24),bi,1.05,.95,0);kus(san,kv(.5,.38,.03,.01),sk,1.08,1.14,.55);kus(san,kv(2.11,.2,1.11,.02),zl,-.35,.78,0);kus(san,kv(2.12,.08,1.12,.01),cr,-.35,.93,0);napis(san,'ZÁCHRANKA',-.6,1.45,.566,1.4,{v:84,f:'#c8102e',pomer:5,sv:false});napis(san,'155',-.6,1.14,.566,.6,{v:150,f:'#c8102e',pomer:2.4,sv:false});
 for(const x of[-.5,.85]){const m=kus(san,kv(.26,.14,.4,.05),sv(0x3aa0ff),x,x>0?1.52:1.9,0);majak.push([m,svit(san,0x3aa0ff,x,x>0?1.58:1.96,.1,1.6,.7)])}
 for(const x of[-.95,.95])for(const s of[-1,1]){const w=new T.Group();w.position.set(x,.36,s*.52);kus(w,va(.31,.31,.2,28),mat(0x14181f),0,0,0,PI/2);kus(w,va(.15,.15,.22,18),lesk(0xc9d2dc),0,0,0,PI/2);kus(w,kv(.05,.26,.24,.01),mat(0x59657a));san.add(w);kol.push(w)}}
san.position.z=-2.7;san.scale.setScalar(1.25);
zachr.forEach(p=>{p.g.scale.setScalar(1.05);F.add(p.g)});
{const t=zachr[1].te;kus(t,kv(.34,.06,.02,.008),sv(0xdfff6a),0,.25,.2)}kus(zachr[0].te,kv(.34,.06,.02,.008),sv(0xdfff6a),0,.25,.2);
const vak=new T.Group();kus(vak,kv(.46,.3,.22,.09),mat(0x1f6d53));kriz(vak,0,0,.115,.14);F.add(vak);
// okienko s operátorom
{kus(op,va(.64,.64,.08,48),lesk(0xffffff),0,0,0,PI/2);kus(op,va(.57,.57,.02,48),mat(0x1c5a6a),0,0,.05,PI/2);kus(op,new T.ConeGeometry(.13,.36,4),lesk(0xffffff),-.34,-.65,0,0,0,PI+.5,[1,1,.3]);
 oP.nohy.forEach(n=>n.visible=false);oP.g.position.set(0,-.98,.17);oP.g.scale.setScalar(.8);op.add(oP.g);kus(op,kv(.96,.14,.3,.05),mat(0xd9a867),0,-.42,.3);
 const m=mat(0x14181f);kus(oP.h,new T.TorusGeometry(.38,.03,10,36,PI),m,0,.02,0);for(const x of[-.37,.37])kus(oP.h,kv(.09,.2,.16,.04),m,x,-.03,0);kus(oP.h,ka(.018,.24),m,-.27,-.19,.2,0,.6,1.15);kus(oP.h,gu(.045),m,-.15,-.23,.32)}
film('doplatky',[
{kres:(t,d)=>{ulicaA(t);const k=os(t,.5,2.2);
 hA.g.position.set(mix(-1.45,-.85,k),.07+.03*Math.abs(Math.sin(t*9))*(k>0&&k<1),mix(.3,.45,k));hA.g.scale.setScalar(1.15);hA.g.rotation.y=mix(1.2,.45,os(t,1.9,2.4));const a=k>0&&k<1?Math.sin(t*9):0;hA.nohy[0].rotation.x=a*.5;hA.nohy[1].rotation.x=-a*.5;hA.z(-.6,t,1);hA.h.rotation.set(.3*os(t,.9,2),.1,0);
 poza(hA,[-a*.4,.1,.3],[a*.4,.1,.3]);const u=os(t,2,2.5);if(u>0)siahni(hA,1,V3(-.45,1.3,.9).lerp(hl(hA,.02,-.28,.4),u),[1,-.8,0]);
 dA.z(t,true);dA.g.position.set(1.15,.06,.35);dA.g.scale.setScalar(.85);dA.g.rotation.y=-.5+.08*Math.sin(t*3);poza(dA,[.9,.2,1.4],[.9,.2,1.4]);
 ot.visible=t>2.2;ot.position.set(.25,2.15+.06*Math.sin(t*4),1);ot.scale.setScalar(Math.max(.001,pruz(t,2.2,.45)));ot.rotation.z=.1*Math.sin(t*3);
 const v=t/d;pohlad(kA,[mix(-.9,.2,v),mix(4.6,3.6,v),mix(12.8,10.9,v)],[0,.95,0],-170);return[A,kA]},text:t=>titul(t+1,['Človek leží.','Pomôžeš mu?'],450,112)},
{veta:1,kres:(t,d)=>{mB.z(t);hB.z(t>1.4?.2:-.5,t,0);const n=os(t,.15,.6);
 hB.te.rotation.x=mix(.1,.42,n);hB.h.rotation.set(.12-.22*os(t,1.5,2),.12*os(t,1.5,2),.04*Math.sin(t*2));
 siahni(hB,0,V3(-.62,.62+.02*Math.sin(t*5),1.22),[-1,-.2,.3]);siahni(hB,1,V3(-.15,.6+.02*Math.sin(t*5+1),1.24),[1,-.2,.3]);
 dB.z(t);const u=os(t,.9,1.4),P=V3(1.02,mix(.5,.74,u),.82);kniha.position.copy(P);kniha.rotation.set(-.08,-.22,.03*Math.sin(t*3));kniha.scale.setScalar(.72);
 siahni(dB,0,P.clone().add(V3(-.36,0,-.02)),[-1,-.8,.2]);siahni(dB,1,P.clone().add(V3(.36,0,-.02)),[1,-.8,.2]);
 isk.forEach((e,i)=>{const v=(t-1.4)/.8;e.visible=v>0&&v<1;const a=i*2*PI/10;e.position.set(P.x+Math.cos(a)*(.5+.3*v),P.y+Math.sin(a)*(.35+.25*v),.95);e.material.opacity=1-v});
 aB.ide(-5+2.8*t);const v=t/d;pohlad(kB,[mix(.6,-.35,v),mix(3.2,2.9,v),mix(10.6,9.8,v)],[.05,1.0,.4],-150);return[B,kB]},text:t=>{titul(t+.05,['Áno.','Káže to zákon'],450,108);zdroj(Z)}},
{veta:2,kres:(t,d)=>{mC.z(t);hC.z(.5,t,0);const l=Math.sin(t*5.2);hC.h.rotation.set(0,.75*l*(1-os(t,1.1,1.4)),0);hC.g.rotation.y=.12*l*(1-os(t,1.1,1.4));
 poza(hC,[0,.14,.15],[0,0]);siahni(hC,1,V3(.25,1.45,1.55),[1,-.8,0]);
 stit.position.set(.72,2.05+.04*Math.sin(t*4),1.15);stit.scale.setScalar(Math.max(.001,pruz(t,.35,.45)));stit.rotation.y=.25*Math.sin(t*2.5);
 aC.ide(-5+4.2*t);aC2.ide(4-3.6*t);const v=t/d;pohlad(kC,[mix(-1.2,-.4,v),2.6,mix(9.8,9.1,v)],[.1,1.35,0],-130);return[C,kC]},text:t=>{titul(t+.08,['Seba ohroziť','nemusíš'],450,108);zdroj(Z)}},
{veta:3,kres:(t,d)=>{const C1=1.35;
 if(t<C1){mD.z(t);chodec(wD,-1.15,1.25,t,1.35,1,0);wD.g.rotation.y=.9;wD.z(0,t,0);wD.h.rotation.set(.4,-.1,0);const p=V3(wD.g.position.x+.36,1.18,wD.g.position.z+.42);tD.position.copy(p);tD.rotation.set(-.5,.4,0);siahni(wD,1,p,[1,-1,0]);
  pohlad(kD0,[-.3+.4*t/C1,3.3,10.6],[0,1.0,.4],-150);return[D0,kD0]}
 const s=t-C1;dD.z(-.6,s,0);dD.h.rotation.set(.28+.03*Math.sin(s*2),.12,.05);poza(dD,[.1,.1,.2],[.1,.1,.2]);
 roky.forEach((g,i)=>{const a=.25+i*.55;g.visible=s>a;const k=os(s,a,a+.3);g.position.y=.34+(1-k*k)*1.6;g.scale.setScalar(1+.08*Math.max(0,1-Math.abs(s-a-.36)/.12))});
 rameno.rotation.z=.18*Math.sin(s*2.6)*(1-os(s,1.4,2.2))-.14*os(s,1,1.7);rameno.children.slice(1).forEach(m=>m.rotation.z=-rameno.rotation.z);
 const v=s/(d-C1);pohlad(kD,[mix(.5,-.2,v),2.7,mix(10.9,10.1,v)],[0,1.4,0],-150);return[D,kD]},
 text:t=>{if(t<1.35)titul(t+.05,['Mohol pomôcť,','a nepomohol?'],450,104);else{titul(t-1.35,['Riskuje až','2 roky väzenia'],450,108)}zdroj(Z)}},
{veta:4,kres:(t,d)=>{mE.z(t);hE.z(.1,t,0);hE.te.rotation.x=.08;hE.h.rotation.set(.1,-.1,.05*Math.sin(t*3));
 const k=os(t,0,.5),P=V3(mix(.1,.55,k),mix(.9,1.72,k)+.02*Math.sin(t*4),mix(1.1,1.5,k));tE.position.copy(P);tE.rotation.set(-.08,-.18,-.06);tE.scale.setScalar(mix(.6,1.05,k));
 siahni(hE,1,P.clone().add(V3(-.24,-.4,-.05)),[.4,-1,.1]);siahni(hE,0,V3(-.6,.62,1.28),[-1,-.2,.3]);
 vE.forEach((w,i)=>{w.position.set(P.x+.18,P.y+.25,P.z+.1);w.rotation.z=-PI*.3;w.material.opacity=Math.max(0,Math.sin(t*8-i*1.3))});
 aE.ide(-5+3*t);const v=t/d;pohlad(kE,[mix(-.5,.5,v),mix(2.9,2.7,v),mix(9.8,8.8,v)],[.1,1.25,.6],-140);return[E,kE]},text:t=>{titul(t+.08,['Začni tu:','Volaj 155'],450,124);zdroj(Z)}},
{veta:5,kres:(t,d)=>{mF.z(t);hF.z(os(t,2.6,3)*.8,t,0);hF.te.rotation.x=.4;hF.h.rotation.set(.1-.15*os(t,2.8,3.2),.18*os(t,2.8,3.2)+.1*Math.max(0,Math.sin(t*4))*(1-os(t,2,2.4)),0);
 siahni(hF,0,V3(-.72,.62+.035*Math.abs(Math.sin(t*6))*(1-os(t,3,3.3)),1.55),[-1,-.2,.3]);siahni(hF,1,V3(-.3,.62,1.58),[1,-.2,.3]);
 tF.position.set(.52,.2,2.12);tF.rotation.set(-1.25,0,-.25);
 vF.forEach((w,i)=>{w.position.set(.5,.42,2.1);w.rotation.z=PI*.2;w.scale.setScalar(1.2);w.material.opacity=Math.max(0,Math.sin(t*7-i*1.3))});
 op.position.set(.74,2.3+.03*Math.sin(t*2.5),.9);op.scale.setScalar(Math.max(.001,.95*pruz(t,.05,.45)));oP.z(.7,t,2);oP.h.rotation.set(.02+.06*Math.sin(t*6),-.15,.04*Math.sin(t*2));poza(oP,[.5,.2,1.2],[.5,.2,1.2]);
 const k=os(t,.4,2.5),x=mix(-7,.05,1-(1-k)**2);san.position.x=x;san.position.y=.015*Math.sin(t*18)*(1-k);kol.forEach(w=>w.rotation.z=-x/.39);
 majak.forEach(([m,z],i)=>{const o=Math.sin(t*11+i*PI)>0;m.visible=true;z.material.opacity=o?.85:.08});
 zachr.forEach((p,i)=>{const a=2.35+i*.25,u=os(t,a,a+1.5);p.g.visible=i===0&&t>a;const X=mix([-1.5,.3][i],[-1.3,.8][i],u),Zp=mix(-1.7,[.1,-.85][i],u),w=u>0&&u<1?Math.sin(t*9+i*2):0;p.g.position.set(X,.07+.025*Math.abs(w),Zp);p.g.rotation.y=mix(.5,[.5,0][i],u);p.nohy[0].rotation.x=w*.5;p.nohy[1].rotation.x=-w*.5;p.z(.3,t,i);poza(p,[-w*.4,.1,.2],[w*.4,.1,.2])});
 {const p=zachr[0],h=V3(p.g.position.x-.3,p.g.position.y+.64,p.g.position.z+.1);vak.visible=p.g.visible;vak.position.set(h.x,h.y-.15,h.z);siahni(p,0,h,[-1,-.3,-.3])}
 dF.z(t);dF.g.rotation.y=-.35-.4*os(t,.8,1.4)*(1-os(t,2.6,3.2));poza(dF,[.2,.5,.2],[.3,mix(.4,2.6,os(t,.8,1.2))+.25*Math.sin(t*9)*os(t,.8,1.2),.2]);
 const v=os(t,0,d);pohlad(kF,[mix(.35,-.35,v),mix(4.5,4.2,v),mix(12.4,11.8,v)],[0,1.05,.4],10);return[F,kF]},
 text:t=>{titul(t+.05,['Operátor','ostane na linke'],450,104);adresa(t-2.1,'doplatky',1470);zdroj('Hlas: umelá inteligencia',os(t,2.4,2.7))}}]);
