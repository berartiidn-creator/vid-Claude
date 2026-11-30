# Naskah v2 (listicle): Gugupmu punya 4 titik

Versi ulang `script.md` dengan struktur listicle resmi serial (file 18, bagian "Struktur resmi: listicle"): hook dengan angka dan open loop di satu nomor, 4 item (masalah, akibat, "Solusinya,"), item open loop dengan kalimat penegas, lalu CTA KOMUNIKASI. Hook dinilai dengan `hookscore.py`, durasi dengan `beats.py` (150 kata per menit), sidik AI dengan `detect.py`.

Ide intinya sama dengan v1 (gugup memuncak sebelum mulai bicara), tapi sekarang dipecah jadi 4 titik di garis V. Keempat titik itu cocok dengan dunia 3D yang sudah ada: tiap item adalah satu titik di garis biru es.

## 0. Pilihan hook (dinilai)

| Skor | Rumus | Diucapkan | Di layar |
|---|---|---|---|
| **93,8 STRONG** | #11 Numbered With A Favourite | Gugupmu punya 4 titik. Titik ke-3 paling berat, padahal kamu belum ngomong. | 4 TITIK GUGUPMU |
| 78,7 STRONG | #3 Nobody Tells You + angka | Empat titik gugup waktu presentasi. Nomor tiga jarang disadari, puncaknya justru sebelum kamu mulai. | PUNCAKNYA SEBELUM MULAI |
| 60,8 OK | #22 Contrarian Flip + angka | Gugup paling parah itu bukan pas lagi ngomong. Ini empat titiknya, nomor tiga bikin kaget. | BUKAN PAS NGOMONG |

Dipilih yang pertama: angka di kata ketiga, open loop di nomor 3, dan "belum ngomong" membalik dugaan umum dalam satu kalimat. Open loop "paling berat" bukan karangan: ini temuan Behnke dan Sawyer (1999) soal gugup yang dilaporkan sendiri, dibayar di detik 19 sampai 34.

## 1. Narasi (satu kalimat per baris)

Format blok ini sama dengan `script.md`, jadi `scripts/vo_edge.py` dan `scripts/vo.py` bisa langsung membacanya kalau file ini dijadikan `script.md`.

```
Gugupmu punya 4 titik. Titik ke-3 paling berat, padahal kamu belum ngomong.
Yang pertama, saat tahu harus presentasi. Gugup naik, kepalamu bayangin yang terburuk. Solusinya, tulis 1 pesan inti hari itu.
Yang kedua, saat nyiapin materi. Gugupnya turun, jadi kamu cuma latihan dalam hati. Solusinya, latihan dengan suara keras.
Yang ketiga, sesaat sebelum mulai. Penelitian 1999 pada mahasiswa berpidato: di sinilah gugup memuncak. Ini yang paling jarang disadari. Adrenalin naik, jantung berdebar, kamu ngira kamu nggak siap. Solusinya, tarik napas 4 hitungan, buang 6.
Yang keempat, setelah mulai bicara. Gugupnya biasanya turun pelan-pelan. Kalau nggak tahu, kamu buru-buru pengen selesai. Solusinya, kuasai kalimat pertamamu. Begitu keluar, titik terberat lewat.
Kamu paling gugup di titik mana? Komen KOMUNIKASI sekarang, aku kirim tes gratisnya lewat DM!
```

124 kata, sekitar 50 detik.

## 2. Naskah per bagian (listicle resmi)

