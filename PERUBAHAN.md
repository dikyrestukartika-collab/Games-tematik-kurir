# Perubahan v5.72 (- lama, + baru)

## index.html
```diff
@@ -294,0 +295,2 @@
+  // mulut low-poly: r, busur, miring, geser x, terbuka
+  const mulut=(r,busur,miring=0,x=0,buka)=>{ const m=new THREE.Mesh(buka?new THREE.CircleGeometry(r,8,Math.PI,Math.PI):new THREE.TorusGeometry(r,.018,4,8,busur),new THREE.MeshBasicMaterial({color:buka?0x8a2b2b:0x4a1f1f})); m.position.set(x,-.16,.515); if(!buka) m.rotation.z=-Math.PI/2-busur/2+miring; head.add(m); };
@@ -296 +298 @@
-    eyes(); cheeks();
+    eyes(); mulut(.1,3.14); cheeks();
@@ -316 +318 @@
-    eyes(0x151015,0,.07); ball(head,0x111111,.07,.07,.03, -.26,-.16,.47);
+    eyes(0x151015,0,.07); mulut(.09,2,.35,.03); ball(head,0x111111,.07,.07,.03, -.26,-.16,.47);
@@ -327 +329 @@
-    eyes(); cheeks();
+    eyes(); mulut(.09,3.14,0,0,1); cheeks();
@@ -342,0 +345 @@
+    mulut(.07,2.6);
@@ -2318,2 +2321,2 @@
-  kai(){ P.busy=4; P.udara=4; P.inv=4.2; P.lock=P.an=0; kaiAksi(P.m,'surut',4);
-    [.6,1.6,2.6,3.4].forEach(t=>nanti(t,()=>{ if(Math.hypot(A.mx,A.mz)<.12) bidik(30); const a=P.face,[x,z]=depan(3.5); SFX_KAI.tebas(); kaiTebas(P.x,P.z,a); area(x,z,3.4,15,'#00e5ff',{hs:3}); })); },
+  kai(){ P.busy=1.6; P.udara=1.6; P.inv=1.8; P.lock=P.an=0; kaiAksi(P.m,'surut',1.6);
+    [.3,.58,.86,1.14].forEach(t=>nanti(t,()=>{ if(Math.hypot(A.mx,A.mz)<.12) bidik(30); const a=P.face,[x,z]=depan(3.5); SFX_KAI.tebas(); kaiTebas(P.x,P.z,a); area(x,z,3.4,15,'#00e5ff',{hs:0}); })); },
@@ -2342,2 +2345,2 @@
-    nanti(3,()=>{ P.busy=P.lock=2; bidik(40); kaiAksi(P.m,'hantam',2); });
-    nanti(3.7,()=>{ const a=P.face,[x,z]=depan(4); SFX_KAI.hantam(); kaiHantam(x,z,a); G.hitstop=.16; G.guncang=1.3;
+    nanti(3,()=>{ P.busy=P.lock=1.2; bidik(40); kaiAksi(P.m,'hantam',1.2,{besar:1}); });
+    nanti(3.7,()=>{ const a=P.face,[x,z]=depan(4); SFX_KAI.hantam(); kaiHantam(x,z,a); G.hitstop=.16; G.guncang=1.3; P.raksasa=3;
@@ -2489 +2492 @@
-  ['cd','dcd','c1','c2','c3','busy','inv','an','lock','comboT','hurtBlink','ulangi','palu','hop','spin','udara'].forEach(k=>P[k]=Math.max(0,(P[k]||0)-dt));
+  ['cd','dcd','c1','c2','c3','busy','inv','an','lock','comboT','hurtBlink','ulangi','palu','hop','spin','udara','raksasa'].forEach(k=>P[k]=Math.max(0,(P[k]||0)-dt));
@@ -2493 +2496 @@
-  const jalan=l>.12&&(P.udara>0||(P.lock<=0&&P.an<=.12)), v=(es?4.8:8)*(P.berat||1);
+  const jalan=l>(P.udara>0?.04:.12)&&(P.udara>0||(P.lock<=0&&P.an<=.12)), v=(P.udara>0?10:es?4.8:8)*(P.berat||1);
@@ -2497 +2500 @@
-  if(ed<1.8&&P.dash<=0&&!(P.ultT>0)&&!(P.lompat>0||P.terbang>0)&&bp.y<1.5){ P.x=bp.x+ex/ed*1.8; P.z=bp.z+ez/ed*1.8; }
+  if(ed<1.8&&P.dash<=0&&!(P.udara>0)&&!(P.ultT>0)&&!(P.lompat>0||P.terbang>0)&&bp.y<1.5){ P.x=bp.x+ex/ed*1.8; P.z=bp.z+ez/ed*1.8; }
@@ -4138 +4141 @@
- ['Pasang Surut',.55,4.2,(b,p)=>{ kaiAksi(b.m,'surut',4); [.6,1.6,2.6,3.4].forEach(t=>nanti35(t,()=>{ const a=arah(p); SFX_KAI.tebas(); kaiTebas(p.x,p.z,a); jalur(p.x,p.z,a,1.8,14,.35,6,0x22d3ee); nanti35(.35,()=>lurus('sabit',0x7ff0ff,p.x,p.z,a,16,0,{s:2.2,r:0})); })); }],
+ ['Pasang Surut',.55,1.8,(b,p)=>{ kaiAksi(b.m,'surut',1.6); [.3,.58,.86,1.14].forEach(t=>nanti35(t,()=>{ const a=arah(p); SFX_KAI.tebas(); kaiTebas(p.x,p.z,a); jalur(p.x,p.z,a,1.8,14,.35,6,0x22d3ee); nanti35(.35,()=>lurus('sabit',0x7ff0ff,p.x,p.z,a,16,0,{s:2.2,r:0})); })); }],
@@ -4140 +4143 @@
- ['ULT: Badai Samudra',.6,5.2,(b,p)=>{ kaiAksi(b.m,'charge',3); SFX_KAI.charge(); nanti35(3,()=>{ const s=arah(p), x=p.x+Math.sin(s)*4, z=p.z+Math.cos(s)*4; b.m.rotation.y=s; kaiAksi(b.m,'hantam',2); tanda(x,z,.7,{r:6,d:45}); nanti35(.7,()=>{ SFX_KAI.hantam(); kaiHantam(x,z,s); G.hitstop=.14; G.guncang=1.2; area(x,z,6,.05,45,0x22d3ee); if(Math.hypot(P.x-x,P.z-z)<6) kaiPental(x,z,6,true); }); }); }]],
+ ['ULT: Badai Samudra',.6,5.2,(b,p)=>{ kaiAksi(b.m,'charge',3); SFX_KAI.charge(); nanti35(3,()=>{ const s=arah(p), x=p.x+Math.sin(s)*4, z=p.z+Math.cos(s)*4; b.m.rotation.y=s; kaiAksi(b.m,'hantam',2,{besar:1}); tanda(x,z,.7,{r:6,d:45}); nanti35(.7,()=>{ SFX_KAI.hantam(); kaiHantam(x,z,s); G.hitstop=.14; G.guncang=1.2; area(x,z,6,.05,45,0x22d3ee); if(Math.hypot(P.x-x,P.z-z)<6) kaiPental(x,z,6,true); }); }); }]],
@@ -4399,0 +4403,4 @@
+  if(id==='kai'){ const biru=0x4b6b88, perut=0xe8f1f5, kr=(r,t,c,x,y,z,rx=0,rz=0)=>{ const m=mesh(new THREE.ConeGeometry(r,t,6),c,x,y,z,g); m.rotation.set(rx,0,rz); return m; };
+    mesh(new THREE.SphereGeometry(1,8,6),biru,0,0,0,g).scale.set(1.5,1.3,3); mesh(new THREE.SphereGeometry(1,8,6),perut,0,-.35,.25,g).scale.set(1.3,1,2.8);
+    kr(1.1,1.8,biru,0,.1,3.2,1.5708); kr(.55,2,biru,0,1.8,-.2,-.5); [-1,1].forEach(q=>{ kr(.45,2.2,biru,q*2,-.4,.6,0,-q*1.9); mesh(bola3(.16),0x111111,q*1.05,.35,2.3,g); });
+    kr(.7,2.4,biru,0,.9,-3.4,-.9); kr(.55,1.6,biru,0,-.6,-3.3,-2.3); mesh(kotak3(1.3,.35,.8),0x7f1d1d,0,-.75,2.5,g); for(let i=-2;i<=2;i++) kr(.13,.4,0xffffff,i*.26,-.68,2.95,3.1416); g.scale.setScalar(1.15); }
@@ -4405,0 +4413 @@
+  if(id==='kai'){ G.guncang=1.3; window.kaiSebar&&kaiSebar(p.x,p.z); typeof SFX_KAI!=='undefined'&&SFX_KAI.hantam(); }
@@ -4425,0 +4434 @@
+  else if(id==='kai'){ m.copy(awal); const c=Math.max(0,Math.min(1,(k-.28)/.42)); arm=k<.28?-3*Math.min(1,k/.2):-.7; g.visible=k>.2; g.position.set(p.x,N.kena?1.6:15-13.4*c*c,p.z); g.rotation.set(N.kena?.25:1.15,Math.atan2(u.x,u.z)+1.2,0); }
@@ -4433,0 +4443 @@
+  else if(id==='kai'){ V(c,-15,6,3); tgt.y=N.kena?2:k<.28?2.5:9-7*Math.min(1,(k-.28)/.42); }

```

