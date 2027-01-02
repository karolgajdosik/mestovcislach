import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,strom,smrek,lampa,plot,trava,chodnik,hranol,strecha,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{mergeGeometries}from'jsm/utils/BufferGeometryUtils.js';
import{kapsula,lekarka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: nariadenie (ES) č. 141/2000',MAPA=await(await fetch('/s/mapa-europa.json')).json();
const V3=(x,y,z)=>new T.Vector3(x,y,z),DOLE=V3(0,-1,0),
ruk=(p,i)=>{p.g.updateMatrixWorld(true);return p.ru[i].b.localToWorld(V3(0,-.3,0))},
/** Ruka i postavy p siahne dlaňou na bod vo svete; pol = kam uhne lakeť. */
siahni=(p,i,bod,pol)=>{p.g.updateMatrixWorld(true);const{a,b}=p.ru[i],s=i?1:-1,c=p.te.worldToLocal(bod.clone()),v=c.sub(a.position),l1=.27,l2=.3,d=clamp(v.length(),.08,l1+l2-.002),n=v.normalize(),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),o=V3(...(pol??[s,-.8,-.2]));o.addScaledVector(n,-o.dot(n)).normalize();
 const E=n.clone().multiplyScalar(x).addScaledVector(o,h),F=n.clone().multiplyScalar(d).sub(E).normalize();a.quaternion.setFromUnitVectors(DOLE,E.clone().normalize());b.quaternion.setFromUnitVectors(DOLE,F.applyQuaternion(a.quaternion.clone().invert()))},
hl=(p,x,y,z)=>{p.g.updateMatrixWorld(true);return p.h.localToWorld(V3(x,y,z))},
podlaha=(s,c,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,.1,24),mat(c,{roughness:.6}),x,-.05,3).castShadow=false},
stena=(s,c,z=-2,x=0,w=24)=>{kus(s,new T.BoxGeometry(w,10,.2),mat(c,{roughness:.95}),x,5,z).castShadow=false},
/** Plátno ako textúra plochy. */
plocha=(g,w,h,pw,ph,f,x=0,y=0,z=0,o={})=>{const t=kan(pw,ph,f);t.anisotropy=8;const e=kus(g,new T.PlaneGeometry(w,h),o.svieti?new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}):new T.MeshStandardMaterial({map:t,transparent:true,roughness:.65}),x,y,z);e.castShadow=false;return e},
zaber=(k,u,a,b,y,c,dy)=>pohlad(k,[mix(a[0],b[0],u),y,mix(a[1],b[1],u)],c,dy),
fajka=(g,s=1,f='#17a377')=>{const o=new T.Group();plocha(o,.5*s,.5*s,200,200,q=>{q.fillStyle=f;q.beginPath();q.arc(100,100,94,0,7);q.fill();q.strokeStyle='#fff';q.lineWidth=24;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(52,104);q.lineTo(86,138);q.lineTo(150,70);q.stroke()},0,0,0,{svieti:true});g.add(o);return o};
const FIG=(()=>{const a=new T.CylinderGeometry(.2,.34,.95,7);a.translate(0,.48,0);const b=new T.SphereGeometry(.27,8,6);b.translate(0,1.17,0);return mergeGeometries([a,b])})(),
FARBY=[0x6fb8ff,0x35c98e,0xf2a65a,0xb89cf0,0xf2877d,0x8fd8d0,0xf4e2a0],
/** Dav figúrok na pevných miestach: P = [[x,z]], s = veľkosť. sy(t,i0) ich nechá poskakovať, i0 sa neráta (vyzdvihnutá figúrka). */
dav=(sc,P,s,y=0)=>{const e=new T.InstancedMesh(FIG,new T.MeshStandardMaterial({roughness:.55,envMapIntensity:.5}),P.length),M=new T.Matrix4(),C=new T.Color();P.forEach(([x,z],i)=>{M.makeScale(s,s,s).setPosition(x,y,z);e.setMatrixAt(i,M);e.setColorAt(i,C.set(FARBY[Math.floor(R(i*13+5)*FARBY.length)]))});e.castShadow=e.receiveShadow=true;sc.add(e);
 return{sy(t,skry){P.forEach(([x,z],i)=>{const k=i===skry?0:s;M.makeScale(k,k,k).setPosition(x,y+s*.22*Math.max(0,Math.sin(t*3+R(i)*6.3)),z);e.setMatrixAt(i,M)});e.instanceMatrix.needsUpdate=true}}},
