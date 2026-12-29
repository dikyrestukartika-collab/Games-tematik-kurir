# Perubahan v5.71 (- lama, + baru)

## index.html
```diff
@@ -248 +248 @@
-  {id:'kai', name:'Kai', role:'Pirate Swordsman', hp:110, dmg:2, range:3.6, cd:.22, skin:0xd99a6c, leg:0x1c1a1e, shoe:0xe8e4da, shirt:0x5a1420, skill:'Badai Samudra', desc:'Pendekar pedang bajak laut jarak dekat.'}
+  {id:'kai', lock:'Pancing dan dapatkan Ikan Legend untuk membuka', name:'Kai', role:'Pirate Swordsman', hp:110, dmg:2, range:3.6, cd:.22, skin:0xd99a6c, leg:0x1c1a1e, shoe:0xe8e4da, shirt:0x5a1420, skill:'Badai Samudra', desc:'Pendekar pedang bajak laut jarak dekat.'}
@@ -264 +264 @@
-  const rules = {dito:true, kai:true, eja:c(1), rahma:save.coins>=150, dori:save.maxCombo>=25, pigo:c(2), kevin:c(3), erling:c(4)};
+  const rules = {dito:true, kai:!!save.kaiBuka||['Ikan Emas Legendaris','Hiu Putih Mini','Paus Biru Mini','Naga Air Mini'].some(n=>(save.spesies||[]).includes(n)), eja:c(1), rahma:save.coins>=150, dori:save.maxCombo>=25, pigo:c(2), kevin:c(3), erling:c(4)};
@@ -267,0 +268 @@
+if(save.char==='kai'&&!charOpen('kai')) save.char='dito';
@@ -2317,2 +2318,2 @@
-  kai(){ P.busy=4; P.inv=4.2; P.lock=P.an=0; kaiAksi(P.m,'surut',4);
-    [.6,1.6,2.6,3.4].forEach(t=>nanti(t,()=>{ bidik(30); const a=P.face,[x,z]=depan(3.5); SFX_KAI.tebas(); kaiTebas(P.x,P.z,a); area(x,z,3.4,15,'#00e5ff',{hs:3}); })); },
+  kai(){ P.busy=4; P.udara=4; P.inv=4.2; P.lock=P.an=0; kaiAksi(P.m,'surut',4);
+    [.6,1.6,2.6,3.4].forEach(t=>nanti(t,()=>{ if(Math.hypot(A.mx,A.mz)<.12) bidik(30); const a=P.face,[x,z]=depan(3.5); SFX_KAI.tebas(); kaiTebas(P.x,P.z,a); area(x,z,3.4,15,'#00e5ff',{hs:3}); })); },
@@ -2343 +2344 @@
-      area(x,z,7,300,'#00e5ff',{hs:10,crit:1}); kaiPental(x,z,7); }); },
+      area(x,z,7,300,'#00e5ff',{hs:10,crit:1}); kaiPental(x,z,7); kaiSebar(P.x,P.z); area(P.x,P.z,10,0,'#14b8a6',{hs:2,noEn:1}); kaiPental(P.x,P.z,10); }); },
@@ -2488 +2489 @@
-  ['cd','dcd','c1','c2','c3','busy','inv','an','lock','comboT','hurtBlink','ulangi','palu','hop','spin'].forEach(k=>P[k]=Math.max(0,(P[k]||0)-dt));
+  ['cd','dcd','c1','c2','c3','busy','inv','an','lock','comboT','hurtBlink','ulangi','palu','hop','spin','udara'].forEach(k=>P[k]=Math.max(0,(P[k]||0)-dt));
@@ -2492 +2493 @@
-  const jalan=l>.12&&P.lock<=0&&P.an<=.12, v=(es?4.8:8)*(P.berat||1);
+  const jalan=l>.12&&(P.udara>0||(P.lock<=0&&P.an<=.12)), v=(es?4.8:8)*(P.berat||1);
@@ -2840 +2841 @@
-  M.ikan=ikan; M.rar=rar; M.tahap='dapat'; M.t=0; M.pelampung.visible=false; seru.hidden=true; save.coins+=koin; save.ikan=(save.ikan||0)+1; save.spesies=save.spesies||[]; if(!save.spesies.includes(nama)) save.spesies.push(nama); persist(); checkAch(); SFX.win();
+  M.ikan=ikan; M.rar=rar; M.tahap='dapat'; M.t=0; M.pelampung.visible=false; seru.hidden=true; save.coins+=koin; save.ikan=(save.ikan||0)+1; save.spesies=save.spesies||[]; if(!save.spesies.includes(nama)) save.spesies.push(nama); const kaiBaru=!save.kaiBuka&&['Ikan Emas Legendaris','Hiu Putih Mini','Paus Biru Mini','Naga Air Mini'].includes(nama); if(kaiBaru){ save.kaiBuka=true; setTimeout(()=>toast('⚓ Kai telah terbuka!',4),600); } persist(); checkAch(); SFX.win();

```

## ui-effect-skill.js
```diff
@@ -260,0 +261,3 @@
+// ombak mengumpul di tubuh lalu menyebar melingkar
+window.kaiSebar=(x,z)=>{ [0,.16,.32].forEach((t,i)=>after(t,()=>{ ombakMesh(x,.7,z,geoCincin,1,1.6-i*.35,0,1,(g,k)=>{ const s=1+(1-(1-k)*(1-k))*10; g.scale.set(s,1-k*.7,s); g.rotation.y=k*2; });
+    for(let j=0;j<14;j++){ const a=j/14*Math.PI*2+i*.2, r=2.5+i*3; spray(x+Math.sin(a)*r,.4,z+Math.cos(a)*r,[0xffffff,CY,TEAL],3,4); } })); guncang(1.2); };
@@ -284 +287 @@
-    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), naik=t/.55, turun=Math.pow(Math.max(0,Math.min(1,(t-.55)/.15)),2), balik=(t-1.5)/.5;
+    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), naik=t/.55, turun=Math.pow(Math.max(0,Math.min(1,(t-.5)/.2)),2), balik=(t-1.5)/.5;
@@ -286 +289 @@
-    const lengan=nilai(-2.3,-3.05,-.75,-.3), bilah=nilai(-.85,-1.15,1.8,1), condong=nilai(.3,-.3,.6,0);
+    const lengan=nilai(-2.3,-3.05,-.75,-.3), bilah=nilai(-.85,-1.15,1.66,1), condong=nilai(.3,-.3,.6,0);

```
