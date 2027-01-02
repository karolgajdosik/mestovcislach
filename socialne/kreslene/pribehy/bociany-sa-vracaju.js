import{T,W,V,PI,clamp,os,mix,R,pruz,mat,lesk,sv,kus,kv,gu,va,ka,kan,svit,oko,clovek,maskot,poza,svet,dom,strom,smrek,trava,chodnik,lampa,plot,izba,kam,pohlad,napis,riadok,titul,cislo,zdroj,adresa,film,kresli}from'stavebnica';
import{domcek}from'../svet-mesto.js';
const D=await(await fetch('/s/mapa/mapa.json')).json();
const Z='Zdroj: Štátna ochrana prírody SR, sčítanie 2024';
const ZL='#ffd23e',MO='#9fd4ff';
const PERIE=mat(0xffffff,{roughness:.85,envMapIntensity:.5}),LETKY=mat(0x15171d,{roughness:.6}),CERVENA=mat(0xe8452a,{roughness:.4}),PRUT=[0x7a5232,0x9a6a3a,0x5e3f28].map(c=>mat(c,{roughness:1})),BETON=mat(0xbfbab0,{roughness:.95}),KOV=lesk(0x8d9ab0),TMAVE=mat(0x2b2f3a,{roughness:.5});
const palica=(g,a,b,r,m,r2=r)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),e=kus(g,va(r2,r,d.length(),8),m);e.position.copy(A).addScaledVector(d,.5);e.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return e};
// ---------- bocian: pozerá na +x; stojí (nohy v y = 0) alebo letí ----------
const tvarKridla=b=>{const g=new T.ExtrudeGeometry(new T.Shape(b.map(p=>new T.Vector2(...p))),{depth:.035,bevelEnabled:false});g.rotateX(PI/2);g.translate(0,.017,0);return g};
const BIELE=tvarKridla([[.26,0],[.22,.5],[.16,.86],[-.05,.82],[-.08,0]]),CIERNE=tvarKridla([[-.08,0],[-.05,.82],[.16,.86],[.14,1.32],[.06,1.2],[0,1.36],[-.07,1.2],[-.14,1.3],[-.19,1.1],[-.27,1.16],[-.4,.75],[-.36,0]]);
const bocian=(leti=false)=>{const g=new T.Group(),t=new T.Group(),h=new T.Group();g.add(t);t.position.y=leti?0:.78;
 kus(t,gu(.3,32),PERIE,0,0,0,0,0,leti?0:.22,[1.45,.82,.8]);kus(t,new T.ConeGeometry(.14,.34,14),PERIE,-.52,leti?0:-.12,0,0,0,PI/2+(leti?0:.25),[1,1,.6]);
 const kr=[];if(leti)for(const s of[-1,1]){const k=new T.Group();k.position.set(.05,.08,s*.17);const w=new T.Group();w.scale.z=s;const m1=PERIE.clone(),m2=LETKY.clone();m1.side=m2.side=T.DoubleSide;kus(w,BIELE,m1);kus(w,CIERNE,m2);k.add(w);t.add(k);kr.push(k)}
 else for(const s of[-1,1]){kus(t,gu(.25,24),PERIE,-.02,.04,s*.18,0,0,.24,[1.35,.68,.32]);kus(t,gu(.2,20),LETKY,-.27,-.07,s*.17,0,0,.34,[1.65,.48,.36]);for(let i=0;i<3;i++)kus(t,ka(.022,.34),LETKY,-.54,-.14-i*.045,s*(.14-i*.035),0,0,PI/2+.28+i*.08)}
 const body=leti?[[.3,.02,0],[.58,.06,0],[.82,.12,0],[.98,.14,0]]:[[.28,.1,0],[.42,.28,0],[.38,.48,0],[.46,.66,0]];
 const kr_=new T.CatmullRomCurve3(body.map(p=>new T.Vector3(...p)));kus(t,new T.TubeGeometry(kr_,30,.072,14),PERIE);kus(t,gu(.12),PERIE,...body[0]);
 h.position.set(...body[3]);t.add(h);kus(h,gu(.115,24),PERIE,0,0,0,0,0,0,[1.15,.95,.95]);for(const s of[-1,1]){kus(h,gu(.028,10),LETKY,.065,.025,s*.096);kus(h,gu(.008,6),sv(0xffffff),.075,.036,s*.12)}
 const z1=new T.Group(),z2=new T.Group();for(const[z,y,r]of[[z1,-.005,.045],[z2,-.04,.028]]){z.position.set(.1,y,0);const e=kus(z,new T.ConeGeometry(r,.48,12),CERVENA,.22,0,0,0,0,-PI/2);e.scale.z=.8;z.rotation.z=leti?-.05:-.22;h.add(z)}
 if(leti){for(const s of[-1,1]){palica(t,[-.2,-.14,s*.08],[-1,-.2,s*.07],.022,CERVENA);palica(t,[-1,-.2,s*.07],[-1.14,-.23,s*.07],.014,CERVENA)}}
 else for(const s of[-1,1]){palica(g,[-.04,.62,s*.12],[-.09,.32,s*.12],.03,CERVENA);kus(g,gu(.038,8),CERVENA,-.09,.32,s*.12);palica(g,[-.09,.32,s*.12],[-.02,.02,s*.12],.027,CERVENA);for(const a of[-.6,0,.6])palica(g,[-.02,.02,s*.12],[-.02+.16*Math.cos(a),.01,s*.12+.16*Math.sin(a)],.018,CERVENA)}
 return{g,t,h,kr,z1,z2,mavaj(x,a=.55){kr.forEach((k,i)=>k.rotation.x=(i?-1:1)*(.12+a*Math.sin(x)))},
  klepe(x){const q=Math.max(0,Math.sin(x*22));z1.rotation.z=-.22+.07*q;z2.rotation.z=-.22-.22*q}}};
