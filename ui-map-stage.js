// CHECKPOINT v5.65: siklus gelombang partikel
// CHECKPOINT v5.64: tema ikut arena yang tampil, tanpa ranting diam, kabut bergerak
// CHECKPOINT v5.63: update partikel di EffectPool, resetMap
// CHECKPOINT v5.62 — partikel 4 map ARENA (parallax 3 lapis, maks 45 partikel)
// [CHECKPOINT MODULE: FX_MAP]
(()=>{
if(!window.KNFX) return;
const pool=KNFX.Pool(45), rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const lap=document.createElement('div'); lap.style.cssText='position:fixed;inset:0 -8%;pointer-events:none;z-index:1'; document.body.appendChild(lap);
lap.animate([{transform:'translateX(-4%)'},{transform:'translateX(4%)'}],{duration:6000,iterations:Infinity,direction:'alternate'});
const LATAR=['none','linear-gradient(115deg,transparent 30%,#ffd27a22 42%,transparent 55%,#ffd27a18 68%,transparent 80%)','linear-gradient(0deg,#e6f6ff55,transparent 28%)','linear-gradient(0deg,#6a3a8a55,transparent 26%)'];
let jeda=0, y0=0, peta=0;
const emit=(w,x,y,z,o)=>pool.emit(x,y,z,w,{...o,life:Math.min(o.life,waktu)});
const kaki=KNFX.Pool(20);
const debu=n=>{ for(let i=0;i<n;i++) kaki.emit(P.x,.15,P.z,0xc8b496,{vx:rnd(-3,3),vz:rnd(-3,3),vy:rnd(0,2),g:5,life:.4,s:.18}); };
function lingkungan(st){
  const k=pick([.5,1,1.6]), x=P.x+rnd(-12,12), z=P.z+rnd(-12,8), a=rnd(0,6.28), tx=Math.sin(a)*R, tz=Math.cos(a)*R;
  if(st===1){ const q=Math.random(); if(q<.75) emit(pick([0x5fb04a,0xd8a03c,0xc86a2a]),x,rnd(4,7),z,{vx:1.6*k,vy:-1.3*k,s:.13*k,sy:.3,life:4});
    else if(q<.9) emit(0xffffff,x,rnd(1,4),z,{vx:9*k,sx:14,s:.04,life:.8}); else emit(0x5fb04a,x,rnd(2,5),z,{vx:2,vy:-.8,s:.1,life:3}); }
  else if(st===2){ if(Math.random()<.4) emit(0x8d8076,tx,rnd(1,3),tz,{g:9,b:.55,vx:-tx*.05||.3,vz:-tz*.05,s:.2*k,life:2}); else emit(0xb89470,x,rnd(.2,2),z,{vx:.8*k,s:.05*k,life:2.5}); }
  else if(st===3){ const besar=k>1; emit(0xffffff,x,rnd(4,8),z,{vx:.5*k,vy:besar?-2.6:-1.2,s:besar?.14:.07,life:3.5}); }
  else emit(pick([0xff8a1f,0xffd23c]),tx+rnd(-.5,.5),4,tz,{vx:rnd(-.6,.6),vy:rnd(1,2)*k,s:.09*k,life:2.2});
}
// [CHECKPOINT MODULE: GELOMBANG_565] muncul 2.5-3.5 dtk, fade-out, jeda 2-4 dtk
pool.mesh.material.transparent=true; pool.mesh.material.depthWrite=false;
let aktif=false, waktu=0, total=0;
const alpha=a=>{ pool.mesh.material.opacity=a; lap.style.opacity=a; };
const up=update;
update=function(raw){ const dt=Math.min(raw,.05); up(dt); if(!KNFX.ok()) return;
  const st=SUASANA?SUASANA.stage:G.stage; if(peta!==st){ KNFX.resetMap(); peta=st; } lap.style.background=LATAR[st-1];
  waktu-=dt; if(waktu<=0){ aktif=!aktif; total=waktu=aktif?rnd(2.5,3.5):rnd(2,4); pool.clear(); jeda=0; }
  alpha(aktif?Math.max(0,Math.min(1,(total-waktu)/.4,waktu/.7)):0);
  if(aktif&&waktu>.8&&(jeda-=dt)<=0){ jeda=.09; lingkungan(st); }
  if(P.dash>0&&Math.random()<dt*20) debu(2); if(y0>.25&&P.y<=.05) debu(8); y0=P.y||0;
};
KNFX.resetMap=()=>{ lap.style.background='none'; pool.clear(); kaki.clear(); aktif=false; waktu=1; total=1; jeda=y0=peta=0; alpha(0); };
// daun/butiran/garis angin/kerikil permanen bawaan SUASANA dibuang (penonton tetap)
const bs=buatSuasana; buatSuasana=function(st){ bs(st); const S=SUASANA; if(!S) return; if(S.im){ S.g.remove(S.im); S.im=null; }
  S.angin.forEach(a=>S.g.remove(a.m)); S.angin.length=0; S.batu.forEach(b=>S.g.remove(b.m)); S.batu.length=0; };
setInterval(()=>{ if(!A.on) KNFX.resetMap(); },500);
})();