| Bagian | Waktu | Teks | Akibat | Solusi (kulit, dari silabus) |
|---|---|---|---|---|
| HOOK | 0,0 sampai 4,8 | Gugupmu punya 4 titik. Titik ke-3 paling berat, padahal kamu belum ngomong. | | |
| ITEM 1 | 4,8 sampai 12,4 | Yang pertama, saat tahu harus presentasi. | Gugup naik, kepalamu bayangin yang terburuk. | Tulis 1 pesan inti hari itu |
| ITEM 2 | 12,4 sampai 19,6 | Yang kedua, saat nyiapin materi. | Gugupnya turun, jadi kamu cuma latihan dalam hati. | Latihan dengan suara keras |
| ITEM 3 (open loop) | 19,6 sampai 33,6 | Yang ketiga, sesaat sebelum mulai. Penelitian 1999 pada mahasiswa berpidato: di sinilah gugup memuncak. **Ini yang paling jarang disadari.** | Adrenalin naik, jantung berdebar, kamu ngira kamu nggak siap. | Napas 4-6: tarik 4 hitungan, buang 6 |
| ITEM 4 | 33,6 sampai 43,6 | Yang keempat, setelah mulai bicara. Gugupnya biasanya turun pelan-pelan. | Kalau nggak tahu, kamu buru-buru pengen selesai. | Kuasai kalimat pertamamu |
| CTA | 43,6 sampai 49,6 | Kamu paling gugup di titik mana? Komen KOMUNIKASI sekarang, aku kirim tes gratisnya lewat DM! | | |

Loop: kata "titik" dari hook muncul lagi di CTA, dan frame terakhir kembali ke komposisi pembuka.

## 3. Teks di layar (terpisah dari VO, maksimal 6 kata per kartu)

Area aman 1080x1920: tidak ada teks di atas y=230 atau di bawah y=1440, dan 230 piksel kanan dikosongkan. Batas ini lebih ketat dari batas animasi v1 (atas 8 persen, bawah 18 persen), jadi semua kartu dan grafis penting harus naik.

| Waktu | Kartu | Catatan |
|---|---|---|
| 0,0 | **4 TITIK GUGUPMU** | sudah tampil di frame 1, deretan angka 1 2 3 4 dengan angka 3 berdenyut |
| 1,6 | NOMOR 3 PALING BERAT | |
| 4,8 | 1/4 · TAHU HARUS PRESENTASI | penghitung dengan titik progres |
| 9,6 | TULIS 1 PESAN INTI | masuk dengan tanda centang |
| 12,4 | 2/4 · NYIAPIN MATERI | |
| 17,6 | LATIHAN SUARA KERAS | centang |
| 19,6 | 3/4 · SEBELUM MULAI | latar berubah jadi kilatan putih, lalu kata raksasa |
| 21,6 | **PUNCAK** | kata raksasa, di titik puncak garis V |
| 30,8 | NAPAS 4-6 | centang |
| 33,6 | 4/4 · SETELAH MULAI | |
| 40,0 | KUASAI KALIMAT PERTAMA | centang |
| 43,6 | KOMEN KOMUNIKASI | komponen CtaDM master, ditutup "Ilmunya lewat DM!" |

Caption terbakar (burn-in) untuk seluruh VO, kata demi kata, di pita y=1180 sampai 1400.

Catatan: brief animasi v1 menetapkan "tanpa teks di layar". Struktur listicle dan skill ig-reel sama-sama butuh penghitung "1/4" dan kartu solusi, jadi untuk v2 saya sarankan aturan itu dilepas. Kalau tetap ingin tanpa teks, penghitung bisa diganti titik bercahaya di garis V, tapi penonton yang menonton tanpa suara akan kehilangan isinya.

## 4. Shot list di dunia 3D yang sama

Satu kamera, satu garis V biru es di depan podium. Tiap item adalah satu titik di garis itu, dan jantung pindah dari titik ke titik.

| Bagian | Di layar | Kamera |
|---|---|---|
| HOOK | Jantung di atas podium. Empat cincin putus-putus muncul berurutan di sepanjang garis kosong, cincin ke-3 berdenyut. | Masuk sambil berputar, lalu dolly-in |
| ITEM 1 | Garis tergambar naik ke titik 1. Jantung terbang ke titik itu. Kartu "pesan inti" dicentang. | Sapuan cepat ke kiri garis |
| ITEM 2 | Garis turun ke titik 2 (paling rendah). Jantung ikut turun, detaknya pelan. | Ikut garis, pelan |
| ITEM 3 (open loop) | Garis naik tajam ke puncak di depan podium. Kilatan putih, boom rendah, kata raksasa PUNCAK. Crash zoom ke jantung, partikel adrenalin, cincin denyut tiap detak. | Crash zoom, lalu orbit pelan |
| ITEM 4 | Jantung melewati garis podium, garis menurun dengan panah. Garis ukur putus-putus membandingkan puncak dengan titik sekarang. | Tarik mundur pelan |
| CTA | Gelombang suara dari mikrofon ke penonton, lalu CtaDM. Frame terakhir sama dengan frame pembuka. | Dorong kembali ke komposisi pembuka |

