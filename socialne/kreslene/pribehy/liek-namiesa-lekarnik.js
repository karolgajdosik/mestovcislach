import{T,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,clovek,poza,izba,svet,okno,strom,lampa,trava,chodnik,kam,pohlad,napis,titul,zdroj,adresa,film}from'stavebnica';
import{kapsula,lekaren,lekarka,lekarnicka,presypky,minca,skatulka,kriz}from'../svet-doplatky.js';
const Z='Zdroj: zákon č. 362/2011 Z. z., § 46';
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
const sklo=(o=.3,c=0xd8f2ff)=>new T.MeshPhysicalMaterial({color:c,roughness:.05,transparent:true,opacity:o,envMapIntensity:1.8,side:T.DoubleSide,depthWrite:false}),
/** Štítok na nádobe, obopína valec. */
stitok=(g,r,h,y,s,c)=>{if(!s)s=' ';const t=kan(512,200,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,512,200);q.fillStyle=c;q.fillRect(0,0,512,44);q.fillRect(0,156,512,44);q.fillStyle='#10262a';q.textAlign='center';q.textBaseline='middle';let v=92;q.font=`700 ${v}px SG`;while(q.measureText(s).width>420)q.font=`700 ${--v}px SG`;q.fillText(s,256,103);if(s===' '){q.fillStyle='#9fb4ac';q.fillRect(130,80,250,18);q.fillRect(170,118,170,14)}});t.anisotropy=8;const e=kus(g,new T.CylinderGeometry(r,r,h,40,1,true,-1.3,2.6),new T.MeshStandardMaterial({map:t,roughness:.6}),0,y,0);return e},
/** Téglik s masťou; userData.napln(k) = koľko masti v ňom je. */
teglik=(s,c=0x7a5ac8)=>{const g=new T.Group(),m=kus(g,va(.34,.34,.4,40),mat(0xfff1c4,{roughness:.35}),0,.22,0);kus(g,va(.38,.37,.46,40),sklo(.24),0,.23,0).castShadow=false;kus(g,va(.385,.385,.04,40),lesk(0xf4f6f8),0,.02,0);kus(g,new T.TorusGeometry(.38,.022,10,48),lesk(0xf4f6f8),0,.46,0,PI/2);stitok(g,.388,.26,.21,s,'#'+c.toString(16).padStart(6,'0'));
 g.userData.napln=k=>{const q=Math.max(.02,k);m.scale.y=q;m.position.y=.03+.2*q;m.visible=k>0};return g},
viecko=(c=0x7a5ac8)=>{const g=new T.Group();kus(g,va(.4,.4,.13,40),lesk(c),0,0,0);for(let i=0;i<24;i++)kus(g,kv(.022,.1,.02,.006),lesk(c),Math.cos(i*PI/12)*.402,0,Math.sin(i*PI/12)*.402,0,-i*PI/12+PI/2,0);return g},
/** Fľaštička s kvapkadlom. */
kvapkadlo=s=>{const g=new T.Group(),hn=sklo(.5,0x9a5a20);kus(g,va(.25,.25,.5,36),mat(0xd99a2a,{roughness:.2,envMapIntensity:1}),0,.27,0);kus(g,va(.28,.28,.56,36),hn,0,.29,0).castShadow=false;kus(g,va(.11,.28,.14,36),lesk(0x8a5018),0,.64,0);kus(g,va(.13,.13,.14,24),mat(0x222a38),0,.76,0);kus(g,ka(.085,.12),mat(0x2a3040,{roughness:.5}),0,.93,0);stitok(g,.286,.28,.28,s,'#2f7fd6');return g},
/** Fľaša s roztokom. */
flasa=s=>{const g=new T.Group();kus(g,va(.27,.27,.62,36),mat(0x4fd0b8,{roughness:.15,envMapIntensity:1.1}),0,.33,0);kus(g,va(.3,.3,.74,36),sklo(.25),0,.39,0).castShadow=false;kus(g,va(.12,.3,.2,36),sklo(.45),0,.86,0).castShadow=false;kus(g,va(.12,.12,.18,28),sklo(.45),0,1.02,0).castShadow=false;kus(g,va(.14,.14,.14,28),lesk(0x17a377),0,1.16,0);stitok(g,.306,.3,.34,s,'#17a377');return g},
maziar=(s=1)=>{const g=new T.Group(),p=mat(0xf6f1e6,{roughness:.35,envMapIntensity:.8,side:T.DoubleSide});kus(g,new T.LatheGeometry([[0,.02],[.2,.0],[.22,.06],[.17,.1],[.34,.22],[.42,.44],[.45,.46],[.4,.47],[.32,.28],[.18,.17],[0,.15]].map(v=>new T.Vector2(...v)),44),p);const pr=kus(g,gu(.3,24),mat(0xfff1c4,{roughness:.8}),0,.22,0,0,0,0,[1,.28,1]);
 const t=new T.Group();kus(t,ka(.055,.52),mat(0xe8ddc8,{roughness:.4}),0,.34,0);kus(t,gu(.11,20),mat(0xf6f1e6,{roughness:.35}),0,.04,0,0,0,0,[1,1.2,1]);g.add(t);g.scale.setScalar(s);return{g,t,pr}},
