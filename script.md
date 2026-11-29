# Naskah: Kenapa Komunikasi Jadi Skill Nomor Satu

Format: video vertikal 9:16, sekitar 20 detik, satu narator laki-laki yang tenang, bahasa Indonesia.

Subjek utama: **wahana Voyager 1**, objek 3D yang bisa diputar dan didekati kamera.
Cerita nyatanya cocok dengan topik: di akhir 2023 Voyager 1 masih bekerja, tapi pesan yang dikirimnya ke Bumi tidak bisa dibaca.
Keahlian yang tidak tersampaikan sama dengan tidak ada.

Dunia: satu adegan dengan skala asli. Voyager 1 di depan kamera, Bumi di kejauhan dengan jarak sebenarnya, jadi Bumi hanya terlihat sebagai satu titik biru pucat.
Voyager 1 ada di layar di setiap shot. Satu kamera, tanpa potong ke adegan lain.

---

## 1. Narasi

```
Voyager 1 adalah benda buatan manusia paling jauh dari Bumi.
Tapi di akhir 2023, NASA tidak bisa membaca pesannya.
Pesawatnya masih bekerja, hanya pesannya yang kacau.
Kerja juga begitu: menurut LinkedIn 2024, skill paling dicari perusahaan adalah komunikasi.
Bukan soal seberapa jauh kamu, tapi apakah pesanmu sampai.
```

Jumlah: 48 kata tertulis, sekitar 20 sampai 21 detik dengan tempo tenang.
Cara baca: "Voyager satu", "dua ribu dua puluh tiga", "LinkedIn dua ribu dua puluh empat".

Alur:
- Fakta umum: baris 1
- "Tapi..." yang membalik dugaan: baris 2
- Jawaban: baris 3 dan 4
- Penutup: baris 5. Kata "jauh" mengulang kata "jauh" di baris 1, dan frame terakhir sama dengan frame pertama, jadi video berputar mulus kembali ke awal.

---

## 2. Shot list

| # | Waktu (kira-kira) | Narasi | Di layar | Kamera | Transisi masuk |
|---|---|---|---|---|---|
| 1 | 0,0 s sampai 3,5 s | Voyager 1 adalah benda buatan manusia paling jauh dari Bumi. | Voyager 1 melayang dalam gelap, piringan antenanya menghadap ke arah Bumi. Braket HUD biru es mengunci Voyager. Lalu garis ukur putus-putus ditarik dari antena ke sebuah titik biru pucat yang sangat kecil di kejauhan (Bumi, skala asli). Cincin penanda biru es muncul di titik itu supaya mata penonton bisa menemukannya. | Mengitari Voyager dari dekat, lalu mundur ke belakang Voyager sampai Voyager dan titik Bumi masuk satu frame. | Langsung mulai, tanpa intro. Frame akhir shot ini jadi frame penutup video juga. |
| 2 | 3,5 s sampai 7,0 s | Tapi di akhir 2023, NASA tidak bisa membaca pesannya. | Gelombang sinyal berbentuk cincin keluar dari antena Voyager menuju titik Bumi. Di tengah jalan, cincinnya pecah jadi serpihan acak. Tanda "?" muncul di samping titik Bumi. Garis putus-putus berhenti sebelum sampai Bumi, dan muncul tanda silang merah. | Diam di belakang Voyager, sedikit bergeser supaya garis dan titik Bumi terlihat jelas. | Flash putih tepat di kata "Tapi". |
| 3 | 7,0 s sampai 10,5 s | Pesawatnya masih bekerja, hanya pesannya yang kacau. | Close-up Voyager. Lampu dan bagian badannya berdenyut biru es dengan teratur (tanda masih hidup). Braket HUD menyorot badan Voyager, lalu pindah ke antena. Dari antena keluar cincin sinyal yang patah-patah dan tidak beraturan. | Mendekat ke badan Voyager, lalu menyapu pelan ke piringan antena. | Crash zoom ke Voyager. |
| 4 | 10,5 s sampai 16,0 s | Kerja juga begitu: menurut LinkedIn 2024, skill paling dicari perusahaan adalah komunikasi. | Antena Voyager menyala biru es dengan stabil. Cincin sinyal yang rapi dan bulat keluar satu per satu dan berjalan menuju titik Bumi. Garis putus-putus berubah jadi garis utuh, tanda silang merah pecah dan hilang. Di sepanjang garis muncul deretan sepuluh cincin penanda kecil. Cincin paling dekat Voyager membesar dan menyala, sembilan lainnya tetap redup (menunjukkan "paling atas" tanpa angka). | Mundur dan berputar ke samping supaya garis dari Voyager ke Bumi terlihat memanjang di layar vertikal. | Sapuan cepat ke samping. |
| 5 | 16,0 s sampai 20,5 s | Bukan soal seberapa jauh kamu, tapi apakah pesanmu sampai. | Cincin sinyal terakhir sampai di titik Bumi. Cincin penanda di Bumi berkedip sekali lalu menyala tenang. Tanda "?" hilang. Garis, deretan cincin, dan sinyal memudar pelan sampai yang tersisa hanya Voyager, titik Bumi, dan braket HUD, sama seperti awal. | Gerak pelan kembali ke posisi dan sudut akhir shot 1, persis sama. | Gerak kamera biasa (tanpa potong). Berakhir di frame yang sama dengan awal supaya bisa diputar ulang. |