zlata=()=>{const g=new T.Group();kus(g,FIG,new T.MeshStandardMaterial({color:0xffd23e,emissive:0xd89000,emissiveIntensity:.75,roughness:.4}));return g},
luc=(sc,c)=>{const e=kus(sc,new T.CylinderGeometry(.05,.13,1,20,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,toneMapped:false,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));e.castShadow=e.receiveShadow=false;const s=svit(sc,c,0,0,0,.5,.45);return{set(x,y,z,h,k){e.visible=s.visible=k>0;e.position.set(x,y+h/2,z);e.scale.set(k,h,k);s.position.set(x,y+.05,z);s.scale.setScalar(.5*k)}}},
tabulka=(g,s,w,o={})=>{const b=new T.Group();napis(b,s,0,0,0,w,{v:88,f:'#fff',bg:'#14785a',pomer:o.pomer??3.4,...o});g.add(b);return b};
// A: sto ľudí a dvetisíc ľudí
const A=izba({bg:['#101a44','#34407a','#c890a0'],si:2.4,am:.38,hi:.65,R0:6,sl:[-6,8,5],kon:0x8fb8ff}),kA=kam(),ot=new T.Group();
kus(A,new T.BoxGeometry(30,.1,30),mat(0x2a3466,{roughness:.8}),0,-.11,0).castShadow=false;
kus(A,kv(3.86,.12,3.02,.05),mat(0x3f6aa8),0,-.02,-1.3);kus(A,kv(1.76,.14,1.7,.06),mat(0x2a9d8a),0,-.01,1.72);
const P1=[...Array(100)].map((_,i)=>[(i%10-4.5)*.152,1.72+(Math.floor(i/10)-4.5)*.148]),P2=[...Array(2000)].map((_,i)=>[(i%50-24.5)*.0745,-1.3+(Math.floor(i/50)-19.5)*.072]);
const d1=dav(A,P1,.125,.06),d2=dav(A,P2,.058,.04),z1=zlata(),z2=zlata(),l1=luc(A,0xffd23e),l2=luc(A,0xffd23e),I1=44,I2=874;A.add(z1,z2,ot);
const s1=tabulka(A,'1 zo 100 ?',1.5),s2=tabulka(A,'1 z 2 000 ?',1.7);s1.position.set(0,.3,2.82);s1.rotation.x=-.6;s2.position.set(0,.36,.54);s2.rotation.x=-.6;
plocha(ot,.9,1.15,240,310,q=>{q.font='700 300px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#14102a';q.strokeText('?',120,170);q.fillStyle='#ffd23e';q.fillText('?',120,170)},0,0,0,{svieti:true});
for(const x of[-2.15,2.15])for(const z of[-2.4,.9]){kus(A,va(.03,.03,1.1,10),mat(0x1a1a3a),x,.5,z);kus(A,gu(.1),sv(0xffd9a0),x,1.1,z);svit(A,0xffc070,x,1.1,z,.9,.5)}
// B: pohľad zhora na dvetisíc ľudí v kruhu hviezd
const B=izba({bg:['#061038','#14307a','#3a6ac0'],si:2.3,am:.36,hi:.6,R0:5,sl:[-5,9,5],kon:0x9fc8ff}),kB=kam(),hv=[],bod=new T.Group(),tab=new T.Group();
kus(B,new T.BoxGeometry(30,.1,30),mat(0x14266a,{roughness:.8}),0,-.2,0).castShadow=false;kus(B,va(1.92,2.0,.18,72),mat(0x2a4aa0),0,-.09,0);kus(B,new T.TorusGeometry(1.93,.025,8,90),sv(0x8fc0ff),0,0,0,PI/2);
const PB=[...Array(2000)].map((_,i)=>{const r=1.84*Math.sqrt((i+.5)/2000),a=i*2.399963;return[r*Math.cos(a),r*Math.sin(a)]}),dB=dav(B,PB,.054),IB=PB.reduce((b,[x,z],i)=>Math.hypot(x+.1,z-.5)<Math.hypot(PB[b][0]+.1,PB[b][1]-.5)?i:b,0),zB=zlata(),lB=luc(B,0xffd23e);B.add(zB,bod,tab);
{const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.055:.14,a=PI/2+i*PI/5;s[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}const G=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});for(let i=0;i<12;i++){const a=i*PI/6,h=kus(B,G,mat(0xffd23e,{emissive:0xa07000,roughness:.4}),Math.sin(a)*2.08,.06,-Math.cos(a)*2.08,-PI/2);hv.push(h)}}
kus(tab,kv(1.9,.66,.08,.08),lesk(0xfffdf6));napis(tab,'1 z 2 000',0,0,.05,1.82,{v:120,f:'#0b3a2c',pomer:3});
const tyc=[-.6,.6].map(x=>kus(B,va(.022,.022,1,10),lesk(0xc9d2dc),0,0,0));
const s3=tabulka(B,'najviac 5 z 10 000',2.3,{pomer:6,v:70});s3.position.set(0,.34,2.42);s3.rotation.x=-.75;
// C: dedina za súmraku, jedno okno svieti fialovo
const C=svet({sl:[-8,6,6],si:1.0,n:['#0c1038','#3a2a6a','#c86a70'],hm:0x3a2a5a}),kC=kam(),dym=[];
C.children.forEach(e=>{if(e.isHemisphereLight)e.intensity=.5});
const domcek=(x,z,y,s,c,kr,i,fial)=>{const g=new T.Group(),m=mat(c,{roughness:.95});kus(g,kv(1,.78,.8,.02),m,0,.39,0);kus(g,hranol(.98,.8,.42),m,0,.775,0);strecha(g,kr,1.16,.96,.48,.76);kus(g,kv(.13,.3,.13,.01),mat(0x8a4a3a),.28,1.22,-.1);
 if(fial){kus(g,kv(.5,.42,.05,.01),mat(0xfaf4e8),0,.43,.4);kus(g,new T.PlaneGeometry(.42,.34),sv(0xd070ff),0,.43,.43);const t=mat(0x3a1458);kus(g,gu(.07,16),t,0,.44,.44,0,0,0,[1,1,.2]);kus(g,va(.05,.1,.11,16),t,0,.32,.44,0,0,0,[1,1,.2]);for(const v of[[.02,.34],[.42,.02]])kus(g,kv(...v,.012,.003),mat(0xfaf4e8),v[0]<.1?.2:0,.43,.45)}
 else{for(const k of[-.24,.24]){const on=R(i*5+k*9)>.72;kus(g,kv(.25,.27,.05,.008),mat(0xd8ccc0),k,.43,.4);kus(g,new T.PlaneGeometry(.19,.21),on?sv(0xc8904a):mat(0x232c4a,{roughness:.2}),k,.43,.43);kus(g,kv(.018,.21,.01,.002),mat(0xd8ccc0),k,.43,.44)}kus(g,kv(.16,.34,.03,.008),mat(0x6b3a22),0,.17,.41)}
 g.position.set(x,y,z);g.rotation.y=fial?0:(R(i+3)-.5)*.5;g.scale.setScalar(s);C.add(g);return g};