kravata=()=>{},
krizik=p=>{for(const[a,b]of[[.05,.17],[.17,.05]])kus(p.te,kv(a,b,.02,.006),lesk(0x17a377),.12,.4,.195)},
farm=(o={})=>{const p=clovek({tr:0xf7fbfb,no:0x3f8f8a,typ:'kratke',vl:0x2a1a12,ok:true,...o});krizik(p);return p},
pacient={tr:0xe0663f,no:0x2b3550,typ:'kratke',vl:0x4a2c1b};
// A: továrenský pás (vľavo) a lekáreň s mažiarom (vpravo, x = 6)
const A=izba({bg:['#141c34','#34486a','#8a9ab8'],si:2.2,am:.34,hi:.6,R0:9,sl:[-4,8,8],kon:0x9fd0ff}),kA=kam(),krab=[],kolesa=[],lisy=new T.Group(),fA=farm(),mzA=maziar(1.05),prA=[],para=[];
podlaha(A,0x56627a,0,6.2);podlaha(A,0xb8d8c8,7.6,9);stena(A,0x3a4a6a,-1.9,-.2,6);stena(A,0x1f7a68,-1.9,7.3,9);
kus(A,kv(.24,6,.8,.05),mat(0xd9a867),2.95,3,-1.6);
// továreň: potrubie, ozubené kolesá, pás, lis
for(const[y,c]of[[3.35,0xf2a32c],[3.05,0x8d97a5]]){kus(A,va(.09,.09,5.4,18),lesk(c),-.1,y,-1.7,0,0,PI/2);for(let i=-3;i<4;i++)kus(A,va(.12,.12,.1,18),mat(0x3a4458),i*.75,y,-1.7,0,0,PI/2)}
for(const[x,y,r,s]of[[-1.25,2.35,.42,1],[-.62,2.0,.27,-1.55],[1.35,2.45,.36,-1.2]]){const g=new T.Group();kus(g,va(r,r,.12,32),lesk(0xb9c3d0),0,0,0,PI/2);for(let i=0;i<10;i++)kus(g,kv(r*.3,r*.3,.12,.02),lesk(0xb9c3d0),Math.cos(i*PI/5)*r*1.08,Math.sin(i*PI/5)*r*1.08,0,0,0,i*PI/5);kus(g,va(r*.3,r*.3,.14,20),mat(0x27324a),0,0,0,PI/2);g.position.set(x,y,-1.74);g.userData=s;A.add(g);kolesa.push(g)}
kus(A,kv(5.4,.2,.95,.05),mat(0x27324a),-.2,.92,.2);kus(A,kv(5.4,.05,.85,.02),mat(0x3a4458),-.2,1.04,.2);for(let i=0;i<18;i++)kus(A,va(.08,.08,.03,12),lesk(0xc9d2dc),-2.8+i*.31,.92,.69,PI/2);for(const x of[-1.9,-.2,1.5])kus(A,kv(.18,.86,.7,.04),mat(0x1d2a3a),x,.43,.2);
for(let i=0;i<9;i++){const k=skatulka([0x3aa7e8,0xf2645a,0xffc23d,0x7a6be0,0x35c98e][i%5],.56);A.add(k);krab.push(k)}
for(const x of[-.72,.72])kus(A,kv(.14,2.7,.14,.04),mat(0xaab8c8),x,1.35,-.4);kus(A,kv(1.75,.34,.5,.08),lesk(0xf2a32c),0,2.75,-.3);for(const x of[-.72,.72])svit(A,0xff5a40,x,3.0,-.1,.6,.8);
kus(lisy,va(.07,.07,1,14),lesk(0xc9d2dc),0,.62,0);kus(lisy,kv(.62,.2,.6,.06),lesk(0x2f7fd6),0,.06,0);lisy.position.set(0,1.75,.1);A.add(lisy);
// lekáreň: police, lampa, pult
for(const y of[1.75,2.45,3.15]){kus(A,kv(3.6,.08,.45,.02),mat(0xd9a867),6,y,-1.6);for(let i=0;i<11;i++){const c=[0x3aa7e8,0xf2645a,0xffc23d,0x7a6be0,0x35c98e,0xf4f1ea][(i*5+Math.round(y*3))%6];if(i%3===1){kus(A,va(.1,.1,.3,16),lesk(c),4.45+i*.31,y+.19,-1.6);kus(A,va(.06,.06,.08,12),mat(0xf6f6f2),4.45+i*.31,y+.38,-1.6)}else kus(A,kv(.22,.32+.16*R(i+y*7),.25,.02),mat(c),4.45+i*.31,y+.22,-1.6)}}
kus(A,kv(3.6,1.02,.9,.07),mat(0xf7faf6,{roughness:.4}),6,.51,.2);kus(A,kv(3.8,.1,1.1,.04),mat(0xd9a867),6,1.07,.2);kriz(A,6,.56,.68,.28);
fA.g.position.set(5.45,0,-.55);fA.g.scale.setScalar(1.3);fA.g.rotation.y=.3;mzA.g.position.set(6.2,1.12,.35);A.add(fA.g,mzA.g);
for(const[x,c]of[[5.0,0xf2645a],[7.25,0x35c98e]]){const f=kvapkadlo('');f.position.set(x,1.12,.3);f.scale.setScalar(.7);A.add(f)}
for(let i=0;i<10;i++)para.push(svit(A,[0x3df5b0,0xffd23e][i%2],0,0,.5,.15,.9));
// B: predpis od lekára cez pacienta k lekárničke
const B=izba({bg:['#122a44','#3a6a80','#c8e0d0'],si:2.2,am:.36,hi:.6,R0:6,sl:[-5,7,7],kon:0xffd9a0}),kB=kam(),lB=farm({typ:'sedive',vl:0xc9c9ce,ok:true}),pB=clovek(pacient),fB=lekarka({ko:0xe8ad84,vl:0x1f140e}),list=new T.Group();
podlaha(B,0x8aa8a0,-6,12);podlaha(B,0xc89a6a,6,12);stena(B,0x2f7f95,-1.8,-6,12);stena(B,0xc8804a,-1.8,6,12);kus(B,kv(.08,8,.2,.02),sv(0xfff1c4),0,4,-1.65);
napis(B,'AMBULANCIA',-.98,3.0,-1.66,1.3,{v:80,f:'#fff',bg:'#1c4f7a',pomer:5});napis(B,'LEKÁREŇ',.98,3.0,-1.66,1.3,{v:80,f:'#fff',bg:'#14785a',pomer:5});
okno(B,-1.45,1.9,-1.65,0,.72);for(const y of[1.45,2.0,2.55]){kus(B,kv(1.3,.06,.3,.02),mat(0xd9a867),1.2,y,-1.55);for(let i=0;i<5;i++)kus(B,kv(.18,.26+.12*R(i+y*9),.2,.02),mat([0x3aa7e8,0xf4f1ea,0xffc23d,0x35c98e,0xf2645a][(i+Math.round(y*3))%5]),.72+i*.24,y+.19,-1.55)}
kus(B,kv(1.25,.98,.6,.06),mat(0xf7faf6,{roughness:.4}),1.35,.49,.25);kus(B,kv(1.35,.08,.72,.03),mat(0x9c5f36),1.35,1.02,.25);kriz(B,1.35,.55,.58,.22);
kus(B,kv(.8,.07,.55,.02),mat(0xf7faf6),-1.45,.98,-.55);kus(B,va(.04,.04,.95,10),mat(0x8d97a5),-1.45,.48,-.55);
lB.g.position.set(-1.14,0,-.15);lB.g.scale.setScalar(1.16);lB.g.rotation.y=.5;pB.g.position.set(-.02,0,.5);pB.g.scale.setScalar(1.12);fB.g.position.set(1.14,0,-.3);fB.g.scale.setScalar(1.2);fB.g.rotation.y=-.45;B.add(lB.g,pB.g,fB.g,list);
kus(list,kv(.44,.56,.014,.004),mat(0xfffdf4,{roughness:.6,emissive:0x333322}));plocha(list,.42,.54,420,540,q=>{q.fillStyle='#fffdf4';q.fillRect(0,0,420,540);q.fillStyle='#17a377';q.fillRect(0,0,420,130);q.fillStyle='#fff';q.font='700 84px SG';q.textAlign='center';q.fillText('PREDPIS',210,94);q.fillStyle='#8b98a6';for(let i=0;i<5;i++)q.fillRect(44,190+i*58,[330,260,300,200,150][i],18);q.strokeStyle='#2f4fa0';q.lineWidth=8;q.beginPath();q.moveTo(220,490);q.bezierCurveTo(260,440,280,520,310,475);q.lineTo(390,460);q.stroke()},0,0,.012,{svieti:true});
// C: laboratórium lekárne
const C=izba({bg:['#0a2a30','#1d6a68','#b8e8d0'],si:2.1,am:.36,hi:.6,R0:5,sl:[-5,7,7],kon:0x9fb8ff}),kC=kam(),fC=farm(),mzC=maziar(.92),tg=teglik(''),kp=flasa(''),miska=new T.Group(),lyz=new T.Group(),prasok=[],kopa=[],prud=[],ruc=new T.Group(),bub=[];
podlaha(C,0x6a9a90);stena(C,0x1f6a68,-1.7);
for(let i=-6;i<7;i++)for(let j=2;j<9;j++)kus(C,kv(.46,.46,.02,.01),mat((i+j)%2?0x2a807a:0x23706c),i*.5,.3+j*.5,-1.58);
for(const s of[-1,1]){kus(C,kv(1.1,.07,.36,.02),mat(0xd9a867),s*1.2,2.75,-1.4);for(let i=0;i<4;i++){const c=[0x3df5b0,0xffc23d,0xff7a9a,0x6fb8ff][(i+(s>0?2:0))%4],x=s*1.2-.38+i*.25;kus(C,va(.085,.085,.24,18),mat(c,{roughness:.2}),x,2.91,-1.4);kus(C,va(.1,.1,.3,18),sklo(.25),x,2.94,-1.4).castShadow=false;kus(C,va(.06,.06,.06,14),mat(0x6b4630),x,3.12,-1.4)}}
kus(C,kv(3.7,.12,1.15,.04),mat(0xf4f6f2,{roughness:.3}),0,1.0,.45);kus(C,kv(3.55,.94,.95,.05),mat(0x9c6f42),0,.47,.45);for(const x of[-1.2,0,1.2]){kus(C,kv(1.05,.62,.03,.01),mat(0xb8854f),x,.5,.94);kus(C,gu(.04,10),lesk(0xe8c25a),x,.68,.97)}
fC.g.position.set(0,0,-.5);fC.g.scale.setScalar(1.36);C.add(fC.g);
// váhy
kus(C,kv(.62,.14,.5,.05),lesk(0x27324a),-1.1,1.13,.62);kus(C,va(.05,.05,.14,12),lesk(0xc9d2dc),-1.1,1.26,.62);kus(C,va(.3,.24,.05,32),lesk(0xd9e0e8),-1.1,1.35,.62);kus(C,kv(.3,.08,.01,.004),sv(0x8fffd8),-1.1,1.13,.875);
for(let i=0;i<26;i++){const a=i*2.4,q=.17*Math.sqrt(R(i+2));kopa.push(kus(C,gu(.05,8),mat(0xfff6df,{roughness:.9}),-1.1+Math.cos(a)*q,1.4+.1*(1-q/.17)*R(i),.62+Math.sin(a)*q))}
kus(lyz,kv(.16,.05,.11,.025),lesk(0xc9d2dc),0,0,0);kus(lyz,va(.018,.018,.42,8),lesk(0xc9d2dc),.27,.03,0,0,0,PI/2-.15);kus(lyz,gu(.045,8),mat(0xfff6df),0,.04,0,0,0,0,[1.4,.7,1]);C.add(lyz);for(let i=0;i<9;i++)prasok.push(kus(C,gu(.024,6),mat(0xfff6df),0,0,0));
mzC.g.position.set(0,1.06,.62);C.add(mzC.g);
tg.position.set(1.02,1.06,.68);C.add(tg);kp.position.set(1.56,1.06,.25);kp.scale.setScalar(.62);C.add(kp);
kus(ruc,va(.11,.09,.26,24),mat(0xf6f1e6,{roughness:.35}),0,0,0);kus(ruc,va(.095,.095,.02,24),mat(0xfff1c4),0,.13,0);kus(ruc,new T.TorusGeometry(.075,.022,8,20,PI),mat(0xf6f1e6),.11,0,0,0,0,-PI/2);C.add(ruc);for(let i=0;i<8;i++)prud.push(kus(C,gu(.035,8),mat(0xfff1c4,{roughness:.4}),0,0,0));
for(let i=0;i<10;i++)bub.push(svit(C,0xfff1c4,0,0,0,.14,.9));
// D: masť, kvapky, roztok
const D=izba({bg:['#241040','#5a3a80','#e09ab0'],si:2.3,am:.32,hi:.6,R0:5,sl:[-5,7,7],kon:0x6fffd0}),kD=kam(),trio=[],lesky=[];
podlaha(D,0x6a4a80);stena(D,0x3c2260,-1.8);
[[-1.05,'MASŤ',0x7a5ac8,()=>{const g=teglik('MASŤ');g.userData.napln(.9);g.scale.setScalar(1.02);return g}],[0,'KVAPKY',0x2f7fd6,()=>{const g=kvapkadlo('KVAPKY');g.scale.setScalar(1.05);return g}],[1.05,'ROZTOK',0x17a377,()=>{const g=flasa('ROZTOK');return g}]].forEach(([x,s,c,f],i)=>{const h=[1.0,1.3,.85][i],p=new T.Group();kus(p,va(.46,.52,h,40),mat(c,{roughness:.5}),0,h/2,0);kus(p,va(.5,.5,.09,40),lesk(0xf7faf6),0,h+.04,0);kus(p,new T.TorusGeometry(.52,.025,8,48),sv(0x3df5b0),0,.05,0,PI/2);
 const o=f();o.position.y=h+.09;p.add(o);p.position.set(x,0,i===1?-.1:.2);D.add(p);trio.push({p,o,h})});
