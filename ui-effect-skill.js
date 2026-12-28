// CHECKPOINT v5.68: cut-in Rival 0.7s, VFX ultimate 4 bos + Raja Kaktus, dt independen, shadowMode
// CHECKPOINT v5.65: telegraph bos, hantaman 2 lapis, Ultimate Rival 8 karakter
// CHECKPOINT v5.64: hitstop maks .04, triggerOugis(charId,isRival), efek megah, bersihkan garis map
// CHECKPOINT v5.63: EffectPool independen, resetAllEffects, loading 0.6s, cut-in baru, gurita Rahma
// CHECKPOINT v5.62 — lapisan efek ARENA 3D (tidak mengubah mekanik lama)
// [CHECKPOINT MODULE: FX_ARENA]
(()=>{
const T=THREE, ok=()=>A.on&&P&&boss&&G.state==='play', rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const pools=[], timers=[]; let tahan=0; const beku=s=>tahan=Math.max(tahan,s);
let hs=0; Object.defineProperty(G,'hitstop',{configurable:true,get:()=>hs,set:v=>{ hs=Math.min(v,.04); }});
const after=(t,f)=>timers.push({t,f});
function Pool(max){
  const m=new T.InstancedMesh(new T.TetrahedronGeometry(1),new T.MeshBasicMaterial(),max), d=new T.Object3D(), c=new T.Color(), L=[]; let n=0;
  m.frustumCulled=false; d.scale.setScalar(0); d.updateMatrix(); for(let i=0;i<max;i++){ m.setMatrixAt(i,d.matrix); m.setColorAt(i,c); L.push({t:0}); } scene.add(m);
  const api={ mesh:m, emit(x,y,z,w,o={}){ const i=n++%max, q=L[i]; Object.assign(q,{x,y,z,vx:0,vy:0,vz:0,g:0,s:.12,sx:1,sy:1,b:0,life:.7},o); q.t=q.life; m.setColorAt(i,c.set(w)); m.instanceColor.needsUpdate=true; },
    update(dt){ L.forEach((q,i)=>{ if(q.t<=0) return; q.t-=dt; q.vy-=q.g*dt; q.x+=q.vx*dt; q.y+=q.vy*dt; q.z+=q.vz*dt; if(q.y<.05){ q.y=.05; q.vy*=-q.b; }
      const s=q.t>0?q.s*Math.min(1,q.t/q.life*2):0; d.position.set(q.x,q.y,q.z); d.scale.set(s*q.sx,s*q.sy,s); d.rotation.set(q.sx>1?0:q.t*6,0,q.sx>1?0:q.t*4); d.updateMatrix(); m.setMatrixAt(i,d.matrix); }); m.instanceMatrix.needsUpdate=true; },
    clear(){ L.forEach(q=>q.t=Math.min(q.t,.001)); this.update(.01); } };
  pools.push(api); return api;
}
const pool=Pool(160);
const hemat=()=>['mati','hemat'].includes((window.gameSettings||{}).shadowMode)||!!save.ringan;
const guncang=v=>{ G.guncang=Math.max(G.guncang||0,v); };
const spray=(x,y,z,w,n,v=6,o={})=>{ if(hemat()) n=Math.ceil(n/2); for(let i=0;i<n;i++) pool.emit(x,y,z,pick([].concat(w)),{vx:rnd(-v,v),vy:rnd(0,v),vz:rnd(-v,v),g:9,...o}); };
// objek sementara
const GEO={box:new T.BoxGeometry(1,1,1),ball:new T.SphereGeometry(1,10,8),cone:new T.ConeGeometry(1,1,6),ring:new T.TorusGeometry(1,.07,6,32),arc:new T.RingGeometry(.65,1,24,1,0,2.4),disc:new T.CircleGeometry(1,24),cyl:new T.CylinderGeometry(1,1,1,16,1,true),dome:new T.IcosahedronGeometry(1,1)};
const live=[];
function fx(dur,x,y,z,anim){ const g=new T.Group(); g.position.set(x,y,z); scene.add(g); live.push({g,t:0,dur,anim}); return g; }
function add(g,k,w,sx,sy,sz,x=0,y=0,z=0,op=1,wire){ const m=new T.Mesh(GEO[k],new T.MeshBasicMaterial({color:w,transparent:op<1,opacity:op,side:2,wireframe:!!wire,depthWrite:op===1})); m.scale.set(sx,sy,sz); m.position.set(x,y,z); g.add(m); return m; }
const drop=o=>{ scene.remove(o.g); o.g.traverse(m=>m.material&&m.material.dispose()); };
const ring=(x,z,w,r,dur=.5,y=.15)=>{ const g=fx(dur,x,y,z,k=>g.scale.setScalar(.2+r*k)); add(g,'ring',w,1,1,1).rotation.x=Math.PI/2; };
const petir=(x,z,w)=>{ const g=fx(.18,x,0,z); let px=0; for(let i=0;i<5;i++){ const nx=rnd(-.5,.5), m=add(g,'box',w,.14,1.3,.14,(px+nx)/2,.6+i*1.2); m.rotation.z=(px-nx)/1.2; px=nx; } };
// pilar cahaya + cincin ganda + percikan naik
function megah(x,z,w,k=1){ const g=fx(.55,x,0,z,t=>{ g.scale.set(1+t,1,1+t); g.children.forEach(m=>m.material.opacity=(1-t)*.5); });
  add(g,'cyl',w,.9*k,5*k,.9*k,0,2.5*k,0,.5); add(g,'disc',w,2.4*k,2.4*k,1,0,.1,0,.4).rotation.x=-1.571;
  ring(x,z,w,4*k); ring(x,z,0xffffff,2.6*k,.35); spray(x,.3,z,[w,0xffffff],Math.round(10*k),3,{g:-4,s:.16}); }
// overlay layar
const el=css=>{ const e=document.createElement('div'); e.style.cssText='position:fixed;pointer-events:none;'+css; document.body.appendChild(e); return e; };
const vig=el('inset:0;z-index:4;opacity:0;transition:opacity .2s;background:radial-gradient(circle,transparent 45%,#000c)');
function zoom(z){ const a=camera.zoom, t0=performance.now(); (function f(t){ const k=Math.max(0,Math.min(1,(t-t0)/250)); camera.zoom=a+(z-a)*k; camera.updateProjectionMatrix(); if(k<1) requestAnimationFrame(f); })(t0); }
// ===== 8 ULTIMATE =====
const E={
dito(x,z,b){ const g=fx(.9,x,1,z,(k,dt)=>{ g.position.set(P.x,1,P.z); g.rotation.y+=dt*14; spray(P.x,1,P.z,[0xffffff,0xffa020],2,7); }); [[0xffffff,2],[0xff8a1f,2.5]].forEach(([w,r])=>add(g,'ring',w,r,r,r).rotation.x=Math.PI/2);
  spray(x,.3,z,0x8d8880,14,6,{s:.25,b:.4}); pita(x,z,b.x,b.z,'#ffa51f'); },
eja(x,z,b){ [-3,3].forEach(s=>{ const g=fx(1.1,x+s,0,z,k=>g.scale.setScalar(Math.min(1,k*6)*(1+Math.sin(k*40)*.06))); add(g,'box',0x17151c,1.8,3,1.2,0,1.5); [.9,2.2].forEach(y=>add(g,'disc',0x41d9ff,.55,.55,1,0,y,.62)); });
  [0xffe04a,0xa04fff,0x41d9ff].forEach((w,i)=>after(i*.18,()=>{ ring(x,z,w,9); petir(b.x+rnd(-2,2),b.z+rnd(-2,2),w); spray(x,2,z,w,8,5,{g:-1,sy:2.4}); })); },
rahma(x,z,b){ const o=fx(.55,b.x,7,b.z,k=>{ o.position.y=7-5.5*k*k; o.scale.setScalar(1+k*.4); }); add(o,'ball',0xff5fae,1.4,1.3,1.4); [-.45,.45].forEach(q=>add(o,'ball',0x1d1015,.18,.24,.12,q,.2,1.3)); for(let i=0;i<8;i++){ const a=i*.785; add(o,'cone',0xff7fc0,.35,1.4,.35,Math.sin(a)*1.3,-.9,Math.cos(a)*1.3).rotation.set(Math.cos(a)*2.4,0,-Math.sin(a)*2.4); }
  for(let i=0;i<8;i++){ const g=fx(.8,b.x+rnd(-2,2),rnd(.5,2.5),b.z+rnd(-2,2),k=>g.scale.setScalar(.3+k)); add(g,'ball',pick([0xffc4de,0xc9b8ff,0xbdf0e0]),1,.8,1,0,0,0,.55); }
  for(let i=0;i<5;i++){ const g=fx(.7,b.x+rnd(-3,3),rnd(1,4),b.z,k=>g.scale.setScalar(Math.sin(k*3.14))); add(g,'box',0xffffff,.1,1,.1); add(g,'box',0xffffff,1,.1,.1); }
  spray(b.x,2,b.z,[0x4ade80,0xff3b4f],18,7,{s:.22,b:.5}); const r=fx(2,b.x,4.6,b.z,(k,dt)=>{ if(boss) r.position.set(boss.m.position.x,4.6,boss.m.position.z); r.rotation.y+=dt*6; }); add(r,'ring',0x4ade80,1,1,1).rotation.x=1.3; },
dori(x,z,b){ [-2.4,2.4].forEach(s=>{ const g=fx(.9,x+s,0,z); add(g,'box',0x0c0d14,.8,1.5,.5,0,.9); add(g,'ball',0x0c0d14,.4,.4,.4,0,2);
   for(let i=0;i<4;i++) after(i*.13,()=>{ const f=fx(.08,x+s,1.3,z); add(f,'ball',0x5cc8ff,.45,.45,.45); pita(x+s,z,b.x,b.z,'#5cc8ff'); }); });
  const d=fx(1,b.x,.12,b.z); add(d,'disc',0x2f7bff,2.6,2.6,1,0,0,0,.45).rotation.x=-1.571; spray(b.x,5,b.z,0xffffff,14,3,{g:2,s:.3,sy:.2,life:1.4}); floatText('STUN!',b.x,4.4,b.z,'#8fd4ff'); },
pigo(x,z,b){ const s=fx(.3,x,1.2,z,k=>s.rotation.z=2-k*3.5); add(s,'arc',0xff6fb0,3.6,3.6,1,0,0,0,.8); add(s,'arc',0xffffff,3,3,1,0,0,.02);
  const dx=b.x-x, dz=b.z-z, g=fx(.6,x,0,z,k=>{ g.position.set(x+dx*k*1.3,Math.abs(Math.sin(k*20))*.2,z+dz*k*1.3); spray(g.position.x,.2,g.position.z,0xc9a58a,1,2); }); g.rotation.y=Math.atan2(dx,dz);
  add(g,'ball',0xe8799f,1,.9,1.4,0,1.1); add(g,'ball',0xf08fb0,.6,.6,.6,0,1.2,1.4); [-.3,.3].forEach(q=>add(g,'cone',0xfff2d8,.12,.5,.12,q,1,1.95));
  for(let i=1;i<4;i++) after(i*.14,()=>retakNyala(x+dx*i/3,z+dz*i/3,2,0xff4fa0,0xffd0e6,1.2,6)); },
kevin(x,z,b){ const p=fx(.8,b.x,7,b.z,(k,dt)=>p.rotation.y+=dt*5); add(p,'ring',0xffd23c,2.2,2.2,2.2).rotation.x=1.571; add(p,'ring',0x8a0f10,3,3,3).rotation.x=1.571;
  const t=fx(.55,b.x,.15,b.z); add(t,'ring',0xff2222,2.4,2.4,2.4).rotation.x=1.571; add(t,'box',0xff2222,6,.03,.12); add(t,'box',0xff2222,.12,.03,6);
  const m=fx(.5,b.x,7,b.z,k=>{ m.position.y=7-6*k; spray(b.x,m.position.y,b.z,[0x2a2222,0xff6a1f],2,2,{g:-2,s:.35}); }); add(m,'dome',0xff5a14,1.1,1.1,1.1);
  after(.5,()=>{ retakNyala(b.x,b.z,5,0xff5a14,0xffd23c,1.8); spray(b.x,.5,b.z,0x1d1818,14,4,{g:-2,s:.5,life:1.2}); }); },
erling(x,z,b){ const g=fx(1,x,0,z-1.5,k=>g.scale.setScalar(Math.min(1,k*5))); add(g,'box',0xffcc33,2.4,2.4,.8,0,2.6,0,.4); add(g,'ball',0xffcc33,.8,.9,.8,0,4.6,0,.4); [-1.7,1.7].forEach(s=>add(g,'ball',0xffe27a,.9,.7,.9,s,3.6,0,.4));
  const d=fx(.7,x,0,z,k=>d.scale.setScalar(1+k*6)); add(d,'dome',0xffd84a,1,1,1,0,0,0,.6,1);
  for(let i=0;i<5;i++) petir(x+Math.sin(i*1.26)*5,z+Math.cos(i*1.26)*5,0xffd84a);
  nanti(.4,()=>{ if(ok()&&(boss.sh>0||boss.brk>0)) hantam(40,{noEn:1}); }); },
kenzo(x,z,b){ [.7,-.7].forEach((r,i)=>after(i*.14,()=>{ const g=fx(.3,b.x,2,b.z,k=>g.scale.set(Math.min(1,k*5),1-k,1)); g.rotation.z=r; add(g,'box',0x3a0208,10,.6,.05); add(g,'box',0xc0101c,9.6,.32,.08); add(g,'box',0xffffff,9,.1,.12); }));
  const f=el('inset:0;z-index:5;mix-blend-mode:multiply;background:radial-gradient(circle,#ff2030,#1a0004 70%)'); setTimeout(()=>f.remove(),90); retakNyala(b.x,b.z,6,0xc0101c,0xff5060,1.6); }
};
Object.keys(E).forEach(id=>{ const asli=ULT[id]; ULT[id]=()=>{ asli(); if(!ok()) return;
  vig.style.opacity=1; zoom(1.18); megah(P.x,P.z,J[id][3],1.2);
  setTimeout(()=>{ vig.style.opacity=0; zoom(1); },1200);
  after(.05,()=>{ if(!boss) return; E[id](P.x,P.z,boss.m.position.clone()); for(let i=0;i<6;i++) after(i*.09,()=>{ const g=fx(.25,P.x,0,P.z); add(g,'ball',J[id][3],.5,.9,.5,0,1,0,.3); }); });
  after(.6,()=>{ if(!boss) return; const p=boss.m.position; G.guncang=.6; G.hitstop=.07; ring(p.x,p.z,0xffffff,8); megah(p.x,p.z,J[id][3],1.5); retakNyala(p.x,p.z,4,0x6b5a4a,0xd8c8a8,1.2,7); }); }; });
// ===== BOSS STAGE =====
const tip=s=>$('bossTip').textContent=s; let dorongan=null; const skulls=[];
// ----- alat VFX: semua berjalan di EffectPool (dt sendiri) -----
const T_ULT=.95, PUTIH=0xffffff;
// serangan yang belum keluar batal bila bos mati / stun / break; yang sudah keluar tetap bergerak
const nantiBos=(b,t,f)=>after(t,()=>{ if(boss===b&&!(b.brk>0)&&!(b.stun>0)) f(); });
const pudar=(g,k,mulai=.6)=>{ const a=k<mulai?1:(1-k)/(1-mulai); g.traverse(m=>{ if(!m.material) return; if(m.userData.op===undefined) m.userData.op=m.material.opacity; m.material.opacity=m.userData.op*a; }); };
// reaksi lantai sementara
function lantai(x,z,w,r,dur,op=.4){ const g=fx(dur,x,.04,z,k=>pudar(g,k)); add(g,'disc',w,r,r,1,0,0,0,op).rotation.x=-1.571; return g; }
// duri 2 lapis: pinggiran pekat + inti putih di ujung
function duri(g,w,x,z,t,r=.28,cx=0,cz=0){ const d=new T.Group(); d.position.set(x,0,z); d.rotation.set(cz,0,cx); g.add(d); add(d,'cone',w,r,t,r,0,t/2,0); add(d,'cone',PUTIH,r*.42,t*.45,r*.42,0,t*.82,0); }
const tumbuh=(x,z,dur,isi)=>{ const g=fx(dur,x,0,z,k=>g.scale.y=Math.max(.01,Math.min(1,k*9,(1-k)*4))); isi(g); return g; };
const NEW=[
 b=>{ tip('Root Cage!'); [[P.x,P.z],[P.x+rnd(-4,4),P.z+rnd(-4,4)]].forEach(([x,z])=>{ tanda(x,z,T_ULT,{r:1.9,d:14,warna:0x1f9e32});
     nantiBos(b,T_ULT,()=>{ lantai(x,z,0x1f7a2a,2.8,2.2); retakNyala(x,z,2.8,0x1f9e32,PUTIH,2,8); guncang(.4); spray(x,.3,z,[0x5a3a1e,0x3fae4a],10,5);
       tumbuh(x,z,1.3,g=>{ for(let i=0;i<8;i++){ const a=i*.785; duri(g,0x4a2e16,Math.sin(a)*1.4,Math.cos(a)*1.4,2.8,.3,Math.sin(a)*.4,-Math.cos(a)*.4); add(g,'cone',0x3fae4a,.1,.6,.1,Math.sin(a)*1.25,1.1,Math.cos(a)*1.25).rotation.set(Math.cos(a)*1.4,0,-Math.sin(a)*1.4); } }); }); }); return T_ULT; },
 (b,p,a)=>{ tip('Magma Core Beam!'); const x=p.x,z=p.z, sx=Math.sin(a), cz=Math.cos(a); tanda(x,z,T_ULT,{w:4.2,p:13,a,d:20,warna:0xe0480a});
   const r=fx(T_ULT,x+sx*1.2,2.4,z+cz*1.2,k=>r.scale.setScalar(.3+k*.8+Math.sin(k*40)*.08)); add(r,'ball',0xff5a0a,.9,.6,.9,0,0,0,.7); add(r,'ball',PUTIH,.45,.3,.45);
   nantiBos(b,T_ULT,()=>{ guncang(.6); const g=fx(.6,x,1.6,z,k=>{ g.scale.set(1+Math.sin(k*30)*.08,1,Math.min(1,k*5)); pudar(g,k); }); g.rotation.y=a;
     [[0xd63a04,2.3,.6],[0xff9a1f,1.5,.8],[PUTIH,.6,.95]].forEach(([w,q,op])=>add(g,'cone',w,q,13,q*.6,0,0,6.5,op).rotation.x=-1.571);
     for(let i=1;i<=5;i++){ lantai(x+sx*i*2.4,z+cz*i*2.4,i%2?0xff5a0a:0xb81e04,2.1,2.4,.45); }
     retakNyala(x+sx*6,z+cz*6,4,0xd63a04,0xffd23c,2,8);
     for(let i=0;i<(hemat()?16:34);i++){ const v=rnd(9,18), q=a+rnd(-.2,.2); pool.emit(x,2,z,pick([0xffd23c,0xff6a1f,0x8d8076]),{vx:Math.sin(q)*v,vz:Math.cos(q)*v,vy:rnd(-2,3),s:rnd(.2,.4),g:9,b:.3}); } }); return T_ULT; },
 b=>{ tip('Blizzard Push!'); const dir=pick([-1,1]); dorongan={t:T_ULT+1.6,dir}; const es=lantai(0,0,0xdff6ff,R,4.5,.32);
   for(let i=0;i<3;i++){ let x=P.x+dir*i*2.6, z=P.z+rnd(-3,3); const l=Math.hypot(x,z); if(l>R-1.5){ x*=(R-1.5)/l; z*=(R-1.5)/l; } tanda(x,z,T_ULT+i*.25,{r:1.8,d:12,warna:0x1b7fd1});
     after(T_ULT+i*.25-.4,()=>{ if(boss!==b||b.brk>0||b.stun>0) return; const c=fx(.4,x,9,z,k=>c.position.y=9-8*k*k); add(c,'dome',0x2f9be8,1.3,1.6,1.3,0,0,0,.75); add(c,'dome',PUTIH,.7,.9,.7);
       after(.4,()=>{ guncang(.5); lantai(x,z,PUTIH,2.4,2.5,.5); retakNyala(x,z,2.4,0x1b7fd1,PUTIH,1.6,7); spray(x,.6,z,[0x9ff6ff,PUTIH],14,7,{s:.25,b:.3}); }); }); } return T_ULT+.5; },
 b=>{ if(b.hp>b.max*.4) return 0; tip('Bone Prison & Summon!'); [0,P.x>0?-3.8:3.8].forEach(o=>{ const x=P.x+o, z=P.z-6; tanda(x,z,T_ULT,{w:2.4,p:12,a:0,d:16,warna:0x6a1080});
       nantiBos(b,T_ULT,()=>{ guncang(.5); for(let i=0;i<6;i++){ const zz=z+1+i*2; lantai(x,zz,i%2?0x4a0d5e:0x6e0a18,1.3,2.2,.45); if(i%2) retakNyala(x,zz,1.6,0x5a1070,0x9a1030,1.8,6); }
         tumbuh(x,z,1.2,g=>{ for(let i=0;i<6;i++) [-.6,.6].forEach(q=>duri(g,0xd8ccae,q,1+i*2,2,.26,q*.6)); }); }); });
   if(skulls.length<2) [-5,5].forEach(s=>{ const g=new T.Group(); add(g,'ball',0xe6dcc0,.6,.6,.6); [-.2,.2].forEach(q=>add(g,'ball',0xff2020,.12,.12,.12,q,.05,.52)); g.position.set(b.m.position.x+s,1,b.m.position.z); scene.add(g); skulls.push({g,t:5}); }); return T_ULT+.2; }
];
// Raja Kaktus: Desert Thorns & Sandstorm (mendarat bersamaan dengan ledakan asli, 2.2 dtk)
function durKaktus(b){ const x=b.m.position.x, z=b.m.position.z, arah=[.785,-.785];
  nantiBos(b,2.2-T_ULT,()=>{ tip('Desert Thorns & Sandstorm!'); arah.forEach(a=>tanda(x-Math.sin(a)*10,z-Math.cos(a)*10,T_ULT,{w:2.6,p:20,a,d:12,warna:0x2e8b2e}));
    nantiBos(b,T_ULT,()=>{ guncang(.9); lantai(x,z,0xc99a52,7,2.5,.45); retakNyala(x,z,8,0x8a5a20,PUTIH,2.2,11);
      arah.forEach(a=>{ for(let d=-9;d<=9;d+=3){ if(!d) continue; const qx=x+Math.sin(a)*d, qz=z+Math.cos(a)*d; if(Math.hypot(qx,qz)>R) continue; retakNyala(qx,qz,1.6,0x2e8b2e,0xd8ff9a,1.8,5); tumbuh(qx,qz,1.4,g=>{ duri(g,0x2e8b2e,0,0,2.6,.45); duri(g,0x2e8b2e,.6,.3,1.4,.25,-.4); duri(g,0x2e8b2e,-.6,-.3,1.4,.25,.4); }); } });
      [0,2.09,4.19].forEach(s=>tornado(x,z,s)); }); }); }
function tornado(x,z,s){ const g=fx(2.2,x,0,z,(k,dt)=>{ const a=s+k*3, r=3+k*7; g.position.set(x+Math.sin(a)*r,0,z+Math.cos(a)*r); g.children.forEach((m,i)=>{ m.rotation.z+=dt*(14-i); m.position.x=Math.sin(k*20+i)*.18; }); pudar(g,k);
    if(Math.random()<dt*(hemat()?8:22)) pool.emit(g.position.x+rnd(-1,1),rnd(.2,3),g.position.z+rnd(-1,1),0xe8c87a,{vx:rnd(-3,3),vz:rnd(-3,3),vy:rnd(1,3),s:.14}); });
  for(let i=0;i<6;i++) add(g,'ring',i%2?PUTIH:0xc99a52,.4+i*.28,.4+i*.28,3,0,.3+i*.65,0,.7).rotation.x=1.571; }
const HIAS=[p=>{ pita(p.x,p.z,P.x,P.z,'#ff2a20'); retakNyala(p.x,p.z,3,0x3fae4a,0xa8ff8a,.8,6); }, p=>spray(p.x,.3,p.z,0xb2a494,10,4),
 p=>{ ring(p.x,p.z,0x6ff0ff,7); spray(p.x,1,p.z,0x9ff6ff,12,6,{sy:2.5}); }, p=>{ pita(p.x-3,p.z,p.x+3,p.z+2,'#ff3040'); spray(p.x,1.5,p.z,[0x5a2a80,0x151018,0xff6a1f],14,3,{g:-2,s:.3}); }];
const sb=seranganBos;
seranganBos=function(){ const b=boss; if(!b||G.rahasia) return sb.apply(this,arguments);
  b.kn=(b.kn||0)+1; const p=b.m.position;
  if(b.kn%3===0){ const d=NEW[G.stage-1](b,p,Math.atan2(P.x-p.x,P.z-p.z)); if(d){ b.wind=d; b.t=d+1.3; megah(p.x,p.z,[0x1f9e32,0xe0480a,0x1b7fd1,0x6a1080][G.stage-1],.9); return; } }
  sb.apply(this,arguments); megah(p.x,p.z,[0x7dff6a,0xff8a1f,0x6ff0ff,0xff3040][G.stage-1],.9); HIAS[G.stage-1](p); };
// ===== BOSS RIVAL =====
const KATA={kai:'RASAKAN INI!',dito:'MINGGIRRRR!',pigo:'MINGGIRRRR!',eja:'RASAKAN INI!',kevin:'RASAKAN INI!',kenzo:'RASAKAN INI!',rahma:'TERIMA INI!',erling:'TERIMA INI!',dori:'GAS TERUSS!'};
const rival=()=>G.rahasia&&G.rahasia.t==='rival'; let cdSub=0, tipLama='';
function substitusi(){ const p=boss.m.position; spray(p.x,1.5,p.z,0xffffff,16,3,{g:-1,s:.5}); const s=fx(.6,p.x,.1,p.z); add(s,'disc',0x000000,1.5,1.5,1,0,0,0,.5).rotation.x=-1.571;
  let x=2*P.x-p.x, z=2*P.z-p.z; const l=Math.hypot(x,z); if(l>R-2){ x*=(R-2)/l; z*=(R-2)/l; } p.x=x; p.z=z;
  const g=fx(.45,x,2.1,z); const a=Math.atan2(P.x-x,P.z-z); g.rotation.y=a; [-.25,.25].forEach(q=>add(g,'ball',0xff1020,.16,.07,.1,q,0,.7)); tanda(x,z,.6,{r:2.4,d:12}); }
const gaya=document.createElement('style'); gaya.textContent='.cutin.rival{box-shadow:inset 0 0 0 3px #ff2030}.cutin.rival .pita{animation-name:ciPitaR;border-color:#ff2030}@keyframes ciPitaR{0%{transform:translateX(115%) rotate(5deg)}18%,82%{transform:translateX(0) rotate(5deg)}100%{transform:translateX(-120%) rotate(5deg)}}'; document.head.appendChild(gaya);
Object.entries(KATA).forEach(([id,t])=>OUGI_DATA[id][0]=t);
let elRival=null, tRival=0;
const tutupRival=()=>{ clearTimeout(tRival); if(elRival) elRival.remove(); elRival=null; };
window.triggerOugis=function(charId,isRival=false){
  if(!isRival){ if(save.cutin===false){ ougi(P.C); lepasUltimate(); } else mulaiCutin(); return; }
  console.log('[RIVAL OUGIS]',charId);
  const C=CHARS.find(c=>c.id===charId); if(!C) return;
  // banner rival selalu tampil (juga saat cut-in pemain dimatikan) sebagai peringatan sebelum serangan
  tutupRival(); beku(.7); const d=elRival=bangunCutin(C,.7); d.classList.add('rival'); if(hemat()) d.classList.add('hemat');
  d.style.zIndex=18; d.querySelector('.kalimat').textContent=KATA[C.id]; d.querySelector('.judul b').textContent='Rival '+C.name+' · '+OUGI_KHAS[C.id].julukan;
  tRival=setTimeout(tutupRival,720); };
gaya.textContent+='.cutin.hemat,.cutin.hemat *{box-shadow:none!important;text-shadow:none!important;filter:none!important}';
const h0=hantam;
hantam=function(d,o){ const r=h0.apply(this,arguments); if(r!==false&&rival()&&ok()&&cdSub<=0&&!(boss.brk>0)&&Math.random()<.2){ cdSub=7; substitusi(); } return r; };
const jr=jurus; jurus=function(n){ const c=P&&[P.c1,P.c2,P.c3].join(); const r=jr(n); if(ok()&&c!==[P.c1,P.c2,P.c3].join()) megah(P.x,P.z,J[P.C.id][3],.7); return r; };
// [CHECKPOINT MODULE: TELEGRAPH_565] telegraph >=.9 dtk, hantaman 2 lapis, shockwave elips
const warnaC=w=>new T.Color(w).getHex();
function hantaman(x,z,w,r=3){ w=warnaC(w);
  const e=fx(.55,x,.18,z,k=>{ e.scale.set((.3+k)*r,1,(.3+k)*r*.65); e.children.forEach(m=>m.material.opacity=1-k*k); });
  add(e,'ring',w,1.12,1.12,3,0,0,0,.99).rotation.x=Math.PI/2; add(e,'ring',0xffffff,.92,.92,1.5,0,.02,0,.99).rotation.x=Math.PI/2;
  const s=fx(.32,x,1.3,z,k=>{ s.rotation.y=k*4; s.scale.setScalar(.5+k*.7); s.children.forEach(m=>m.material.opacity=1-k); });
  add(s,'arc',w,r,r,1,0,0,0,.95).rotation.x=-1.571; add(s,'arc',0xffffff,r*.82,r*.82,1,0,.04,0,.99).rotation.x=-1.571;
  spray(x,.3,z,[w,0xffffff],8,5,{s:.18}); }
const td=tanda; tanda=function(x,z,dur,o){ td(x,z,Math.max(.9,dur),o); const t=tel[tel.length-1]; if(!t) return;
  const geo=o.r?new T.CircleGeometry(o.r,40):new T.PlaneGeometry(o.w,o.p).translate(0,o.p/2,0);
  const l=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0xfff27a})); geo.dispose(); l.rotation.x=Math.PI/2; l.position.y=.05; t.g.add(l); };
