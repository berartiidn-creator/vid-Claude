# Naskah video animasi: Kapan gugup paling parah

Video vertikal 9:16, sekitar 20 detik, 45 kata, satu narator laki-laki yang tenang, bahasa Indonesia.
Alur: fakta umum, lalu "tapi" yang membalik dugaan, lalu jawabannya, lalu satu kalimat penutup.

Topik dipilih dari riset viral 29 November 2026 (`berarti-ig/work/swipe.md`): video Kok Bisa? "Kenapa Kita Gugup Kalau Ngomong di Depan Umum?" sekitar 27x median akunnya, dan pola kontradiksi tubuh Dolewak "Cuma Diem Tapi Otot Makin Kuat?" 6,9x. Topik sebelumnya (komunikasi di daftar LinkedIn) diganti karena konten karier yang abstrak datar di data.

## 1. Narasi (satu kalimat per baris)

```
Kita kira, gugup paling parah saat sedang bicara.
Tapi penelitian pada mahasiswa yang berpidato menemukan, rasa gugup justru memuncak sesaat sebelum mulai.
Tubuh melepas adrenalin, jantung berdetak lebih cepat.
Setelah mulai bicara, gugupnya biasanya turun pelan-pelan.
Jadi bagian terberat sudah lewat, begitu kalimat pertamamu keluar.
```

Jumlah kata: 45. Tempo tenang sekitar 2,3 kata per detik, jadi kira-kira 20 detik. Tidak ada angka di narasi.

## 2. Shot list

Satu dunia dengan skala asli: sebuah panggung kecil yang gelap, dengan podium kayu (sekitar 1,1 m, bentuk 3D), mikrofon di podium (bentuk 3D), dan beberapa baris kursi penonton. Subjek utama adalah **jantung** 3D (sekitar 12 cm) yang melayang di udara, berdetak, dan muncul dari awal sampai akhir. Di lantai panggung ada lintasan garis biru es menuju podium yang mewakili waktu. Satu kamera untuk semuanya. Tidak ada teks, subtitle, atau angka di layar.

| No | Kalimat | Di layar | Kamera | Transisi masuk |
| --- | --- | --- | --- | --- |
| 1 | Kita kira, gugup paling parah saat sedang bicara. | Jantung berdetak pelan, melayang di atas podium. Braket HUD biru es mengunci mikrofon, dan tanda "?" muncul di samping jantung. Penonton berupa siluet gelap di depan panggung. | Dorong pelan ke jantung, setinggi mata | Dibuka dari hitam, kamera sudah bergerak |
| 2 | Tapi penelitian pada mahasiswa yang berpidato menemukan, rasa gugup justru memuncak sesaat sebelum mulai. | Tanda silang merah muncul di atas mikrofon, menandai dugaan yang salah. Di lantai panggung, garis biru es tergambar seperti huruf V: naik, turun, lalu naik paling tinggi tepat di depan podium. Cincin penanda berdenyut di puncak itu, dan jantung bergerak ke titik puncak. | Menyapu cepat di sepanjang garis, berhenti di puncak di depan podium | Sapuan cepat |
| 3 | Tubuh melepas adrenalin, jantung berdetak lebih cepat. | Jantung membesar di layar dan berdetak lebih cepat. Partikel biru es mengalir di pembuluh menuju jantung. Cincin denyut memancar setiap detak. | Crash zoom ke jantung, lalu mengorbit pelan | Flash putih |
| 4 | Setelah mulai bicara, gugupnya biasanya turun pelan-pelan. | Jantung melewati garis podium. Garis biru es di lantai menurun setelah podium. Panah mengarah ke bawah di sepanjang garis. Garis ukur putus-putus membandingkan tinggi puncak dengan tinggi sekarang. Detak jantung melambat. | Tarik mundur pelan sampai podium, garis, dan jantung terlihat bersama | Gerak kamera biasa |
| 5 | Jadi bagian terberat sudah lewat, begitu kalimat pertamamu keluar. | Cincin gelombang suara biru es keluar dari mikrofon dan sampai ke siluet penonton. Jantung berdetak tenang dengan cahaya stabil. Frame terakhir sama dengan frame pembuka (jantung di atas podium), hanya kini tanpa tanda "?", supaya tontonan ulang terasa menyambung. | Dorong kembali ke komposisi shot 1 | Gerak kamera biasa, tanpa potongan |