for(const x of[-1.6,1.6]){kus(D,va(.035,.035,3.2,10),mat(0x2a1a3a),x,1.6,-1.5);kus(D,gu(.17),sv(0xffd9a0),x,3.25,-1.5);svit(D,0xffc070,x,3.25,-1.3,1.7,.45)}
for(let i=0;i<18;i++)lesky.push(svit(D,[0xff9fd0,0xffd23e,0x8fffd8][i%3],0,0,-1.2,.13,.8));
// E: tri lekárne, liek vydá len tá, kde ho pripravili
const E=svet({sl:[-6,8,8],si:2.3,n:['#101a4a','#4a3a7a','#d88a80'],hm:0x8a6a80}),kE=kam(),domy=[],znak=[],fE=farm(),zE=clovek(pacient),dar=teglik('MASŤ'),kruhy=[];
chodnik(E,.5,4.6);trava(E,300,-7,7,-8,-4);strom(E,-3.3,-3,1.1,1);strom(E,3.3,-3.2,1.2,2);kus(E,kv(4.4,.62,1.5,.08),mat(0x8d7f74,{roughness:.9}),0,.31,-1.7);kus(E,kv(4.5,.09,1.6,.03),mat(0xd9cbb8),0,.65,-1.7);
[-1.2,0,1.2].forEach((x,i)=>{const g=lekarnicka(i===1,[0x8f8a80,0xfff0d0,0x8a857c][i]);if(i!==1)g.remove(g.children.at(-1));g.scale.setScalar(.66);g.position.set(x,.68,-1.55);E.add(g);domy.push(g);
 const b=new T.Group(),ok=i===1;plocha(b,.56,.56,200,200,q=>{q.fillStyle=ok?'#17a377':'#c8102e';q.beginPath();q.arc(100,100,94,0,7);q.fill();q.strokeStyle='#fff';q.lineWidth=24;q.lineCap=q.lineJoin='round';q.beginPath();if(ok){q.moveTo(52,104);q.lineTo(86,138);q.lineTo(150,70)}else{q.moveTo(62,62);q.lineTo(138,138);q.moveTo(138,62);q.lineTo(62,138)}q.stroke()},0,0,0,{svieti:true});b.position.set(x,2.95,-1.2);E.add(b);znak.push(b)});