const vd=domcek(.18,.9,0,1.15,0xf0e0c4,0xb5462f,0,true),vs=svit(C,0xc060ff,.18,.5,1.5,1.9,.7);
[[-1.35,1.0,0],[1.55,.7,0],[-.85,-.4,0],[1.0,-.6,0],[-1.9,-.7,0],[2.1,-1.0,0],[-.05,-1.5,0],[-1.45,-2.2,0],[1.55,-2.4,0],[-2.6,-2.8,0],[.55,-3.2,0],[2.8,-3.4,0],[-.8,-3.8,0],[-2,-4.8,0],[1.8,-4.8,0],[.2,-5.4,0],[-3.4,-5.2,0],[3.4,-5,0]].forEach(([x,z,y],i)=>domcek(x,z,y,.92,[0xe8dcc8,0xf2d6b0,0xd8e0d0,0xf0c8b8][i%4],[0xa83a2a,0x8a4a3a,0x5a4a5a,0xb8602f][(i+1)%4],i+1));
{const m=mat(0xf0e6d2,{roughness:.95});kus(C,kv(.6,2.1,.6,.03),m,-.55,1.05,-2.7);kus(C,new T.ConeGeometry(.48,.85,4),mat(0x3a2a3a),-.55,2.52,-2.7,0,PI/4,0);kus(C,va(.11,.11,.03,20),sv(0xffe9a8),-.55,1.7,-2.38,PI/2);kus(C,kv(.03,.2,.03,.005),lesk(0xffd23e),-.55,3.05,-2.7);kus(C,kv(.13,.03,.03,.005),lesk(0xffd23e),-.55,3.08,-2.7)}
chodnik(C,1.9,.8);trava(C,500,-5,5,2.5,4.5);trava(C,200,-4,4,-1.4,0);for(const[x,z,s]of[[-2.3,.3,.7],[2.5,.1,.75],[-3,-2,1],[3.2,-2,1],[.9,-2,.55]])strom(C,x,z,s,Math.round(x+5));lampa(C,-2.05,1.6);
const mes=new T.Group();kus(C,gu(.34,24),sv(0xfff0c0),1.3,4.1,-6);svit(C,0xffe0a0,1.3,4.1,-5.8,2.6,.45);
for(let i=0;i<30;i++)dym.push(svit(C,0xfff1c4,0,0,0,.07,.8));
// D: knižnica a obrys Slovenska zo svetielok
const D=izba({bg:['#0a0c28','#22184a','#5a3a5a'],si:1.9,am:.3,hi:.55,R0:6,sl:[-5,7,7],kon:0x7fa8ff}),kD=kam(),let_=[];
podlaha(D,0x4a2c24);stena(D,0x1c1438,-1.9);
{const d=mat(0x8a5a34,{roughness:.7});for(let j=0;j<5;j++){kus(D,kv(4.4,.05,.36,.01),d,0,.04+j*.34,-1.62)}for(const x of[-2.2,-1.1,0,1.1,2.2])kus(D,kv(.07,1.72,.38,.02),d,x,.87,-1.61);
 const n=4*76,e=new T.InstancedMesh(kv(.042,.25,.22,.006),new T.MeshStandardMaterial({roughness:.6}),n),M=new T.Matrix4(),C2=new T.Color();for(let i=0;i<n;i++){const j=Math.floor(i/76),h=.7+.34*R(i*3+1);M.makeScale(1,h,1).setPosition(-2.13+(i%76)*.0565,.07+j*.34+.125*h,-1.55);e.setMatrixAt(i,M);e.setColorAt(i,C2.set([0x3aa7e8,0xf2645a,0xffc23d,0x7a6be0,0x35c98e,0xff8f4a,0xf4f1ea,0x4fd0d8][Math.floor(R(i*7+2)*8)]))}e.castShadow=e.receiveShadow=true;D.add(e)}
