# Perubahan v5.70 (- lama, + baru)

## index.html
```diff
@@ -2340,4 +2340,4 @@
-  kai(){ P.busy=P.lock=3; P.an=0; P.inv=8.2; kaiAksi(P.m,'charge',3); SFX_KAI.charge(); kaiBadai(P.m,8);
-    nanti(3,()=>{ P.lock=0; P.busy=5; P.berat=.4; kaiAksi(P.m,'berat',5); kaiPusar(P.m,5,1.7); SFX_KAI.dentum(); });
-    for(let i=0;i<8;i++) nanti(3.3+i*.55,()=>{ area(P.x,P.z,5.5,25,'#00e5ff',{hs:3,noEn:1}); G.guncang=Math.max(G.guncang||0,.4); if(i%2===0) SFX_KAI.pusar(); });
-    nanti(7.9,()=>{ P.berat=1; SFX_KAI.dentum(); G.guncang=.9; area(P.x,P.z,7,100,'#00e5ff',{hs:10,crit:1}); dorong(4); }); },
+  kai(){ P.busy=P.lock=3; P.an=0; P.inv=5.6; kaiAksi(P.m,'charge',3); SFX_KAI.charge(); kaiBadai(P.m,5.6);
+    nanti(3,()=>{ P.busy=P.lock=2; bidik(40); kaiAksi(P.m,'hantam',2); });
+    nanti(3.7,()=>{ const a=P.face,[x,z]=depan(4); SFX_KAI.hantam(); kaiHantam(x,z,a); G.hitstop=.16; G.guncang=1.3;
+      area(x,z,7,300,'#00e5ff',{hs:10,crit:1}); kaiPental(x,z,7); }); },
@@ -4139 +4139 @@
- ['ULT: Badai Samudra',.6,8.2,(b,p)=>{ kaiAksi(b.m,'charge',3); SFX_KAI.charge(); nanti35(3,()=>{ kaiAksi(b.m,'berat',5); kaiPusar(b.m,5,1.7); SFX_KAI.dentum(); }); for(let i=0;i<7;i++) nanti35(3+i*.7,()=>{ const a=arah(p); p.x+=Math.sin(a)*.8; p.z+=Math.cos(a)*.8; area(p.x,p.z,5,.45,7,0x22d3ee); lurus('sabit',0x22d3ee,p.x,p.z,a,12,6,{s:1.8,r:1.4}); G.guncang=.35; }); }]],
+ ['ULT: Badai Samudra',.6,5.2,(b,p)=>{ kaiAksi(b.m,'charge',3); SFX_KAI.charge(); nanti35(3,()=>{ const s=arah(p), x=p.x+Math.sin(s)*4, z=p.z+Math.cos(s)*4; b.m.rotation.y=s; kaiAksi(b.m,'hantam',2); tanda(x,z,.7,{r:6,d:45}); nanti35(.7,()=>{ SFX_KAI.hantam(); kaiHantam(x,z,s); G.hitstop=.14; G.guncang=1.2; area(x,z,6,.05,45,0x22d3ee); if(Math.hypot(P.x-x,P.z-z)<6) kaiPental(x,z,6,true); }); }); }]],

```

