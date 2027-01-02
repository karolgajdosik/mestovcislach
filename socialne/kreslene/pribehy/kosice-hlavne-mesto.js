import{T,PI,R,os,mix,pruz,mat,lesk,sv,kus,kv,gu,va,ka,svit,clovek,maskot,poza,kam,pohlad,riadok,titul,cislo,zdroj,adresa,film}from'stavebnica';
import{mapa,stitok,mesto,bod,BA,OBCE}from'../svet-svetielka.js';
import{namestie,tabula,modelKE,modelBB}from'../svet-hlavne-mesto.js';
// ---------- čísla: vzdušná čiara po guli ----------
const STRED={ba:[48.1486,17.1077],ke:[48.7203,21.2581],bb:[48.7363,19.1462]},r=PI/180;
const km=([a,b],[c,d])=>12742*Math.asin(Math.sqrt(Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2));
const delenie=k=>OBCE.map(([lo,la])=>[lo,la,+(km([la,lo],STRED[k])<km([la,lo],STRED.ba))]),pocet=o=>o.filter(x=>x[2]).length;
const ciara=k=>[...Array(60)].map((_,i)=>{const la=47.6+i*2.15/59;let a=16,b=22.6;for(let j=0;j<40;j++){const m=(a+b)/2;km([la,m],STRED.ba)<km([la,m],STRED[k])?a=m:b=m}return[a,la]});
const oKE=delenie('ke'),oBB=delenie('bb');
if(OBCE.length!==2887||pocet(oKE)!==1635||OBCE.length-pocet(oKE)!==1252||pocet(oBB)!==2359)throw new Error('čísla v texte nesedia s dátami');
const cBA='#45dcff',cKE='#ffb02e',cBB='#ff5fb0',KE=0xffa51f,BB=0xff4aa8,Z=['Vzdušná čiara do stredu miest.','ŠÚ SR k 31. 12. 2025, vlastný výpočet'];
const ludia=(s,zoz)=>zoz.map(([o,x,z,ry])=>{const p=clovek(o);p.g.position.set(x,.03,z);p.g.rotation.y=ry;s.add(p.g);return p});
// ---------- 0: námestie ----------
const A=namestie({dx:-1.25}),kA=kam(36),mA=maskot();mA.g.position.set(-.35,.03,2.3);mA.g.scale.setScalar(1.08);A.s.add(mA.g);
const LA=ludia(A.s,[[{tr:0x3fae8a,typ:'dlhe',vl:0x4a2a18,no:0x2f4a7a},-2.05,.2,.5],[{tr:0x3f8fd0,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38},2,.6,-.5],[{tr:0xffc23d,typ:'strapate',vl:0x5a3418,s:.72},1.15,1.5,-.4]]);
// tabuľa s korunou a otáznikom
const TB=new T.Group();{kus(TB,va(.055,.065,2.5,12),mat(0x8b5a34),0,1.25,0);const p=new T.Group();p.position.y=2.75;p.scale.setScalar(.84);TB.add(p);kus(p,kv(1.5,1.06,.1,.08),lesk(0xfff3d6),0,0,0);kus(p,kv(1.62,1.18,.06,.08),lesk(0x8b5a34),0,0,-.04);const z=lesk(0xf2a81d);
 kus(p,kv(.66,.14,.08,.03),z,-.2,-.25,.09);const k=new T.Shape([[-.33,0],[-.42,.46],[-.17,.22],[0,.56],[.17,.22],[.42,.46],[.33,0]].map(a=>new T.Vector2(...a)));kus(p,new T.ExtrudeGeometry(k,{depth:.08,bevelEnabled:false}),z,-.2,-.17,.05);for(const[x,y]of[[-.62,.31],[-.2,.42],[.22,.31]])kus(p,gu(.065,12),lesk(0xe8364a),x,y,.1);for(const x of[-.38,-.2,-.02])kus(p,gu(.035,8),lesk(x===-.2?0xe8364a:0x2f8fd0),x,-.25,.14);
 const o=new T.CatmullRomCurve3([[-.14,.14],[-.08,.27],[.06,.29],[.15,.18],[.1,.05],[0,-.04],[0,-.13]].map(([x,y])=>new T.Vector3(x,y,0)));kus(p,new T.TubeGeometry(o,30,.05,10),lesk(0xd8152f),.48,0,.1);kus(p,gu(.065,12),lesk(0xd8152f),.48,-.29,.1)}
