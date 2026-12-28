// CHECKPOINT v5.67: tekstur batu Romawi kuno (area luar, lantai, dinding, pilar, tangga)
// CHECKPOINT v5.66: 1 Arena 3D Universal (Boss Fight & Rival Duel), aura otomatis, bara obor + debu berjeda, ikut shadowMode
// CHECKPOINT v5.65: siklus gelombang partikel
// CHECKPOINT v5.64: tema ikut arena yang tampil, tanpa ranting diam, kabut bergerak
// CHECKPOINT v5.63: update partikel di EffectPool, resetMap
// CHECKPOINT v5.62 — partikel 4 map ARENA
// [CHECKPOINT MODULE: FX_MAP]
(()=>{
if(!window.KNFX) return;
const T=THREE, rnd=(a,b)=>a+Math.random()*(b-a);
const modeBayang=()=>(window.gameSettings&&window.gameSettings.shadowMode)||(save.ringan?'hemat':'normal');
const duel=()=>!!(G.rahasia&&G.rahasia.t==='rival');

// [CHECKPOINT MODULE: ARENA_UNIVERSAL]
// geometri & material dibuat sekali lalu dipakai ulang tiap masuk arena
const cache={}, ambil=(k,f)=>cache[k]||(cache[k]=f());
// [CHECKPOINT MODULE: TEKSTUR_567] digambar di kanvas, tanpa file gambar
function kanvas(ukuran,gambar,rx=1,ry=1){ const c=document.createElement('canvas'); c.width=c.height=ukuran; gambar(c.getContext('2d'),ukuran);
  const tx=new T.CanvasTexture(c); tx.wrapS=tx.wrapT=T.RepeatWrapping; tx.repeat.set(rx,ry); tx.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy()); return tx; }
const bintik=(g,w,n)=>{ for(let i=0;i<n;i++){ g.fillStyle=Math.random()<.5?'rgba(70,52,30,.22)':'rgba(255,248,225,.25)'; g.fillRect(Math.random()*w,Math.random()*w,rnd(1,4),rnd(1,4)); } };
const retakan=(g,x,y,panjang)=>{ let a=rnd(0,6.28); g.beginPath(); g.moveTo(x,y); for(let i=0;i<6;i++){ a+=rnd(-.8,.8); x+=Math.cos(a)*panjang/6; y+=Math.sin(a)*panjang/6; g.lineTo(x,y); } g.lineWidth=2; g.strokeStyle='rgba(75,55,35,.55)'; g.stroke(); };
// batu polos berserat untuk pilar, tangga, bibir panggung
const serat=()=>ambil('serat',()=>kanvas(256,(g,w)=>{ g.fillStyle='#f1ece2'; g.fillRect(0,0,w,w); bintik(g,w,900); for(let i=0;i<5;i++) retakan(g,rnd(20,236),rnd(20,236),rnd(30,80)); }));
// susunan balok: dipakai untuk dinding panggung
const balok=()=>ambil('balok',()=>kanvas(512,(g,w)=>{ g.fillStyle='#8a775a'; g.fillRect(0,0,w,w);
  for(let j=0;j<4;j++) for(let i=-1;i<4;i++){ const x=i*128+(j%2)*64, t=Math.floor(rnd(-18,18)); g.fillStyle=`rgb(${220+t},${204+t},${172+t})`; g.fillRect(x+4,j*128+4,120,120); g.fillStyle='rgba(255,250,230,.4)'; g.fillRect(x+4,j*128+4,120,8); }
  bintik(g,w,1400); },24,1));
// jalan batu Romawi untuk area luar, sedikit rumput di sela batu
const jalanBatu=()=>ambil('jalan',()=>kanvas(512,(g,w)=>{ g.fillStyle='#6f6a48'; g.fillRect(0,0,w,w);
  for(let i=0;i<420;i++){ g.fillStyle=Math.random()<.5?'#7f8c4c':'#5f6e3a'; g.fillRect(rnd(0,w),rnd(0,w),rnd(2,6),rnd(3,9)); }
  const n=5, u=w/n, titik=[]; for(let j=0;j<n;j++) for(let i=0;i<n;i++) titik.push([i*u+rnd(-12,12),j*u+rnd(-12,12)]);
  const sudut=(i,j)=>{ const [x,y]=titik[((j+n)%n)*n+(i+n)%n]; return [x+Math.floor(i/n)*w,y+Math.floor(j/n)*w]; };
  for(let j=-1;j<=n;j++) for(let i=-1;i<=n;i++){ const q=[sudut(i,j),sudut(i+1,j),sudut(i+1,j+1),sudut(i,j+1)], cx=(q[0][0]+q[2][0])/2, cy=(q[0][1]+q[2][1])/2, k=(((i+n)%n)*7+((j+n)%n)*13)%5*9;
    g.beginPath(); q.forEach(([x,y],h)=>g[h?'lineTo':'moveTo'](cx+(x-cx)*.91,cy+(y-cy)*.91)); g.closePath(); g.fillStyle=`rgb(${168+k},${152+k},${122+k})`; g.fill(); g.lineJoin='round'; g.lineWidth=7; g.strokeStyle='rgba(235,220,185,.35)'; g.stroke(); }
  bintik(g,w,2200); for(let i=0;i<14;i++) retakan(g,rnd(30,480),rnd(30,480),rnd(30,70)); },12,12));
const batu=(c,peta)=>ambil('s'+c+(peta?peta.name:''),()=>new T.MeshStandardMaterial({color:c,map:peta?peta():serat(),roughness:1,flatShading:true}));
const nyala=(c,o,tambah)=>ambil('n'+c+o+!!tambah,()=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:2,blending:tambah?T.AdditiveBlending:T.NormalBlending}));
const kotak=(w,h,d)=>ambil('b'+[w,h,d],()=>new T.BoxGeometry(w,h,d));
const tabung=(a,b,h,s=10)=>ambil('c'+[a,b,h,s],()=>new T.CylinderGeometry(a,b,h,s));
const kerucut=(r,h)=>ambil('k'+[r,h],()=>new T.ConeGeometry(r,h,7));
function pasang(induk,geo,mat,x=0,y=0,z=0){ const m=new T.Mesh(geo,mat); m.position.set(x,y,z); induk.add(m); return m; }