const ut=updateTanda; updateTanda=function(dt){ const lama=tel.slice(); ut(dt); if(G.state!=='play') return;
  lama.forEach(t=>{ if(tel.includes(t)) return; const o=t.o, j=o.r?0:o.p*.55; hantaman(t.x+Math.sin(o.a||0)*j,t.z+Math.cos(o.a||0)*j,o.warna||GLOW[G.stage-1],o.r?o.r*1.2:Math.max(2.5,o.w*1.4)); }); };
// gelinding & putaran bos: diberi ancang-ancang .9 dtk
const ubt=updateBos; updateBos=function(dt){ const b=boss;
  if(b&&!(b.brk>0)) ['roll','spin'].forEach(n=>{ const q=b[n]; if(!q||q.siap) return; q.siap=1; b[n]=0; b.wind=Math.max(b.wind||0,.9); b.t=Math.max(b.t,2.1); const p=b.m.position;
    const g=fx(.9,p.x,.12,p.z,k=>g.scale.setScalar(.4+.6*k)); add(g,'disc',0xff1212,4.8,4.8,1,0,0,0,.45).rotation.x=-1.571; add(g,'ring',0xfff27a,4.8,4.8,2).rotation.x=1.571;
    after(.9,()=>{ if(boss===b&&!(b.brk>0)) b[n]=q; }); });
  ubt(dt);
  if(boss&&G.rahasia&&G.rahasia.t==='kaktus'){ const c=boss.state==='charge'; if(c&&!boss.ultX) durKaktus(boss); boss.ultX=c; } };
