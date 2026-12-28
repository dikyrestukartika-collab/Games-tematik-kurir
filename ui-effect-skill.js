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
const pool=Pool(100);
const spray=(x,y,z,w,n,v=6,o={})=>{ for(let i=0;i<n;i++) pool.emit(x,y,z,pick([].concat(w)),{vx:rnd(-v,v),vy:rnd(0,v),vz:rnd(-v,v),g:9,...o}); };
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
const NEW=[
 b=>{ tip('Root Cage!'); [[P.x,P.z],[P.x+rnd(-3,3),P.z+rnd(-3,3)]].forEach(([x,z])=>{ tanda(x,z,1,{r:1.7,d:14}); retakNyala(x,z,1.7,0x3fae4a,0xa8ff8a,1,6); after(1,()=>{ const g=fx(.7,x,0,z,k=>g.scale.y=Math.sin(Math.min(1,k*3)*1.57)); for(let i=0;i<7;i++) add(g,'cone',0x5a3a1e,.25,2.4,.25,Math.sin(i)*1.2,1.2,Math.cos(i)*1.2); }); }); return 1; },
 (b,p,a)=>{ tip('Magma Core Beam!'); const g=fx(.9,p.x,2.6,p.z,k=>g.scale.setScalar(.2+k)); add(g,'ball',0xff8a1f,.8,.8,.8,0,0,0,.85); tanda(p.x,p.z,.9,{w:3,p:13,a,d:20});
   after(.9,()=>{ for(let i=0;i<34;i++){ const v=rnd(9,18), q=a+rnd(-.2,.2); pool.emit(p.x,2,p.z,pick([0xffd23c,0xff6a1f,0x8d8076]),{vx:Math.sin(q)*v,vz:Math.cos(q)*v,vy:rnd(-2,1),s:.35,g:2}); } }); return .9; },
 ()=>{ tip('Blizzard Push!'); const dir=pick([-1,1]); dorongan={t:2,dir}; for(let i=0;i<3;i++){ const x=P.x+dir*i*2.4, z=P.z+rnd(-3,3); nanti(i*.3,()=>tanda(x,z,1,{r:1.6,d:12})); } return 2; },
 b=>{ if(b.hp>b.max*.4) return 0; tip('Bone Prison & Summon!'); [0,P.x>0?-3.5:3.5].forEach(o=>{ const x=P.x+o, z=P.z-6; tanda(x,z,1,{w:2,p:12,a:0,d:16}); after(1,()=>{ const g=fx(.6,x,0,z); for(let i=0;i<6;i++) add(g,'cone',0xe6dcc0,.3,1.8,.3,0,.9,i*2); }); });
   if(skulls.length<2) [-5,5].forEach(s=>{ const g=new T.Group(); add(g,'ball',0xe6dcc0,.6,.6,.6); [-.2,.2].forEach(q=>add(g,'ball',0xff2020,.12,.12,.12,q,.05,.52)); g.position.set(b.m.position.x+s,1,b.m.position.z); scene.add(g); skulls.push({g,t:5}); }); return 1.2; }
];
const HIAS=[p=>{ pita(p.x,p.z,P.x,P.z,'#ff2a20'); retakNyala(p.x,p.z,3,0x3fae4a,0xa8ff8a,.8,6); }, p=>spray(p.x,.3,p.z,0xb2a494,10,4),
 p=>{ ring(p.x,p.z,0x6ff0ff,7); spray(p.x,1,p.z,0x9ff6ff,12,6,{sy:2.5}); }, p=>{ pita(p.x-3,p.z,p.x+3,p.z+2,'#ff3040'); spray(p.x,1.5,p.z,[0x5a2a80,0x151018,0xff6a1f],14,3,{g:-2,s:.3}); }];