for(let i=0;i<2;i++)kruhy.push(kus(E,new T.TorusGeometry(.7,.03,8,60),sv(0x3df5b0),0,.72,-1.45,PI/2));
fE.g.position.set(-.55,.06,1.4);fE.g.scale.setScalar(.76);fE.g.rotation.y=.8;zE.g.position.set(.55,.06,1.4);zE.g.scale.setScalar(.76);zE.g.rotation.y=-.8;dar.scale.setScalar(.55);dar.userData.napln(.9);{const v=viecko();v.position.y=.53;dar.add(v)}E.add(fE.g,zE.g,dar);
// F: presýpacie hodiny a kalendár
const F=lekaren(),kF=kam(),fF=lekarka({ko:0xe8ad84,vl:0x1f140e}),zF=clovek(pacient),hod=presypky(),kal=new T.Group(),ot=new T.Group(),kr=new T.Group();
kus(F,va(.035,.035,1.5,10),lesk(0x8d97a5),.12,1.85,-.35);kus(F,va(.2,.22,.05,24),lesk(0x222a38),.12,1.14,-.35);
kus(kal,kv(1.02,.92,.08,.03),mat(0xfffdf6));plocha(kal,.96,.86,640,574,q=>{q.fillStyle='#fffdf6';q.fillRect(0,0,640,574);q.fillStyle='#c8102e';q.fillRect(0,0,640,130);q.fillStyle='#fff';q.font='700 86px SG';q.textAlign='center';q.fillText('KALENDÁR',320,96);for(let j=0;j<4;j++)for(let i=0;i<5;i++){q.fillStyle='#d8e6e0';q.beginPath();q.roundRect(34+i*118,160+j*100,100,84,14);q.fill()}},0,0,.045,{svieti:true});
for(const x of[-.3,.3])kus(kal,new T.TorusGeometry(.05,.014,8,20),lesk(0xc9d2dc),x,.47,.02);
kus(kr,new T.TorusGeometry(.11,.022,8,36),sv(0xd8152f),0,0,0);napis(kr,'?',0,0,.01,.14,{v:300,f:'#d8152f',pomer:1.2});kr.position.set(.0,0,.06);kal.add(kr);kal.position.set(.14,2.72,-.3);F.add(kal);
hod.g.scale.setScalar(.5);hod.g.position.set(-.06,1.12,.22);F.add(hod.g);
fF.g.position.set(1.06,0,-.7);fF.g.scale.setScalar(1.3);fF.g.rotation.y=-.35;zF.g.position.set(-.98,0,.92);zF.g.scale.setScalar(1.2);zF.g.rotation.y=.6;F.add(fF.g,zF.g,ot);
plocha(ot,.5,.62,240,300,q=>{q.font='700 290px SG';q.textAlign='center';q.textBaseline='middle';q.lineWidth=24;q.strokeStyle='#0b2420';q.strokeText('?',120,165);q.fillStyle='#ffd23e';q.fillText('?',120,165)},0,0,0,{svieti:true});
// G: Dopi pri obrazovke s doplatkom
const G=izba({bg:['#0c1440','#2a3a8a','#9a7ac0'],si:2.4,am:.36,hi:.6,R0:6,sl:[-6,7,8],kon:0x6fffd0}),kG=kam(),dG=kapsula(),obr=new T.Group(),stl=[],hv=[],tel=new T.Group();
podlaha(G,0x3a4a80);stena(G,0x1a2460,-2);for(let i=-6;i<7;i++)kus(G,kv(.03,7,.02,.008),mat(0x24307a),i*.55,3.5,-1.89);
kus(obr,kv(2.1,1.72,.14,.09),lesk(0x1c2230));plocha(obr,1.94,1.56,776,624,q=>{q.fillStyle='#eafff5';q.fillRect(0,0,776,624);q.fillStyle='#17a377';q.fillRect(0,0,776,130);q.fillStyle='#fff';q.font='700 72px SG';q.textAlign='center';q.fillText('Doplatok za liek',388,92);for(let i=0;i<3;i++){const y=165+i*150;q.fillStyle='#fff';q.fillRect(30,y,716,126);q.fillStyle=['#3aa7e8','#f2645a','#7a6be0'][i];q.beginPath();q.arc(100,y+63,38,0,7);q.fill();q.fillStyle='#9fb4ac';q.fillRect(172,y+34,300,22);q.fillRect(172,y+78,200,18);q.fillStyle='#0b3a2c';q.font='700 68px SG';q.textAlign='right';q.fillText('… €',720,y+88)}},0,0,.076,{svieti:true});
obr.position.set(-.45,1.98,-1.2);obr.scale.setScalar(.88);kus(G,va(.07,.07,1.5,12),mat(0x8d97a5),-.3,.75,-1.3);kus(G,va(.5,.55,.08,32),mat(0x8d97a5),-.3,.04,-1.3);G.add(obr);
for(const[x,z,n]of[[-1.35,-.1,7],[-.95,.45,4],[1.42,-.3,9]])for(let i=0;i<n;i++){const m=minca([50,20,2][(i+n)%3]);m.scale.setScalar(.72);m.position.set(x+.02*Math.sin(i*2),.04+i*.05,z);m.rotation.y=i;G.add(m);stl.push({m,i,y:.04+i*.05,x})}
dG.g.position.set(.55,.06,.6);dG.g.scale.setScalar(1.05);G.add(dG.g,tel);const mm=minca(2);mm.scale.setScalar(.8);tel.add(mm);mm.rotation.x=PI/2;
for(let i=0;i<10;i++)hv.push(svit(G,[0x3df5b0,0xffd23e][i%2],0,0,.3,.16,.8));
film('doplatky',[
{kres:(t,d)=>{const p=os(t,2.3,3.6);krab.forEach((k,i)=>{const x=-2.6+((i*.62+t*.7)%5.4);k.position.set(x,1.07,.2);k.visible=x<2.6});kolesa.forEach(g=>g.rotation.z=t*1.4*g.userData);
 lisy.position.y=1.75-.14*Math.max(0,Math.sin(t*5.5));
 fA.z(1,t,0);fA.h.rotation.set(.16,.2*os(t,3.4,3.9)*Math.sin(t*1.8),.04*Math.sin(t*2.4));
 const a=t*6.5;mzA.t.position.set(.12*Math.cos(a),.2,.12*Math.sin(a));mzA.t.rotation.set(.3*Math.sin(a),0,-.3*Math.cos(a));mzA.g.updateMatrixWorld(true);
 siahni(fA,1,mzA.t.localToWorld(V3(0,.56,0)),[1,-.4,.2]);siahni(fA,0,V3(5.82,1.36,.42),[-1,-.6,0]);
 para.forEach((e,i)=>{const u=(t*.55+R(i))%1;e.position.set(6.2+.3*Math.sin(i*2.4+u*3),1.55+1.2*u,.4);e.material.opacity=.85*Math.sin(PI*u)*os(t,2.6,3.4)});
 const x=6*p;pohlad(kA,[x+mix(-.3,.3,t/d),2.7,mix(11.2,10.6,t/d)],[x,1.75,0],-150);return[A,kA]},text:t=>titul(t+1,['Liek, ktorý','namieša lekárnik'],440,100)},
{veta:1,kres:(t,d)=>{const a=os(t,.55,1.15),b=os(t,1.75,2.5);lB.z(1,t,0);pB.z(t>1.2?.7:.2,t,1);fB.z(b>.8?1:.3,t,2);
 lB.h.rotation.set(.1+.1*(1-os(t,.3,.6)),.05,.03*Math.sin(t*2));pB.h.rotation.set(.06,-.45*os(t,.3,.8)*(1-b)+.45*b,.04*Math.sin(t*2.4));fB.h.rotation.set(.08+.08*Math.sin(t*6)*os(t,2.6,2.9),-.15,.03*Math.sin(t*1.8));
 poza(lB,[0,.1],[0,.1]);poza(pB,[0,.1],[0,.1]);poza(fB,[0,.1],[0,.1]);
 const P=V3(-.62,1.18,.6).lerp(V3(.02,1.14,1.05),a).lerp(V3(.66,1.32,.55),b);P.y+=.14*Math.sin(PI*a)+.18*Math.sin(PI*b);list.position.copy(P);list.rotation.set(-.05,mix(.2,-.2,b),.06*Math.sin(t*5)*(1-b));
 const dr=(p,i,k,pol)=>siahni(p,i,V3((i?1:-1)*.36+p.g.position.x,.86,p.g.position.z+.22).lerp(P.clone().add(V3((i?-1:1)*.2,-.12,-.03)),k),pol);
 dr(lB,1,1-os(t,1.0,1.4),[.3,-1,-.2]);dr(pB,0,os(t,.55,1.05)*(1-os(t,1.9,2.4)),[-1,-.7,0]);dr(pB,1,os(t,1.3,1.7)*(1-os(t,2.3,2.7)),[1,-.7,0]);dr(fB,0,os(t,1.9,2.5),[-.3,-1,-.2]);
 siahni(lB,0,V3(-1.55,1.05,-.2),[-1,-.4,-.4]);siahni(fB,1,V3(1.55,1.12,.2),[1,-.5,-.3]);
 const u=t/d;zaber(kB,u,[-.6,11.2],[.5,10.6],2.6,[0,1.75,0],-140);return[B,kB]},text:t=>{titul(t,['Najprv','predpis'],440,112);zdroj(Z)}},
{veta:2,kres:(t,d)=>{const w=1-os(t,1.25,1.55),m=os(t,1.25,1.55)*(1-os(t,2.8,3.1)),n=os(t,2.8,3.1);
 kopa.forEach((e,i)=>e.visible=i<26*clamp((t+.15)/1.1));
 const fi=(t*1.6)%1,L=V3(-.82,1.66+.04*Math.sin(t*9),.66).lerp(V3(-.5,1.45,.35),os(t,1.2,1.5));lyz.position.copy(L);lyz.rotation.set(0,0,.25*Math.sin(t*9)*w);
 prasok.forEach((e,i)=>{const u=(i/9+t*1.8)%1;e.visible=t<1.15;e.position.set(L.x-.1-.14*u+.03*Math.sin(i*3),L.y-.02-.2*u,.64+.03*Math.cos(i*2))});
 const a=t*9;mzC.t.position.set(.12*Math.cos(a)*m,.2,.12*Math.sin(a)*m);mzC.t.rotation.set(.3*Math.sin(a)*m,0,-.3*Math.cos(a)*m-.25*(1-m));mzC.t.visible=true;
 const nap=os(t,3.2,4.3);tg.userData.napln(.85*nap);
 const RC=V3(.45,1.45,.55).lerp(V3(.82,1.82,.68),os(t,2.95,3.25));ruc.position.copy(RC);ruc.rotation.z=-1.05*os(t,3.1,3.35)*(1-os(t,4.25,4.5));ruc.visible=n>0;
 prud.forEach((e,i)=>{const u=(i/8+t*2.4)%1;e.visible=t>3.25&&t<4.3;e.position.set(mix(.9,1.02,u),mix(1.82,1.2+.3*nap,u*u),.68)});
 bub.forEach((e,i)=>{const u=(t-4.2)/.6;e.visible=u>0&&u<1;const a=i*2*PI/10;e.position.set(1.02+Math.cos(a)*(.3+.35*u),1.35+Math.sin(a)*(.3+.3*u),.9);e.material.opacity=1-u});
 fC.z(t>4.2?1:.4,t,0);const x=-.28*w+.28*n;fC.g.position.x=x*.6;fC.h.rotation.set(.2,x*1.1+.03*Math.sin(t*2),.03*Math.sin(t*1.7));
 mzC.g.updateMatrixWorld(true);const th=mzC.t.localToWorld(V3(0,.54,0));
 poza(fC,[0,.1],[0,.1]);
 if(t<1.4){siahni(fC,0,L.clone().add(V3(.34,.07,0)),[-1,-.4,.3]);siahni(fC,1,V3(.25,1.3,.3),[1,-.5,0])}else if(t<2.95){siahni(fC,1,th,[1,-.3,.3]);siahni(fC,0,V3(-.36,1.33,.55),[-1,-.5,0])}else{siahni(fC,0,RC.clone().add(V3(-.08,-.02,-.08)),[-1,-.8,.3]);siahni(fC,1,V3(1.0,1.2,.35),[1,-.3,-.3])}
 const u=t/d;pohlad(kC,[mix(-.75,.7,os(t,0,d)),3.0,mix(10.4,10.6,u)],[mix(-.12,.14,os(t,.9,3.4)),1.75,0],-140);return[C,kC]},text:t=>{titul(t,['Odváži, zmieša,','naplní'],440,104);zdroj(Z)}},
{veta:3,kres:(t,d)=>{trio.forEach(({p,o},i)=>{const k=pruz(t,.05+i*.35,.45),n=Math.max(0,1-Math.abs(t-(1.1+i*.65))/.35);o.visible=t>.05+i*.35||i===0;o.scale.setScalar(Math.max(.001,(i===0?1:k)*(1+.14*n))*[1.02,1.05,1][i]);o.rotation.y=.45*Math.sin(t*2.2+i*1.7);o.position.y=[1.09,1.39,.94][i]+.1*n});
 lesky.forEach((e,i)=>{const u=(t*.16+R(i))%1;e.position.set(-2.2+4.4*R(i+9),.5+3.2*u,-1.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kD,u,[-.8,10.8],[.7,10.2],3.0,[0,1.7,0],-150);return[D,kD]},text:t=>{titul(t,['Masť, kvapky,','roztok'],440,112);zdroj(Z)}},
{veta:4,kres:(t,d)=>{znak.forEach((b,i)=>{const s=.3+(i===1?0:.45)+i*.05,k=pruz(t,s,.4);b.visible=t>s;b.scale.setScalar(Math.max(.001,k*(i===1?1.15+.07*Math.sin(t*6):.85)));b.position.y=2.93+(i===1?.08:0)+.04*Math.sin(t*3+i)});
 kruhy.forEach((e,i)=>{const u=(t*.7+i*.5)%1;e.scale.setScalar(.55+.6*u);e.visible=t>.3});
 const k=os(t,.8,1.6),P=V3(-.18,.82,1.62).lerp(V3(.14,.82,1.62),k);dar.position.copy(P);dar.position.y-=.16;
 fE.z(1,t,0);zE.z(k>.5?1:.3,t,1);fE.h.rotation.set(.04,-.3,.03*Math.sin(t*2));zE.h.rotation.set(.06+.07*Math.sin(t*7)*os(t,1.7,2),.3,.04*Math.sin(t*2.3));
 siahni(fE,1,P.clone().add(V3(-.2,-.04,0)),[.3,-1,.3]);siahni(fE,0,V3(-.85,.65,1.5),[-1,-.5,0]);siahni(zE,0,V3(.48,.7,1.7).lerp(P.clone().add(V3(.2,-.04,.03)),k),[-.3,-1,.3]);siahni(zE,1,V3(.85,.65,1.5),[1,-.5,0]);
 const u=t/d;zaber(kE,u,[.6,11.4],[-.4,10.6],2.9,[0,1.6,0],-160);return[E,kE]},text:t=>{titul(t,['Vydá ho len','tá istá lekáreň'],440,100);zdroj(Z)}},
{veta:5,kres:(t,d)=>{hod.sy(clamp(.12+t/d*.8));hod.g.rotation.y=t*.35;const q=pruz(t,1.7,.45);ot.visible=t>1.5;ot.scale.setScalar(Math.max(.001,q*.9));ot.position.set(-1.0,3.08+.06*Math.sin(t*4),.3);ot.rotation.z=.1*Math.sin(t*3);
 const k=pruz(t,2.6,.4);kr.visible=t>2.6;kr.scale.setScalar(Math.max(.001,k*(1+.12*Math.sin(t*7))));kr.position.set(.19,-.14,.06);
 zF.z(t>3.2?1:.2,t,0);fF.z(1,t,1);zF.h.rotation.set(-.08,.15+.1*Math.sin(t*2),.07*os(t,1.5,2));fF.h.rotation.set(.02+.08*Math.sin(t*6)*os(t,3,3.3),.05-.2*os(t,2,2.5),.03*Math.sin(t*2));
 poza(zF,[0,.1],[0,.1]);siahni(zF,1,V3(-.45,1.45+.12*Math.sin(t*5)*os(t,1.6,2)*(1-os(t,3,3.4)),1.05),[1,-1,0]);siahni(zF,0,V3(-1.35,.95,.95),[-1,-.5,0]);
 kal.updateMatrixWorld(true);siahni(fF,0,V3(.56,2.36+.05*Math.sin(t*4),-.3),[-.3,-1,.3]);siahni(fF,1,V3(1.45,1.2,-.3),[1,-.5,-.3]);
 const u=t/d;zaber(kF,u,[-.6,11],[.35,10.4],2.7,[0,1.85,0],-140);return[F,kF]},text:t=>{titul(t,['Kedy bude','hotový?'],440,112);zdroj(Z)}},
{veta:6,kres:(t,d)=>{dG.z(t);dG.g.position.y=.06+.09*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2,3));dG.g.rotation.y=-.15+.14*Math.sin(t*1.7);poza(dG,[.3,2.3+.15*Math.sin(t*5),.2],[.7,.7,.6]);
 const h=ruk(dG,1);tel.position.set(h.x+.04,h.y+.24,h.z+.08);tel.rotation.set(0,.5*Math.sin(t*3),.1*Math.sin(t*2));
 obr.position.y=1.98+.02*Math.sin(t*2);stl.forEach(({m,i,y})=>{const u=os(t,.1+i*.09,.4+i*.09);m.visible=u>0;m.position.y=y+(1-u)*1.2});
 hv.forEach((e,i)=>{const u=(t*.3+R(i))%1;e.position.set(-1.7+3.4*R(i+9),.4+2.6*u,.2);e.material.opacity=.8*Math.sin(PI*u)});
 const u=t/d;zaber(kG,u,[-.6,12],[.5,11.2],2.7,[0,1.75,0],40);return[G,kG]},text:t=>{titul(t,['Koľko','doplatíš?'],440,112);adresa(t-1.1,'doplatky');zdroj('Hlas: umelá inteligencia',os(t,1.3,1.6))}}]);