window.telRival=function(b,s,id,ulti){ const p=b.m.position, w=warnaC(J[id][3]), aim=s.aim={x:P.x,z:P.z}, dur=s.m[1];
  const g=fx(dur,p.x,.14,p.z,k=>{ if(boss!==b) return; if(k<.55){ aim.x=P.x; aim.z=P.z; } g.position.set(p.x,.14,p.z); g.rotation.y=Math.atan2(aim.x-p.x,aim.z-p.z); isi.scale.z=Math.max(.01,k)*12; isi.position.z=isi.scale.z/2; });
  add(g,'box',0xff1212,2.6,.02,12,0,0,6,.3); const isi=add(g,'box',0xff3020,2.4,.03,.1,0,.02,0,.6); [-1.3,1.3].forEach(x=>add(g,'box',0xfff27a,.12,.05,12,x,.03,6));
  add(g,'ring',w,ulti?3.6:2.2,ulti?3.6:2.2,3).rotation.x=1.571;
  if(ulti){ megah(p.x,p.z,w,1.4); triggerOugis(id,true); } };
window.bidikRival=function(s,f,p,id){ const x=P.x,z=P.z,a=s.aim; if(a){ P.x=a.x; P.z=a.z; } try{ f(); } finally{ P.x=x; P.z=z; } const q=a||P, dx=q.x-p.x, dz=q.z-p.z, l=Math.hypot(dx,dz)||1, j=Math.min(l,3); hantaman(p.x+dx/l*j,p.z+dz/l*j,J[id][3],s.last===4?5:3); };
window.intiPutih=function(g){ const L=[]; g.traverse(m=>m.isMesh&&L.push(m)); L.forEach(m=>{ const c=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0xffffff,side:2,depthTest:false,transparent:true,opacity:.9})); c.scale.setScalar(.5); c.renderOrder=5; m.add(c); }); };
// ===== LOOP =====
const K=window.KNFX={Pool,duel:rival,wajah:{},ok};
let aura=0, brkLama=false;
const up=update;
update=function(raw){ const dt=Math.min(raw,.05); if(tahan>0){ tahan-=dt; return; } up(dt);
  if(!ok()) return;
  const r=rival()&&boss.r35; if(r){ const id=G.rahasia.id, q=boss.m.position, f=r.fase+r.last;
    if(f!==tipLama){ tipLama=f; if(r.fase==='siap'){ megah(q.x,q.z,J[id][3],r.last===4?1.4:.6); } else if(r.fase==='aksi') megah(q.x,q.z,J[id][3],1); } } const b=boss, p=b.m.position; cdSub-=dt; aura-=dt;
  if(aura<=0){ aura=.12; if(b.roll||b.spin){ ring(p.x,p.z,0xff8a1f,3,.3); spray(p.x,.3,p.z,0xb2a494,4,3); }
    if(!G.rahasia&&G.stage===4&&b.hp<b.max*.4) spray(p.x+rnd(-1,1),rnd(.5,3),p.z,[0x7a0a14,0x3a0208],2,1,{g:-3,s:.25}); }
  const br=b.brk>0; if(br&&!brkLama){ spray(p.x,2.5,p.z,[0xffffff,0xffd84a],24,9); const s=$('shBar').parentNode; s.animate&&s.animate([{filter:'brightness(4)',transform:'scale(1.15)'},{filter:'none',transform:'none'}],450); } brkLama=br;
};
// badai & tengkorak: tetap bergerak walau bos stun/break
function gerakBebas(dt){ if(!ok()) return;
  if(dorongan){ dorongan.t-=dt; P.x+=dorongan.dir*3*dt; const l=Math.hypot(P.x,P.z); if(l>R-1){ P.x*=(R-1)/l; P.z*=(R-1)/l; }
    for(let i=0;i<2;i++) pool.emit(P.x-dorongan.dir*9,rnd(.3,4),P.z+rnd(-6,6),0xffffff,{vx:dorongan.dir*18,sx:4,s:.1,life:.9}); if(dorongan.t<=0) dorongan=null; }
  for(let i=skulls.length-1;i>=0;i--){ const s=skulls[i], q=s.g.position, dx=P.x-q.x, dz=P.z-q.z, l=Math.hypot(dx,dz)||1; s.t-=dt; q.x+=dx/l*5.5*dt; q.z+=dz/l*5.5*dt; s.g.rotation.y=Math.atan2(dx,dz);
    const tebas=P.an>0&&l<2.8; if(l<1||tebas||s.t<=0){ if(!tebas&&l<1) hurt(8); spray(q.x,1,q.z,0xe6dcc0,8,5); drop(s); skulls.splice(i,1); } } }