const SK=MAPA.staty.sk.reduce((a,b)=>a.length>b.length?a:b),xs=SK.map(p=>p[0]),ys=SK.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),SM=2.95/(x1-x0),
Q=([x,y])=>V3((x-(x0+x1)/2)*SM,2.52+(y-(y0+y1)/2)*SM,-.7),
vnutri=(x,y)=>{let v=false;for(let i=0,j=SK.length-1;i<SK.length;j=i++){const[a,b]=SK[i],[c,d]=SK[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)v=!v}return v};
{const pl=new T.Shape(SK.map(p=>{const v=Q(p);return new T.Vector2(v.x,v.y)}));kus(D,new T.ShapeGeometry(pl),new T.MeshBasicMaterial({color:0x5a3a9a,transparent:true,opacity:.55,toneMapped:false}),0,0,-.74).castShadow=false;
 const cur=new T.CurvePath();SK.forEach((p,i)=>cur.add(new T.LineCurve3(Q(p),Q(SK[(i+1)%SK.length]))));kus(D,new T.TubeGeometry(cur,700,.018,8,true),sv(0xfff1c4)).castShadow=false}
for(let i=0,n=0;n<230&&i<3000;i++){const a=mix(x0,x1,R(i+11)),b=mix(y0,y1,R(i+5011));if(!vnutri(a,b))continue;const e=svit(D,[0xffd23e,0x8fffd8,0xff9fd0,0x8fc0ff][n%4],0,0,0,.13,1);e.userData={od:V3(-2+4*R(n+31),.15+.34*Math.floor(4*R(n+77)),-1.4),kam:Q([a,b]),t:.2+n*.014};let_.push(e);n++}
for(const x of[-1.75,1.75]){kus(D,va(.035,.035,2.6,10),mat(0x1a1030),x,1.3,-1.2);kus(D,gu(.14),sv(0xffd9a0),x,2.65,-1.2);svit(D,0xffc070,x,2.65,-1.1,1.2,.45)}
// otvorená kniha na pulte
kus(D,va(.06,.09,.62,12),mat(0x6b4630),0,.31,.3);kus(D,va(.34,.38,.06,32),mat(0x6b4630),0,.03,.3);
const kniha=new T.Group();kniha.position.set(0,.68,.3);kniha.rotation.x=.55;for(const s of[-1,1]){const p=new T.Group();p.rotation.z=s*.16;kus(p,kv(.58,.035,.56,.01),lesk(0x7a2a3a),s*.29,-.015,0);kus(p,kv(.54,.05,.51,.012),mat(0xfffdf4,{emissive:0x332a18}),s*.28,.025,0);for(let i=0;i<5;i++)kus(p,kv(.4,.004,.026,.001),mat(0x8b98a6),s*.28,.052,-.17+i*.085);kniha.add(p)}D.add(kniha);svit(D,0xffe9a0,0,.85,.4,1.2,.45);
// E: dvojzávitnica a genetička
const E=izba({bg:['#061a30','#0f4a5a','#4a9a90'],si:2.2,am:.34,hi:.55,R0:6,sl:[-5,7,7],kon:0xc08fff}),kE=kam(),gE=lekarka({ok:true}),dna=new T.Group(),lupa=new T.Group(),bubl=[],zlata2=[];
podlaha(E,0x2a5a66);stena(E,0x0f3a4a,-1.8);
for(let i=-5;i<6;i++){kus(E,kv(.015,5,.01,.004),mat(0x1f5a6a),i*.5,2.5,-1.69)}for(let j=1;j<9;j++)kus(E,kv(6,.015,.01,.004),mat(0x1f5a6a),0,j*.5,-1.69);
kus(E,va(.62,.72,.22,48),lesk(0x1d3a52),-.55,.11,0);kus(E,new T.TorusGeometry(.64,.025,8,56),sv(0x6fffd0),-.55,.23,0,PI/2);
{const F=[0x3aa7e8,0xf2645a,0xffc23d,0x35c98e];for(let i=0;i<34;i++){const y=.3+i*.084,a=i*.33,p=V3(Math.cos(a)*.44,y,Math.sin(a)*.44),q=V3(-p.x,y,-p.z),sp=i===19||i===20;
 for(const v of[p,q])kus(dna,gu(.082,14),sp?mat(0xffd23e,{emissive:0xd89000}):lesk(v===p?0x7a9aff:0xd080f0),v.x,v.y,v.z);
 for(const[v,c]of[[p,F[i%4]],[q,F[(i+2)%4]]]){const t=kus(dna,va(.026,.026,.42,8),sp?mat(0xffd23e,{emissive:0xc08000}):mat(c),v.x/2,y,v.z/2);t.quaternion.setFromUnitVectors(V3(0,1,0),V3(v.x,0,v.z).normalize())}}}
