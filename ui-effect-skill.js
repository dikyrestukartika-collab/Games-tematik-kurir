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
let fotoKai=null; // kepala low-poly dirender dari model 3D dalam game
function mukaKai(){ if(fotoKai) return fotoKai; const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}); r.setSize(256,256);
  const s=new T.Scene(), m=buildChar('kai'), d=m.userData; (d.smoke||[]).forEach(o=>o.visible=false); if(d.weapon) d.weapon.visible=false;
  const l=new T.DirectionalLight(0xffffff,.7); l.position.set(2,3,5); s.add(m,new T.HemisphereLight(0xffffff,0x446677,.9),l); m.updateMatrixWorld(true);
  const atas=new T.Box3().setFromObject(d.rig).max.y, c=new T.OrthographicCamera(-.75,.75,.75,-.75,.1,20); c.position.set(0,atas-.65,6); r.render(s,c);
  fotoKai=r.domElement.toDataURL(); r.dispose(); r.forceContextLoss(); return fotoKai; }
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
// [CHECKPOINT MODULE: KAI_ANIM_569]
const texAir=kanvas(256,128,x=>{ const g=x.createLinearGradient(0,0,0,128); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.3,'rgba(0,229,255,.85)'); g.addColorStop(1,'rgba(13,148,136,0)'); x.fillStyle=g; x.fillRect(0,0,256,128);
  x.strokeStyle='rgba(255,255,255,.7)'; x.lineWidth=3; for(let y=28;y<120;y+=18){ x.beginPath(); for(let i=0;i<=256;i+=8) x.lineTo(i,y+Math.sin(i/256*Math.PI*6+y)*7); x.stroke(); }
  x.fillStyle='#fff'; for(let i=0;i<90;i++){ x.beginPath(); x.arc(Math.random()*256,Math.random()**2*55,1+Math.random()*4,0,7); x.fill(); } });
texAir.wrapS=T.RepeatWrapping;
const bahanAir=(op,add)=>new T.MeshBasicMaterial({map:texAir,transparent:true,opacity:op,side:2,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});
const geoBusur=new T.CylinderGeometry(1,.75,1,32,1,true,-1.3,2.6), geoCincin=new T.CylinderGeometry(1,.7,1,40,1,true);
function ombakMesh(x,y,z,geo,r,t,a,dur,gerakan){ const m=new T.Mesh(geo,bahanAir(.95)); const g=fx(dur,x,y,z,k=>{ m.material.opacity=Math.max(0,1-k*k); gerakan(g,k); if(k>.97) m.material.dispose(); }); m.scale.set(r,t,r); g.rotation.y=a; g.add(m); return g; }
const kaiTebas=(x,z,a)=>{ ombakMesh(x,.9,z,geoBusur,1,1.3,a,.55,(g,k)=>{ const s=1.2+k*4; g.scale.set(s,1,s); }); sabet(x+Math.sin(a)*2,1.6,z+Math.cos(a)*2,CY,5,-.6); spray(x+Math.sin(a)*3,.5,z+Math.cos(a)*3,[CY,0xffffff],14,5); };
const kaiPusar=(m,lama,skala)=>{ [0,1,2].forEach(i=>ombakMesh(m.position.x,.4+i*.55,m.position.z,geoCincin,(1.7+i*.6)*skala,.55,0,lama,(g,k)=>{ g.position.x=m.position.x; g.position.z=m.position.z; g.rotation.y=k*lama*(i%2?-9:9); })); };
function kaiBadai(m,lama){ const e=document.createElement('div'); e.className='badai-kai'; e.innerHTML='<i></i><i></i><b></b>'; document.body.appendChild(e); const s=G.t; (function cek(){ if(G.t-s<lama&&G.t>=s&&m.parent){ if(G.t-s>3) guncang(.22); requestAnimationFrame(cek); } else e.remove(); })(); }
const aksi=new WeakMap();
const kaiAksi=(m,j,dur,o)=>aksi.set(m,{j,dur,s:G.t,...o});
Object.assign(window,{kaiAksi,kaiTebas,kaiPusar,kaiBadai});
const texRetak=kanvas(512,512,x=>{ x.translate(256,256); x.strokeStyle='#eaffff'; x.shadowColor='#00e5ff'; x.shadowBlur=18; x.lineCap='round';
  for(let i=0;i<13;i++){ let a=i/13*Math.PI*2, r=15; while(r<230){ const px=Math.cos(a)*r, py=Math.sin(a)*r; r+=30+Math.random()*25; a+=(Math.random()-.5)*.45; x.lineWidth=Math.max(2,12-r/22); x.beginPath(); x.moveTo(px,py); x.lineTo(Math.cos(a)*r,Math.sin(a)*r); x.stroke(); } }
  [70,140].forEach(r=>{ x.lineWidth=4; for(let a=0;a<6.2;a+=.7){ x.beginPath(); x.arc(0,0,r+Math.random()*14,a,a+.45); x.stroke(); } }); });