const sb=seranganBos;
seranganBos=function(){ const b=boss; if(!b||G.rahasia) return sb.apply(this,arguments);
  b.kn=(b.kn||0)+1; const p=b.m.position;
  if(b.kn%3===0){ const d=NEW[G.stage-1](b,p,Math.atan2(P.x-p.x,P.z-p.z)); if(d){ b.wind=d; b.t=d+1.3; return; } }
  sb.apply(this,arguments); megah(p.x,p.z,[0x7dff6a,0xff8a1f,0x6ff0ff,0xff3040][G.stage-1],.9); HIAS[G.stage-1](p); };
// ===== BOSS RIVAL =====
const KATA={dito:'MINGGIRRRR!',pigo:'MINGGIRRRR!',eja:'RASAKAN INI!',kevin:'RASAKAN INI!',kenzo:'RASAKAN INI!',rahma:'TERIMA INI!',erling:'TERIMA INI!',dori:'GAS TERUSS!'};
const rival=()=>G.rahasia&&G.rahasia.t==='rival'; let cdSub=0, tipLama='';
function substitusi(){ const p=boss.m.position; spray(p.x,1.5,p.z,0xffffff,16,3,{g:-1,s:.5}); const s=fx(.6,p.x,.1,p.z); add(s,'disc',0x000000,1.5,1.5,1,0,0,0,.5).rotation.x=-1.571;
  let x=2*P.x-p.x, z=2*P.z-p.z; const l=Math.hypot(x,z); if(l>R-2){ x*=(R-2)/l; z*=(R-2)/l; } p.x=x; p.z=z;
  const g=fx(.45,x,2.1,z); const a=Math.atan2(P.x-x,P.z-z); g.rotation.y=a; [-.25,.25].forEach(q=>add(g,'ball',0xff1020,.16,.07,.1,q,0,.7)); tanda(x,z,.6,{r:2.4,d:12}); }
const gaya=document.createElement('style'); gaya.textContent='.cutin.rival{box-shadow:inset 0 0 0 3px #ff2030}.cutin.rival .pita{animation-name:ciPitaR;border-color:#ff2030}@keyframes ciPitaR{0%{transform:translateX(115%) rotate(5deg)}18%,82%{transform:translateX(0) rotate(5deg)}100%{transform:translateX(-120%) rotate(5deg)}}'; document.head.appendChild(gaya);
Object.entries(KATA).forEach(([id,t])=>OUGI_DATA[id][0]=t);
window.triggerOugis=function(charId,isRival=false){
  if(!isRival){ if(save.cutin===false){ ougi(P.C); lepasUltimate(); } else mulaiCutin(); return; }
  const C=CHARS.find(c=>c.id===charId); if(!C) return; beku(.5);
  if(save.cutin===false){ toast('Rival '+C.name+': '+KATA[C.id],1.5); return; }
  const d=bangunCutin(C,.5); d.classList.add('rival'); d.querySelector('.judul b').textContent='Rival '+C.name+' · '+OUGI_KHAS[C.id].julukan;
  setTimeout(()=>d.remove(),520); };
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
  lama.forEach(t=>{ if(tel.includes(t)) return; const o=t.o, j=o.r?0:o.p*.55; hantaman(t.x+Math.sin(o.a||0)*j,t.z+Math.cos(o.a||0)*j,GLOW[G.stage-1],o.r?o.r*1.2:Math.max(2.5,o.w*1.4)); }); };
// gelinding & putaran bos: diberi ancang-ancang .9 dtk
const ubt=updateBos; updateBos=function(dt){ const b=boss;
  if(b&&!(b.brk>0)) ['roll','spin'].forEach(n=>{ const q=b[n]; if(!q||q.siap) return; q.siap=1; b[n]=0; b.wind=Math.max(b.wind||0,.9); b.t=Math.max(b.t,2.1); const p=b.m.position;
    const g=fx(.9,p.x,.12,p.z,k=>g.scale.setScalar(.4+.6*k)); add(g,'disc',0xff1212,4.8,4.8,1,0,0,0,.45).rotation.x=-1.571; add(g,'ring',0xfff27a,4.8,4.8,2).rotation.x=1.571;
    after(.9,()=>{ if(boss===b&&!(b.brk>0)) b[n]=q; }); });
  ubt(dt); };