// ukiran lantai: kanvas 1024px, shadowBlur hanya saat mode bayangan normal
function teksturLantai(halus){ return ambil('t'+halus,()=>{
  const c=document.createElement('canvas'); c.width=c.height=1024; const g=c.getContext('2d'), M=512, TAU=Math.PI*2;
  const lingkaran=(r,w,warna)=>{ g.beginPath(); g.arc(M,M,r,0,TAU); g.lineWidth=w; g.strokeStyle=warna; g.stroke(); };
  g.fillStyle='#cbb995'; g.fillRect(0,0,1024,1024);
  // ubin melingkar berselang-seling
  [[120,200,10],[200,290,16],[290,350,20],[420,512,28]].forEach(([r0,r1,n],j)=>{ for(let i=0;i<n;i++){ const a=(i+j*.5)/n*TAU, b=a+TAU/n;
    g.beginPath(); g.arc(M,M,r1,a,b); g.arc(M,M,r0,b,a,true); g.closePath(); const t=Math.floor(rnd(-12,12)); g.fillStyle=`rgb(${198+t},${180+t},${146+t})`; g.fill(); g.lineWidth=4; g.strokeStyle='#8d7a5c'; g.stroke(); } });
  bintik(g,1024,5000); for(let i=0;i<40;i++){ const a=rnd(0,TAU), r=rnd(140,490); retakan(g,M+Math.cos(a)*r,M+Math.sin(a)*r,rnd(25,70)); }
  // pita meander (kunci Romawi) di tepi
  lingkaran(462,44,'#a8936c');
  for(let i=0;i<64;i++){ g.save(); g.translate(M,M); g.rotate(i/64*TAU); g.translate(0,-462); g.beginPath();
    [[-22,14],[-22,-14],[16,-14],[16,6],[-6,6],[-6,-3],[5,-3]].forEach(([x,y],k)=>g[k?'lineTo':'moveTo'](x,y)); g.moveTo(-22,14); g.lineTo(23,14); g.lineWidth=5; g.strokeStyle='#ecdcb0'; g.stroke(); g.restore(); }
  lingkaran(486,5,'#7d6a4a'); lingkaran(438,5,'#7d6a4a');
  // combat zone tengah: bintang 8 sudut
  g.beginPath(); g.arc(M,M,120,0,TAU); g.fillStyle='#d9c9a3'; g.fill();
  lingkaran(120,9,'#8d7a5c'); lingkaran(98,4,'#a8905f');
  if(halus){ g.shadowColor='#ffd45a'; g.shadowBlur=14; }
  g.beginPath(); for(let i=0;i<=16;i++){ const a=i/16*TAU, r=i%2?44:92; g[i?'lineTo':'moveTo'](M+Math.cos(a)*r,M+Math.sin(a)*r); } g.lineWidth=6; g.strokeStyle='#d8a63a'; g.stroke();
  lingkaran(30,6,'#d8a63a');
  // cincin rune emas
  g.shadowBlur=0; g.beginPath(); g.arc(M,M,385,0,TAU); g.lineWidth=66; g.strokeStyle='#9c8763'; g.stroke();
  if(halus) g.shadowBlur=12;
  lingkaran(352,6,'#e0ae3e'); lingkaran(418,6,'#e0ae3e');
  const RUNE=[[0,-1,0,1,.7,-.4],[-.7,-1,.7,0,-.7,1],[-.6,1,0,-1,.6,1],[-.6,-1,.6,-1,-.6,1,.6,1],[0,-1,.7,0,0,1,-.7,0,0,-1]];
  for(let i=0;i<40;i++){ const p=RUNE[i%RUNE.length]; g.save(); g.translate(M,M); g.rotate(i/40*TAU); g.translate(0,-385); g.beginPath();
    for(let k=0;k<p.length;k+=2) g[k?'lineTo':'moveTo'](p[k]*13,p[k+1]*20); g.lineWidth=5; g.strokeStyle='#ffd56a'; g.stroke(); g.restore(); }
  const tx=new T.CanvasTexture(c); tx.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy()); return tx; }); }