// ===== EffectPool GLOBAL: loop & dt sendiri =====
function tick(dt){ gerakBebas(dt); pools.forEach(q=>q.update(dt));
  for(let i=timers.length-1;i>=0;i--){ const q=timers[i]; if(q&&(q.t-=dt)<=0){ timers.splice(i,1); q.f(); } }
  for(let i=live.length-1;i>=0;i--){ const o=live[i]; o.t+=dt; if(o.anim) o.anim(Math.min(1,o.t/o.dur),dt); if(o.t>=o.dur){ drop(o); live.splice(i,1); } } }
// efek bawaan game dibekukan hitstop: teruskan visualnya di sini
function lanjutLama(dt){ particles(dt); efekUpdate(dt);
  for(let i=fxA.length-1;i>=0;i--){ const f=fxA[i]; f.t+=dt; f.f(Math.min(1,f.t/f.dur),dt); if(G.state!=='play') return; if(f.t>=f.dur){ lepasA(f.m); fxA.splice(i,1); } }
  for(let i=sementara.length-1;i>=0;i--){ const q=sementara[i]; q.t+=dt; q.f&&q.f(Math.min(1,q.t/q.umur),dt); if(G.state!=='play') return; if(q.t>=q.umur){ q.g.parent&&q.g.parent.remove(q.g); sementara.splice(i,1); } } }