TB.position.set(.57,.03,2.15);A.s.add(TB);
// ---------- 1 až 4: mapy ----------
const K=mapa({stred:[STRED.ke[1],STRED.ke[0]],model:modelKE,farba:KE,obce:oKE,ciara:ciara('ke')}),B=mapa({stred:[STRED.bb[1],STRED.bb[0]],model:modelBB,farba:BB,obce:oBB,ciara:ciara('bb')});
K.HB.scale.setScalar(1.2);B.HB.scale.setScalar(1.15);
const kM=kam(38),PKE=bod(STRED.ke[1],STRED.ke[0]),PBB=bod(STRED.bb[1],STRED.bb[0]),PBA=mesto('ba'),hore=(p,y)=>[p[0],p[1]+y,p[2]];
// kamera okolo bodu c: d = vzdialenosť, az = otočenie od juhu k východu, el = výška (v radiánoch)
const okolo=(c,d,az,el,dy)=>pohlad(kM,[c[0]+d*Math.cos(el)*Math.sin(az),c[1]+d*Math.sin(el),c[2]+d*Math.cos(el)*Math.cos(az)],c,dy);
// ---------- 5: rázcestník ----------
const E=namestie({sd:.4}),kE=kam(35),mE=maskot();mE.g.position.set(.05,.03,2.1);mE.g.scale.setScalar(1.12);E.s.add(mE.g);
const LE=ludia(E.s,[[{tr:0xffc23d,typ:'dlhe',vl:0xc79a55,no:0x7a4a6a,sukna:true},-1.5,1.2,.3],[{tr:0x3f8fd0,typ:'sedive',vl:0xc9ccd2,fuzy:true,no:0x4a3f38},1.55,1.2,-.3]]);
const st=new T.Group();kus(st,va(.075,.09,3.5,18),lesk(0xdfe5ee),0,1.75,0);kus(st,gu(.13),lesk(0xf2544a),0,3.55,0);kus(st,va(.3,.36,.16,24),mat(0x8d97a5),0,.1,0);
const TE=[tabula(st,'BRATISLAVA',3.2,0x35d6ff,-1),tabula(st,'B. BYSTRICA',2.6,0xff6ab8,1),tabula(st,'KOŠICE',2,0xffb52e,1)];st.position.set(0,0,-.1);E.s.add(st);
film('mesto',[
{kres:(t,d)=>{const u=t/d,w=Math.sin(t*5.2);A.zije(t);mA.z(t);mA.g.position.y=.03+.07*Math.abs(Math.sin(t*4.4));mA.g.rotation.y=.16+.07*Math.sin(t*2.6);poza(mA,[.2,2.2+.25*w,.2],[.75,.55,.75]);TB.rotation.z=-.05+.035*Math.sin(t*4.4);
 LA.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);i===0?poza(p,[.2,.25],[.3,2.4+.25*Math.sin(t*8),.15]):i===1?poza(p,[.9,.1,1],[.2,.2]):poza(p,[.3,2.3+.3*w,.1],[.3,2.3-.3*w,.1])});pohlad(kA,[mix(-.9,.7,u),mix(2.6,2.85,u),mix(16,14.8,u)],[0,3.2,-3],-90);return[A.s,kA]},text:t=>titul(t+1,['Hlavné mesto','Košice?'],436,102)},
{veta:1,kres:(t,d)=>{const u=os(t,0,d);K.stav(t+3,{bu:os(t,-.5,1.6),ba:0,lBu:os(t,-.2,2.2),vel:.34});okolo([mix(2,1.7,u),0,.2],mix(47,51,u),mix(.8,.62,u),mix(.9,.84,u),-230);return[K.s,kM]},text:t=>{cislo(t+.05,'2,4 mil.',580,210,cKE);riadok('ľudí by to malo bližšie do Košíc',64,660,50,'#fff',500,os(t,.1,.35));stitok(kM,hore(PKE,2.1),'Košice',{f:cKE,v:40,dy:40,dx:-40});stitok(kM,hore(PBA,1.4),'Bratislava',{f:cBA,v:36,dy:40,dx:60});zdroj(Z)}},
{veta:2,kres:(t,d)=>{const u=os(t,0,d);K.stav(t+7,{bu:1,lBu:1,aBu:mix(.5,.15,os(t,0,1.5)),vel:.32,ciara:.45});pohlad(kM,[mix(10.5,7,u),mix(15,21,u),mix(15,20,u)],[mix(3.9,3.3,u),0,mix(.2,.1,u)],-390);return[K.s,kM]},text:t=>{cislo(t+.05,'1 635',580,220,cKE);riadok('obcí z 2 887',64,665,60,'#fff',700);riadok('Každé svetielko je jedna obec.',64,735,40,'#ffe2ae',500,os(t,.2,.5));stitok(kM,hore(PKE,2.1),'Košice',{f:cKE,v:40,dy:30});zdroj(Z)}},
{veta:3,kres:(t,d)=>{const u=os(t,0,d);K.stav(t+12,{bu:1,ba:os(t,-.4,1.5),lBa:os(t,0,2.1),lBu:1,aBu:.07,tBu:.55,ciara:os(t,0,.8),vel:.32});okolo([mix(.3,1,u),0,.2],mix(48,52,u),mix(-.85,-.62,u),mix(.84,.9,u),-165);return[K.s,kM]},text:t=>{cislo(t+.05,'3 mil.',580,220,cBA);riadok('ľudí má bližšie do Bratislavy',64,660,50,'#fff',500,os(t,.1,.35));stitok(kM,hore(PBA,1.4),'Bratislava',{f:cBA,v:40,dy:46,dx:20});stitok(kM,hore(PKE,2.1),'Košice',{f:cKE,v:36,dy:40});zdroj(Z)}},
{veta:4,kres:(t,d)=>{const u=os(t,0,d);B.stav(t+17,{ba:1,bu:os(t,.1,2),lBu:os(t,.3,2.6),aBu:.5,lBa:1,aBa:.12,tBa:.8,ciara:os(t,.2,1),vel:.33});okolo([mix(1.2,.8,u),0,.2],mix(53,48,u),mix(.62,.3,u),mix(.88,.82,u),-230);return[B.s,kM]},text:t=>{cislo(t+.05,'67 zo 100',580,190,cBB);riadok('ľudí by to malo bližšie do Bystrice',64,660,48,'#fff',500,os(t,.1,.35));stitok(kM,hore(PBB,2.4),'Banská Bystrica',{f:cBB,v:38,dy:36,dx:60});stitok(kM,hore(PBA,1.4),'Bratislava',{f:cBA,v:34,dy:40,dx:20});zdroj(Z)}},
{veta:5,kres:(t,d)=>{const u=t/d;E.zije(t);mE.z(t);mE.g.position.y=.03+.08*Math.abs(Math.sin(t*3.8));mE.g.rotation.y=.16*Math.sin(t*1.7);poza(mE,[.2,.35],[.15,2.85+.18*Math.sin(t*8),.1]);
 LE.forEach((p,i)=>{p.z(1,t,i);p.h.rotation.z=.07*Math.sin(t*3+i);i?poza(p,[.2,.2],[.3,2.3+.25*Math.sin(t*7),.15]):poza(p,[.3,2.3+.25*Math.sin(t*7+1),.15],[.2,.2])});TE.forEach((e,i)=>{e.rotation.y=(i?-1:1)*(.08+.06*Math.sin(t*3+i))});pohlad(kE,[mix(1,-.9,u),mix(2.9,2.75,u),mix(17.4,16.4,u)],[0,2.1,-.4],60);return[E.s,kE]},text:t=>{titul(t,['A čo ty?'],452,130);adresa(t-1.2,'mesto',1492);zdroj('Hlas: umelá inteligencia',os(t,1.4,1.7))}}]);