/** Hniezdo z prútia, spodok v y = 0, sedí sa v y ≈ .2. */
const hniezdo=(s,x,y,z,r=.62)=>{const g=new T.Group();kus(g,va(r*.92,r*.62,.22,28),PRUT[2],0,.11,0);kus(g,va(r*.72,r*.72,.03,24),mat(0xc9a86a,{roughness:1}),0,.23,0);
 for(let i=0;i<150;i++){const a=i*2.4,q=r*(.72+.34*R(i)),e=kus(g,va(.014,.018,r*(.55+.45*R(i+9)),5),PRUT[i%3],Math.cos(a)*q,.07+.24*R(i+5),Math.sin(a)*q);e.rotation.set((R(i+2)-.5)*.3,-a-PI/2+(R(i+3)-.5)*.5,PI/2+(R(i+4)-.5)*.35,'YXZ')}
 g.position.set(x,y,z);s.add(g);return g};
const den=(o={})=>svet({sl:[-6,10,9],R0:10,n:['#2450a8','#78b4ee','#ffe2b0'],hm:0xbcd0dc,si:2.5,...o});
const kvety=(s,n,x0,x1,z0,z1,m=1)=>{for(let i=0;i<n;i++){const x=mix(x0,x1,R(i+x0*7+z0)),z=mix(z0,z1,R(i+55+z0*3));kus(s,gu(.05*m,8),mat([0xffd23e,0xffffff,0xff7aa8][i%3]),x,.15*m,z).castShadow=false;kus(s,va(.008,.008,.15*m,5),mat(0x3f8f4e),x,.075*m,z).castShadow=false}};
const kvitne=(s,x,z,v,i,c=0xffffff)=>{strom(s,x,z,v,i);for(let j=0;j<70;j++){const a=j*2.4,u=Math.acos(1-1.6*(j+.5)/70),r=1.12;kus(s,gu(.065,8),mat(j%3?c:0xffb0c8,{roughness:.8}),x+v*r*Math.sin(u)*Math.cos(a),v*(2.25+r*.8*Math.cos(u)),z+v*r*Math.sin(u)*Math.sin(a)).castShadow=false}};
/** Betónový stĺp; vrch vo výške h. */
const stlp=(s,x,z,h)=>{const g=new T.Group();kus(g,va(.11,.17,h,14),BETON,0,h/2,0);kus(g,va(.24,.28,.14,16),mat(0x8d877d),0,.07,0);g.position.set(x,0,z);s.add(g);return g};
/** Stĺp s drôtmi a podložkou nad nimi; y = výška podložky. */
const stlpPodlozka=(s,x,z,y,r=.62,droty=14)=>{const g=stlp(s,x,z,y-.55),a=y-.95;g.rotation.y=.95;kus(g,kv(1.9,.11,.11,.02),TMAVE,0,a,.14);for(const q of[-.82,-.42,.42,.82]){kus(g,va(.045,.06,.16,12),lesk(0x2f8a78),q,a+.13,.14);kus(g,va(.02,.02,.06,8),TMAVE,q,a+.23,.14);const d=kus(g,va(.013,.013,droty,6),TMAVE,q,a+.23,.14,PI/2);d.castShadow=false}
 for(const q of[-1,1]){palica(g,[q*.1,y-.62,0],[q*r*.78,y-.04,0],.028,KOV);palica(g,[0,y-.62,q*.1],[0,y-.04,q*r*.7],.028,KOV)}kus(g,va(.13,.13,.14,14),KOV,0,y-.6,0);kus(g,new T.TorusGeometry(r*.86,.035,8,36),KOV,0,y-.02,0,PI/2);for(let i=-3;i<=3;i++){const w=2*Math.sqrt(Math.max(.01,1-(i/3.5)**2))*r*.86;kus(g,kv(w,.03,.035,.01),KOV,0,y-.02,i*r*.86/3.5);kus(g,kv(.035,.03,w,.01),KOV,i*r*.86/3.5,y-.025,0)}
 hniezdo(g,0,y,0,r);return g};