let hidup=null; // bagian arena yang beranimasi
function arenaUniversal(){
  const mode=modeBayang(), g=group(scene), api=[], panji=[], aura=[], obor=[];
  const terima=m=>{ m.receiveShadow=mode!=='mati'; return m; }, lempar=m=>{ m.castShadow=mode==='normal'; return m; };
  const datar=(geo,mat,y)=>{ const m=pasang(g,geo,mat,0,y,0); m.rotation.x=-Math.PI/2; return m; };
  // tanah, dinding panggung, lantai berukir (y <= 0 agar lantai es & tanda bahaya tetap di atas)
  terima(datar(ambil('tanah',()=>new T.CircleGeometry(60,48)),batu(0xffffff,jalanBatu),-1.6));
  pasang(g,ambil('dinding',()=>new T.CylinderGeometry(R+1.4,R+2,1.6,48,1,true)),batu(0xffffff,balok),0,-.82,0);
  const halus=mode==='normal';
  terima(datar(ambil('lantai',()=>new T.CircleGeometry(R+1.4,64)),ambil('ml'+halus,()=>new T.MeshStandardMaterial({map:teksturLantai(halus),roughness:1})),0));
  // bibir batu di tepi
  for(let i=0;i<32;i++){ const a=(i+.5)/32*Math.PI*2; const b=terima(pasang(g,kotak(3.3,.35,.8),batu(i%2?0xa8987a:0xb6a688),Math.sin(a)*(R+1),.1,Math.cos(a)*(R+1))); b.rotation.y=a; }
  // api: dua lapis kerucut + pendar
  const api3=(induk,x,y,z)=>{ const f=group(induk,x,y,z); pasang(f,kerucut(.42,1.1),nyala(0xff6a1a,.92),0,.5,0); pasang(f,kerucut(.24,.75),nyala(0xffd23c,.95),0,.38,0);
    pasang(f,ambil('pendar',()=>new T.SphereGeometry(.85,10,8)),nyala(0xff8a1f,.2,true),0,.4,0); api.push(f); };
  // 6 pilar (derajat): belakang & samping tinggi, depan pendek agar kamera tidak terhalang
  [158,202,112,248,58,302].forEach((d,i)=>{ const a=d*Math.PI/180, depan=i>3, h=depan?2.2:6, p=group(g,Math.sin(a)*(R+1),0,Math.cos(a)*(R+1)); p.rotation.y=a+Math.PI; // +z lokal menghadap tengah
    terima(pasang(p,kotak(1.9,.6,1.9),batu(0x9a8a6e),0,.3,0));
    lempar(pasang(p,tabung(.6,.72,h),batu(0xc2b294),0,.6+h/2,0));
    for(let k=0;k<10;k++){ const s=k*Math.PI/5; pasang(p,tabung(.07,.08,h-.5,5),batu(0xd6c8aa),Math.sin(s)*.66,.6+h/2,Math.cos(s)*.66); }
    lempar(pasang(p,kotak(1.7,.45,1.7),batu(0x9a8a6e),0,.8+h,0));
    pasang(p,tabung(.55,.3,.5),batu(0x5a4030),0,1.25+h,0); api3(p,0,1.45+h,0);
    obor.push([p.position.x,2+h,p.position.z]);
    if(depan) return;
    pasang(p,tabung(.07,.07,1.7,6),batu(0x6b4a2a),0,h-.1,.8).rotation.z=Math.PI/2;
    const kain=group(p,0,h-.1,.82); pasang(kain,kotak(1.3,2.4,.05),nyala(0xa8322a,1),0,-1.2,0);
    pasang(kain,kotak(1.3,.18,.07),nyala(0xe8b23c,1),0,-.3,0); pasang(kain,ambil('lambang',()=>new T.OctahedronGeometry(.34)),nyala(0xffd56a,1),0,-1.3,.06).scale.z=.2;
    panji.push(kain); });
  // 4 tangga batu turun ke tanah
  [45,135,225,315].forEach(d=>{ const s=group(g); s.rotation.y=d*Math.PI/180; for(let i=0;i<4;i++) terima(pasang(s,kotak(5.2,.4,.75),batu(i%2?0xa8987a:0xbcac8e),0,-.2-i*.4,R+1.75+i*.7));
    [-2.9,2.9].forEach(x=>pasang(s,kotak(.5,1.3,2.9),batu(0x8f7f63),x,-.75,R+2.7)); });
  // puing di luar panggung
  for(let i=0;i<14;i++){ const a=i*.449+.2, r=R+rnd(5,11), s=rnd(.6,1.6); const b=pasang(g,ambil('puing',()=>new T.DodecahedronGeometry(1)),batu(0x93836a),Math.sin(a)*r,-1.6+s*.4,Math.cos(a)*r); b.scale.set(s,s*.7,s); b.rotation.y=a*3; }
  // aura ring: Boss = oranye-emas, Rival = oranye (kiri) & biru (kanan). 8 busur terpisah
  const rival=duel();
  for(let i=0;i<8;i++){ const warna=rival?(Math.cos((i+.5)*Math.PI/4)<0?0xff8a1f:0x35b8ff):(i%2?0xffc83d:0xff7a1a);
    [[.14,.95,.3],[.55,.28,.22]].forEach(([tebal,op,y],j)=>{ const m=pasang(g,ambil('busur'+j,()=>new T.TorusGeometry(R+.45,tebal,6,24,Math.PI/4)),nyala(warna,op,true),0,y,0); m.rotation.set(Math.PI/2,0,i*Math.PI/4); aura.push({m,op,f:i*.8}); }); }
  hidup={api,panji,aura,obor,t:0};
  return g;
}
buatArena=function(){ return arenaUniversal(); };
// dekor lama per map (termasuk padang Raja Kaktus) tidak dipakai lagi
buatSuasana=function(){ bersihSuasana(); };
padang=function(){ bersihSuasana(); };