window.kaiHantam=(x,z,a)=>{ const mt=new T.MeshBasicMaterial({map:texRetak,transparent:true,depthWrite:false}), r=new T.Mesh(new T.PlaneGeometry(11,11),mt); r.rotation.x=-Math.PI/2;
  const g=fx(2.8,x,.12,z,k=>{ g.scale.setScalar(.5+.5*Math.min(1,k*14)); mt.opacity=Math.min(1,(1-k)*2); if(k>.97){ mt.dispose(); r.geometry.dispose(); } }); g.add(r);
  [0,.12,.24].forEach((t,i)=>after(t,()=>{ ombakMesh(x,.6,z,geoCincin,1,1.4-i*.3,0,.8,(o,k)=>{ const s=1+k*(8-i); o.scale.set(s,1-k*.6,s); });
    ombakMesh(x,1,z,geoBusur,1,2.2-i*.4,a+(i-1)*.5,.7,(o,k)=>{ const s=1.5+k*7; o.scale.set(s,1,s); }); }));
  sabet(x,2,z,CY,10,1.5,.4); spray(x,.4,z,[CY,TEAL,0xffffff],40,11); };
// ombak mengumpul di tubuh lalu menyebar melingkar
window.kaiSebar=(x,z)=>{ [0,.16,.32].forEach((t,i)=>after(t,()=>{ ombakMesh(x,.7,z,geoCincin,1,1.6-i*.35,0,1,(g,k)=>{ const s=1+(1-(1-k)*(1-k))*10; g.scale.set(s,1-k*.7,s); g.rotation.y=k*2; });
    for(let j=0;j<14;j++){ const a=j/14*Math.PI*2+i*.2, r=2.5+i*3; spray(x+Math.sin(a)*r,.4,z+Math.cos(a)*r,[0xffffff,CY,TEAL],3,4); } })); guncang(1.2); };
// terpental: musuh kecil terlempar, bos/pemain terdorong sambil melayang
const batas=(x,z)=>{ const k=Math.min(1,(R-1.5)/(Math.hypot(x,z)||1)); return [x*k,z*k]; };
window.kaiPental=(x,z,r,kePemain)=>{ const dorongKe=(px,pz,n)=>{ const l=Math.hypot(px-x,pz-z)||1; return [(px-x)/l*n,(pz-z)/l*n]; };
  if(kePemain){ const [dx,dz]=dorongKe(P.x,P.z,.5); kaiAksi(P.m,'pental',.7); for(let i=0;i<8;i++) after(i*.04,()=>{ [P.x,P.z]=batas(P.x+dx,P.z+dz); }); return; }
  if(boss){ const p=boss.m.position; if(Math.hypot(p.x-x,p.z-z)<r){ const [dx,dz]=dorongKe(p.x,p.z,.6); kaiAksi(boss.m,'pental',.8); for(let i=0;i<8;i++) after(i*.04,()=>{ if(boss) [p.x,p.z]=batas(p.x+dx,p.z+dz); }); } }
  for(let i=A.kroco.length-1;i>=0;i--){ const k=A.kroco[i], p=k.g.position; if(Math.hypot(p.x-x,p.z-z)>r) continue; A.kroco.splice(i,1); const [dx,dz]=dorongKe(p.x,p.z,7);
    const g=fx(.9,0,0,0,q=>{ g.position.set(dx*q,Math.sin(Math.PI*q)*4,dz*q); if(q>.97) lepasA(k.g); }); g.add(k.g); } };