window.telRival=function(b,s,id,ulti){ const p=b.m.position, w=warnaC(J[id][3]), aim=s.aim={x:P.x,z:P.z}, dur=s.m[1];
  const g=fx(dur,p.x,.14,p.z,k=>{ if(boss!==b) return; if(k<.55){ aim.x=P.x; aim.z=P.z; } g.position.set(p.x,.14,p.z); g.rotation.y=Math.atan2(aim.x-p.x,aim.z-p.z); isi.scale.z=Math.max(.01,k)*12; isi.position.z=isi.scale.z/2; });
  add(g,'box',0xff1212,2.6,.02,12,0,0,6,.3); const isi=add(g,'box',0xff3020,2.4,.03,.1,0,.02,0,.6); [-1.3,1.3].forEach(x=>add(g,'box',0xfff27a,.12,.05,12,x,.03,6));
  add(g,'ring',w,ulti?3.6:2.2,ulti?3.6:2.2,3).rotation.x=1.571;
  if(ulti){ megah(p.x,p.z,w,1.4); triggerOugis(id,true); } };
window.bidikRival=function(s,f,p,id){ const x=P.x,z=P.z,a=s.aim; if(a){ P.x=a.x; P.z=a.z; } try{ f(); } finally{ P.x=x; P.z=z; } const q=a||P, dx=q.x-p.x, dz=q.z-p.z, l=Math.hypot(dx,dz)||1, j=Math.min(l,3); hantaman(p.x+dx/l*j,p.z+dz/l*j,J[id][3],s.last===4?5:3); };
window.intiPutih=function(g){ const L=[]; g.traverse(m=>m.isMesh&&L.push(m)); L.forEach(m=>{ const c=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0xffffff,side:2,depthTest:false,transparent:true,opacity:.9})); c.scale.setScalar(.5); c.renderOrder=5; m.add(c); }); };
// ===== LOOP =====
const K=window.KNFX={Pool,duel,wajah:{},ok};
let aura=0, brkLama=false;
const up=update;
update=function(raw){ const dt=Math.min(raw,.05); if(tahan>0){ tahan-=dt; return; } up(dt);
  if(!ok()) return;
  const r=rival()&&boss.r35; if(r){ const id=G.rahasia.id, q=boss.m.position, f=r.fase+r.last;
    if(f!==tipLama){ tipLama=f; if(r.fase==='siap'){ megah(q.x,q.z,J[id][3],r.last===4?1.4:.6); } else if(r.fase==='aksi') megah(q.x,q.z,J[id][3],1); } } const b=boss, p=b.m.position; cdSub-=dt; aura-=dt;
  if(aura<=0){ aura=.12; if(b.roll||b.spin){ ring(p.x,p.z,0xff8a1f,3,.3); spray(p.x,.3,p.z,0xb2a494,4,3); }
    if(!G.rahasia&&G.stage===4&&b.hp<b.max*.4) spray(p.x+rnd(-1,1),rnd(.5,3),p.z,[0x7a0a14,0x3a0208],2,1,{g:-3,s:.25}); }
  const br=b.brk>0; if(br&&!brkLama){ spray(p.x,2.5,p.z,[0xffffff,0xffd84a],24,9); const s=$('shBar').parentNode; s.animate&&s.animate([{filter:'brightness(4)',transform:'scale(1.15)'},{filter:'none',transform:'none'}],450); } brkLama=br;
  if(dorongan){ dorongan.t-=dt; P.x+=dorongan.dir*3*dt; const l=Math.hypot(P.x,P.z); if(l>R-1){ P.x*=(R-1)/l; P.z*=(R-1)/l; }
    for(let i=0;i<2;i++) pool.emit(P.x-dorongan.dir*9,rnd(.3,4),P.z+rnd(-6,6),0xffffff,{vx:dorongan.dir*18,sx:4,s:.1,life:.9}); if(dorongan.t<=0) dorongan=null; }
  for(let i=skulls.length-1;i>=0;i--){ const s=skulls[i], q=s.g.position, dx=P.x-q.x, dz=P.z-q.z, l=Math.hypot(dx,dz)||1; s.t-=dt; q.x+=dx/l*5.5*dt; q.z+=dz/l*5.5*dt; s.g.rotation.y=Math.atan2(dx,dz);
    const tebas=P.an>0&&l<2.8; if(l<1||tebas||s.t<=0){ if(!tebas&&l<1) hurt(8); spray(q.x,1,q.z,0xe6dcc0,8,5); drop(s); skulls.splice(i,1); } }

};
// ===== EffectPool GLOBAL: loop & dt sendiri =====
function tick(dt){ pools.forEach(q=>q.update(dt));
  for(let i=timers.length-1;i>=0;i--){ const q=timers[i]; if(q&&(q.t-=dt)<=0){ timers.splice(i,1); q.f(); } }
  for(let i=live.length-1;i>=0;i--){ const o=live[i]; o.t+=dt; if(o.anim) o.anim(Math.min(1,o.t/o.dur),dt); if(o.t>=o.dur){ drop(o); live.splice(i,1); } } }