const osoba=(s,i,o={})=>{const[tr,typ,vl]=[[0x3fae8a,'dlhe',0x7a3a1c],[0xffa62b,'kratke',0x2a1c14],[0x3f7fd0,'sedive',0xc9ccd2]][i%3],p=clovek({tr,typ,vl,no:[0x2f4a7a,0x3a3440,0x2b3550][i%3],...o});s.add(p.g);return p};
// ---------- 0: dedina, hniezdo na stĺpe ----------
const z0=(()=>{const s=den();dom(s,-3,-6,.3,0xf4cf7a,0xb8442f,.65);dom(s,3.4,-6.6,-.3,0xc7d6e8,0x8a3b2d,.65);domcek(s,.2,-8.5,0xf4d9a8,0xa65a42,0,1.6);plot(s,-6,6,-1.7,0x9a6a44);chodnik(s,.9,1.8,30);trava(s,1600,-7,7,-6,-.1);kvety(s,90,-5,5,-1.5,-.2);kvety(s,50,-4,4,2,3.6);kvitne(s,-3.9,-3,.85,1);strom(s,4.4,-3.2,.9,2);
 const st=stlp(s,1.05,0,2.55);kus(st,va(.5,.5,.08,20),TMAVE,0,2.56,0);hniezdo(s,1.05,2.58,0,.66);const b=bocian(true);s.add(b.g);const b2=bocian(false);b2.g.visible=false;b2.g.scale.setScalar(.95);s.add(b2.g);
 const p=osoba(s,1,{typ:'kratke'});p.g.position.set(-1.2,.08,1);p.g.scale.setScalar(1.2);return{s,b,p}})(),k0=kam(35);