function auraKai(m){ if(m.userData.auraKai) return m.userData.auraKai; const g=new T.Group(); [[.72,1.5,.8],[.55,.9,1.25]].forEach(([r,t,y])=>{ const c=new T.Mesh(geoCincin,bahanAir(.3,1)); c.scale.set(r,t,r); c.position.y=y; g.add(c); }); m.add(g); return m.userData.auraKai=g; }
function hantu(m){ const d=m.userData; let c; m.userData={}; try{ c=m.clone(true); }catch(e){ return; }finally{ m.userData=d; }
  const mt=new T.MeshBasicMaterial({color:TEAL,transparent:true,opacity:.45,depthWrite:false}); c.traverse(o=>{ if(o.isMesh) o.material=mt; }); const p=m.getWorldPosition(new T.Vector3()); m.getWorldQuaternion(c.quaternion); c.position.set(0,0,0);
  const g=fx(.35,p.x,p.y,p.z,k=>{ mt.opacity=.45*(1-k); if(k>.97) mt.dispose(); }); g.add(c); ombakMesh(p.x,.35,p.z,geoBusur,.9,.7,m.rotation.y+Math.PI,.45,(o,k)=>o.scale.setScalar(1+k)); }
// Pose diterapkan sesaat sebelum render lalu dipulihkan, jadi tidak bentrok dengan animasi dasar
const rupaCache=new WeakMap();
function rupa(m){ let r=rupaCache.get(m); if(r) return r; m.traverse(o=>{ if(!r&&o.userData.arms) r=o; }); if(r) rupaCache.set(m,r); return r||m; }
function pose(akar){ const m=rupa(akar), d=m.userData; if(d.id==='kai'){ const au=auraKai(m); au.visible=save.aura!==false; au.children.forEach((c,i)=>c.rotation.y=G.t*(i?-3:2)); }
  const s=aksi.get(akar), w=d.weapon, sisa=akar===(P&&P.m)&&P.raksasa>0&&(!s||(s.j!=='charge'&&s.j!=='hantam'));
  const besarkan=()=>{ if(sisa&&w){ const o=[w,w.position.clone(),w.rotation.clone(),w.scale.clone()]; w.scale.multiplyScalar(1+2.2*Math.min(1,P.raksasa/.5)); return [o]; } };
  if(!s) return besarkan(); const t=G.t-s.s; if(t<0||t>s.dur){ aksi.delete(akar); return besarkan(); }
  const k=t/s.dur;
  if(s.j==='pental'){ const simpan=[[akar,akar.position.clone(),akar.rotation.clone(),akar.scale.clone()]], q=Math.sin(Math.PI*k); akar.position.y+=q*2.6; akar.rotation.x-=q*.7; return simpan; }
  if(!d.arms||!d.rig) return;
  const [kr,kn]=d.arms, rig=d.rig, simpan=[m,rig,kr,kn,...d.legs,w].filter(Boolean).map(o=>[o,o.position.clone(),o.rotation.clone(),o.scale.clone()]);
  if(s.j==='dash'){ rig.rotation.x=.55; const q=Math.sin(t*38); d.legs[0].rotation.x=q; d.legs[1].rotation.x=-q; kr.rotation.x=-q; kn.rotation.x=.9; }
  else if(s.j==='surut'){ m.position.y+=3.2*Math.min(1,Math.sin(Math.min(1,t/.28)*Math.PI/2))*Math.min(1,(s.dur-t)/.3);
    let a=-2.6; [.3,.58,.86,1.14].forEach(h=>{ const q=t-h; if(q>-.1&&q<.18) a=q<0?-2.6-q*3:-2.6+Math.min(1,q/.09)*3.2; }); kn.rotation.x=a; kr.rotation.z=-.8; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.35; rig.rotation.x=a>-1?.4:-.1; }
  else if(s.j==='putar'){ m.rotation.y+=t*13; kn.rotation.set(-1.5,0,.5); kr.rotation.z=-1.2; rig.rotation.x=.15; }
  else if(s.j==='charge'){ rig.position.y-=.22; rig.rotation.x=.3; d.legs[0].rotation.x=-.7; d.legs[1].rotation.x=.7; kn.rotation.x=-2.3; kr.rotation.x=-2; if(w) w.scale.multiplyScalar(1+2.2*k*k*(3-2*k)); if(Math.random()<.4) spray(m.position.x,.3,m.position.z,[CY,TEAL,0xffffff],4,3); }
  else { // hantam: angkat (0-.55) → banting (.55-.7) → tancap → bangkit
    const L=(a,b,q)=>a+(b-a)*Math.max(0,Math.min(1,q)), tt=t*(s.cepat||1), naik=tt/.5, turun=Math.pow(Math.max(0,Math.min(1,(tt-.5)/.2)),2), balik=(tt-.9)/.3;
    const nilai=(awal,atas,bawah,akhir)=>L(L(L(awal,atas,naik*(2-naik)),bawah,turun),akhir,balik);
    const lengan=nilai(-2.3,-3.05,-.75,-.3), bilah=nilai(-.85,-1.15,1.66,1), condong=nilai(.3,-.3,.6,0);
    rig.rotation.x=condong; kn.rotation.set(lengan,0,0); kr.rotation.set(lengan,0,-.25);
    d.legs[0].rotation.x=-.75*turun; d.legs[1].rotation.x=.6*turun; rig.position.y-=.25*turun*(1-Math.max(0,balik));
    if(w){ w.scale.multiplyScalar(s.besar||sisa?3.2:1); w.rotation.x=bilah-lengan-condong-1.15; } }
  if(sisa&&s.j!=='hantam'&&w) w.scale.multiplyScalar(3.2);
  return simpan; }
