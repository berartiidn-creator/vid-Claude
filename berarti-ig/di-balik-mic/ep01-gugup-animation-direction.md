# Di Balik Mic · EP 01 GUGUP: arahan animasi per frame

Vertikal 1080x1920, 24 fps, sekitar 53 detik (frame 0 sampai 1271). VO memakai naskah bertag ElevenLabs v3 dari Firas (1 Desember 2026). Naskah dan fakta ada di `ep01-gugup.md`.

**Waktu masih perkiraan.** Angkanya dihitung dari sekitar 2,4 kata per detik plus jeda dari tag. Setelah VO jadi, jalankan `scripts/timing.py` di proyek Remotion. Setiap aksi di tabel menempel ke **kata pemicu** (kolom Pemicu), jadi nomor frame tinggal digeser mengikuti waktu kata yang sebenarnya.

---

## 1. Dunia, gaya, dan aturan

**Dunia 3D (sama dengan video gugup yang sudah dirender, ukuran dalam meter):**

- Panggung kayu melayang di ruang gelap berbintang, dengan nebula tipis yang ikut bergeser saat kamera bergerak.
- **Podium** di (0, 0, 0), tinggi 1,05.
- **Mikrofon** kepalanya di (0, 1,34, 0,24).
- **Jantung**, simbol "kamu", tinggi 0,42. Posisi diamnya di atas podium (0, 1,8, 0,05).
- **Garis waktu gugup:**
  - Garis biru es berdiri di bidang z = 0,95, membentang dari x = -2,0 (menunggu giliran) sampai x = +1,7 (setelah mulai bicara).
  - Titik di sepanjang garis:

    | x | Titik |
    |---|---|
    | -1,4 | Dipanggil |
    | -0,8 | Jalan ke depan |
    | -0,3 | Puncak |
    | 0 | Garis putus-putus "mulai bicara" |

  - Setelah garis podium, garisnya menurun.
  - **Sumbu tegak berarti rasa gugup yang dilaporkan sendiri, bukan detak jantung.** Jangan beri label "detak jantung" di grafik ini.
- **Penonton:** dua baris siluet kursi di z = 2,9 dan 3,6. Di shot pembuka, mereka berperan sebagai mahasiswa kelas pidato.

**Palet:**

| Token | Warna | Dipakai untuk |
|---|---|---|
| Latar | #070B16 biru malam | Langit, ruang |
| Es | #8FE3FF | Garis, cincin, braket, gelombang suara, mikrofon menyala |
| Kuning | #FFD34D | Judul besar, sorotan "kalimat pertama" |
| Merah | #FF4D5E | Hanya untuk silang |
| Putih | #FFFFFF | Teks kartu, kilatan |

**Tipografi:**

- Judul besar: sans tebal rapat, huruf kapital, kuning, 140 sampai 180 px.
- Kartu: sans tebal putih, 64 sampai 80 px, bayangan halus.
- Label kecil: 34 px, spasi huruf lebar.
- Caption kata demi kata: 54 px, putih, dengan kata aktif kuning.

**Area aman (aturan ig-reel):**

- Semua teks berada di y 230 sampai 1440.
- 230 px kanan dikosongkan.
- Kartu utama di y 300 sampai 700.
- Caption terbakar di pita y 1180 sampai 1400.
- Objek penting tidak boleh berada di bawah y 1440.

**Aturan gerak:**

- Satu kamera untuk semua shot. Grafis 2D diproyeksikan dari posisi 3D.
- Gerak memakai easing pelan, cepat, pelan. Zoom memakai skala logaritmik.
- Kilatan putih berlangsung 5 frame. Crash zoom 10 frame.
- Ada jeda sekitar 12 frame (0,5 detik) sebelum aksi baru.
- Tidak boleh ada frame yang diam total. Kamera selalu hanyut pelan dan jantung selalu berdetak.
- Satu hal terjadi pada satu waktu.

**Suara:**

- Musik latar 13 persen. Kalau perlu, bagian "kepala kosong" diturunkan ke 3 persen.
- Whoosh untuk gerak kamera, swish lembut untuk objek muncul, boom rendah untuk momen jawaban.
- **Tanpa "pop" dan tanpa "whip".**

**Kecepatan detak jantung (bpm):**

| Momen | bpm |
|---|---|
| Diam | 64 |
| "namamu dipanggil" | 80 |
| "jantung berdebar" | 128 |
| "mulai bicara" | turun ke 90 |
| Akhir | 64 |

---

## 2. Tabel arahan per shot

Kolom Frame memakai 24 fps (frame = detik x 24).

