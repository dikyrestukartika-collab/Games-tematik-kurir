# CHECKPOINT — Kurir Nekat v5.73 (fix model Kai memutih; rencana pecah .js)

## Status
- Tahap 1 selesai dan sudah dites pengguna: `data-audio.js`.
- **Tahap 2 selesai:** `style.css` (dua blok style awal, baris 90–216 asli). **Belum dites main.**
- Blok style ketiga (pengaturan, `.kunci`, `#vn`; baris 252–261 asli) **sengaja tetap di index.html**: posisinya harus mengalahkan CSS yang disuntik JS ke `<head>`.
- **Berikutnya:** Tahap 3, `kn-01-data.js`.

## Rencana ekstraksi (nomor baris mengacu pada index.html v5.67 asli)
| Tahap | File | Baris | Kira-kira |
|---|---|---|---|
| 1 | data-audio.js | 3667 | 305 KB |
| 2 | style.css | 90–216 | 14 KB |
| 3 | kn-01-data.js | 307–790 | 37 KB |
| 4 | kn-02-dasar.js (+ pindahkan `function rasio` dari baris 1342) | 791–1000 | 17 KB |
| 5 | kn-03-lobby.js | 1001–1549 | 45 KB |
| 6 | kn-04-tarung.js | 1550–2344 | 62 KB |
| 7 | kn-05-arena.js | 2345–2644 | 35 KB |
| 8 | kn-06-polish.js | 2645–2893 | 36 KB |
| 9 | kn-07-mancing.js | 2894–3067 | 22 KB |
| 10 | kn-08-visual.js | 3068–3289 | 27 KB |
| 11 | kn-09-cerita.js | 3290–3665 | 51 KB |
| 12 | kn-10-audio.js | 3666, 3668–3799 | 14 KB |
| 13 | kn-11-rival.js | 3800–4340 | 69 KB |
| 14 | kn-12-efek.js | 4341–4668 | 41 KB |
| 15 | kn-13-ui.js + gaya-akhir.css | 4671–5391 | 68 KB (berdua) |

Catatan: nomor di tabel adalah nomor asli v5.67. Di index.html sekarang: baris asli 306–3666 = **dikurangi 125**; baris asli 3668 ke atas = **dikurangi 126**. Cocokkan juga dengan penanda `CHECKPOINT MODULE` sebelum memotong.

## Aturan wajib saat ekstraksi
- Potong-pindah apa adanya, urutan tidak boleh berubah.
- Tiap file JS hasil skrip utama diawali `'use strict';`.
- `requestAnimationFrame(frame);` (baris 2992) dipindah ke `kn-99-mulai.js`.
- `function rasio` (baris 1342) dipindah ke kn-02 (dipanggil saat load di baris 919–925).
- `gaya-akhir.css` dipasang dengan `<link>` di posisi style lama (setelah skrip), bukan di `<head>`.
- `ui-effect-skill.js` dan `ui-map-stage.js` tetap `defer`, paling akhir.

## Urutan script
style.css (di posisi style lama) · three.min.js → data-audio.js → kn-01 … kn-12 → kn-99-mulai.js → kn-13-ui.js → ui-effect-skill.js (defer) → ui-map-stage.js (defer)

## Belum
- Uji main di browser: `style.css` dan Kai v5.68 (baru cek sintaks).
- Angka damage jurus Kai masih awal, perlu disetel setelah uji main.

## Riwayat
- v5.73: FIX model memutih setelah lawan bos/Rival. Sebab: kilat bos mengubah `emissive` material bersama (cache `mat()`), warna asli disimpan per mesh. Kini disimpan per material (`KILAT`), material Rival disalin (`pisahMaterial`), dan `pulihKilat()` jalan saat `clearRun`/menu. Uji headless: material putih di Kai setelah duel = 1, sama dengan kondisi awal.

## Rencana pecah .js (BELUM dikerjakan; nomor baris = index.html v5.73, kira-kira)
Potong berurutan sesuai posisi asli (jangan memindah blok antar-file), hanya di tingkat teratas.
| File | Baris | Isi |
|---|---|---|
| char-data.js | 182–276 | KONFIGURASI, BALANCE, SIMPAN, BANTUAN 3D (`mat`, `KILAT`), `CHARS`, buka karakter |
| char-model.js | 277–456 | `buildChar`, `animChar` |
| game-engine.js | 457–1450 | stage, lobby, model bos, soal, audio, adegan, achievement, save |
| combat-boss.js | 1451–2495 | pertarungan, ultimate/cut-in, pola bos, loop, UI/kontrol, arena dasar |