// ---------- 1: jarná krajina ----------
const z1=(()=>{const s=den({sl:[-6,9,8],R0:11,n:['#2a62c0','#86c0f4','#ffe8c4']});
 for(const[x,z,v,c]of[[-4.5,-9,1.1,0x6fae4a],[3.8,-11,1.2,0x86bd52],[0,-16,1.4,0x5f9a58]])kus(s,gu(3.2*v,32),mat(c,{roughness:1}),x,-1.9*v,z,0,0,0,[1.6,.75,.8]).castShadow=false;
 const ves=(x,z,i)=>domcek(s,x,z,[0xf4d9a8,0xdfe6d2,0xe9c7a0][i%3],[0xb8442f,0x8a3b2d,0xa65a42][i%3],(R(i)-.5)*.8,.8);[[-2.6,-4.2],[-1.3,-5],[0,-4],[1.4,-5.2],[2.7,-4.3],[-.6,-6.4],[2,-6.8]].forEach((p,i)=>ves(...p,i));
 kus(s,va(.28,.28,1.9,4),mat(0xfaf4e8),.6,.95,-5.8,0,PI/4);kus(s,new T.ConeGeometry(.34,.9,4),mat(0x8a3b2d),.6,2.35,-5.8,0,PI/4);
 for(const[x,z,v,i]of[[-3.3,-1.5,.65,1],[3.3,-2,.7,2],[-1.9,.8,.42,3],[2.2,1.4,.4,4],[-4.5,-5,.9,5],[4.6,-5.5,.9,6]])kvitne(s,x,z,v,i,i%2?0xffffff:0xffd8e4);
 trava(s,2600,-7,7,-7,5);kvety(s,260,-6,6,-3,5);
 const B=[...Array(5)].map(()=>{const b=bocian(true);b.g.scale.setScalar(.66);s.add(b.g);return b});return{s,B}})(),k1=kam(35);
// ---------- 2: hniezdo zblízka na komíne ----------
const z2=(()=>{const s=den({sl:[-5,8,9],R0:7,n:['#1c4a98','#5aa0e0','#ffd8a0']});
 const m=mat(0xa65a42,{roughness:.95});kus(s,kv(.8,2,.8,.04),m,0,.5,0);for(let j=0;j<14;j++){kus(s,kv(.815,.018,.815,.004),mat(0xd9c4a4),0,-.4+j*.135,0);for(const x of[-.2,.2])kus(s,kv(.018,.13,.005,.002),mat(0xd9c4a4),x+(j%2)*.1,-.335+j*.135,.41)}kus(s,kv(1,.14,1,.03),mat(0xcfc4b4),0,1.52,0);
 const str=new T.Group();s.add(str);for(const q of[-1,1]){const e=kus(str,kv(3.6,.16,3,.03),mat(0xb8442f,{roughness:.8}),q*1.5,-.2,0,0,0,-q*.55);for(let i=0;i<9;i++)kus(e,kv(.05,.04,3.02,.01),mat(0x8a2f20),-1.6+i*.4,.09,0)}
 hniezdo(s,0,1.59,0,.85);const b=bocian(false);b.g.position.set(-.08,1.82,0);b.g.scale.setScalar(1.15);b.g.rotation.y=-.25;s.add(b.g);
 const ml=[0,1].map(i=>{const g=new T.Group();kus(g,gu(.15),mat(0xe8e6de,{roughness:1}),0,0,0);kus(g,gu(.09),PERIE,.04,.17,.03);for(const q of[-.035,.035])kus(g,gu(.015,8),LETKY,.085+q*.3,.2,.1+q*.4);kus(g,new T.ConeGeometry(.026,.13,8),TMAVE,.14,.16,.08,0,-.5,-PI/2);g.position.set(i?.52:.24,1.88,i?.25:.44);s.add(g);return g});
 kvitne(s,-3.6,-5,1,1);kvitne(s,3.6,-6,1.1,2,0xffd8e4);domcek(s,-1.8,-8,0xf4d9a8,0xa65a42,.2,1.5);domcek(s,2,-9,0xc7d6e8,0x8a3b2d,-.2,1.5);return{s,b,ml}})(),k2=kam(35);