Catatan:
- Tidak ada teks, subtitle, atau angka di layar. Tahun hanya disebut di narasi.
- Skala asli: Bumi selalu hanya titik kecil. Itu justru poin visualnya: jaraknya sangat jauh, jadi yang penting adalah pesannya sampai.
- Supaya garis tidak terlalu pendek di layar, kamera selalu di belakang atau di samping Voyager, melihat ke arah Bumi.

---

## 3. Daftar aset

### Model 3D (bukan gambar, tidak perlu dibuat)

| Nama file | Isi |
|---|---|
| `voyager.glb` | Model 3D resmi Voyager dari NASA 3D Resources, gratis untuk diunduh dan dipakai. Dipakai apa adanya, hanya diberi material dan cahaya sesuai gaya visual. |

Kalau nanti model ini tidak bisa dipakai, cadangannya: Voyager disusun dari bentuk sederhana (piringan antena, badan segi sepuluh, tiga tiang) di dalam animasi.

### Gambar (4)

Semua grafis (braket HUD, "?", tanda silang merah, garis putus-putus, panah, cincin penanda, gelombang sinyal) dibuat oleh animasi, bukan digambar di gambar.

| Nama file | Isi |
|---|---|
| `bumi_permukaan.png` | Tekstur equirectangular 2:1 untuk dibungkus ke bola: permukaan Bumi siang hari, laut biru tua, daratan hijau dan cokelat, tanpa awan. |
| `bumi_awan.png` | Tekstur equirectangular 2:1 dengan latar transparan: lapisan awan Bumi, putih tipis. Dipasang sebagai bola kedua yang sedikit lebih besar. |
| `latar_bintang.png` | Tekstur equirectangular 2:1 untuk bola langit: luar angkasa hitam pekat dengan bintang kecil yang halus, dan pita Bima Sakti yang sangat tipis dan redup. |
| `matahari.png` | Satu objek: Matahari dilihat dari tepi Tata Surya, berupa bintang putih yang paling terang dengan cahaya lembut di sekitarnya, latar hitam polos. Dipasang sebagai sumber cahaya di adegan. |

---

## 4. Kalimat gaya visual

Ditulis dalam bahasa Inggris karena dipakai sebagai prompt gambar. Tempel kata per kata di setiap gambar:

```
Photorealistic NASA JPL-style deep space imagery, pure black space with faint fine stars, hard sunlight from one side with deep realistic shadows, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark.
```

---

## 5. Daftar fakta