let lalu=performance.now();
(function loop(now){ requestAnimationFrame(loop); const dt=Math.max(0,Math.min(.05,(now-lalu)/1000)); lalu=now;
  if(G.state==='pause'||(G.state==='play'&&tahan>0)) return; tick(dt); if(A.on&&P&&boss&&G.state==='play'&&G.hitstop>0) lanjutLama(dt); })(lalu);
window.EffectPool={after,particles:pool,live,update:tick};
window.resetAllEffects=function(){ tutupRival(); timers.length=0; pools.forEach(q=>q.clear()); live.splice(0).forEach(drop); skulls.splice(0).forEach(drop); dorongan=null; tipLama=''; tahan=0; pel.splice(0).forEach(q=>scene.remove(q.g)); shots.forEach(q=>release(q.m)); shots=[]; teles.forEach(q=>release(q.m)); teles=[]; cdSub=0; brkLama=false;
  particles(99); fxA.splice(0).forEach(f=>lepasA(f.m)); sementara.splice(0).forEach(q=>q.g.parent&&q.g.parent.remove(q.g)); bfx.forEach(f=>scene.remove(f.g)); bfx=[];
  document.querySelectorAll('.kn-fx,.fx-arena,.cutin.rival,.fl,.fx,.kh,.kilat,.duar').forEach(e=>e.remove());
  G.hitstop=G.guncang=G.slow=0; vig.style.opacity=0; A.cam=null; A.zoom=0; camera.zoom=1; camera.clearViewOffset(); camera.updateProjectionMatrix(); K.resetMap&&K.resetMap(); };