let hantuT=0;
const gambar=renderer.render.bind(renderer);
renderer.render=(sc,cam)=>{ if(sc!==scene) return gambar(sc,cam); const pulih=[];
  [P&&P.m,boss&&boss.m].forEach(m=>{ if(!m||(rupa(m).userData.id!=='kai'&&!aksi.has(m))) return; const s=aksi.get(m); if(s&&s.j==='dash'&&G.t-hantuT>.04){ hantuT=G.t; hantu(rupa(m)); } try{ const r=pose(m); if(r) pulih.push(...r); }catch(e){ aksi.delete(m); console.warn('pose Kai',e); } });
  gambar(sc,cam); pulih.forEach(([o,p,r,s])=>{ o.position.copy(p); o.rotation.copy(r); o.scale.copy(s); }); };
Object.assign(air,{
  basic(x,z,a){ SFX_KAI.tebas(); ombakMesh(x,1,z,geoBusur,2.4,.7,a,.3,(g,k)=>{ g.rotation.y=a+1.2-2.4*k; }); spray(x,1,z,[CY,0xffffff],10,4); },
  dash(x0,z0,ambil,m){ SFX_KAI.dash(); if(m) kaiAksi(m,'dash',.3); for(let i=0;i<5;i++) after(i*.05,()=>{ const [x,z]=ambil(); spray(x,.3,z,[TEAL,CY,0xffffff],7,3); if(i%2) return; const g=fx(.6,x,.9,z,k=>{ g.position.y=.9+k*.6; pudarKai(g,k); }); sprite(g,texSushi,0xffffff,.55,.55); }); }
});
// Basic: penutup kombo (dan selama pedang raksasa) menghantam tanah
const at1=attack; attack=function(){ const cd=P&&P.cd, r=at1.apply(this,arguments);
  if(kai()&&A.on&&P.cd>cd){ const besar=P.raksasa>0; if(besar||P.comboStep===3){ kaiAksi(P.m,'hantam',.42,{cepat:3,besar});
    after(.23,()=>{ if(!P||!boss) return; const jar=besar?3.8:1.8, x=P.x+Math.sin(P.face)*jar, z=P.z+Math.cos(P.face)*jar, s=besar?4.5:2;
      ombakMesh(x,.4,z,geoCincin,1,besar?1.1:.6,0,.45,(g,k)=>g.scale.set(.5+k*s,1-k*.6,.5+k*s)); spray(x,.3,z,[CY,TEAL,0xffffff],besar?28:12,besar?8:5);
      area(x,z,s,besar?22:6,'#00e5ff',{hs:besar?3:0}); if(besar) G.guncang=Math.max(G.guncang||0,.5); SFX_KAI.tebas(); }); } }
  return r; };