### SH01 · frame 0 sampai 47 (0,0 sampai 2,0 dtk) · VO: "1999..."

- **Pemicu:** awal video
- **Frame 0 (cover, sekaligus hook card):**
  - Label kecil "RISET PIDATO MAHASISWA" di y 300.
  - Judul "GUGUP" kuning di y 360 sampai 520.
  - Pil "Paling parah sebelum kamu bicara" di y 560.
  - Di tengah ada mikrofon menyala biru es, dan jantung melayang di atas podium.
  - Kamera sudah hanyut pelan sejak frame ini.
- **Frame 2 sampai 10:** teks cover larut (opacity 1 ke 0).
- **Frame 6 sampai 40:** penghitung tahun HUD berputar seperti slot dari 2026 ke 1999. Digit bergulir dengan ease-out dan berhenti di frame 40.
- **Kamera:** masuk sambil berputar. Yaw 28 ke 16 derajat, jarak 5,8 ke 5,0.
- **Teks layar:** cover, lalu "1999" besar di y 420.
- **SFX:** whoosh pelan di frame 0, lalu tik halus untuk setiap angka yang berganti, volume 15 persen.

### SH02 · frame 48 sampai 109 (2,0 sampai 4,6 dtk) · VO: "Mahasiswa kelas pidato ditanya satu hal."

- **Pemicu:** "Mahasiswa"
- **Aksi:**
  - Kamera berputar ke arah penonton. Siluet kursi menjadi "kelas pidato".
  - Di kata "ditanya", satu kepala siluet di baris depan diberi cincin putus-putus biru es yang berdenyut (penanda objek kecil).
  - "1999" mengecil menjadi label HUD di pojok kiri atas.
- **Kamera:** dolly memutar. Yaw 16 ke -8 derajat, pandangan ke barisan penonton.
- **Teks layar:** "KELAS PIDATO · 1999" di y 320
- **SFX:** whoosh, lalu swish lembut saat cincin muncul

### SH03 · frame 110 sampai 153 (4,6 sampai 6,4 dtk) · VO: "Kapan kalian paling gugup?"

- **Pemicu:** "Kapan"
- **Aksi:** tanda "?" putih ditulis pelan selama 22 frame di samping jantung, dengan offset +0,6 ukuran jantung ke kanan atas.
- **Kamera:** kembali ke jantung dan podium, lalu dolly-in pelan
- **Teks layar:** "KAPAN PALING GUGUP?" di y 320
- **SFX:** swish lembut

### SH04 · frame 154 sampai 225 (6,4 sampai 9,4 dtk) · VO: "Kamu mungkin jawab... Pas lagi ngomong di depan."

- **Pemicu:** "ngomong"
- **Aksi:** di kata "ngomong", braket HUD biru es mengunci kepala mikrofon. Braketnya berkedip 3 kali dalam 12 frame, lalu diam dengan kedip sesekali.
- **Kamera:** dorong pelan ke mikrofon. Jarak 3,6 ke 2,9.
- **Teks layar:** "PAS NGOMONG?" di y 320
- **SFX:** swish halus

### SH05 · frame 230 sampai 263 (9,6 sampai 11,0 dtk) · VO: "Ternyata... bukan."

- **Pemicu:** "bukan"
- **Aksi:** di kata "bukan", muncul silang merah di atas braket. Coretan pertama 4 frame, coretan kedua 4 frame berikutnya.
- **Kamera:** tahan dan hanyut pelan
- **Teks layar:** "BUKAN." di y 320
- **SFX:** swish tegas, tanpa pop

### SH06 · frame 274 sampai 311 (11,4 sampai 13,0 dtk) · VO: "Di balik mic-nya, ternyata..."

**Ini transisi khas kanal dan diulang di setiap episode.**

- **Pemicu:** "Di balik"
- **Aksi:**
  - **Frame 274 sampai 283:** crash zoom ke jaring kepala mikrofon (10 frame), dengan garis radial dan blur.
  - **Frame 284 sampai 288:** kilatan putih.
  - **Frame 289:** kamera keluar "di balik" mikrofon. Garis waktu gugup tampil kosong, hanya sumbu dan garis putus-putus "mulai bicara".
  - Braket, silang, dan "?" sudah hilang.
- **Kamera:** crash zoom, lalu dibuka lebar dari sisi kiri depan
- **Teks layar:** "DI BALIK MIC-NYA..." di y 320
- **SFX:** whoosh cepat, lalu swell rendah singkat sebagai sting kanal (bukan boom)