dna.position.set(-.55,0,0);E.add(dna);const gz=svit(E,0xffd23e,-.55,1.94,.3,1.6,.6);
gE.g.position.set(.92,0,.35);gE.g.scale.setScalar(1.3);gE.g.rotation.y=-.65;E.add(gE.g,lupa);
kus(lupa,new T.TorusGeometry(.3,.045,14,40),lesk(0x27324a),0,0,0);kus(lupa,new T.CircleGeometry(.27,36),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.2,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,0,0).castShadow=false;kus(lupa,va(.038,.045,.34,12),mat(0x8a5a34),.0,-.49,0);kus(lupa,kv(.18,.025,.01,.004),sv(0xffffff),-.1,.16,.02,0,0,.6);
for(let i=0;i<14;i++)bubl.push(svit(E,[0x6fffd0,0xd080ff][i%2],0,0,-.8,.12,.8));
// F: kalendár február a ľudia s farebnými rukami
const F=izba({bg:['#2a1a50','#7a4a90','#f0a890'],si:2.3,am:.36,hi:.65,R0:6,sl:[-5,7,7],kon:0x8fb8ff}),kF=kam(),kal=new T.Group(),kruh=new T.Group(),ludia=[],konf=[],CF=[0xff5a9a,0x3a9aff,0x35c878,0x9a5ae0];
podlaha(F,0x8a5a6a);stena(F,0x5a3a7a,-1.5);
kus(kal,kv(2.62,1.84,.09,.05),mat(0xfffdf6));plocha(kal,2.54,1.76,1016,704,q=>{q.fillStyle='#fffdf6';q.fillRect(0,0,1016,704);q.fillStyle='#7a3ab0';q.fillRect(0,0,1016,160);q.fillStyle='#fff';q.font='700 108px SG';q.textAlign='center';q.textBaseline='middle';q.fillText('FEBRUÁR 2027',508,88);
 ['Po','Ut','St','Št','Pi','So','Ne'].forEach((s,i)=>{q.fillStyle=i===6?'#c8102e':'#6a7280';q.font='700 56px SG';q.fillText(s,80+i*143,220)});for(let d=1;d<=28;d++){const i=(d-1)%7,j=Math.floor((d-1)/7);q.fillStyle=i===6?'#c8102e':'#10262a';q.font='700 68px SG';q.fillText(String(d),80+i*143,320+j*104)}},0,0,.05,{svieti:true});