// ---------- 3: mapa Slovenska ----------
const z3=(()=>{const s=izba({bg:['#0b1740','#1d3f7a','#2f6f9c'],sl:[-5,10,6],si:2,R0:5,am:.35,hem:[0xcfe2ff,0x5a4a3c],kon:0x7ea6ff,hi:.6});
 const X=lo=>(lo-19.7)*.9,Y=la=>(la-48.67)*1.37;
 const stred=o=>{const p=o.flat();return[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length]};
 // Prešovský a Košický kraj: okresy východne od 20,1° okrem Revúcej (spolu 21, Košice v jednom)
 const VY=D.okresy.map(o=>{const[a,b]=stred(o);return a>20.1&&!(a<20.3&&b<48.7)});if(VY.filter(Boolean).length!==21)throw new Error('okresov na východe je '+VY.filter(Boolean).length);
 const zap=new T.Group(),vych=new T.Group();s.add(zap,vych);const mZ=mat(0x3f8a6a,{roughness:.9}),mV=new T.MeshStandardMaterial({color:0xffb52e,roughness:.8,envMapIntensity:.35}),bok=mat(0x1f4a3c),bokV=mat(0xa86a14);
 D.okresy.forEach((o,i)=>o.forEach(r=>{const g=new T.ExtrudeGeometry(new T.Shape(r.map(([a,b])=>new T.Vector2(X(a),Y(b)))),{depth:.14,bevelEnabled:false});g.rotateX(-PI/2);const G=VY[i]?vych:zap;kus(G,g,[VY[i]?mV:mZ,VY[i]?bokV:bok]);G.add(new T.Line(new T.BufferGeometry().setFromPoints([...r,r[0]].map(([a,b])=>new T.Vector3(X(a),.145,-Y(b)))),new T.LineBasicMaterial({color:VY[i]?0x8a5a10:0x8ac8a8})))}));
 // 100 bodiek: 60 na východe, 40 inde (rozmiestnenie je ukážkové)
 const vnutri=(a,b,r)=>{let v=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[x,y]=r[i],[u,w]=r[j];if((y>b)!==(w>b)&&a<(u-x)*(b-y)/(w-y)+x)v=!v}return v};
 const kde=(a,b)=>{const i=D.okresy.findIndex(o=>o.some(r=>vnutri(a,b,r)));return i<0?-1:VY[i]?1:0};
 const body=(n,strana,sem,min)=>{const o=[];for(let i=0;o.length<n&&i<40000;i++){const a=mix(16.8,22.6,R(i+sem)),b=mix(47.7,49.65,R(i+sem+7777));if(kde(a,b)!==strana)continue;const x=X(a),z=-Y(b);if([[.06,0],[-.06,0],[0,.04],[0,-.04]].some(([p,q])=>kde(a+p,b+q)<0))continue;if(o.some(([u,w])=>Math.hypot(u-x,w-z)<min))continue;o.push([x,z])}if(o.length!==n)throw new Error('bodiek je '+o.length);return o};
 const P=[...body(60,1,11,.092),...body(40,0,5003,.14)];
 const H=P.map(([x,z])=>{const g=new T.Group();g.position.set(x,.15,z);kus(g,va(.042,.03,.035,10),mat(0x4a2a14),0,.018,0).castShadow=false;kus(g,gu(.028,10),sv(0xffffff),0,.052,0).castShadow=false;kus(g,gu(.012,6),sv(0xe0182f),.026,.07,0).castShadow=false;s.add(g);return g});
 const b=bocian(true);b.g.scale.setScalar(.42);s.add(b.g);return{s,H,mV,vych,b,X,Y}})(),k3=kam(35);
// ---------- 4: stĺp s podložkou ----------
const z4=(()=>{const s=den({sl:[-7,9,8],R0:9,n:['#28306e','#b0689a','#ffc890'],hm:0xd8b0a8});stlpPodlozka(s,.15,0,3.35,.68,30);const b=bocian(false);b.g.position.set(.12,3.57,0);b.g.scale.setScalar(.9);b.g.rotation.y=.2;s.add(b.g);
 domcek(s,-2.6,-5,0xf4d9a8,0xb8442f,.3,1.3);domcek(s,2.7,-6,0xc7d6e8,0x8a3b2d,-.3,1.3);domcek(s,.3,-9,0xe9c7a0,0xa65a42,0,1.6);kvitne(s,-3.5,-3,.8,1);strom(s,3.8,-3.5,.9,2);trava(s,1800,-7,7,-6,4);kvety(s,110,-5,5,-2,3.5);return{s,b}})(),k4=kam(35);