// Rival: hanya Tebasan Lautan yang butuh VFX tambahan; jurus lain diatur di index.html
const br0=window.bidikRival; window.bidikRival=function(s,f,p,id){ br0.apply(this,arguments); if(id!=='kai'||s.m[0]!=='Tebasan Lautan') return;
  const a=s.aim||P, sudut=Math.atan2(a.x-p.x,a.z-p.z); air.dash(p.x,p.z,()=>[p.x,p.z],boss&&boss.m); after(.22,()=>{ if(boss) air.basic(p.x,p.z,sudut); }); };
// Pemain: aktif setelah moveset Kai dibuka
const kai=()=>ok()&&P.C.id==='kai';
const at0=attack; attack=function(){ const c=kai()&&P.cd, r=at0.apply(this,arguments); if(kai()&&P.cd>c) air.basic(P.x,P.z,P.face); return r; };
const ds0=dash; dash=function(){ if(P&&P.m&&aksi.has(P.m)&&P.busy>0) return; const c=kai()&&P.dcd, x=P&&P.x, z=P&&P.z, r=ds0.apply(this,arguments); if(kai()&&P.dcd>c) air.dash(x,z,()=>[P.x,P.z],P.m); return r; };
// Cut-In: wajah menyeringai + latar ombak & kilat
const ombak=(w,y)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="100"><path d="M0 '+y+'q30-30 60 0t60 0t60 0t60 0V100H0Z" fill="'+w+'"/></svg>')+'") repeat-x';
const cssKai=document.createElement('style'); cssKai.textContent='.cutin .pita img{width:clamp(72px,22vmin,130px);aspect-ratio:1;border:4px solid #fff;border-radius:50%;flex:none}@media (max-height:500px){.cutin .pita img{width:52px}}'
 +'.cutin .laut{left:0;right:0;bottom:0;height:34%;opacity:.75;background:'+ombak('#00e5ff',45)+';animation:kaiOmbak .7s linear infinite}@keyframes kaiOmbak{to{background-position-x:240px}}'
 +'.cutin .kilat-kai{inset:0;background:#00e5ff;clip-path:polygon(18% 0,26% 0,19% 30%,25% 30%,12% 68%,16% 38%,10% 38%);animation:kaiKilat .35s steps(2) 2}.cutin .kilat-kai+.kilat-kai{transform:scaleX(-1);animation-delay:.12s}@keyframes kaiKilat{from{opacity:.9}to{opacity:0}}';
cssKai.textContent+='.badai-kai{position:fixed;inset:0;pointer-events:none;z-index:5;overflow:hidden;box-shadow:inset 0 0 18vmin #00e5ffaa}.badai-kai i{position:absolute;left:0;right:0;height:30%;bottom:0;opacity:.55;background:'+ombak('#14b8a6',35)+';background-size:240px 100%;animation:kaiOmbak .6s linear infinite}.badai-kai i+i{bottom:auto;top:0;transform:scaleY(-1);animation-direction:reverse}.badai-kai b{position:absolute;inset:-100px;opacity:.5;background:radial-gradient(circle,#fff 2px,#0000 4px) 0 0/90px 70px,linear-gradient(105deg,#0000 46%,#7ff0ff66 50%,#0000 54%) 0 0/240px 100%;animation:kaiArus .5s linear infinite}@keyframes kaiArus{to{transform:translate(90px,70px)}}';
document.head.appendChild(cssKai);
const bc0=bangunCutin; bangunCutin=function(C,durasi){ const d=bc0.apply(this,arguments); if(C.id!=='kai') return d;
  const img=new Image(); img.src=mukaKai(); img.alt='Wajah Kai menyeringai'; d.querySelector('.pita svg').replaceWith(img);
  d.querySelector('.judul span').textContent='Badai Samudra: Slash!';
  const pita=d.querySelector('.pita'); ['laut','kilat-kai','kilat-kai'].forEach(c=>{ const e=document.createElement('div'); e.className=c; d.insertBefore(e,pita); }); return d; };
})();