## ui-effect-skill.js
```diff
@@ -251 +251 @@
-const kaiAksi=(m,j,dur)=>aksi.set(m,{j,dur,s:G.t});
+const kaiAksi=(m,j,dur,o)=>aksi.set(m,{j,dur,s:G.t,...o});
@@ -273 +273 @@
-  const mt=new T.MeshBasicMaterial({color:TEAL,transparent:true,opacity:.45,depthWrite:false}); c.traverse(o=>{ if(o.isMesh) o.material=mt; }); const p=c.position.clone(); c.position.set(0,0,0);
+  const mt=new T.MeshBasicMaterial({color:TEAL,transparent:true,opacity:.45,depthWrite:false}); c.traverse(o=>{ if(o.isMesh) o.material=mt; }); const p=m.getWorldPosition(new T.Vector3()); m.getWorldQuaternion(c.quaternion); c.position.set(0,0,0);
@@ -276,2 +276,6 @@
-function pose(m){ const d=m.userData; if(d.id==='kai'){ const au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2)); }
-  const s=aksi.get(m); if(!s) return; const t=G.t-s.s; if(t<0||t>s.dur){ aksi.delete(m); return; }
+const rupaCache=new WeakMap();
+function rupa(m){ let r=rupaCache.get(m); if(r) return r; m.traverse(o=>{ if(!r&&o.userData.arms) r=o; }); if(r) rupaCache.set(m,r); return r||m; }
+function pose(akar){ const m=rupa(akar), d=m.userData; if(d.id==='kai'){ const au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2)); }
+  const s=aksi.get(akar), w=d.weapon, sisa=akar===(P&&P.m)&&P.raksasa>0&&(!s||(s.j!=='charge'&&s.j!=='hantam'));
+  const besarkan=()=>{ if(sisa&&w){ const o=[w,w.position.clone(),w.rotation.clone(),w.scale.clone()]; w.scale.multiplyScalar(1+2.2*Math.min(1,P.raksasa/.5)); return [o]; } };
+  if(!s) return besarkan(); const t=G.t-s.s; if(t<0||t>s.dur){ aksi.delete(akar); return besarkan(); }
@@ -279,2 +283,3 @@
-  if(s.j==='pental'){ const simpan=[[m,m.position.clone(),m.rotation.clone(),m.scale.clone()]], q=Math.sin(Math.PI*k); m.position.y+=q*2.6; m.rotation.x-=q*.7; return simpan; }
-  const [kr,kn]=d.arms, rig=d.rig, w=d.weapon, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
+  if(s.j==='pental'){ const simpan=[[akar,akar.position.clone(),akar.rotation.clone(),akar.scale.clone()]], q=Math.sin(Math.PI*k); akar.position.y+=q*2.6; akar.rotation.x-=q*.7; return simpan; }
+  if(!d.arms||!d.rig) return;
+  const [kr,kn]=d.arms, rig=d.rig, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
@@ -282,2 +287,2 @@
-  else if(s.j==='surut'){ m.position.y+=3.2*Math.min(1,Math.sin(Math.min(1,t/.5)*Math.PI/2))*Math.min(1,(s.dur-t)/.45);
-    let a=-2.6; [.6,1.6,2.6,3.4].forEach(h=>{ const q=t-h; if(q>-.18&&q<.3) a=q<0?-2.6-q*2:-2.6+Math.min(1,q/.16)*3.2; }); kn.rotation.x=a; kr.rotation.z=-.8; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.35; rig.rotation.x=a>-1?.4:-.1; }
+  else if(s.j==='surut'){ m.position.y+=3.2*Math.min(1,Math.sin(Math.min(1,t/.28)*Math.PI/2))*Math.min(1,(s.dur-t)/.3);
+    let a=-2.6; [.3,.58,.86,1.14].forEach(h=>{ const q=t-h; if(q>-.1&&q<.18) a=q<0?-2.6-q*3:-2.6+Math.min(1,q/.09)*3.2; }); kn.rotation.x=a; kr.rotation.z=-.8; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.35; rig.rotation.x=a>-1?.4:-.1; }
@@ -287 +292 @@
-    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), naik=t/.55, turun=Math.pow(Math.max(0,Math.min(1,(t-.5)/.2)),2), balik=(t-1.5)/.5;
+    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), tt=t*(s.cepat||1), naik=tt/.5, turun=Math.pow(Math.max(0,Math.min(1,(tt-.5)/.2)),2), balik=(tt-.9)/.3;
@@ -292 +297,2 @@
-    if(w){ w.scale.multiplyScalar(3.2); w.rotation.x=bilah-lengan-condong-1.15; } }
+    if(w){ w.scale.multiplyScalar(s.besar||sisa?3.2:1); w.rotation.x=bilah-lengan-condong-1.15; } }
+  if(sisa&&s.j!=='hantam'&&w) w.scale.multiplyScalar(3.2);
@@ -297 +303 @@
-  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||!m.userData||(m.userData.id!=='kai'&&!aksi.has(m))) return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(m); } const r=pose(m); if(r) pulih.push(...r); });
+  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||(rupa(m).userData.id!=='kai'&&!aksi.has(m))) return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(rupa(m)); } try{ const r=pose(m); if(r) pulih.push(...r); }catch(e){ aksi.delete(m); console.warn('pose Kai',e); } });
@@ -302,0 +309,7 @@
+// Basic: penutup kombo (dan selama pedang raksasa) menghantam tanah
+const at1=attack; attack=function(){ const cd=P&&P.cd, r=at1.apply(this,arguments);
+  if(kai()&&A.on&&P.cd>cd){ const besar=P.raksasa>0; if(besar||P.comboStep===3){ kaiAksi(P.m,'hantam',.42,{cepat:3,besar});
+    after(.23,()=>{ if(!P||!boss) return; const jar=besar?3.8:1.8, x=P.x+Math.sin(P.face)*jar, z=P.z+Math.cos(P.face)*jar, s=besar?4.5:2;
+      ombakMesh(x,.4,z,geoCincin,1,besar?1.1:.6,0,.45,(g,k)=>g.scale.set(.5+k*s,1-k*.6,.5+k*s)); spray(x,.3,z,[CY,TEAL,0xffffff],besar?28:12,besar?8:5);
+      area(x,z,s,besar?22:6,'#00e5ff',{hs:besar?3:0}); if(besar) G.guncang=Math.max(G.guncang||0,.5); SFX_KAI.tebas(); }); } }
+  return r; };

```
