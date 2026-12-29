# Perubahan v5.73 (- lama, + baru)

## index.html
```diff
@@ -205,0 +206,4 @@
+const KILAT=new Map(); // material -> emissive asli (disimpan per material, bukan per mesh)
+const pulihKilat=()=>{ KILAT.forEach((e,m)=>m.emissive.copy(e)); KILAT.clear(); if(boss) boss.flash=0; };
+// salin material milik Rival agar kilatnya tidak menular ke model pemain/Lobby
+const pisahMaterial=m=>{ if(m.userData.pisah) return; m.userData.pisah=1; const peta=new Map(); m.traverse(o=>{ const a=o.material; if(!a||Array.isArray(a)||!a.emissive) return; let c=peta.get(a); if(!c){ c=a.clone(); c.asalStd=a.asalStd; peta.set(a,c); } o.material=c; }); };
@@ -3272 +3276 @@
-  b.flash=Math.max(0,(b.flash||0)-dt); m.traverse(o=>{ const e=o.material&&o.material.emissive; if(e){ if(!o.userData.e0) o.userData.e0=e.clone(); if(b.flash>0) e.setRGB(.8,.8,.8); else e.copy(o.userData.e0); } });
+  b.flash=Math.max(0,(b.flash||0)-dt); if(G.rahasia&&G.rahasia.t==='rival') pisahMaterial(m); m.traverse(o=>{ const a=o.material, e=a&&a.emissive; if(!e) return; if(b.flash>0){ if(!KILAT.has(a)) KILAT.set(a,e.clone()); e.setRGB(.8,.8,.8); } else if(KILAT.has(a)){ e.copy(KILAT.get(a)); KILAT.delete(a); } });
@@ -4422 +4426,2 @@
-const bersihN=clearRun; clearRun=function(){ buang(); bersihN(); }; // restart: buang sisa finisher & kuncinya
+const bersihN=clearRun; clearRun=function(){ buang(); pulihKilat(); bersihN(); };
+const tampil0=show; show=function(id){ if(id==='menu') pulihKilat(); return tampil0.apply(this,arguments); }; // restart: buang sisa finisher & kuncinya

```