// [CHECKPOINT MODULE: GELOMBANG_566] muncul 2.5-3.5 dtk, fade-out, jeda 2-4 dtk
const bara=KNFX.Pool(48), debuTipis=KNFX.Pool(30), kaki=KNFX.Pool(20);
[bara,debuTipis].forEach(p=>{ p.mesh.material.transparent=true; p.mesh.material.depthWrite=false; });
let aktif=false, waktu=1, total=1, jeda=0, y0=0;
const alpha=a=>{ bara.mesh.material.opacity=a; debuTipis.mesh.material.opacity=a*.45; };
function lingkungan(hemat){
  const sisa=l=>Math.min(l,waktu);
  hidup.obor.forEach(([x,y,z])=>{ if(Math.random()<(hemat?.25:.55)) bara.emit(x+rnd(-.35,.35),y,z+rnd(-.35,.35),Math.random()<.5?0xff8a1f:0xffd23c,{vx:rnd(-.5,.5),vz:rnd(-.5,.5),vy:rnd(1,2.2),s:rnd(.07,.13),life:sisa(1.6)}); });
  if(!hemat||Math.random()<.5) debuTipis.emit(P.x+rnd(-12,12),rnd(.15,1.4),P.z+rnd(-12,8),0xd8c49c,{vx:rnd(.5,1.4),vy:rnd(0,.25),s:rnd(.04,.08),life:sisa(2.4)});
}
const debuKaki=n=>{ for(let i=0;i<n;i++) kaki.emit(P.x,.15,P.z,0xc8b496,{vx:rnd(-3,3),vz:rnd(-3,3),vy:rnd(0,2),g:5,life:.4,s:.18}); };
const up=update;
update=function(raw){ const dt=Math.min(raw,.05); up(dt); if(!hidup||!KNFX.ok()) return;
  const H=hidup; H.t+=dt;
  H.api.forEach((f,i)=>{ const k=Math.sin(H.t*11+i*2.1)*.12+Math.sin(H.t*23+i)*.07; f.scale.set(1-k*.5,1+k,1-k*.5); f.rotation.y+=dt*2; });
  H.panji.forEach((p,i)=>p.rotation.x=-.06-Math.abs(Math.sin(H.t*1.7+i))*.1);
  // material dibaca dari mesh karena game bisa menggandakannya
  H.aura.forEach(a=>a.m.material.opacity=a.op*(.75+.25*Math.sin(H.t*3+a.f)));
  waktu-=dt; if(waktu<=0){ aktif=!aktif; total=waktu=aktif?rnd(2.5,3.5):rnd(2,4); bara.clear(); debuTipis.clear(); jeda=0; }
  alpha(aktif?Math.max(0,Math.min(1,(total-waktu)/.4,waktu/.7)):0);
  if(aktif&&waktu>.7&&(jeda-=dt)<=0){ const hemat=modeBayang()!=='normal'||save.ringan; jeda=hemat?.18:.09; lingkungan(hemat); }
  if(P.dash>0&&Math.random()<dt*20) debuKaki(2); if(y0>.25&&P.y<=.05) debuKaki(8); y0=P.y||0;
};

// [CHECKPOINT MODULE: RESET_566] dipanggil lewat window.resetAllEffects()
KNFX.resetMap=()=>{ bara.clear(); debuTipis.clear(); kaki.clear(); aktif=false; waktu=total=1; jeda=y0=0; alpha(0); };
const reset=window.resetAllEffects;
window.resetAllEffects=function(){ reset&&reset(); KNFX.resetMap();
  tel.splice(0).forEach(t=>lepasA(t.g)); zona.splice(0).forEach(z=>lepasA(z.g)); antre.length=0;
  if(A.lantai) A.lantai.visible=false; A.es=0; if(!A.on) hidup=null; };
setInterval(()=>{ if(!A.on) KNFX.resetMap(); },500);
})();
