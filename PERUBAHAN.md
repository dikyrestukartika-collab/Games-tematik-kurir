# Potongan kode yang diubah (- lama, + baru)

## index.html
```diff
@@ -744 +744 @@
-  erling:()=>SU.tameng(), kai:()=>{ desis(.6,.12,'lowpass',300,2400); SU.katana(); }, kenzo:()=>{ desis(.5,.1,'bandpass',1500,6000); SU.katana(); }};
+  erling:()=>SU.tameng(), kai:()=>{}, kenzo:()=>{ desis(.5,.1,'bandpass',1500,6000); SU.katana(); }};
@@ -2238 +2238 @@
-const J={kai:[5,9,22,'#22d3ee',3.6],kenzo:[5,10,20,'#ff1f2e',3.5],dito:[4.5,8,18,'#ffa51f',3.6],eja:[5,9,22,'#d9ff4a',11],rahma:[6,10,20,'#ff6a8a',11],dori:[5,10,22,'#8fd4ff',11],pigo:[5,8.5,20,'#ff5a3a',3.6],kevin:[5,9,22,'#ff7a1f',11],erling:[6,8,24,'#4aa8ff',3.8]};
+const J={kai:[5,9,24,'#22d3ee',3.6],kenzo:[5,10,20,'#ff1f2e',3.5],dito:[4.5,8,18,'#ffa51f',3.6],eja:[5,9,22,'#d9ff4a',11],rahma:[6,10,20,'#ff6a8a',11],dori:[5,10,22,'#8fd4ff',11],pigo:[5,8.5,20,'#ff5a3a',3.6],kevin:[5,9,22,'#ff7a1f',11],erling:[6,8,24,'#4aa8ff',3.8]};
@@ -2317 +2317,2 @@
-  kai(){ sibuk(.45); tebas('#00e5ff',1.6); const x=P.x,z=P.z,a=P.face; let sudah=false; ulang(6,.06,i=>{ if(!sudah&&kena(x+Math.sin(a)*(i+1)*1.5,z+Math.cos(a)*(i+1)*1.5,1.8,60,{hs:5})) sudah=true; },.06); },
+  kai(){ P.busy=4; P.inv=4.2; P.lock=P.an=0; kaiAksi(P.m,'surut',4);
+    [.6,1.6,2.6,3.4].forEach(t=>nanti(t,()=>{ bidik(30); const a=P.face,[x,z]=depan(3.5); SFX_KAI.tebas(); kaiTebas(P.x,P.z,a); area(x,z,3.4,15,'#00e5ff',{hs:3}); })); },
@@ -2328 +2329 @@
-  kai(){ sibuk(.8); ulang(6,.12,()=>area(P.x,P.z,4,10,'#14b8a6',{hs:2})); },
+  kai(){ sibuk(1.6); kaiAksi(P.m,'putar',1.6); SFX_KAI.pusar(); kaiPusar(P.m,1.6,1); ulang(12,.13,()=>area(P.x,P.z,4,5,'#14b8a6',{hs:1})); },
@@ -2339 +2340,4 @@
-  kai(){ sibuk(1.1); P.inv=1.8; bidik(40); const p=P3(), x=p.x, z=p.z; ulang(5,.14,()=>{ tebas('#00e5ff',2.2); area(x,z,4,30,'#00e5ff',{hs:3,noEn:1}); }); nanti(.82,()=>{ area(x,z,6,150,'#ff2a85',{hs:10,crit:1}); dorong(4); }); },
+  kai(){ P.busy=P.lock=3; P.an=0; P.inv=8.2; kaiAksi(P.m,'charge',3); SFX_KAI.charge(); kaiBadai(P.m,8);
+    nanti(3,()=>{ P.lock=0; P.busy=5; P.berat=.4; kaiAksi(P.m,'berat',5); kaiPusar(P.m,5,1.7); SFX_KAI.dentum(); });
+    for(let i=0;i<8;i++) nanti(3.3+i*.55,()=>{ area(P.x,P.z,5.5,25,'#00e5ff',{hs:3,noEn:1}); G.guncang=Math.max(G.guncang||0,.4); if(i%2===0) SFX_KAI.pusar(); });
+    nanti(7.9,()=>{ P.berat=1; SFX_KAI.dentum(); G.guncang=.9; area(P.x,P.z,7,100,'#00e5ff',{hs:10,crit:1}); dorong(4); }); },
@@ -2488 +2492 @@
-  const jalan=l>.12&&P.lock<=0&&P.an<=.12, v=es?4.8:8;
+  const jalan=l>.12&&P.lock<=0&&P.an<=.12, v=(es?4.8:8)*(P.berat||1);
@@ -4133,3 +4137,3 @@
- ['Pasang Surut',.55,1,(b,p)=>{ const a=arah(p); jalur(p.x,p.z,a,1.8,14,.45,13,0x22d3ee); nanti35(.45,()=>lurus('sabit',0x7ff0ff,p.x,p.z,a,16,0,{s:2.6,r:0})); }],
- ['Pusaran Jangkar',.55,1.3,(b,p)=>{ [0,.45].forEach(t=>nanti35(t,()=>area(p.x,p.z,4.5,.4,9,0x22d3ee,()=>{ [0,2.09,4.19].forEach(q=>tebas(p.x,p.z,q,4.6,0x7ff0ff)); }))); }],
- ['ULT: Badai Samudra',.6,3.2,(b,p)=>{ for(let i=0;i<4;i++) nanti35(i*.6,()=>{ const a=arah(p); [-.45,0,.45].forEach(o=>lurus('sabit',i%2?0xe879f9:0x22d3ee,p.x,p.z,a+o,12,9,{s:1.8,r:1.4})); tanda(P.x,P.z,.6,{r:2.4,d:9}); G.guncang=.25; }); }]],
+ ['Pasang Surut',.55,4.2,(b,p)=>{ kaiAksi(b.m,'surut',4); [.6,1.6,2.6,3.4].forEach(t=>nanti35(t,()=>{ const a=arah(p); SFX_KAI.tebas(); kaiTebas(p.x,p.z,a); jalur(p.x,p.z,a,1.8,14,.35,6,0x22d3ee); nanti35(.35,()=>lurus('sabit',0x7ff0ff,p.x,p.z,a,16,0,{s:2.2,r:0})); })); }],
+ ['Pusaran Jangkar',.55,1.7,(b,p)=>{ kaiAksi(b.m,'putar',1.6); SFX_KAI.pusar(); kaiPusar(b.m,1.6,1); [0,.45,.9].forEach(t=>nanti35(t,()=>area(p.x,p.z,4.5,.4,6,0x22d3ee))); }],
+ ['ULT: Badai Samudra',.6,8.2,(b,p)=>{ kaiAksi(b.m,'charge',3); SFX_KAI.charge(); nanti35(3,()=>{ kaiAksi(b.m,'berat',5); kaiPusar(b.m,5,1.7); SFX_KAI.dentum(); }); for(let i=0;i<7;i++) nanti35(3+i*.7,()=>{ const a=arah(p); p.x+=Math.sin(a)*.8; p.z+=Math.cos(a)*.8; area(p.x,p.z,5,.45,7,0x22d3ee); lurus('sabit',0x22d3ee,p.x,p.z,a,12,6,{s:1.8,r:1.4}); G.guncang=.35; }); }]],

```