Sisa (ARENA_UPDATE sampai akhir + blok `<script>` tambahan) tetap inline dulu karena berupa rantai pembungkus fungsi; dipecah di tahap berikutnya.

Urutan aman:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="data-audio.js"></script>
<script src="char-data.js"></script>
<script src="char-model.js"></script>
<script src="game-engine.js"></script>
<script src="combat-boss.js"></script>
<script>/* sisa inline, urutan tetap */</script>
<script defer src="ui-effect-skill.js"></script>
<script defer src="ui-map-stage.js"></script>
```
Syarat saat ekstrak: tanpa `defer`/`module` untuk 4 file baru; salin `'use strict'` bila ada; cari panggilan saat load ke fungsi yang baru dideklarasikan di file berikutnya (hoisting tidak lintas file); pindahkan satu file, uji, baru lanjut.
- v5.72: Skill 1 1,6 dtk (4 tebasan per 0,28 dtk), analog tanpa tabrakan bos/hit-stop. Pedang raksasa bertahan ±2,3 dtk usai hantaman (`P.raksasa`), basic ikut raksasa; penutup kombo menghantam tanah. FINISH HIM Kai: hiu low-poly jatuh. Mulut Dito/Eja/Rahma/Dori. FIX freeze Rival Kai: `boss.m` adalah grup pembungkus, `pose()` kini memakai `rupa()` + try/catch.
  - Uji headless: Rival ±40 dtk game tanpa error, finisher hiu tampil, Skill 1 bergerak. Belum diuji: di HP asli, tampilan pedang raksasa saat basic, SFX.
- v5.71: Skill 1 bisa digerakkan (`P.udara`; arah tebasan ikut joystick). Kai terkunci sampai dapat Ikan Legendaris (`save.kaiBuka` / `save.spesies`), teks syarat di profil, toast saat terbuka. ULT: ombak bertekstur menyebar melingkar (`kaiSebar`) + knockback radius 10; bilah saat benturan sedikit lebih terangkat. Mode Developer tetap membuka semua karakter.
  - Diuji di browser headless: gerak saat Skill 1, urutan ayunan, ombak, retakan, bos terpental, tanpa error halaman. Belum diuji: alur memancing → terbuka, Rival Kai, SFX, performa di HP.
- v5.70: charge 3 dtk tetap (disetujui pengguna, begitu juga efek ombak). Putaran diganti hantaman overhead (benturan di 3,7 dtk, hit-stop + shake), retakan cyan + ombak (`kaiHantam`), knockback (`kaiPental`), `SFX_KAI.hantam`. Berlaku untuk pemain dan Rival. Damage pemain 300 sekali hantam. **Belum dites main**; cek ujung pedang menyentuh tanah dan jarak terpental.
- v5.69: aura cyan, dash condong + bayangan ombak + sushi, Pasang Surut lompat 4 dtk/4 tebasan (CD 9), Pusaran badan berputar, ULT charge 3 dtk + putaran berat 5 dtk (jalan 40%) + VFX layar penuh, cut-in kepala dirender dari model, `SFX_KAI` di data-audio.js. Modul `KAI_ANIM_569` di ui-effect-skill.js. VFX ULT pemain sekarang dipanggil dari `ULT.kai` (`kaiBadai`). **Belum dites main** (hanya cek sintaks).
- Perlu dicek saat uji main: pose/aura Rival Kai, gerak Rival saat ULT, bingkai wajah cut-in, arah hadap tebasan, damage.
- v5.68: Kai terbuka + tombol Pakai; deskripsi diringkas; model (mata, alis, seringai, bandana matcha bertengkorak, kimono marun); moveset dasar: S1 Pasang Surut, S2 Pusaran Jangkar, ULT Badai Samudra (`SKILL1/SKILL2/ULT.kai`, `hit.kai`, `RAW.kai`, `BUNYI59.kai`, `DATA.kai`).
- v5.67: VFX Kai (`VFX_KAI_567` di ui-effect-skill.js); Rival Kai aktif, pengait pemain belum aktif.
- v5.66: Kai di profil (terkunci), Rival Bos, cut-in dasar.


Perhatian: index.html bertambah baris setelah v5.68, jadi nomor baris di tabel ekstraksi bergeser. Pakai penanda `CHECKPOINT MODULE` sebagai acuan potong.