## ui-effect-skill.js
```diff
@@ -252,0 +253,14 @@
+const texRetak=kanvas(512,512,x=>{ x.translate(256,256); x.strokeStyle='#eaffff'; x.shadowColor='#00e5ff'; x.shadowBlur=18; x.lineCap='round';
+  for(let i=0;i<13;i++){ let a=i/13*Math.PI*2, r=15; while(r<230){ const px=Math.cos(a)*r, py=Math.sin(a)*r; r+=30+Math.random()*25; a+=(Math.random()-.5)*.45; x.lineWidth=Math.max(2,12-r/22); x.beginPath(); x.moveTo(px,py); x.lineTo(Math.cos(a)*r,Math.sin(a)*r); x.stroke(); } }
+  [70,140].forEach(r=>{ x.lineWidth=4; for(let a=0;a<6.2;a+=.7){ x.beginPath(); x.arc(0,0,r+Math.random()*14,a,a+.45); x.stroke(); } }); });
+window.kaiHantam=(x,z,a)=>{ const mt=new T.MeshBasicMaterial({map:texRetak,transparent:true,depthWrite:false}), r=new T.Mesh(new T.PlaneGeometry(11,11),mt); r.rotation.x=-Math.PI/2;
+  const g=fx(2.8,x,.12,z,k=>{ g.scale.setScalar(.5+.5*Math.min(1,k*14)); mt.opacity=Math.min(1,(1-k)*2); if(k>.97){ mt.dispose(); r.geometry.dispose(); } }); g.add(r);
+  [0,.12,.24].forEach((t,i)=>after(t,()=>{ ombakMesh(x,.6,z,geoCincin,1,1.4-i*.3,0,.8,(o,k)=>{ const s=1+k*(8-i); o.scale.set(s,1-k*.6,s); });
+    ombakMesh(x,1,z,geoBusur,1,2.2-i*.4,a+(i-1)*.5,.7,(o,k)=>{ const s=1.5+k*7; o.scale.set(s,1,s); }); }));
+  sabet(x,2,z,CY,10,1.5,.4); spray(x,.4,z,[CY,TEAL,0xffffff],40,11); };
+// terpental: musuh kecil terlempar, bos/pemain terdorong sambil melayang
+const batas=(x,z)=>{ const k=Math.min(1,(R-1.5)/(Math.hypot(x,z)||1)); return [x*k,z*k]; };
+window.kaiPental=(x,z,r,kePemain)=>{ const dorongKe=(px,pz,n)=>{ const l=Math.hypot(px-x,pz-z)||1; return [(px-x)/l*n,(pz-z)/l*n]; };
+  if(kePemain){ const [dx,dz]=dorongKe(P.x,P.z,.5); kaiAksi(P.m,'pental',.7); for(let i=0;i<8;i++) after(i*.04,()=>{ [P.x,P.z]=batas(P.x+dx,P.z+dz); }); return; }
+  if(boss){ const p=boss.m.position; if(Math.hypot(p.x-x,p.z-z)<r){ const [dx,dz]=dorongKe(p.x,p.z,.6); kaiAksi(boss.m,'pental',.8); for(let i=0;i<8;i++) after(i*.04,()=>{ if(boss) [p.x,p.z]=batas(p.x+dx,p.z+dz); }); } }
+  for(let i=A.kroco.length-1;i>=0;i--){ const k=A.kroco[i], p=k.g.position; if(Math.hypot(p.x-x,p.z-z)>r) continue; A.kroco.splice(i,1); const [dx,dz]=dorongKe(p.x,p.z,7);
+    const g=fx(.9,0,0,0,q=>{ g.position.set(dx*q,Math.sin(Math.PI*q)*4,dz*q); if(q>.97) lepasA(k.g); }); g.add(k.g); } };
@@ -258 +272 @@
-function pose(m){ const d=m.userData, au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2));
+function pose(m){ const d=m.userData; if(d.id==='kai'){ const au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2)); }
@@ -260 +274,3 @@
-  const k=t/s.dur, [kr,kn]=d.arms, rig=d.rig, w=d.weapon, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
+  const k=t/s.dur;
+  if(s.j==='pental'){ const simpan=[[m,m.position.clone(),m.rotation.clone(),m.scale.clone()]], q=Math.sin(Math.PI*k); m.position.y+=q*2.6; m.rotation.x-=q*.7; return simpan; }
+  const [kr,kn]=d.arms, rig=d.rig, w=d.weapon, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
@@ -266 +282,7 @@
-  else { m.rotation.y+=t*5.2; kn.rotation.set(-1.45,0,.4); kr.rotation.set(-1.2,0,-.3); rig.rotation.x=.25; if(w) w.scale.multiplyScalar(3.2); }
+  else { // hantam: angkat (0-.55) → banting (.55-.7) → tancap → bangkit
+    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), naik=t/.55, turun=Math.pow(Math.max(0,Math.min(1,(t-.55)/.15)),2), balik=(t-1.5)/.5;
+    const nilai=(awal,atas,bawah,akhir)=>L(L(L(awal,atas,naik*(2-naik)),bawah,turun),akhir,balik);
+    const lengan=nilai(-2.3,-3.05,-.75,-.3), bilah=nilai(-.85,-1.15,1.8,1), condong=nilai(.3,-.3,.6,0);
+    rig.rotation.x=condong; kn.rotation.set(lengan,0,0); kr.rotation.set(lengan,0,-.25);
+    d.legs[0].rotation.x=-.75*turun; d.legs[1].rotation.x=.6*turun; rig.position.y-=.25*turun*(1-Math.max(0,balik));
+    if(w){ w.scale.multiplyScalar(3.2); w.rotation.x=bilah-lengan-condong-1.15; } }
@@ -271 +293 @@
-  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||!m.userData||m.userData.id!=='kai') return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(m); } const r=pose(m); if(r) pulih.push(...r); });
+  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||!m.userData||(m.userData.id!=='kai'&&!aksi.has(m))) return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(m); } const r=pose(m); if(r) pulih.push(...r); });

```

## data-audio.js
```diff
@@ -7,0 +8 @@
+  hantam(){ tone(42,1.3,'sine',.5,-22); tone(90,.35,'square',.22,-55); desis(.35,.45,'lowpass',900,80); desis(1.4,.3,'bandpass',3200,400,.08); desis(.8,.18,'highpass',5000,1800,.18); },

```