## ui-effect-skill.js
```diff
@@ -212 +212,6 @@
-const MUKA_KAI='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUE …(baris base64, dihapus/tidak berubah)
+let fotoKai=null; // kepala low-poly dirender dari model 3D dalam game
+function mukaKai(){ if(fotoKai) return fotoKai; const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}); r.setSize(256,256);
+  const s=new T.Scene(), m=buildChar('kai'), d=m.userData; (d.smoke||[]).forEach(o=>o.visible=false); if(d.weapon) d.weapon.visible=false;
+  const l=new T.DirectionalLight(0xffffff,.7); l.position.set(2,3,5); s.add(m,new T.HemisphereLight(0xffffff,0x446677,.9),l); m.updateMatrixWorld(true);
+  const atas=new T.Box3().setFromObject(d.rig).max.y, c=new T.OrthographicCamera(-.75,.75,.75,-.75,.1,20); c.position.set(0,atas-.65,6); r.render(s,c);
+  fotoKai=r.domElement.toDataURL(); r.dispose(); r.forceContextLoss(); return fotoKai; }
@@ -234,7 +239,41 @@
-// Rival: jurus dikenali dari namanya
-const br0=window.bidikRival; window.bidikRival=function(s,f,p,id){ br0.apply(this,arguments); if(id!=='kai') return;
-  const n=s.m[0], a=s.aim||P, sudut=Math.atan2(a.x-p.x,a.z-p.z);
-  if(n==='Tebasan Lautan'){ air.dash(p.x,p.z,()=>[p.x,p.z]); after(.22,()=>{ if(boss) air.basic(p.x,p.z,sudut); }); }
-  else if(n==='Pasang Surut') air.surut(p.x,p.z,sudut,p.y>.4,p.y);
-  else if(n==='Pusaran Jangkar') [0,.45].forEach(t=>after(t,()=>{ if(boss) air.pusaran(p.x,p.z); }));
-  else air.badai(a.x,a.z); };
+// [CHECKPOINT MODULE: KAI_ANIM_569]
+const texAir=kanvas(256,128,x=>{ const g=x.createLinearGradient(0,0,0,128); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.3,'rgba(0,229,255,.85)'); g.addColorStop(1,'rgba(13,148,136,0)'); x.fillStyle=g; x.fillRect(0,0,256,128);
+  x.strokeStyle='rgba(255,255,255,.7)'; x.lineWidth=3; for(let y=28;y<120;y+=18){ x.beginPath(); for(let i=0;i<=256;i+=8) x.lineTo(i,y+Math.sin(i/256*Math.PI*6+y)*7); x.stroke(); }
+  x.fillStyle='#fff'; for(let i=0;i<90;i++){ x.beginPath(); x.arc(Math.random()*256,Math.random()**2*55,1+Math.random()*4,0,7); x.fill(); } });
+texAir.wrapS=T.RepeatWrapping;
+const bahanAir=(op,add)=>new T.MeshBasicMaterial({map:texAir,transparent:true,opacity:op,side:2,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});
+const geoBusur=new T.CylinderGeometry(1,.75,1,32,1,true,-1.3,2.6), geoCincin=new T.CylinderGeometry(1,.7,1,40,1,true);
+function ombakMesh(x,y,z,geo,r,t,a,dur,gerakan){ const m=new T.Mesh(geo,bahanAir(.95)); const g=fx(dur,x,y,z,k=>{ m.material.opacity=Math.max(0,1-k*k); gerakan(g,k); if(k>.97) m.material.dispose(); }); m.scale.set(r,t,r); g.rotation.y=a; g.add(m); return g; }
+const kaiTebas=(x,z,a)=>{ ombakMesh(x,.9,z,geoBusur,1,1.3,a,.55,(g,k)=>{ const s=1.2+k*4; g.scale.set(s,1,s); }); sabet(x+Math.sin(a)*2,1.6,z+Math.cos(a)*2,CY,5,-.6); spray(x+Math.sin(a)*3,.5,z+Math.cos(a)*3,[CY,0xffffff],14,5); };
+const kaiPusar=(m,lama,skala)=>{ [0,1,2].forEach(i=>ombakMesh(m.position.x,.4+i*.55,m.position.z,geoCincin,(1.7+i*.6)*skala,.55,0,lama,(g,k)=>{ g.position.x=m.position.x; g.position.z=m.position.z; g.rotation.y=k*lama*(i%2?-9:9); })); };
+function kaiBadai(m,lama){ const e=document.createElement('div'); e.className='badai-kai'; e.innerHTML='<i></i><i></i><b></b>'; document.body.appendChild(e); const s=G.t; (function cek(){ if(G.t-s<lama&&G.t>=s&&m.parent){ if(G.t-s>3) guncang(.22); requestAnimationFrame(cek); } else e.remove(); })(); }
+const aksi=new WeakMap();
+const kaiAksi=(m,j,dur)=>aksi.set(m,{j,dur,s:G.t});
+Object.assign(window,{kaiAksi,kaiTebas,kaiPusar,kaiBadai});
+function auraKai(m){ if(m.userData.auraKai) return m.userData.auraKai; const g=new T.Group(); [[.72,1.5,.8],[.55,.9,1.25]].forEach(([r,t,y])=>{ const c=new T.Mesh(geoCincin,bahanAir(.3,1)); c.scale.set(r,t,r); c.position.y=y; g.add(c); }); m.add(g); return m.userData.auraKai=g; }
+function hantu(m){ const d=m.userData; let c; m.userData={}; try{ c=m.clone(true); }catch(e){ return; }finally{ m.userData=d; }
+  const mt=new T.MeshBasicMaterial({color:TEAL,transparent:true,opacity:.45,depthWrite:false}); c.traverse(o=>{ if(o.isMesh) o.material=mt; }); const p=c.position.clone(); c.position.set(0,0,0);
+  const g=fx(.35,p.x,p.y,p.z,k=>{ mt.opacity=.45*(1-k); if(k>.97) mt.dispose(); }); g.add(c); ombakMesh(p.x,.35,p.z,geoBusur,.9,.7,m.rotation.y+Math.PI,.45,(o,k)=>o.scale.setScalar(1+k)); }
+// Pose diterapkan sesaat sebelum render lalu dipulihkan, jadi tidak bentrok dengan animasi dasar
+function pose(m){ const d=m.userData, au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2));
+  const s=aksi.get(m); if(!s) return; const t=G.t-s.s; if(t<0||t>s.dur){ aksi.delete(m); return; }
+  const k=t/s.dur, [kr,kn]=d.arms, rig=d.rig, w=d.weapon, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
+  if(s.j==='dash'){ rig.rotation.x=.55; const q=Math.sin(t*38); d.legs[0].rotation.x=q; d.legs[1].rotation.x=-q; kr.rotation.x=-q; kn.rotation.x=.9; }
+  else if(s.j==='surut'){ m.position.y+=3.2*Math.min(1,Math.sin(Math.min(1,t/.5)*Math.PI/2))*Math.min(1,(s.dur-t)/.45);
+    let a=-2.6; [.6,1.6,2.6,3.4].forEach(h=>{ const q=t-h; if(q>-.18&&q<.3) a=q<0?-2.6-q*2:-2.6+Math.min(1,q/.16)*3.2; }); kn.rotation.x=a; kr.rotation.z=-.8; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.35; rig.rotation.x=a>-1?.4:-.1; }
+  else if(s.j==='putar'){ m.rotation.y+=t*13; kn.rotation.set(-1.5,0,.5); kr.rotation.z=-1.2; rig.rotation.x=.15; }
+  else if(s.j==='charge'){ rig.position.y-=.22; rig.rotation.x=.3; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.7; kn.rotation.x=-2.3; kr.rotation.x=-2; if(w) w.scale.multiplyScalar(1+2.2*k*k*(3-2*k)); if(Math.random()<.4) spray(m.position.x,.3,m.position.z,[CY,TEAL,0xffffff],4,3); }
+  else { m.rotation.y+=t*5.2; kn.rotation.set(-1.45,0,.4); kr.rotation.set(-1.2,0,-.3); rig.rotation.x=.25; if(w) w.scale.multiplyScalar(3.2); }
+  return simpan; }
+let hantuT=0;
+const gambar=renderer.render.bind(renderer);
+renderer.render=(sc,cam)=>{ if(sc!==scene) return gambar(sc,cam); const pulih=[];
+  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||!m.userData||m.userData.id!=='kai') return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(m); } const r=pose(m); if(r) pulih.push(...r); });
+  gambar(sc,cam); pulih.forEach(([o,p,r,s])=>{ o.position.copy(p); o.rotation.copy(r); o.scale.copy(s); }); };
+Object.assign(air,{
+  basic(x,z,a){ SFX_KAI.tebas(); ombakMesh(x,1,z,geoBusur,2.4,.7,a,.3,(g,k)=>{ g.rotation.y=a+1.2-2.4*k; }); spray(x,1,z,[CY,0xffffff],10,4); },
+  dash(x0,z0,ambil,m){ SFX_KAI.dash(); if(m) kaiAksi(m,'dash',.3); for(let i=0;i<5;i++) after(i*.05,()=>{ const [x,z]=ambil(); spray(x,.3,z,[TEAL,CY,0xffffff],7,3); if(i%2) return; const g=fx(.6,x,.9,z,k=>{ g.position.y=.9+k*.6; pudarKai(g,k); }); sprite(g,texSushi,0xffffff,.55,.55); }); }
+});
+// Rival: hanya Tebasan Lautan yang butuh VFX tambahan; jurus lain diatur di index.html
+const br0=window.bidikRival; window.bidikRival=function(s,f,p,id){ br0.apply(this,arguments); if(id!=='kai'||s.m[0]!=='Tebasan Lautan') return;
+  const a=s.aim||P, sudut=Math.atan2(a.x-p.x,a.z-p.z); air.dash(p.x,p.z,()=>[p.x,p.z],boss&&boss.m); after(.22,()=>{ if(boss) air.basic(p.x,p.z,sudut); }); };
@@ -244,4 +283 @@
-const ds0=dash; dash=function(){ const c=kai()&&P.dcd, x=P&&P.x, z=P&&P.z, r=ds0.apply(this,arguments); if(kai()&&P.dcd>c) air.dash(x,z,()=>[P.x,P.z]); return r; };
-const jk0=jurus; jurus=function(n){ const c1=kai()&&P.c1, c2=kai()&&P.c2, r=jk0.apply(this,arguments); if(!kai()) return r;
-  const y=P.m.position.y; if(P.c1>c1) air.surut(P.x,P.z,P.face,y>.4,y); if(P.c2>c2) air.pusaran(P.x,P.z); return r; };
-const tg0=window.triggerOugis; window.triggerOugis=function(id,isRival=false){ const r=tg0.apply(this,arguments); if(!isRival&&kai()) after(.1,()=>air.badai(boss.m.position.x,boss.m.position.z)); return r; };
+const ds0=dash; dash=function(){ if(P&&P.m&&aksi.has(P.m)&&P.busy>0) return; const c=kai()&&P.dcd, x=P&&P.x, z=P&&P.z, r=ds0.apply(this,arguments); if(kai()&&P.dcd>c) air.dash(x,z,()=>[P.x,P.z],P.m); return r; };
@@ -252,0 +289 @@
+cssKai.textContent+='.badai-kai{position:fixed;inset:0;pointer-events:none;z-index:5;overflow:hidden;box-shadow:inset 0 0 18vmin #00e5ffaa}.badai-kai i{position:absolute;left:0;right:0;height:30%;bottom:0;opacity:.55;background:'+ombak('#14b8a6',35)+';background-size:240px 100%;animation:kaiOmbak .6s linear infinite}.badai-kai i+i{bottom:auto;top:0;transform:scaleY(-1);animation-direction:reverse}.badai-kai b{position:absolute;inset:-100px;opacity:.5;background:radial-gradient(circle,#fff 2px,#0000 4px) 0 0/90px 70px,linear-gradient(105deg,#0000 46%,#7ff0ff66 50%,#0000 54%) 0 0/240px 100%;animation:kaiArus .5s linear infinite}@keyframes kaiArus{to{transform:translate(90px,70px)}}';
@@ -255 +292 @@
-  const img=new Image(); img.src=MUKA_KAI; img.alt='Wajah Kai menyeringai'; d.querySelector('.pita svg').replaceWith(img);
+  const img=new Image(); img.src=mukaKai(); img.alt='Wajah Kai menyeringai'; d.querySelector('.pita svg').replaceWith(img);

```

## data-audio.js
```diff
@@ -1,0 +2,8 @@
+// SFX sintesis Kai (memakai tone/desis dari index.html, dipanggil saat main)
+const SFX_KAI={
+  tebas(){ desis(.14,.22,'highpass',5000,1200); tone(900,.1,'triangle',.07,-600); desis(.22,.14,'bandpass',2200,500,.05); },
+  dash(){ desis(.45,.22,'bandpass',250,2600); desis(.35,.12,'lowpass',1800,300,.15); },
+  pusar(){ [0,.3,.6].forEach(t=>desis(.45,.16,'bandpass',400,1500,t)); tone(110,.9,'sine',.12,60); },
+  charge(){ tone(45,3,'sawtooth',.14,170); desis(3,.18,'lowpass',150,2200); },
+  dentum(){ tone(55,1,'sine',.4,-30); desis(.9,.35,'lowpass',2400,120); desis(.5,.15,'highpass',3000,900,.08); }
+};

```