// efek bawaan game dibekukan hitstop: teruskan visualnya di sini
function lanjutLama(dt){ particles(dt); efekUpdate(dt);
  for(let i=fxA.length-1;i>=0;i--){ const f=fxA[i]; f.t+=dt; f.f(Math.min(1,f.t/f.dur),dt); if(G.state!=='play') return; if(f.t>=f.dur){ lepasA(f.m); fxA.splice(i,1); } }
  for(let i=sementara.length-1;i>=0;i--){ const q=sementara[i]; q.t+=dt; q.f&&q.f(Math.min(1,q.t/q.umur),dt); if(G.state!=='play') return; if(q.t>=q.umur){ q.g.parent&&q.g.parent.remove(q.g); sementara.splice(i,1); } } }
let lalu=performance.now();
(function loop(now){ requestAnimationFrame(loop); const dt=Math.max(0,Math.min(.05,(now-lalu)/1000)); lalu=now;
  if(G.state==='pause') return; tick(dt); if(A.on&&P&&boss&&G.state==='play'&&G.hitstop>0) lanjutLama(dt); })(lalu);
window.EffectPool={after,particles:pool,live,update:tick};
window.resetAllEffects=function(){ timers.length=0; pools.forEach(q=>q.clear()); live.splice(0).forEach(drop); skulls.splice(0).forEach(drop); dorongan=null; tipLama=''; tahan=0; pel.splice(0).forEach(q=>scene.remove(q.g)); shots.forEach(q=>release(q.m)); shots=[]; teles.forEach(q=>release(q.m)); teles=[]; cdSub=0; brkLama=false;
  particles(99); fxA.splice(0).forEach(f=>lepasA(f.m)); sementara.splice(0).forEach(q=>q.g.parent&&q.g.parent.remove(q.g)); bfx.forEach(f=>scene.remove(f.g)); bfx=[];
  document.querySelectorAll('.kn-fx,.fx-arena,.cutin.rival,.fl,.fx,.kh,.kilat,.duar').forEach(e=>e.remove());
  G.hitstop=G.guncang=G.slow=0; vig.style.opacity=0; A.cam=null; A.zoom=0; camera.zoom=1; camera.clearViewOffset(); camera.updateProjectionMatrix(); K.resetMap&&K.resetMap(); };
let layar=null, tutup=0;
function muat(){ if(!layar){ layar=el('inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#17100c;color:#ffd978;font:800 22px system-ui'); layar.style.pointerEvents='auto'; layar.textContent='Memuat arena…'; }
  clearTimeout(tutup); tutup=setTimeout(()=>{ layar.remove(); layar=null; },600); }
const masuk=masukArena; masukArena=function(){ resetAllEffects(); muat(); const r=masuk.apply(this,arguments); beku(.6); return r; };
const keluar=bersihArena; bersihArena=function(){ const tadi=A.on; keluar.apply(this,arguments); if(tadi){ muat(); resetAllEffects(); layar.textContent='Memuat…'; } };
})();