let layar=null, tutup=0;
function muat(){ if(!layar){ layar=el('inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#17100c;color:#ffd978;font:800 22px system-ui'); layar.style.pointerEvents='auto'; layar.textContent='Memuat arena…'; }
  clearTimeout(tutup); tutup=setTimeout(()=>{ layar.remove(); layar=null; },600); }
const masuk=masukArena; masukArena=function(){ resetAllEffects(); muat(); const r=masuk.apply(this,arguments); beku(.6); return r; };
const keluar=bersihArena; bersihArena=function(){ const tadi=A.on; keluar.apply(this,arguments); if(tadi){ muat(); resetAllEffects(); layar.textContent='Memuat…'; } };
// [CHECKPOINT MODULE: VFX_KAI_567]
const CY=0x00e5ff, PK=0xff2a85, TEAL=0x14b8a6;
const MUKA_KAI='data:image/jpeg;base64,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';
OUGI_DATA.kai[1]='#00a8c4'; Object.assign(OUGI_KHAS.kai,{warna:['#00e5ff','#ff2a85'],tebas:'#00e5ff'});
const kanvas=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d')); return new T.CanvasTexture(c); };
const texGaris=kanvas(256,32,x=>{ x.fillStyle='#fff'; x.shadowColor='#fff'; x.shadowBlur=8; x.beginPath(); x.moveTo(4,16); x.quadraticCurveTo(128,4,252,16); x.quadraticCurveTo(128,28,4,16); x.fill(); });
const texSushi=kanvas(64,64,x=>{ x.font='48px serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText('🍣',32,36); });
const sprite=(g,map,color,w,h,rot=0)=>{ const s=new T.Sprite(new T.SpriteMaterial({map,color,rotation:rot,transparent:true,depthWrite:false,depthTest:false})); s.scale.set(w,h,1); g.add(s); return s; };
const pudarKai=(g,k)=>g.children.forEach(m=>m.material.opacity=1-k*k);
// tebasan neon: lapisan warna + inti putih
function sabet(x,y,z,w,len,rot,dur=.28){ const g=fx(dur,x,y,z,k=>{ g.scale.setScalar(.4+.6*Math.min(1,k*4)); pudarKai(g,k); }); sprite(g,texGaris,w,len,len*.16,rot); sprite(g,texGaris,0xffffff,len*.92,len*.05,rot); }
function lengkung(x,z,a,w,miring){ const g=fx(.3,x,1.2,z,k=>{ g.rotation.y=a+miring*(1.4-2.8*k); pudarKai(g,k); }); const m=add(g,'arc',w,2.3,2.3,1,0,0,0,.9); m.rotation.set(-1.571+miring*.5,0,.37); }
const air={
  basic(x,z,a){ lengkung(x,z,a,CY,1); after(.08,()=>lengkung(x,z,a,0x9ff6ff,-.6)); sabet(x+Math.sin(a),1.3,z+Math.cos(a),CY,3.4,.6); spray(x,1,z,[CY,0xffffff],10,4); },
  dash(x0,z0,ambil){ for(let i=0;i<6;i++) after(i*.035,()=>{ const [x,z]=ambil(); ring(x,z,TEAL,1.3,.35); spray(x,.3,z,[TEAL,CY,0xffffff],6,3); if(i%2) return;
      const g=fx(.6,x,.9,z,k=>{ g.position.y=.9+k*.6; pudarKai(g,k); }); sprite(g,texSushi,0xffffff,.7,.7); }); },
  surut(x,z,a,udara,y=0){ for(let i=1;i<=6;i++) after(i*.06,()=>{ const px=x+Math.sin(a)*i*1.5, pz=z+Math.cos(a)*i*1.5, h=udara?Math.max(.6,y*(1-i/6)):2.6+i*.2;
      const g=fx(.45,px,0,pz,k=>{ g.scale.y=Math.max(.05,Math.sin(Math.PI*Math.min(1,k+.15))); g.children.forEach(m=>m.material.opacity=(1-k)*.7); });
      add(g,'cone',CY,.9,h,.45,0,udara?y*(1-i/6):h/2,0,.7).rotation.x=udara?Math.PI:0; spray(px,udara?y*(1-i/6)+.3:h,pz,[CY,0xffffff],5,3); }); },
  pusaran(x,z){ [1.6,2.7,3.8].forEach((r,i)=>{ const g=fx(.8,x,.35+i*.45,z,k=>{ g.rotation.y=k*(i%2?-11:11); g.scale.setScalar(.4+.6*Math.min(1,k*3)); g.children.forEach(m=>m.material.opacity=(1-k)*.85); });
      [0,2.09,4.19].forEach(q=>add(g,'arc',i===1?TEAL:CY,r,r,1,0,0,0,.85).rotation.set(-1.571,0,q)); }); ring(x,z,0xffffff,4.2,.5); spray(x,.3,z,[CY,TEAL,0xffffff],24,7); },
  badai(x,z){ for(let i=0;i<5;i++) after(i*.14,()=>{ const px=x+rnd(-1.2,1.2), pz=z+rnd(-1.2,1.2); sabet(px,1.6,pz,CY,5.5,.75); sabet(px,1.6,pz,PK,5.5,-.75); petir(px+rnd(-3,3),pz+rnd(-3,3),CY); spray(px,1.5,pz,[CY,PK],10,7); guncang(.25); });
    after(.82,()=>{ sabet(x,2,z,CY,14,.7,.6); sabet(x,2,z,PK,14,-.7,.6); megah(x,z,PK,1.6); ring(x,z,CY,9,.6); guncang(.7); }); }
};
// Rival: jurus dikenali dari namanya
const br0=window.bidikRival; window.bidikRival=function(s,f,p,id){ br0.apply(this,arguments); if(id!=='kai') return;
  const n=s.m[0], a=s.aim||P, sudut=Math.atan2(a.x-p.x,a.z-p.z);
  if(n==='Tebasan Lautan'){ air.dash(p.x,p.z,()=>[p.x,p.z]); after(.22,()=>{ if(boss) air.basic(p.x,p.z,sudut); }); }
  else if(n==='Pasang Surut') air.surut(p.x,p.z,sudut,p.y>.4,p.y);
  else if(n==='Pusaran Jangkar') [0,.45].forEach(t=>after(t,()=>{ if(boss) air.pusaran(p.x,p.z); }));
  else air.badai(a.x,a.z); };
// Pemain: aktif setelah moveset Kai dibuka
const kai=()=>ok()&&P.C.id==='kai';
const at0=attack; attack=function(){ const c=kai()&&P.cd, r=at0.apply(this,arguments); if(kai()&&P.cd>c) air.basic(P.x,P.z,P.face); return r; };
const ds0=dash; dash=function(){ const c=kai()&&P.dcd, x=P&&P.x, z=P&&P.z, r=ds0.apply(this,arguments); if(kai()&&P.dcd>c) air.dash(x,z,()=>[P.x,P.z]); return r; };
const jk0=jurus; jurus=function(n){ const c1=kai()&&P.c1, c2=kai()&&P.c2, r=jk0.apply(this,arguments); if(!kai()) return r;
  const y=P.m.position.y; if(P.c1>c1) air.surut(P.x,P.z,P.face,y>.4,y); if(P.c2>c2) air.pusaran(P.x,P.z); return r; };
const tg0=window.triggerOugis; window.triggerOugis=function(id,isRival=false){ const r=tg0.apply(this,arguments); if(!isRival&&kai()) after(.1,()=>air.badai(boss.m.position.x,boss.m.position.z)); return r; };
// Cut-In: wajah menyeringai + latar ombak & kilat
const ombak=(w,y)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="100"><path d="M0 '+y+'q30-30 60 0t60 0t60 0t60 0V100H0Z" fill="'+w+'"/></svg>')+'") repeat-x';
const cssKai=document.createElement('style'); cssKai.textContent='.cutin .pita img{width:clamp(72px,22vmin,130px);aspect-ratio:1;border:4px solid #fff;border-radius:50%;flex:none}@media (max-height:500px){.cutin .pita img{width:52px}}'
 +'.cutin .laut{left:0;right:0;bottom:0;height:34%;opacity:.75;background:'+ombak('#00e5ff',45)+';animation:kaiOmbak .7s linear infinite}@keyframes kaiOmbak{to{background-position-x:240px}}'
 +'.cutin .kilat-kai{inset:0;background:#00e5ff;clip-path:polygon(18% 0,26% 0,19% 30%,25% 30%,12% 68%,16% 38%,10% 38%);animation:kaiKilat .35s steps(2) 2}.cutin .kilat-kai+.kilat-kai{transform:scaleX(-1);animation-delay:.12s}@keyframes kaiKilat{from{opacity:.9}to{opacity:0}}';
document.head.appendChild(cssKai);
const bc0=bangunCutin; bangunCutin=function(C,durasi){ const d=bc0.apply(this,arguments); if(C.id!=='kai') return d;
  const img=new Image(); img.src=MUKA_KAI; img.alt='Wajah Kai menyeringai'; d.querySelector('.pita svg').replaceWith(img);
  d.querySelector('.judul span').textContent='Badai Samudra: Slash!';
  const pita=d.querySelector('.pita'); ['laut','kilat-kai','kilat-kai'].forEach(c=>{ const e=document.createElement('div'); e.className=c; d.insertBefore(e,pita); }); return d; };
})();