for(const x of[-.8,.8])kus(kal,new T.TorusGeometry(.08,.022,8,20),lesk(0xc9d2dc),x,.93,.02);
kus(kruh,new T.TorusGeometry(.15,.028,10,48),sv(0xff2a6a),0,0,0);kus(kal,kv(.001,.001,.001),mat(0x000000));kruh.position.set((80+6*143)/1016*2.54-1.27,.88-(320+3*104)/704*1.76,.08);kal.add(kruh);kal.position.set(0,2.5,-1.2);F.add(kal);
[[-1.17,0xf0b98f,'dlhe',0x8a5a3a],[-.39,0xc98a62,'strapate',0x14100f],[.39,0xf0b98f,'sedive',0xc9c9ce],[1.17,0xe8ad84,'kratke',0x3b2418]].forEach(([x,ko,typ,vl],i)=>{const p=clovek({tr:CF[i],no:0x2b3550,typ,vl,ko});p.g.position.set(x,0,.35+(i%2)*.18);p.g.scale.setScalar(.75);F.add(p.g);
 const r=new T.Group(),m=lesk(CF[i]);kus(r,kv(.2,.2,.05,.07),m,0,0,0);for(let k=0;k<4;k++)kus(r,ka(.026,[.09,.13,.12,.08][k]),m,-.075+k*.05,.15+[0,.02,.015,-.005][k],0,0,0,(1.5-k)*.09);kus(r,ka(.03,.09),m,i<2?-.13:.13,.03,0,0,0,i<2?.9:-.9);F.add(r);
 const st=new T.Group();for(const s of[-1,1])kus(st,ka(.02,.12),lesk(0xffffff),s*.03,-.02,0,0,0,s*.5);kus(st,new T.TorusGeometry(.042,.018,8,20),lesk(0xffffff),0,.075,0);st.position.set(0,.36,.215);p.te.add(st);ludia.push({p,r,x})});