// ---------- 5: záver ----------
const z5=(()=>{const s=den({sl:[5,7,9],n:['#1c2a70','#c0628c','#ffb860'],hm:0xe0a080});dom(s,-3.3,-6,.35,0xf4cf7a,0xb8442f,.7);domcek(s,.1,-9,0xf4d9a8,0xa65a42,0,1.7);plot(s,-6,-1.4,-1.5,0x9a6a44);plot(s,1.4,6,-1.5,0x9a6a44);chodnik(s,.9,2.8,30);trava(s,1200,-7,7,-6,-.7);kvety(s,70,-5,5,2.5,4.5);kvitne(s,-4.3,-3,.9,1);strom(s,4.4,-4,1,2);
 stlpPodlozka(s,1.75,-2.2,3.3,.55,12);const b=bocian(false);b.g.position.set(1.72,3.5,-2.2);b.g.scale.setScalar(.75);b.g.rotation.y=PI+.35;s.add(b.g);
 const m=maskot();m.g.position.set(0,.08,1.3);m.g.scale.setScalar(1.3);s.add(m.g);const lu=[osoba(s,0),osoba(s,2,{ok:true})];lu.forEach((p,i)=>{p.g.position.set(i?1.65:-1.65,.08,.7);p.g.rotation.y=i?-.25:.25});return{s,b,m,lu}})(),k5=kam(35);
