# point.md: catatan diskusi BERARTI

Terakhir diperbarui: 1 Desember 2026.

**Untuk Claude di sesi atau akun baru:** baca file ini sampai habis sebelum menjawab. Setiap kali satu poin diskusi selesai, tambahkan poinnya di bagian "Log diskusi" (paling bawah, terbaru di atas), perbarui "Status sekarang", lalu commit dan push.

**Untuk Firas:** unduh file ini dari repo `berartiidn-creator/vid-Claude`, cabang `ccr-bfda77fa-7c50uo`, lalu tempel atau unggah di awal percakapan baru.

---

## 1. Aturan tetap

- Memotong jeda VO hanya di sunyi murni berdasarkan energi audio, jangan berdasarkan waktu kata dari transkripsi. Selalu bandingkan detik bersuara sebelum dan sesudah.

- Balas dalam bahasa Indonesia.
- Jangan pakai em dash dan simbol "&" di teks yang terlihat.
- Jangan mengarang data, angka, testimoni, atau klien. Klaim yang belum terverifikasi harus ditandai.
- Jangan hanya memvalidasi ide Firas. Tantang dan rekomendasikan yang terbaik.
- Konten serial memakai struktur listicle resmi (file 18) dengan open loop. Jangan ganti-ganti struktur.
- Audio VO tidak pernah di-commit.
- Kerja di cabang `ccr-bfda77fa-7c50uo`. Commit diakhiri dengan `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Jangan pernah meminta kunci API atau rahasia lewat chat.

## 2. Siapa dan apa

- **Akun utama:** @firasbyzi, merek BERARTI (arah hidup dan karier). Pilar: Communication, Confidence, Grow.
- **Audiens:** Indonesia 20 sampai 35 tahun.
- **Produk yang sudah ada:**
  - BERARTI Speaking Index (gratis): 35 pertanyaan, 7 menit, skor 7 pilar.
  - BERARTI Index (gratis).
  - Signature: Rp49 ribu.
  - Signature + Arah90: Rp99 ribu.
- **Profil suara:** `~/.claude/instagram/voice.md` (sementara).
- **Swipe riset:** `berarti-ig/work/swipe.md`.

## 3. Aset penting dan lokasinya

Artifact dan dokumen Claude bersifat privat untuk akun pembuatnya. Untuk dibuka dari akun lain, bagikan dulu linknya, atau ekspor ke PDF, Word, atau Markdown.

| Aset | Lokasi |
|---|---|
| Blueprint DI BALIK MIC versi 3 (gabungan v1 dan draf v2: Ternyata Begini, Arti, LPBK, 3 pilar, bank bukti 13 episode, Kalimat Pertama, roadmap 90 hari) | https://claude.ai/artifact/1YNz2yttB6maoMDuyQQApn |
| Kurikulum v3.0 | https://claude.ai/artifact/8fLG2PAf4C1Um3u294UmAK |
| Modul Peserta (termasuk Lampiran I Resep 7 Situasi dan Lampiran J Cek Diri 30 Kesalahan) | https://claude.ai/artifact/F2eQfsKof5tX7fM5d3t7FX |
| Panduan Fasilitator | https://claude.ai/artifact/Gb8E9KeEbvYwyBM4RS8Tsy |
| Draf Resep per Situasi dan e-book | https://claude.ai/artifact/RFiLt6bZrp8kexyY1EkWRC |
| Landing Resep 7 Situasi | https://claude.ai/artifact/9C39vfbPUjQnbeSa1zPQ4V · `berarti-app/resep-7-situasi/landing.html` |
| Landing 30 Kesalahan (Rp25 ribu, `LYNK_URL` masih kosong) | https://claude.ai/artifact/4LWuYmjU9yprebJdYKU3RX · `berarti-app/ebook-30-kesalahan/landing.html` |
| Peta serial 30 episode (status produksi) | `berarti-ig/18-peta-serial-speaking-index.md` |
| EP28 listicle | `berarti-ig/serial-komunikasi/s28-latihan-sia-sia.md` |
| 6 naskah reel uji e-book (SUNGKAN, MENDADAK, MC) | `berarti-ig/naskah/uji-ebook-6-reels.md` |
| Proyek video animasi gugup (Remotion 3D) | `berarti-ig/video-animasi/gugup-memuncak-sebelum-bicara/` |
| Naskah video gugup v1 (45 kata) dan v2 (listicle 4 titik) | `script.md` dan `script-listicle.md` di folder proyek di atas |
| Naskah Di Balik Mic EP 01 GUGUP | `berarti-ig/di-balik-mic/ep01-gugup.md` |

## 4. Status sekarang

- **Akun baru Di Balik Mic:** blueprint versi 3 dipasang (1 Desember 2026). Narator dan tokoh utama Arti, intro LPBK, 3 pilar (Tubuhmu, Pamali, Nusantara), 2 serial (DI BALIK MIC 2x seminggu, MIC TEST 1x seminggu), produk pertama Kalimat Pertama Rp19.000, pintu gratis Speaking Index, kata kunci PERTAMA, SALAH, TES. Naskah EP 01 GUGUP selesai, skor hook 80, durasi 44 detik.
- **Urutan kerja yang disepakati:** konten dulu, produk minimal sejak hari pertama.
  - Kata kunci PERTAMA dan SALAH dipasang.
  - Sementara diarahkan ke Speaking Index gratis dan e-book 30 Kesalahan.
  - Produk Kalimat Pertama (Rp19 ribu) baru dibuat setelah 6 video, kalau kata kunci PERTAMA terbukti paling banyak diminta.
- **Video animasi gugup:**
  - Versi 21 detik (v1) sudah dirender ke `out/video.mp4` dengan suara edge-tts.
  - Naskah v2 dan VO ekspresif dengan suara kloning Firas sudah ada (66,7 detik). Animasinya belum diatur ulang untuk v2.
- **Alat yang terpasang di container:** Hyperframes 0.10.4, Remotion 4.0.548 (di proyek), VoiceStudio 0.5.9-beta.11 dengan engine VoxCPM2 di `localhost:3900`. Container cloud bisa direset, jadi VoiceStudio mungkin perlu dipasang ulang.

## 5. Pertanyaan terbuka

1. Durasi VO ekspresif 66,7 detik: tetap, atau dipangkas ke sekitar 58 detik? Caranya: tahun 1999 tidak diucapkan, jeda dikurangi, tempo dipercepat 5 persen.
2. Suara mana yang dipakai: kloning Firas (`vo-v2-saya` atau `vo-v2-ekspresif`), Firas dari ElevenLabs IVC (`vo-v2`), atau Nuha (`vo-v2-nuha`)? Untuk suara Nuha, perlu izin pemilik suaranya.
3. Blueprint v3 bagian 14: suara Arti (rekomendasi kloning Firas, EP 01 masih Nathan), cek handle Di Balik Mic, episode 2 (rekomendasi BLANK).
4. EP 01 GUGUP: preview setengah resolusi sudah ada (`berarti-ig/di-balik-mic/ep01-video/out/preview.mp4`). Menunggu review Firas, lalu render final 1080x1920.
5. Nama dan handle Di Balik Mic belum dicek ketersediaannya di IG dan YouTube.
6. Higgsfield: kunci API masih ditolak (401). Mau perbaiki kunci atau pakai aplikasi webnya?
7. Hal lama yang belum dijawab: PIC EP28, desainer Canva untuk e-book, LYNK_URL, Paket Sidang.

---

## 6. Log diskusi (terbaru di atas)

### 6 Desember 2026

- **EP 03 animasi dibuat dari VO Nathan** (66,59 detik, naskah versi Firas dengan penutup pertanyaan pilihan: tangan gemetar, suara goyang, atau muka merah).
  - Proyek: `berarti-ig/di-balik-mic/ep03-video/`.
  - Arahan per frame: `ep03-animation-direction.md`, 21 shot.
  - Konsep "dua kamera": KAMERA KEPALAMU (merah, fisheye, 30 pasang mata, detak) lawan KAMERA PENONTON (kelas tenang). Peralihannya lapisan merah yang pecah seperti kaca di kata "ilusi".
  - Shot lain: kepala kaca yang membeku, papan riset dengan orang lidi, lampu sorot saat "maaf, saya grogi" membocorkan, dan tiga kartu pilihan yang diperagakan Arti.
  - Kelas EP 01 dengan 12 siswa (dua berkerudung) dan dosen.
  - Whisper menulis "suaranya"; dicek dengan model medium, yang benar "suaramu".
  - Preview `ep03-video/out/preview-reels.mp4` (540x960, 67,8 detik).
    - check.py reels: 13/13 lolos.
    - Loudness -14,0 LUFS.
    - VO utuh: 527 frame bicara, tidak ada yang hilang.
    - Dicek per 0,5 detik.
    - Kursi siswa tepat di depan Arti dikosongkan karena kerudungnya menutupi frame pembuka.
  - **Revisi Firas: masih berantakan.** Dicek ulang dengan frame resolusi penuh, lalu dirapikan:
    - semua pil dan kartu diukur dari lebar teks sebenarnya (canvas measureText), jadi teks tidak keluar kotak;
    - satu bingkai per kartu dengan bayangan lembut; garis aksen kartu bukti dipotong klip;
    - kartu KALIMAT PERTAMA bercahaya ganda diganti kartu catatan polos;
    - judul jurnal menyesuaikan lebar;
    - label "ilustrasi" tidak lagi menumpuk di meteran;
    - retakan kaca lebih sedikit dan tipis;
    - isi kubah kaca berupa spiral rapi, dan caption selalu di lapisan paling atas;
    - mata tidak muncul di belakang label kamera;
    - ikon kartu pilihan diberi jarak;
    - lencana hasil sama lebar.
- **EP 03 KELIHATAN GUGUP? naskah v1** (`berarti-ig/di-balik-mic/ep03-kelihatan-gugup.md`, `ep03-naskah-v1.txt`).
  - Bank bukti no. 4: Savitsky dan Gilovich 2003, ilusi transparansi.
  - Hook: "Berhenti bilang "maaf, saya grogi". 30 orang di depanmu belum tentu lihat." (84,4 STRONG).
  - 110 kata, sekitar 52,8 detik pada 125 kata per menit.
  - CTA: komen GUGUP untuk tes Speaking Index gratis.
  - Kritik v1 lalu dibuat v2 (`ep03-naskah-v2.txt`): teknik diturunkan langsung dari Studi 2 (kalimat untuk diri sendiri sebelum maju), CTA satu ajakan simpan. Ajakan simpan dan follow sekaligus ditolak karena dua ajakan sama dengan tidak ada.
  - Paper lengkap belum terbaca karena jaringan memblokir sciencedirect, researchgate, archive.org, openalex, dan semanticscholar. Naskah hanya memakai klaim kualitatif dari abstrak, tanpa angka. Wajib baca paper sebelum VO.

### 4 Desember 2026

- **Caption EP 02 dibuat** (`berarti-ig/di-balik-mic/ep02-caption.md`). Job A. Baris pertama: "Komen PERTAMA, aku kirim link e-book 100 kalimat pertama untuk 20 situasi lewat DM...". Linter READY. Kata cari: blank saat presentasi, sidang skripsi, kalimat pembuka.
- **EP 02 final dirender.**
  - File: `ep02-video/out/ep02-final.mp4`, 1080x1920, 30 fps, yuv420p, 71,17 detik.
  - check.py reels: 13/13 lolos. Satu peringatan soal track subtitle terpisah, tidak relevan karena subtitle sudah tertanam.
  - Loudness -14,0 LUFS, true peak -1,0 dBTP.
  - VO utuh: 584 frame bicara, tidak ada yang hilang.
  - Dicek per 0,5 detik dan kartu e-book dicek di resolusi penuh. Celah tanda baca setelah [..] diperbaiki.
  - Berikutnya: sampul dan caption EP 02.
- **EP 02 v3 (Firas minta tiga perbaikan dari penilaian 7,4/10).**
  - Papan dipecah dengan sisipan reaksi. Papan tidak pernah tampil lebih dari 3,5 detik berturut-turut:
    - Kamu tegang dengan tanda stres;
    - meteran stres di atas kepala Kamu;
    - gelembung hafalan dengan centang;
    - balok kalimat tersusun rapi dan menyala, kebalikan adegan runtuh.
  - Jurnal dipadatkan dari 5,4 detik menjadi sekitar 2,9 detik.
  - E-book: setelah sampul dan angka 100 serta 20, muncul 4 kartu contoh (Sidang skripsi, Rapat mingguan, Interview kerja, MC acara formal) satu per satu sesuai ucapan. Teksnya persis dari e-book (bagian LANGSUNG). Kalimatnya disapu stabilo.
  - Kartu kutipan diperbesar (font 46 menjadi 51, lebar kartu 1010).
  - Arahan per frame ditulis ulang menjadi 29 shot.
  - Polesan sebelum render final:
    - kartu kutipan memanjang mengikuti baris yang muncul, tanpa ruang kosong;
    - adegan kamar lebih dekat sehingga kaki garis tidak terlihat;
    - subtitle di adegan kamar dinaikkan supaya tidak menimpa kartu KALIMAT PERTAMA.
    - Jeda VO diukur: hanya 0,7 detik yang bisa dirapatkan, jadi durasi 71 detik dibiarkan.
  - Preview v3 `ep02-video/out/preview-reels.mp4` (540x960, 71,17 detik).
    - check.py reels: 13/13 lolos.
    - Loudness -14,0 LUFS.
    - VO utuh: 584 frame bicara, tidak ada yang hilang.
    - Dicek per 0,5 detik.
- **Preview EP 02 v2 (revisi Firas).**
  - VO: "Saya Dita, dan" dihapus. Dipotong di titik energi terendah dengan crossfade 20 ms karena tidak ada sunyi murni sebelum "Hari". Hasilnya 69,94 detik. Detik bersuara 55,54 menjadi 54,78. Transkrip ulang: "...penguji. Hari ini saya akan memaparkan...".
  - Penguji perempuan berkerudung.
  - Ekspresi lebih hidup: senyum mata melengkung, sinis, angguk, toleh, pantul.
  - SFX dilembutkan lewat `scripts/lembut.py` (versi `_l.wav`). Dengung dan boom dibuang.
  - Rapikan per frame:
    - kartu hook tidak keluar frame;
    - lencana muncul dengan skala, tidak lagi meluncur dari luar frame;
    - spanduk disembunyikan di shot papan dan "sidang tadi";
    - kamera papan dan jurnal dimundurkan sehingga otak utuh dan wajah penguji terlihat;
    - kartu bukti ganda dibuang;
    - panah TERLATIH tidak lagi menimpa HAFALAN;
    - MELEMAH dipindah ke atas otak, tidak tertimpa subtitle;
    - poster H-1 utuh;
    - kartu kutipan dan notifikasi DM keluar dengan fade;
    - sudut kamera e-book disamakan dengan "sidang tadi" supaya crossfade tidak menampilkan slide terpotong.
  - Preview: `ep02-video/out/preview-reels.mp4` (540x960, 71,17 detik).
    - check.py reels: 13/13 lolos.
    - Loudness -14,0 LUFS, true peak -1,0 dBTP.
    - VO utuh: 584 frame bicara, tidak ada yang hilang.
    - Dicek per 0,5 detik.
  - Dua perbaikan fade terakhir baru masuk di render final.
- **Preview EP 02 dikirim.** `ep02-video/out/preview-reels.mp4` (540x960, 72,3 detik), lolos check.py reels 13/13, -14,0 LUFS, 588 frame VO utuh. Dicek per 0,5 detik. Menunggu masukan Firas sebelum render final 1080x1920.
- **EP 02 BLANK: arahan animasi dan animasi dibuat.** VO Nathan (71,08 detik, naskah v4 dengan sedikit perubahan kata). Arahan per frame: `berarti-ig/di-balik-mic/ep02-animation-direction.md` (24 shot). Proyek: `berarti-ig/di-balik-mic/ep02-video/` (salinan sistem EP 01 v7; kelas.tsx ditambah papan khusus dan opsi tanpa meja siswa, jurnal bisa diisi teks lain). Set: ruang sidang (3 penguji, meja taplak hijau, slide di papan), gambar kapur otak dan jalan macet di papan, kamar malam H-1. Sampul e-book dan halaman 5 sampai 7 diambil dari PDF dengan pdftoppm ke `public/ep02/img/` (tidak di-commit). Kata kunci PERTAMA.

### 3 Desember 2026

- **Kritik naskah EP 02 versi Firas.** Hook "Kamu bukan lupa materi. Bisa jadi otakmu sedang tertekan." 52,2 (tidak konkret, jawaban dibocorkan di detik 2); adegan "Giliranmu maju..." 35,8. Celah logika: adegan bilang kalimat pertama yang hilang, solusinya menyiapkan kalimat pertama, tanpa menjelaskan kenapa yang disiapkan bisa bertahan. Kata kunci KALIMAT ditolak (kata umum, memicu DM salah, beda dengan EP 01 dan blueprint); tetap PERTAMA. Versi perbaikan `berarti-ig/di-balik-mic/ep02-naskah-v4.txt`: hook "Sidang, 3 penguji natap kamu, kalimat pertamamu hilang." (81,4) yang menyambung ke contoh Dita (sidang), penghubung "kalimat yang terlatih sampai otomatis biasanya tetap keluar" (sejalan dengan review Arnsten soal respons kebiasaan saat stres, perlu dibaca penuh).
- **EP 02 naskah versi 3 (Firas: contoh kalimat pertama dari e-book harus ada di naskah).** Setelah Arnsten: "Makanya siapkan dari rumah, mulai dari 1 kalimat pertama. Contohnya buat sidang skripsi" lalu kalimat Dita dari e-book hal. 3, lalu kalimat penyelamat "Intinya begini", lalu "Mau contoh kalimat pertama lainnya? Ada 100, buat 20 situasi. Komen PERTAMA". 136 kata, sekitar 50 detik pada 165 kata per menit (Nathan sekitar 70 detik).
- **EP 02 naskah versi 2 (Firas minta buat ulang).** Hook adegan "Slide ke-3, dosen natap kamu, kalimatmu hilang." (77,8), lalu balikan "Kamu bukan lupa 10 slide yang kamu hafal semalam", bukti Arnsten Yale 2009 di detik 8, loop penutup kembali ke slide ke-3. 112 kata, sekitar 41 detik pada 165 kata per menit, semua tanda beats.py bersih. Ditolak: hook "stres ringan bisa bikin otakmu blank" karena melebihkan sumber.
- **E-book Kalimat Pertama jadi (dari Firas, 13 halaman PDF), lanjut EP 02 BLANK.** Naskah Reels dan Story di `berarti-ig/di-balik-mic/ep02-blank.md`. Hook "Kamu bukan lupa materi. Semalam hafal 10 slide, pas maju kepalamu kosong." (80,0 STRONG; kalimat asli Firas 52,2). Sumber diganti dari de Quervain ke Arnsten 2009 (stres ringan tak terkendali melemahkan prefrontal dengan cepat). Teknik dari e-book hal. 13: diam 3 detik, napas, "Intinya begini". CTA komen PERTAMA. Story 5 frame: poll, skenario blank, quiz kalimat penyelamat, jawaban, link sticker e-book Rp19.000. Catatan: e-book hal. 2 menulis "bukan obat blank", jadi materi jualan tidak boleh menjanjikan blank hilang.

### 2 Desember 2026

- **EP 01 v7 (masukan Firas: v6 makin jelek, buat mirip kualitas referensi).** Dibandingkan berdampingan dengan 4 video referensi. Perubahan: tokoh kartun datar (MeshToonMaterial dua nada) kepala putih #fbfaf5, garis tepi dua kali lebih tebal; cahaya lebih terang, matahari kuat dengan bayangan tajam (shadow map 4096), exposure 1,32; dinding kiri berlubang jendela dengan pemandangan langit, gedung, pohon; bercak dinding dihapus; kamera close-up diganti setengah badan; DOF dan vinyet dikurangi. Dibuang dari v6: bloom, debu, hentakan potongan, kata besar SEBELUM dan KALIMAT PERTAMA, konfeti, kilau, titik 1-2-3. Render 1080x1920 `ep01-video/out/ep01-v7.mp4`, lolos check.py reels 13/13, -14,3 LUFS, VO utuh. Banding: `out/banding-v7.png`. Pelajaran: efek tambahan (glow, partikel, teks besar) tidak membuat lebih bagus; yang membuat referensi bagus adalah gaya tokoh datar bergaris tebal dan cahaya terang tajam.
- **EP 01 v6 (masukan Firas: SFX masih kasar, visual kurang wow).** SFX: `scripts/halus.py` (jalankan setelah sfx.py) memotong frekuensi tinggi landai, serangan lembut tanpa klik, ekor memudar, gema ruang pendek; energi di atas 5 kHz turun dari 22 sampai 48% jadi 1 sampai 8% per efek, mix total 5,5%. Visual: bloom, 320 partikel debu berkilau, hentakan zoom dan blur di setiap potongan, kata besar SEBELUM (17,5 dtk) dan KALIMAT PERTAMA (45,7 dtk) dengan sinar oranye, konfeti saat "lewat", kilau bintang di kartu. Preview `out/preview-reels.mp4` lolos check.py reels 13/13, -14,3 LUFS, 532 frame VO utuh.

### 1 Desember 2026

- **EP 01 v5 (masukan Firas: suara "1999" hilang sebagian).** Penyebab: jeda dipotong berdasarkan waktu kata dari transkripsi, padahal transkripsi salah menaruh akhir "1999" (diucapkan 0,1 sampai 2,7 detik, terbaca selesai 1,1). Potongan v3 dan v4 memakan 1,35 detik "1999" plus 9 ujung kata lain. Aturan baru: VO hanya dipotong di sunyi murni menurut energi audio (di bawah -50 dBFS), lalu dicek detik bersuara sebelum dan sesudah sama (50,00 lawan 49,99) dan semua 532 frame bicara terdengar di file akhir. VO kini praktis tempo asli, 63,8 detik. Detak pembuka dipelankan. Preview `out/preview-reels.mp4` lolos check.py reels 13/13 (peringatan: resolusi preview, subtitle opsional), -14,1 LUFS.
- **EP 01 v4 (masukan Firas: kecepatan, noise).** Atempo 1,1x dibatalkan; VO tempo asli, jeda dirapatkan wajar (antar kata 0,26, koma 0,34, titik 0,45, "kosong." 0,75 detik), 61 detik, 117 kata per menit. Diagnosa noise (ffmpeg-skill): VO ElevenLabs bersih (-86 dBFS di jeda); sumbernya room tone `ruang.wav` (desis rendah terus-menerus) yang diangkat loudnorm satu tahap. Perbaikan: room tone dibuang, musik ducking 50% saat VO, detak jantung -40%, shaker musik dikurangi, loudness dua tahap linear lewat `loudness.py` (-14,3 LUFS, -1,4 dBTP). check.py reels: format piksel yuvj420p harus diekspor ulang dengan `export.py --preset reels` saat final.
- **EP 01 v3 (setelah penilaian kritis).** VO Nathan dirapatkan (jeda dipotong, 6,8 detik) dan dipercepat 1,1x: 64,5 jadi 52,5 detik, kata kedua di detik 1,3 (sebelumnya 3,1). Frame pertama: wajah kaget 0,5 detik plus kartu hook "1999 · DIUKUR 3 KALI / KAPAN KAMU PALING GUGUP?" sampai "Kamu mungkin". Shot reaksi tokoh (kamu-mikir) di "Jadi, bagian terberat itu" menambal lubang tengah. Sampul utama v3: label KAPAN KAMU PALING GUGUP?, judul BUKAN, pil "saat kamu bicara", mic, panel hijau (jawaban ditahan). Caption v2: frasa "cara mengatasi gugup saat presentasi", nama peneliti lengkap, tanpa janji "2 menit". VO asli v2 di `public/ep01/vo/arsip/vo_v2_asli.mp3`. Preview 54,1 detik dikirim, menunggu "render final".
- **Sampul dan caption EP 01.** Sampul: wajah kaget saat dipanggil, logo DI BALIK MIC, label PENELITIAN 1999, judul GUGUP kuning, pil oranye "Paling parah justru SEBELUM kamu bicara" (komposisi `Sampul` di `ep01-video/src/Sampul.tsx`). Caption job A (Reels sudah membawa hook), baris pertama ajakan komen PERTAMA, 4 hashtag, kata kunci pencarian gugup presentasi, grogi, public speaking. File: `berarti-ig/di-balik-mic/ep01-caption.md`.
- **EP 01 v2 disinkronkan ke VO Nathan baru (64,5 detik).** Kartu bukti Behnke dan Sawyer 1999 plus titik ukur 1 2 3 di detik 5, shot baru papan-menit (sorotan oranye MENIT PERTAMA, kartu Behnke dan Sawyer 2004), detak jantung tetap kencang sampai awal bicara lalu turun, notifikasi DM jadi "Latihan kalimat pertama". Preview setengah resolusi `ep01-video/out/preview.mp4` (66,1 detik). VO lama di `public/ep01/vo/arsip/vo_v1.mp3`. Menunggu persetujuan untuk render final.
- **Naskah EP 01 v2 (revisi fakta).** Cek sumber: Behnke dan Sawyer 1999 mengukur gugup di 3 titik sebelum pidato, puncak tepat sebelum bicara (bukan "ditanya satu hal"). Behnke dan Sawyer 2004: penurunan di menit pertama paling menentukan. Hook baru "1999. Gugup mahasiswa kelas pidato diukur 3 kali. Kapan kamu paling gugup?" (83,0 STRONG). CTA tunggal "Komen PERTAMA" ke latihan kalimat pertama. Klaim penutup dilunakkan jadi "biasanya udah lewat". VO perlu dibuat ulang (Nathan atau kloning Firas, belum diputuskan). Perbaikan non-VO yang menunggu: kartu bukti Behnke dan Sawyer 1999 di 8 detik pertama, detak jantung tetap tinggi di awal bicara.
- **Blueprint versi 3 (gabungan).** Firas menegur karena v2 hanya disalin ("jangan validasi"). Kritik saya atas draf v2: janji bukti tidak didukung 30 ide (20 ide tips), benchmark coaching salah kategori untuk Reels animasi, kapasitas 4 sampai 5 Reels per minggu tidak realistis, Mic Breakdown 8 tahap tidak muat 60 detik, FIRST 60 SECONDS 9 komponen terlalu besar sebelum terbukti, nama Inggris melawan prinsip bahasa lokal, tes "5 Level" sebenarnya tipe, demonstrasi vokal tidak meyakinkan dengan suara AI. Firas setuju dan minta: pertahankan yang bagus dari v1, adopsi dari v2 untuk penyempurnaan. Hasil v3: Ternyata Begini tetap acuan format, coaching jadi acuan materi; Sang Pembedah plus nama Arti dan 4 mode; LPBK plus 7 mekanisme retensi, struktur 5 tahap; 3 pilar dan bank bukti 13 episode (tambahan spotlight, transparansi, "aku semangat", kata pengisi, semua berstatus kandidat); Kit Darurat diperkaya reset 3 menit, Kartu Penyelamat Blank, latihan harian; harga coret fiktif dibuang; metrik inti 3; roadmap 90 hari dengan kampanye peluncuran di hari 61 sampai 74. Tabel lengkap di bagian 14 blueprint.
- **Blueprint diganti ke versi 2 (draf dari Firas).** Dokumen yang sama, judul baru "DI BALIK MIC: Channel Identity dan Growth Blueprint". Isi: market intelligence 6 benchmark (Vinh Giang, Charisma on Command, Think Fast Talk Smart, TED, Ultraspeaking, PRESENTA), archetype Explorer plus Teacher, narator Arti (The Curious Coach), intro CURIOUS CLAIM, Mic Breakdown Formula 8 tahap, 7 pilar, 7 serial, 30 ide, tangga produk (tes gratis, FIRST 60 SECONDS Rp49.000, Speak Without Blank, 7-Day Challenge, Bootcamp), copy Lynk, kampanye 14 hari, KPI, roadmap 90 hari. Yang saya ubah dari draf: em dash dan "&" dibuang, gambar tautan luar tidak dipasang, protokol cek fakta dari versi lama dipertahankan, testimoni dikosongkan, catatan bahwa judul video benchmark belum dicek ulang. Versi lama (bedah Ternyata Begini, Kalimat Pertama Rp19.000, audit 12 episode) ada di riwayat dokumen.
- **Polesan rasa, suara, dan detail EP 01 (masukan Firas: detail masih ada yang miss, tambah suara jantung berdebar).**
  - Suara jantung (lub-dub) mulai saat tokoh berjalan ke podium, makin cepat (96 ke 118 bpm), puncak 132 bpm di "jantung" sampai "kepala kosong", lalu melambat ke 62 bpm saat lega. Layar ikut berdenyut, ada vinyet merah di shot dada.
  - Guncangan kamera di momen kejut: BUKAN, dipanggil, semuanya, habituasi, kalimat pertama.
  - SFX baru disintesis sendiri (tanpa pop dan whip): halaman kalender berbalik, ding, kilau, notif DM, kertas berhamburan, tepuk tangan kecil, dengung saat kepala kosong, room tone kelas.
  - Musik latar orisinal (marimba, bas, shaker, glockenspiel) mengikuti alur: penasaran, tegang, groove, hening total saat kepala kosong, pelan naik, cerah di kalimat pertama. File `scripts/musik.py`.
  - Visual: kapur bergerak di ujung kurva saat grafik digambar, halaman kalender terlipat mengikuti posisi kalender 3D dengan angka tahun lama, stempel BUKAN diturunkan supaya tidak menutup wajah.
  - Preview setengah resolusi dirender ulang ke `ep01-video/out/preview.mp4`.
- **Kenapa kurang seperti referensi (diagnosis).** Tempo potongan sudah setara (1,85 dtk/shot, referensi 1,8 sampai 2,6). Yang kurang: (1) akting tokoh, referensi ganti ekspresi dan gestur hampir per kata, kita nyaris diam; (2) cerita lewat tokoh dan interaksi, kita terlalu banyak shot papan tanpa tokoh; (3) render dunia (tekstur nyata, cahaya terang, blur latar); (4) desain tokoh (outline tipis, kulit hangat, alis tebal, ciri khas); (5) variasi sudut kamera.
- **Penyempurnaan visual EP 01 (dikerjakan).** Akting per kata (ketukan ekspresi dan gestur, efek memantul, kepala miring), ekspresi baru (sinis, mikir, semangat, paham), pose tangan baru (garuk, rentang, kepal, goyang, peluk, kapur, dll.), dosen berkumis dan menggambar di papan, dosen memegang jurnal 2009, tokoh memeluk tumpukan naskah yang berhamburan lalu memegang kartu bercahaya, siswa menoleh saat tokoh dipanggil dan mengangguk saat ia bicara, garis kejut dan bola lampu ide, material halus (bukan toon), kulit hangat, outline tipis, alis tebal, dinding plester, blur latar (depth of field) dan vinyet, sudut rendah dan miring (dutch), caption lebih kecil. 31 shot.
- **Rambut tokoh utama mengikuti karakter Firas** (rig `berarti-reels/template/public/rig3`): hitam tebal, belahan di satu sisi, volume naik dan disisir menyamping, helai ikal di dahi, sisi pendek, dengan outline hitam. Preview baru: `ep01-video/out/preview.mp4`.
- **Revisi EP 01 (masukan Firas).** SFX kapur terlalu berisik, diganti goresan lembut volume 0,1 dan hanya 4 kali. Semua tokoh diberi rambut (poni, belah samping abu-abu, panjang, kuncir, keriting, cepak). Semua pemeran berbaju kasual (hoodie, jaket terbuka, flanel, kaos, jeans atau chino; dosen flanel tanpa dasi). Tambahan: mata berkedip, poster, papan gabus, lampu gantung, tanaman, rak buku, buku dan tas di meja, caption dinaikkan di shot jantung. Preview setengah resolusi: `ep01-video/out/preview.mp4`. Menunggu persetujuan Firas sebelum render final.
- **Animasi EP 01 GUGUP dibuat.** Referensi: 4 video di Drive (folder REFERENSI: Satpam Sekolah, Pengawas SPBU, Bayar Parkir, Kafe/Kisah Teduh). Gaya referensi: tokoh kepala bulat krem dengan wajah ekspresif, badan warna, kaki stik, dunia 3D hangat, caption besar kata demi kata, properti angka, potongan 2 sampai 3 detik. VO: `ElevenLabs Nathan - Virtual Radio Host` dari folder ASET (61,2 detik). Struktur shot dari arahan animasi dipertahankan, dunianya dipindah ke kelas pidato: kalender 2026 ke 1999, dosen, mahasiswa, podium, grafik gugup dikapur di papan tulis, jurnal 2009 dengan stempel HABITUASI, tumpukan naskah, kartu Kalimat Pertama, papan KOMEN PERTAMA, telepon DM. 28 shot, 63 detik, 24 fps. Proyek: `berarti-ig/di-balik-mic/ep01-video/` (Remotion + three.js). Dicek lewat contact sheet setiap 0,5 detik, dua putaran perbaikan.
- **Arahan animasi EP 01 GUGUP.** Firas mengirim naskah VO bertag ElevenLabs v3. Arahan dibuat untuk 18 shot dengan nomor frame (24 fps, sekitar 53 detik, frame 0 sampai 1271), kata pemicu, kamera, teks layar, efek, SFX, dan 3 kilatan. Transisi khas kanal: crash zoom menembus mikrofon di "Di balik mic-nya". File: `berarti-ig/di-balik-mic/ep01-gugup-animation-direction.md`. Waktunya masih perkiraan dan dihitung ulang setelah VO jadi.
- **Catatan diskusi.** Firas minta setiap poin dicatat di `point.md` supaya bisa dilanjutkan di akun lain. File ini dibuat.
- **Naskah EP 01 Di Balik Mic: GUGUP.**
  - Hook #25 plus label LPBK: "1999, mahasiswa kelas pidato ditanya satu hal. Kapan kalian paling gugup?" (80,0).
  - Durasi 44,4 detik. 13 kartu teks layar. Kata kunci PERTAMA.
  - Fakta: Behnke dan Sawyer 1999, Finn dkk. 2009. Teks lengkap keduanya belum dibaca.
- **Produk dulu atau konten dulu?** Rekomendasi: konten dulu, dengan produk minimal sejak hari pertama memakai yang sudah ada (Speaking Index, 30 Kesalahan). Produk baru dibuat setelah data kata kunci dari 6 video.
- **Audit fakta blueprint (bagian 7b).**
  - Firas minta narasi berbasis fakta unik, edukasi, dan storytelling, tanpa sekadar memvalidasi ide.
  - Hasil audit dari 12 episode: 4 dipakai (GUGUP, BUNG TOMO dengan syarat, 93 PERSEN, BLANK), 2 cadangan (Steve Jobs, I Have a Dream), dan 6 dibuang karena tanpa sumber atau keliru.
  - Pilar baru **Bicara Nusantara**: Pasambahan Minang, Palang Pintu Betawi, dalang semalam suntuk, pembelaan Hatta 1928, Indonesia Menggugat 1930.
  - Standar narasi: satu fakta unik bersumber, satu tokoh atau peristiwa, satu teknik.
  - Protokol cek fakta: baca sumber asli, dua sumber untuk tanggal, bahasa ikut kekuatan bukti, cek budaya ke orang daerahnya.
- **Blueprint akun public speaking, hasil reverse engineering @ternyatabeginiya dan @beginistudio.**
  - **Analisis akun:** 30 postingan, 19,4 ribu pengikut, video teratas 4,9 juta views. Sampul berpola label, judul, dan pil paradoks. Pemicunya identitas daerah, larangan, dan paradoks.
  - **Model bisnis Begini Studio:** menjual cara membuat konten ke kreator.
    - Bank Ide Rp19 ribu.
    - Paket Cuan Rp25 ribu.
    - Kelas AI Rp99 ribu.
  - **Rekomendasi:** akun faceless **Di Balik Mic**, "PART OF @berarti.academy". Archetype Sang Pembedah (Sage plus Explorer). Narator laki-laki tenang. Kalimat khas "Di balik mic-nya, ternyata...".
  - **Intro 10 detik, formula LPBK:** Label, Paradoks, Bukti, Kunci.
  - **Tangga produk:**
    - Speaking Index (gratis).
    - Kalimat Pertama: 100 Pembuka Anti-Blank untuk 20 Situasi, Rp19 ribu (coret Rp59 ribu).
    - 30 Kesalahan, Rp25 ribu.
    - Kit Darurat Gugup, Rp39 ribu.
    - Kelas Naskah Bicara AI, Rp99 ribu.
  - **Copy Lynk** Kalimat Pertama lengkap: sampul, deskripsi, order bump, FAQ, DM.
  - **Catatan:** Instagram tidak bisa dibuka dari cloud, dan kanal YouTube merek ini tidak ditemukan. Analisis pacing berupa rekonstruksi, bukan hasil menonton.
- **Install alat.**
  - Hyperframes naik ke 0.10.4, ditambah skill baru (figma, remotion-to-hyperframes, slideshow).
  - Remotion di proyek naik ke 4.0.548.
  - Skill voicestudio terpasang.
  - Setup script environment `vid-Claude` diubah ke hyperframes@0.10.4.
- **VO ekspresif dengan suara Firas.**
  - Proses: 20 kalimat, masing-masing dengan arahan ekspresi. Tiap kalimat dibuat 3 versi lalu dipilih otomatis berdasarkan kecocokan kata, nada, dan intonasi.
  - Hasil: 66,7 detik, dengan tahun 1999 diucapkan "seribu sembilan ratus sembilan puluh sembilan".
  - Skrip: `scripts/vo_ekspresif.py`.
- **VO dengan rekaman suara Firas sendiri.** Hasilnya paling bersih dari semua acuan, 57 detik (`vo-v2-saya`).
- **VO dengan suara Nuha.** Kata terakhir rekaman acuan ("bilingual") ikut terbawa dan sudah dipotong. Perlu izin pemilik suara.

### 30 November 2026

- **VO dengan klon ElevenLabs Firas** (`vo-v2`), 53,5 detik.
- **Uji kloning dengan rekaman "Coming up next" (Harlah).** Bagian bersuaranya hanya 1,5 detik, terlalu pendek untuk acuan.
- **VoiceStudio terpasang.**
  - Berjalan sebagai backend di container, dengan PyTorch versi CPU.
  - Host `download-r2.pytorch.org` dan `download.pytorch.org` dibuka di environment.
  - Model dipilih VoxCPM2 (Apache-2.0, boleh komersial). OmniVoice tidak dipakai karena lisensinya non-komersial.
- **Naskah video gugup v2 dalam format listicle** ("Gugupmu punya 4 titik", skor hook 93,8).
- **Video animasi gugup v1 dirender.**
  - Remotion 3D, 1080x1920, 24 fps, 21 detik.
  - Sudah dicek lewat contact sheet per 0,25 detik.
  - VO edge-tts dipakai karena kuota ElevenLabs habis.

### Sebelumnya (ringkas)

- Kurikulum v3.0, Modul Peserta, dan Panduan Fasilitator diperbarui ke format workshop. Lampiran I (Resep 7 Situasi) dan Lampiran J (Cek Diri 30 Kesalahan) ditambahkan.
- Riset branding Yasir Khan. Halaman Lynk Agung Tresnation dipelajari, lalu dibuat dua landing page e-book.
- /ig-plan minggu 30 November. Paket EP28 listicle. 6 naskah reel uji e-book.
- Riset viral animasi (`berarti-ig/work/benchmark-viral-animasi-2026-11.tsv`). Topik gugup dipilih.
- Higgsfield diblokir (kunci 401). Skill lemo-opuscar dicek. Gaya hologram-HUD disetujui.