for(let i=0;i<46;i++)konf.push(kus(F,kv(.05,.075,.008,.002),sv(CF[i%4]),0,0,0));
// G: Dopi na kopci pri smerovníku
const G=svet({sl:[-6,8,8],si:2.6,n:['#3a5ab0','#e09ab0','#ffd8a0'],hm:0xf0c0a0}),kG=kam(),dG=kapsula(),lp=new T.Group(),sip=new T.Group(),hvG=[];
chodnik(G,.7,3.0);trava(G,900,-7,7,-8,-.9);trava(G,200,-5,5,2.4,4);
kus(G,va(.055,.07,2.4,14),mat(0x6b4630),-.85,1.2,-.3);kus(G,gu(.09),lesk(0xffd23e),-.85,2.45,-.3);
[['LEKÁR',2.14,.08,'#14785a'],['LEKÁREŇ',1.74,-.06,'#1c4f8a'],['ZUBÁR',1.34,.05,'#b8561f']].forEach(([s,y,a,c])=>{const g=new T.Group(),col=mat(c);kus(g,kv(1.1,.3,.07,.02),col,.1,0,0);kus(g,new T.ConeGeometry(.21,.2,4),col,.74,0,0,0,0,-PI/2,[1,1,.2]);napis(g,s,.08,0,.045,1.0,{v:92,f:'#fff',pomer:3.8});g.position.set(-.8,y,-.22);g.userData=a;sip.add(g)});G.add(sip);
for(const[x,z,c,k]of[[-2.6,-4,0xfff0d0,0xb5462f],[2.3,-4.6,0xe8dcc8,0x5a4a5a],[.5,-6,0xf2d6b0,0x8a4a3a]]){const g=new T.Group();kus(g,kv(1.6,1.1,1.1,.03),mat(c),0,.55,0);strecha(g,k,1.85,1.3,.6,1.08);kus(g,hranol(1.58,1.1,.55),mat(c),0,1.09,0);for(const q of[-.4,.4])kus(g,kv(.32,.34,.04,.01),sv(0xffd98a),q,.62,.57);{const h=new T.Group();kriz(h,0,0,0,.28);h.position.set(0,1.05,.62);g.add(h)}g.position.set(x,0,z);G.add(g)}
strom(G,-2.6,-2,1.0,1);strom(G,2.5,-2.2,1.15,2);strom(G,-.3,-8,1.4,0);plot(G,-6,6,-2.9);
dG.g.position.set(.45,.06,.6);dG.g.scale.setScalar(1.05);G.add(dG.g,lp);
kus(lp,new T.TorusGeometry(.25,.045,14,40),lesk(0x27324a),0,.46,0);kus(lp,new T.CircleGeometry(.23,32),new T.MeshPhysicalMaterial({color:0xcfeef5,transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide,depthWrite:false}),0,.46,0).castShadow=false;kus(lp,va(.038,.045,.34,12),mat(0x8a5a34),0,.06,0);
for(let i=0;i<10;i++)hvG.push(svit(G,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
film('doplatky',[
{kres:(t,d)=>{d1.sy(t,I1);d2.sy(t,I2);const k1=pruz(t,2.6,.4),k2=pruz(t,4.1,.4),[ax,az]=P1[I1],[bx,bz]=P2[I2];
 z1.position.set(ax,.06+(t>2.6?.12*k1+.05*Math.abs(Math.sin(t*5)):0),az);z1.scale.setScalar(.125*(1+.8*(t>2.6?k1:0)));z2.position.set(bx,.04+(t>4.1?.14*k2+.04*Math.abs(Math.sin(t*5)):0),bz);z2.scale.setScalar(.058*(1+3*(t>4.1?k2:0)));
 l1.set(ax,.06,az,1.0,t>2.6?k1:0);l2.set(bx,.04,bz,1.15,t>4.1?k2:0);s1.scale.setScalar(1+.14*Math.max(0,1-Math.abs(t-2.8)/.3));s2.scale.setScalar(1+.14*Math.max(0,1-Math.abs(t-4.3)/.3));
 ot.position.set(1.35+.05*Math.sin(t*2),1.25+.1*Math.sin(t*3),.9);ot.rotation.set(-.5,0,.14*Math.sin(t*2.4));
 const u=t/d;pohlad(kA,[mix(-1.4,.8,u),mix(8.4,8,u),mix(10.1,9.5,u)],[0,0,0],-90);return[A,kA]},text:t=>titul(t+1,['Kedy je choroba','zriedkavá?'],440,96)},
{veta:1,kres:(t,d)=>{dB.sy(t,IB);const[x,z]=PB[IB],k=pruz(t,1.2,.5),kk=t>1.2?k:0;zB.position.set(x,.02+.2*kk+.05*Math.abs(Math.sin(t*4)),z);zB.scale.setScalar(.054*(1+4*kk));lB.set(x,0,z,1.2,kk);
 hv.forEach((h,i)=>{h.position.y=.06+.09*Math.max(0,Math.sin(t*5-i*.52))});
 const q=pruz(t,2.4,.5),vis=t>2.4;tab.visible=vis;tyc.forEach(e=>e.visible=vis);const Y=.3+.9*q,X=x*.3,Zt=-.45;tab.position.set(X,Y,Zt);tab.rotation.x=-.75;tab.scale.setScalar(Math.max(.001,.55+.45*q));tyc.forEach((e,i)=>{const h=Math.max(.01,Y-.2);e.scale.y=h;e.position.set(X+(i?.7:-.7),h/2,Zt)});
 s3.scale.setScalar(Math.max(.001,pruz(t,.35,.45)));s3.visible=t>.35;
 const u=t/d;pohlad(kB,[mix(1.1,-.5,u),mix(11.6,10.6,u),mix(7.4,6.6,u)],[0,0,0],-40);return[B,kB]},text:t=>{titul(t,['Jeden','z 2 000'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{vs.material.opacity=.6+.2*Math.sin(t*6);vs.scale.setScalar(1.7+.25*Math.sin(t*6));dym.forEach((e,i)=>{const u=(t*.25+R(i))%1;e.position.set(-2.4+4.8*R(i+9)+.1*Math.sin(t*3+i),.3+1.8*u,-1.5+3*R(i+4));e.material.opacity=.9*Math.sin(PI*u)});
 const u=os(t,-.2,d+.2);pohlad(kC,[mix(-.4,.35,u),mix(4.8,3.7,u),mix(13,10.6,u)],[.05,.95,0],-90);return[C,kC]},text:t=>{titul(t+.1,['Jeden v celej','dedine'],440,104);zdroj(Z)}},
{veta:3,kres:(t,d)=>{let_.forEach((e,i)=>{const{od,kam,t:z}=e.userData,u=os(t,z,z+1.1);e.visible=t>z;e.position.lerpVectors(od,kam,u);e.position.z+=.7*Math.sin(PI*u);e.position.x+=.25*Math.sin(PI*u)*Math.sin(i);e.material.opacity=u<1?1:.65+.35*Math.sin(t*4+i);e.scale.setScalar(u<1?.16:.11+.03*Math.sin(t*5+i*2))});
 kniha.children.forEach((p,i)=>p.rotation.z=(i?1:-1)*(.16+.05*Math.sin(t*4)));
 const u=t/d;zaber(kD,u,[-.8,11.2],[.7,10.2],2.5,[0,1.75,0],-140);return[D,kD]},text:t=>{titul(t,['Chorôb sú','tisíce'],440,112);zdroj('Zdroj: TASR, odhad')}},
{veta:4,kres:(t,d)=>{dna.rotation.y=(t-1)*.9;const sp=V3(-.55,1.94,0);gz.position.set(-.55,1.94,.3);gz.scale.setScalar(1.4+.35*Math.sin(t*6));
 const L=V3(-.2+.04*Math.sin(t*2.4),1.98+.06*Math.sin(t*3),.62);lupa.position.copy(L);lupa.rotation.z=.55;
 gE.z(1,t,0);gE.h.rotation.set(.05,-.15+.06*Math.sin(t*2.6),-.04);const h=L.clone().add(V3(.26,-.42,0));siahni(gE,0,h,[-.2,-1,.4]);siahni(gE,1,V3(1.45,1.1,.6),[1,-.5,-.3]);
 bubl.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.9+3.8*R(i+9),.3+3*u,-1);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kE,u,[-.5,10.8],[.35,10.1],2.5,[0,1.75,0],-140);return[E,kE]},text:t=>{titul(t+.05,['Väčšinou','v génoch'],440,112);zdroj('Zdroj: TASR, 28. 2. 2021')}},
{veta:5,kres:(t,d)=>{const k=pruz(t,.55,.45);kruh.visible=t>.55;kruh.scale.setScalar(Math.max(.001,(1.6-.6*k)*(1+.1*Math.sin(t*7))));
 ludia.forEach(({p,r,x},i)=>{const z=p.g.position.z,w=os(t,.1+i*.18,.6+i*.18),hop=.06*Math.abs(Math.sin(t*4+i*1.3))*w;p.g.position.y=hop;p.z(1,t,i);p.h.rotation.set(-.04,-x*.08,.06*Math.sin(t*3+i));poza(p,[0,.1],[0,.1]);
  const s=i<2?0:1,sm=s?1:-1,H=V3(x+sm*.22,mix(.66,1.12,w)+hop+.03*Math.sin(t*6+i),z+.4);siahni(p,s,H,[sm,-.6,.2]);r.position.copy(H).add(V3(0,.1,.05));r.rotation.z=.2*Math.sin(t*5+i*1.7)});
 konf.forEach((e,i)=>{const u=(t*.22+R(i))%1;e.position.set(-2+4*R(i+9)+.15*Math.sin(t*2+i),3.7-3.7*u,-.9+1.8*R(i+3));e.rotation.set(t*3+i,t*2,i)});
 const u=t/d;zaber(kF,u,[-.5,10.9],[.4,10.3],2.5,[0,1.75,0],-140);return[F,kF]},text:t=>{titul(t,['28. február','je ich deň'],440,112);zdroj('Zdroj: TASR, 28. 2. 2021')}},
{veta:6,kres:(t,d)=>{dG.z(t);dG.g.position.y=.06+.09*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=-.2+.14*Math.sin(t*1.7);poza(dG,[.3,2.4+.18*Math.sin(t*6),.2],[.5,.85,.5]);
 const h=ruk(dG,1);lp.position.set(h.x,h.y-.02,h.z+.04);lp.rotation.z=-.28+.12*Math.sin(t*2.4);sip.children.forEach((g,i)=>g.rotation.y=g.userData+.12*Math.sin(t*2.5+i*2));
 hvG.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kG,u,[.6,12],[-.5,11.2],2.8,[0,1.7,0],40);return[G,kG]},text:t=>{titul(t,['Svojho lekára','nájdeš tu'],440,108);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