| Di narasi | Fakta | Sumber | Status |
|---|---|---|---|
| "Voyager 1 adalah benda buatan manusia paling jauh dari Bumi" | Voyager 1 adalah wahana buatan manusia yang paling jauh dari Bumi. Tidak ada angka jarak di narasi, jadi tidak perlu diperbarui walaupun jaraknya terus bertambah. | NASA (fakta umum, dipakai di semua liputan Voyager, misalnya [Space.com](https://www.space.com/voyager-1-fully-operational)) | Dicek. |
| "di akhir 2023, NASA tidak bisa membaca pesannya" | Sejak 14 November 2023, data yang dikirim Voyager 1 tidak bisa dibaca. Penyebabnya satu chip memori yang rusak di komputer data (Flight Data Subsystem). Data teknis kembali terbaca pada 20 April 2024, data sains pada Mei sampai Juni 2024. | [Blog Voyager NASA, April 2024](https://blogs.nasa.gov/voyager/2024/04), [JPL](https://www.jpl.nasa.gov/images/pia26275-voyager-team-celebrates-engineering-data-return), [Space.com](https://www.space.com/voyager-1-communications-update-april-2024) | Dicek. Syaratnya (akhir 2023) disebut di narasi. |
| "Pesawatnya masih bekerja, hanya pesannya yang kacau" | Selama masalah itu, Voyager 1 tetap menerima perintah dari Bumi dan tetap bekerja. Yang rusak adalah cara datanya dikemas, jadi pesan yang sampai ke Bumi tidak bisa dibaca. NASA memperbaikinya dengan memindahkan kode program ke bagian memori lain. | [Blog Voyager NASA, April 2024](https://blogs.nasa.gov/voyager/2024/04), [IEEE Spectrum](https://spectrum.ieee.org/voyager-1) | Dicek. |
| "menurut LinkedIn 2024, skill paling dicari perusahaan adalah komunikasi" | Laporan *Most In-Demand Skills 2024* dari LinkedIn (Februari 2024) menaruh komunikasi di urutan pertama, dua tahun berturut-turut. Peringkat dihitung dari skill yang paling sering muncul di lowongan kerja di LinkedIn (Mei sampai Oktober 2023) dan skill anggota yang baru direkrut. | [Fortune, 8 Feb 2024](https://fortune.com/2024/02/08/linkedin-most-in-demand-skills-of-2024/), [NBC Chicago / CNBC](https://www.nbcchicago.com/news/business/money-report/the-no-1-soft-skill-you-need-to-get-hired-right-now-according-to-linkedin-and-how-to-mention-it-in-an-interview/3352149/), [UMass Isenberg](https://iconnect.isenberg.umass.edu/blog/2024/03/21/linkedin-2024-most-in-demand-skills/) | Dicek. Syaratnya (LinkedIn, 2024) disebut di narasi. |
| `voyager.glb` | NASA menyediakan model 3D Voyager (file GLB) yang gratis untuk diunduh dan dipakai. | [NASA 3D Resources: Voyager](https://nasa3d.arc.nasa.gov/detail/jpl-vtad-voyager), [GitHub NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources) | Ada di katalog. Belum diunduh, akan dicek saat tahap gambar. |

Yang sengaja dibuang:
- Jarak Voyager 1 dalam kilometer atau jam cahaya. Angkanya terus berubah, dan narasi tidak membutuhkannya.
- Tahun peluncuran (1977) dan umur wahana. Benar, tapi tidak dipakai di narasi.
- "7% kata, 38% nada, 55% bahasa tubuh" (Mehrabian). Penelitian aslinya hanya berlaku untuk pesan soal perasaan.
- "85% kesuksesan karier datang dari people skills". Sumber aslinya tidak jelas.
- Klaim bahwa komunikasi faktor yang "paling menentukan" kesuksesan. Tidak ada data kuat. Yang bisa dibuktikan hanya bahwa komunikasi skill yang paling dicari perusahaan menurut LinkedIn 2024.