/** Popis s čiarou k miestu v scéne; text stojí v bode [x, y] obrazu. */
const popis=(k,bod,s,x,y,a)=>{if(a<=0)return;const o=new T.Vector3(...bod).project(k),px=(o.x+1)/2*W,py=(1-o.y)/2*V;kresli(0,0,1,q=>{q.globalAlpha=a;q.font='700 52px SG';const w=q.measureText(s).width+52;q.strokeStyle=ZL;q.lineWidth=5;q.beginPath();q.moveTo(x,y);q.lineTo(px,py);q.stroke();q.fillStyle=ZL;q.beginPath();q.arc(px,py,10,0,7);q.fill();q.fillStyle='#060c1fe8';q.beginPath();q.roundRect(x-w/2,y-44,w,88,34);q.fill();q.stroke();q.fillStyle=ZL;q.textAlign='center';q.textBaseline='middle';q.fillText(s,x,y+3)})};
film('mesto',[
{kres:(t,d)=>{const u=t/d,z=z0,p=z.p,k=os(t,-.2,d-.15);z.b.g.position.set(mix(2.9,1.05,k),mix(4.5,3.5,1-(1-k)**2),mix(-.8,0,k));z.b.g.rotation.set(0,PI+.15,0);z.b.g.scale.setScalar(.82);z.b.t.rotation.z=.25*os(t,d*.55,d);z.b.mavaj(t*9,.6);
  p.z(.9,t,1);p.g.rotation.y=.7;p.h.rotation.x=-.38;const h=os(t,.2,.6);poza(p,[.1,.15],[mix(.1,.3,h),mix(.15,2.25,h)+.2*Math.sin(t*9)*h,.2]);
  pohlad(k0,[mix(-1.2,.6,os(t,-.5,d)),mix(3.9,3.5,u),mix(14.8,13.8,u)],[0,2.25,0],-80);return[z.s,k0]},
 text:t=>{titul(t+1,['Kedy sa vracajú','bociany?'],440,100);zdroj(Z)}},
{veta:1,kres:(t,d)=>{const u=t/d,z=z1;[[0,0,0],[-1.25,.62,-.8],[-1.05,-.62,.5],[-2.35,1.05,-1.4],[-2.25,-.15,-.5]].forEach(([x,y,q],i)=>{const b=z.B[i];b.g.position.set(mix(.2,2.1,u)+x*.9,2+y+.09*Math.sin(t*3+i*2),q);b.g.rotation.set(0,-.18,.03);b.mavaj(t*7.5+i*1.4,.65)});
  pohlad(k1,[mix(-.8,.6,u),mix(4.6,4.2,u),mix(13.6,12.8,u)],[0,2,0],-210);return[z.s,k1]},
 text:t=>{titul(t+.3,['Prvé prilietajú'],430,88);riadok('koniec marca –',64,540,76,ZL,700,os(t,.3,.6));riadok('začiatok apríla',64,630,76,ZL,700,os(t,.5,.8));zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=t/d,z=z2,c=os(t,3.4,3.8)*(1-os(t,5.2,5.6));z.b.h.rotation.z=.12*Math.sin(t*1.7)+.5*c;z.b.h.rotation.y=.35*Math.sin(t*1.1)*(1-c);z.b.klepe(c>.5?t:0);z.b.t.rotation.z=.04*Math.sin(t*2.2);z.ml.forEach((m,i)=>{m.position.y=1.88+.05*Math.max(0,Math.sin(t*6+i*3));m.rotation.y=.4*Math.sin(t*2+i*2)});
  pohlad(k2,[mix(-1.6,1.1,os(t,-.4,d)),mix(3.4,3,u),mix(9.8,8.6,u)],[0,2.25,0],-300);return[z.s,k2]},
 text:t=>{riadok('Sčítanie 2024',64,430,60,'#fff',700,os(t+.1,0,.3));cislo(t-.25,'1 573',600,180,ZL);riadok('obsadených hniezd',64,690,70,'#fff',700,os(t,.4,.7));zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=t/d,z=z3,poradie=i=>(i*37)%100;z.H.forEach((h,i)=>{const k=pruz(t,.2+poradie(i)*.015,.3);h.scale.setScalar(Math.max(.001,k));h.position.y=.15+(i<60?.09*os(t,2,2.6):0)});
  const e=os(t,2,2.6);z.vych.position.y=.09*e;z.mV.emissive.set(0xffa000);z.mV.emissiveIntensity=e*(.16+.09*Math.sin(t*4));
  z.b.g.position.set(mix(-1.7,1.5,os(t,-.6,d+.4)),.5+.06*Math.sin(t*3),-1.75);z.b.g.rotation.y=-.08;z.b.mavaj(t*8,.6);
  pohlad(k3,[mix(-.3,.3,u),mix(11.9,11.3,u),mix(11.2,10.6,u)],[0,0,0],-175);return[z.s,k3]},
 text:t=>{cislo(t-.2,'asi 60 %',540,170,ZL);riadok('hniezd je na východe',64,630,64,'#fff',700,os(t,.4,.7));riadok('Košický a Prešovský kraj',64,706,52,ZL,700,os(t,1.8,2.1));const a=os(t,.9,1.2);riadok('100 bodiek = 100 hniezd',64,1470,48,'#fff',700,a);riadok('poloha bodiek je len ukážka',64,1528,36,'#ffffffd0',500,a);zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=t/d,z=z4;z.b.h.rotation.y=.45*Math.sin(t*1.5);z.b.h.rotation.z=.12*Math.sin(t*2.3);z.b.t.rotation.z=.05*Math.sin(t*2.8);z.b.klepe(t>2.6&&t<3.6?t:0);
  pohlad(k4,[mix(-2,1.6,os(t,-.3,d)),mix(4,3.6,u),mix(13.6,12.8,u)],[0,3.05,0],-245);return[z.s,k4]},
 text:t=>{titul(t+.3,['Hniezdia aj','na stĺpoch'],430,96);popis(k4,[.68,3.33,.25],'podložka',880,1390,os(t,1.3,1.6));riadok('podložka drží hniezdo nad drôtmi',64,660,52,ZL,700,os(t,2.4,2.7));zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d,w=Math.sin(t*2.4),z=z5;z.b.h.rotation.z=.15*Math.sin(t*2);z.b.klepe(t>1&&t<2?t:0);z.m.z(t);z.m.g.position.y=.08+.12*Math.abs(Math.sin(t*3.8))*(1-.6*os(t,2.6,3.6));z.m.g.rotation.y=.16*w;poza(z.m,[.3,.45],[.3,2.85+.2*Math.sin(t*8),.1]);
  z.lu.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i*2);const q=2.3+.25*Math.sin(t*7+i);poza(p,i===1?[.3,q,.1]:[.3,.3],i===0?[.3,q,.1]:[.3,.3])});
  pohlad(k5,[mix(1.4,-1,os(t,-.5,d)),mix(4,3.6,u),mix(16,14.8,u)],[0,2.25,0],0);return[z.s,k5]},
 text:t=>{titul(t,['Pozri si','svoju obec'],440,110);adresa(t-.9,'mesto',1475);zdroj([Z,'Hlas: umelá inteligencia'])}}]);