Grafis yang dipakai: tanda "?", tanda silang merah, braket HUD, garis waktu berbentuk V, cincin penanda, panah, garis ukur putus-putus, partikel, dan cincin gelombang suara. Garis V dan garis ukur hanya menunjukkan bentuk, tanpa angka.

## 3. Daftar gambar (4 gambar)

Setiap gambar berisi satu objek atau satu tekstur, tanpa teks, angka, atau logo. Grafis dan efek ditambahkan saat animasi. Podium dan mikrofon dibuat sebagai bentuk 3D sederhana di animasi (bukan gambar datar), supaya tetap tampak padat saat kamera mengorbit. Bentuk itu dibungkus `kayu_panggung.jpg` dan `mic_grille.jpg`.

| Nama file | Jenis | Isi |
| --- | --- | --- |
| `jantung_tekstur.jpg` | Tekstur equirectangular 16:9 | Permukaan otot jantung merah tua dengan pembuluh darah halus, dibungkus ke model jantung 3D yang dibentuk dari bola |
| `mic_grille.jpg` | Tekstur equirectangular 16:9 | Jaring logam kepala mikrofon, dibungkus ke bola kepala mikrofon |
| `kayu_panggung.jpg` | Tekstur menyambung empat sisi, persegi | Papan kayu gelap untuk lantai panggung dan podium |
| `siluet_penonton.png` | Objek, latar dihapus | Satu orang duduk di kursi tampak belakang, gelap, diulang menjadi barisan penonton |

## 4. Kalimat gaya visual (dipakai sama persis untuk semua gambar)

```
Render 3D realistis bergaya foto produk studio, warna alami yang sedikit redup, cahaya tepi biru es lembut dari kiri atas, detail permukaan tajam, tanpa teks, tanpa angka, tanpa logo.
```

## 5. Daftar fakta

Narasi tidak memuat angka. Fakta yang dipakai:

| Di narasi | Fakta | Sumber | Catatan |
| --- | --- | --- | --- |
| "penelitian pada mahasiswa yang berpidato", "rasa gugup justru memuncak sesaat sebelum mulai" | Kecemasan menjelang pidato berpola seperti huruf V, dengan tingkat tertinggi tepat sebelum berbicara | Behnke dan Sawyer (1999), "Milestones of Anticipatory Public Speaking Anxiety", Communication Education 48(2), DOI 10.1080/03634529909379164 ([ringkasan di Scilit](https://scilit.com/publications/85037c67829043efc8922cd9afcfc112)); [profil TCU Magazine, 1999](https://magazine.tcu.edu/spring-1999/scared-speechless/) | Pesertanya mahasiswa yang berpidato di kelas. Yang diukur adalah rasa gugup yang dilaporkan sendiri. Menurut ringkasan TCU, gugup secara fisik (misalnya detak jantung) justru memuncak di awal tampil, jadi narasi tidak mengklaim jantung paling kencang sebelum mulai. Teks lengkap belum dibaca; cek angka dan halaman di sumber primer sebelum dikutip lebih jauh. |
| "Setelah mulai bicara, gugupnya biasanya turun pelan-pelan" | Pada pembicara pemula, rasa gugup biasanya menurun bertahap selama berbicara (habituasi) | Finn, Sawyer, dan Schrodt (2009), dikutip dalam penelitian lanjutan Behnke dan Sawyer tentang habituasi saat pidato ([Communication Education](https://informahealthcare.com/doi/full/10.1080/03634520410001682429)); [Communication Currents, NCA](https://natcom.org/node/649) | Kata "biasanya" dipakai karena ini pola umum, bukan untuk semua orang. Teks lengkap belum dibaca. |
| "Tubuh melepas adrenalin, jantung berdetak lebih cepat" | Respons stres tubuh: adrenalin meningkatkan detak jantung | Pengetahuan fisiologi umum | Tanpa klaim waktu atau angka. |
| "Kita kira, gugup paling parah saat sedang bicara" | Bukan fakta, melainkan dugaan umum yang dibalik oleh kalimat berikutnya | | |

Yang sengaja tidak dipakai:
- Klaim "detak jantung paling cepat sebelum mulai". Data fisik justru menunjukkan puncaknya di awal tampil.
- Angka persentase atau jumlah peserta penelitian. Teks lengkapnya belum dibaca.
- Teknik pelabelan ulang "aku semangat" (Brooks, 2014). Studi ulangnya hanya menemukan efek pada perasaan, dan narasi 20 detik tidak cukup untuk menjelaskan syarat itu.