## 5. Daftar fakta

| Di narasi | Fakta | Sumber | Status |
|---|---|---|---|
| Item 1 dan 2: gugup naik saat tugas diumumkan, turun saat persiapan | Pola kecemasan menjelang pidato di beberapa titik waktu (milestone): naik saat tugas diberikan, paling rendah saat persiapan, tertinggi sesaat sebelum bicara | Behnke dan Sawyer (1999), "Milestones of Anticipatory Public Speaking Anxiety", Communication Education 48(2), DOI 10.1080/03634529909379164 | **Cek dulu.** Urutan titik 1 dan 2 diambil dari ringkasan, teks lengkap belum dibaca. Kalau ternyata titik persiapan tidak paling rendah, ganti item 2 jadi "gugupnya agak turun". |
| Item 3: "Penelitian 1999 pada mahasiswa berpidato: di sinilah gugup memuncak" | Gugup yang dilaporkan sendiri memuncak sesaat sebelum bicara | Behnke dan Sawyer (1999), sama seperti di atas; [profil TCU Magazine, 1999](https://magazine.tcu.edu/spring-1999/scared-speechless/) | Sama dengan v1. Narasi tidak mengklaim detak jantung paling cepat di titik ini, karena data fisik justru memuncak di awal tampil. |
| Item 3: "Adrenalin naik, jantung berdebar" | Respons stres tubuh | Fisiologi umum | Tanpa angka atau klaim waktu |
| Item 4: "Gugupnya biasanya turun pelan-pelan" | Habituasi: gugup turun bertahap selama bicara pada pembicara pemula | Finn, Sawyer, dan Schrodt (2009) | "Biasanya" dipertahankan karena ini pola umum |
| Solusi | Pesan inti, latihan suara keras, napas 4-6, kalimat pertama | Modul Peserta v3.0 (silabus), EP 01 dan EP 28 | Kulit saja, latihan lengkap di tes dan kelas |

## 6. Spesifikasi CTA
- VO: "Kamu paling gugup di titik mana? Komen KOMUNIKASI sekarang, aku kirim tes gratisnya lewat DM!"
- `keyword`: KOMUNIKASI
- `dmTitle`: Ilmu Komunikasi · Animasi Gugup
- Penutup visual: "Ilmunya lewat DM!" (master)

## 7. Hasil cek alat

```
REEL READY
hook:       #11 Numbered With A Favourite, skor 93,8 STRONG
length:     49,6 dtk di 18 beat, 150 kata per menit (target 50)
on-screen:  12 kartu
humanizer:  0 em dash, 0 kata klise, skor manusia 50,2 REVIEW
caption:    jalankan /ig-caption berikutnya
```

Sisa tanda dari `beats.py` dan `detect.py`, dan kenapa dibiarkan:
- **Beat CTA 6 detik.** Kalimat CTA resmi tidak dipotong. Layar tetap bergerak di dalamnya (keyword, tombol Kirim, DM masuk), jadi tidak ada frame diam.
- **Item 2 dan 4 tanpa angka.** Angka di item ini akan jadi klaim yang tidak ada sumbernya. Penghitung "2/4" dan "4/4" di layar mengisi kekosongan itu.
- **Variasi panjang kalimat rendah (skor manusia 50).** Penyebabnya pola listicle "Yang pertama... Solusinya..." yang memang sengaja diulang. Kata klise dan em dash nol.