### SH07 · frame 317 sampai 379 (13,2 sampai 15,8 dtk) · VO: "Gugup paling parah datang sesaat sebelum mulai."

- **Pemicu:** "sesaat sebelum"
- **Aksi:**
  - Garis biru es menggambar dirinya dari kiri dan naik.
  - Garis tiba di puncak tepat di kata "sebelum" (sekitar frame 365).
  - Cincin putus-putus berdenyut di puncak.
  - Label HUD kecil di sumbu: "rasa gugup" dan "mulai bicara".
- **Kamera:** sapuan cepat menyusuri garis dari kiri ke puncak, lalu berhenti
- **Teks layar:** "SESAAT SEBELUM MULAI" di y 320
- **Kilatan dan SFX:** frame 365 adalah momen jawaban: kilatan 5 frame dan boom rendah

### SH08 · frame 384 sampai 415 (16,0 sampai 17,3 dtk) · VO: "Waktu namamu dipanggil."

- **Pemicu:** "dipanggil"
- **Aksi:**
  - Jantung terbang dari atas podium ke titik "DIPANGGIL" di x = -1,4, dengan overshoot dan gelombang cahaya saat mendarat.
  - Lingkaran suara kecil memancar dari arah penonton, seperti nama dipanggil.
- **Kamera:** ikut jantung, dolly kecil ke kiri
- **Teks layar:** "NAMAMU DIPANGGIL" di y 320
- **SFX:** swish, detak naik ke 80 bpm

### SH09 · frame 420 sampai 453 (17,5 sampai 18,9 dtk) · VO: "Waktu kamu jalan ke depan."

- **Pemicu:** "jalan"
- **Aksi:** jantung meluncur menyusuri garis yang naik ke titik "jalan ke depan", lalu mendekati puncak. Tanda langkah putus-putus muncul satu per satu di bawah garis.
- **Kamera:** tracking ke kanan, pelan
- **Teks layar:** "JALAN KE DEPAN" di y 320
- **SFX:** ketukan langkah halus mengikuti tanda

### SH10 · frame 461 sampai 559 (19,2 sampai 23,3 dtk) · VO: "Badan melepas adrenalin. Jantung berdebar. Kepala rasanya kosong."

Shot ini dibagi menjadi tiga sub-aksi berurutan:

| Frame | Pemicu | Aksi | Teks layar |
|---|---|---|---|
| 461 sampai 470 | "Badan" | Crash zoom ke jantung di puncak | |
| 480 | "adrenalin" | Partikel biru es mengalir dari segala arah ke jantung | "ADRENALIN NAIK" |
| 499 | "Jantung berdebar" | Detak naik ke 128 bpm, cincin denyut di setiap detak, kamera mengorbit pelan | "JANTUNG BERDEBAR" |
| 528 sampai 559 | "kosong" | Efek blank: warna turun ke 15 persen saturasi, vinyet gelap, partikel dan cincin padam, HUD larut sampai layar hanya jantung di ruang kosong | "KEPALA KOSONG" |

- **Kamera:** crash zoom, lalu orbit pelan dengan yaw +20 derajat selama shot
- **SFX:** whoosh cepat di crash zoom. Di "kosong", musik turun ke 3 persen selama 0,6 detik dan hanya detak yang tersisa.

### SH11 · frame 569 sampai 667 (23,7 sampai 27,8 dtk) · VO: "Lalu... kamu mulai bicara. Dan pelan-pelan... gugupnya turun."

- **Pemicu:** "mulai bicara", lalu "turun"
- **Aksi:**
  - **Di "mulai bicara" (sekitar frame 590):**
    - Cincin gelombang suara pertama keluar dari mikrofon.
    - Warna kembali normal dalam 12 frame.
    - Detak turun ke 90 bpm.
  - **Di "pelan-pelan":** jantung melewati garis "mulai bicara" dan menuruni garis.
  - **Di "turun" (sekitar frame 648):** ujung garis mendapat kepala panah yang menunjuk ke bawah.
- **Kamera:** tarik mundur logaritmik sampai podium, garis, dan jantung terlihat bersama
- **Teks layar:** "LALU GUGUPNYA TURUN" di y 320
- **SFX:** whoosh pelan saat tarik mundur, swish saat panah muncul, musik kembali ke 13 persen

### SH12 · frame 674 sampai 743 (28,1 sampai 31,0 dtk) · VO: "Penelitian lanjutan tahun 2009 menyebutnya habituasi."

- **Pemicu:** "habituasi"
- **Aksi:**
  - Kartu kutipan HUD meluncur masuk dengan overshoot. Isinya "HABITUASI", dengan label sumber kecil "Finn, Sawyer, Schrodt · 2009".
  - Di "habituasi", garis ukur putus-putus dengan dua ujung tegak menggambar dirinya dari tinggi puncak ke tinggi sekarang, menunjukkan seberapa jauh gugup sudah turun.
- **Kamera:** hanyut pelan, tanpa gerak baru
- **Teks layar:** "HABITUASI (2009)" di y 320
- **SFX:** swish lembut

### SH13 · frame 751 sampai 863 (31,3 sampai 36,0 dtk) · VO: "Jadi, bagian terberat itu bukan presentasinya. Bagian terberat itu... kalimat pertamamu."

- **Pemicu:** "bukan presentasinya", lalu "kalimat pertamamu"
- **Aksi:**
  - **Di "bukan presentasinya" (sekitar frame 790):** bagian garis yang menurun (masa presentasi) meredup menjadi abu-abu.
  - **Di "kalimat pertamamu" (sekitar frame 840):**
    - Potongan pendek garis tepat di podium, dari puncak sampai sedikit setelah "mulai bicara", menyala kuning.
    - Pita cahaya kuning keluar dari mikrofon sebagai "kalimat pertama".
- **Kamera:** dorong ke potongan kuning di podium
- **Teks layar:** "TERBERAT: KALIMAT PERTAMA" di y 320. Kata "KALIMAT PERTAMA" berwarna kuning.
- **Kilatan dan SFX:** frame 840 adalah momen jawaban kedua: kilatan 5 frame dan boom rendah

### SH14 · frame 871 sampai 1001 (36,3 sampai 41,7 dtk) · VO: "Nggak usah hafalin semuanya. Hafalin satu kalimat pertama... Sampai lancar kamu ucapkan sambil jalan."

- **Pemicu:** "semuanya", "satu kalimat", "sambil jalan"
- **Aksi:**
  - **Di "semuanya":** tumpukan 6 lembar naskah melayang masuk, lalu dicoret satu garis dan larut.
  - **Di "satu kalimat" (sekitar frame 920):** tersisa satu kartu kecil menyala kuning dengan ikon baris tunggal, tanpa teks yang bisa dibaca.
  - **Di "sambil jalan" (sekitar frame 975):** jantung mengulang perjalanan dari titik dipanggil ke podium, sementara kartu kuning ikut melayang di sampingnya.
- **Kamera:** tracking ke kiri, lalu mengikuti jantung ke kanan
- **Teks layar** (bergantian di y 320, satu kartu per pemicu):
  - "NGGAK USAH HAFALIN SEMUA"
  - "HAFALKAN 1 KALIMAT"
  - "LANCAR SAMBIL JALAN"
- **SFX:** swish untuk lembar naskah, swish lembut untuk kartu, ketukan langkah

### SH15 · frame 1010 sampai 1082 (42,1 sampai 45,1 dtk) · VO: "Begitu kalimat itu keluar... Titik terberat udah lewat."

- **Pemicu:** "keluar", lalu "udah lewat"
- **Aksi:**
  - **Di "keluar":** kartu kuning menjadi gelombang suara yang melesat dari mikrofon ke barisan penonton.
  - **Di "udah lewat" (sekitar frame 1070):**
    - Cincin puncak berubah abu-abu dan menyusut.
    - Jantung naik pelan kembali ke posisi diam di atas podium, dengan detak tenang 64 bpm.
    - Gelombang cahaya muncul saat jantung tiba.
- **Kamera:** dorong pelan kembali ke komposisi pembuka
- **Teks layar:** "TITIK TERBERAT LEWAT" di y 320
- **SFX:** swish, lalu musik naik sedikit ke 15 persen

### SH16 · frame 1092 sampai 1142 (45,5 sampai 47,6 dtk) · VO: "Kamu sendiri, paling gugup di titik mana?"

- **Pemicu:** "titik mana"
- **Aksi:** garis waktu tampil penuh dengan empat cincin bernomor yang berkedip bergantian, masing-masing 6 frame:
  1. Dipanggil
  2. Jalan
  3. Sebelum mulai
  4. Setelah mulai
- **Kamera:** tarik mundur sedikit sampai seluruh garis masuk frame
- **Teks layar:** "KAMU DI TITIK MANA?" di y 320
- **SFX:** tik halus per cincin

### SH17 · frame 1150 sampai 1234 (47,9 sampai 51,4 dtk) · VO: "Komen PERTAMA. Aku DM tes gratis sebelum pidato berikutnya."

- **Pemicu:** "PERTAMA", lalu "DM"
- **Aksi:**
  - **Di "PERTAMA":** gelembung komentar biru es meluncur dari kiri, berisi kata kunci "PERTAMA" yang diketik huruf per huruf (1 frame per huruf).
  - **Di "DM":** ikon pesan bergerak ke ikon kotak masuk.
  - **Aturan UI:** jangan tampilkan UI Instagram tiruan, angka, atau nama pengguna. Pakai ikon generik.
- **Kamera:** hanyut pelan
- **Teks layar:** "KOMEN: PERTAMA" di y 360, kata PERTAMA berwarna kuning
- **SFX:** swish, lalu tik ketik lembut

### SH18 · frame 1235 sampai 1271 (51,4 sampai 53,0 dtk) · VO: (jeda akhir)

- **Pemicu:** akhir VO
- **Aksi:**
  - Grafis CTA larut.
  - Kamera mendarat di pose pembuka.
  - Teks cover masuk lagi di frame 1255 sampai 1271, sehingga **frame 1271 sama dengan frame 0** dan videonya berputar mulus.
- **Kamera:** kembali ke pose frame 0
- **Teks layar:** cover masuk (fade in)
- **SFX:** musik turun pelan ke 0 di frame terakhir

---

## 3. Ringkasan isyarat suara

| Frame | Detik | SFX | Volume |
|---|---|---|---|
| 0 | 0,0 | whoosh (kamera masuk) | 35% |
| 48 | 2,0 | whoosh (putar ke penonton) | 30% |
| 110 | 4,6 | swish ("?") | 30% |
| 202 | 8,4 | swish (braket) | 25% |
| 252 | 10,5 | swish tegas (silang) | 40% |
| 272 | 11,3 | whoosh cepat (crash zoom ke mikrofon) | 55% |
| 290 | 12,1 | swell rendah (sting kanal) | 45% |
| 365 | 15,2 | **boom** (jawaban 1) | 75% |
| 384 | 16,0 | swish (jantung terbang) | 35% |
| 461 | 19,2 | whoosh cepat (crash zoom) | 55% |
| 528 | 22,0 | musik turun ke 3% selama 0,6 dtk | |
| 590 | 24,6 | swish (gelombang suara pertama) | 30% |
| 648 | 27,0 | swish (panah) | 25% |
| 720 | 30,0 | swish (kartu habituasi) | 25% |
| 840 | 35,0 | **boom** (jawaban 2) | 70% |
| 875 | 36,5 | swish (lembar naskah) | 30% |
| 1070 | 44,6 | swish (jantung pulang) | 30% |
| 1150 | 47,9 | swish (gelembung komentar) | 30% |

Musik latar 13 persen dari frame 0. Tidak ada pop dan tidak ada whip.

## 4. Kilatan putih (5 frame, opacity 0,9 lalu turun)

| Frame | Momen |
|---|---|
| 284 | Di balik mic-nya (pergantian babak) |
| 365 | Jawaban 1: sesaat sebelum mulai |
| 840 | Jawaban 2: kalimat pertamamu |

## 5. Catatan produksi

- **Engine:** proyek Remotion `berarti-ig/video-animasi/gugup-memuncak-sebelum-bicara/` sudah punya hampir semua efek di tabel ini:
  - kamera keyframe dengan zoom logaritmik
  - garis V yang menggambar dirinya
  - braket, silang, dan "?"
  - partikel dan cincin denyut
  - crash zoom dan sapuan
  - gelombang suara dan garis ukur

  Yang perlu ditambah:
  - penghitung tahun (SH01)
  - cincin di kepala siluet (SH02)
  - efek blank desaturasi (SH10)
  - segmen kuning dan pita cahaya (SH13)
  - lembar naskah (SH14)
  - gelembung komentar (SH17)
  - kartu teks dan caption kata demi kata
- **Kejujuran grafik:** sumbu tegak adalah rasa gugup yang dilaporkan sendiri. Bentuk garis menggambarkan pola, bukan data angka. Jangan tampilkan angka di sumbu.
- **Cek akhir:** render draft setengah resolusi, buat contact sheet per 0,25 detik, lalu cek:
  - teks di area aman
  - aksi menempel ke kata pemicu
  - objek tidak terpotong
  - tidak ada frame diam total
- **Tag VO:** tag ElevenLabs v3 seperti `[curious, engaging]` dan `[short pause]` hanya berlaku untuk ElevenLabs. Kalau VO dibuat lewat VoiceStudio (VoxCPM2), pindahkan tag menjadi arahan ekspresi per kalimat di `scripts/vo_ekspresif.py`, dan ganti `[short pause]` dengan jeda.
