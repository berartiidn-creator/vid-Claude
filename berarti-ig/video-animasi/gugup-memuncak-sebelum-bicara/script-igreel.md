# Naskah v2 (gaya /ig-reel): Kapan gugup paling parah

Versi ulang dari `script.md` dengan struktur /ig-reel: hook, taruhan, isi satu ide per beat, payoff, satu ajakan, lalu loop ke hook.
Fakta tetap sama (Behnke dan Sawyer 1999, habituasi saat bicara). Daftar sumber ada di `script.md` bagian 5.

## Hook (skor hookscore.py)

| Skor | Rumus | Ucapan | Kartu layar |
| --- | --- | --- | --- |
| 59,6 OK | #23 The Statistic | Riset 1999: gugup terparah bukan pas ngomong. | RISET 1999: BUKAN PAS NGOMONG |
| 52,2 OK | #22 Contrarian Flip | Gugup terparah bukan pas kamu ngomong. | GUGUP TERPARAH? BUKAN PAS NGOMONG |
| 48,6 WEAK | N1 Gak Cuma Kamu | Kalau tanganmu dingin sebelum maju, kamu gak sendirian. | TANGAN DINGIN SEBELUM MAJU? |

Dipilih #22. Skor #23 lebih tinggi karena ada angka, tapi "sembilan belas sembilan puluh sembilan" diucapkan memakan sekitar 1,5 detik, hook jadi lewat 3 detik, dan kata "kamu" hilang. Angka 1999 tetap muncul di beat ketiga (detik 4,8) dan di kartu layar. Catatan swipe file: skor hook median sama di sepertiga atas dan bawah, jadi skor bukan peramal.

## Naskah (satu baris = satu beat, frame berganti tiap beat)

```
Gugup terparah bukan pas kamu ngomong.
Ini ngubah cara latihanmu.
Tahun 1999, Behnke dan Sawyer ngukur
gugup mahasiswa yang mau pidato di kelas.
Puncaknya? Sesaat sebelum mulai.
Adrenalin naik. Jantung ngebut.
Begitu kalimat pertama keluar, gugupnya biasanya turun pelan-pelan.
Jadi tulis kalimat pertamamu,
taruh di Notes, latih sampai keluar tanpa mikir.
Itu jembatanmu lewat puncak.
Simpan ini buat detik sebelum kamu ngomong.
```

## Beat sheet (beats.py, 150 kata per menit)

| Waktu | Beat | Ucapan | Visual |
| --- | --- | --- | --- |
| 0:00.0 | HOOK | Gugup terparah bukan pas kamu ngomong. | Jantung di atas podium, braket HUD kunci mic, silang merah di "bukan" |
| 0:02.4 | TARUHAN | Ini ngubah cara latihanmu. | Sapuan cepat ke awal garis waktu di lantai |
| 0:04.8 | ISI | Tahun 1999, Behnke dan Sawyer ngukur | Garis biru es mulai tergambar |
| 0:07.2 | ISI | gugup mahasiswa yang mau pidato di kelas. | Kamera ikut ujung garis yang naik |
| 0:10.0 | ISI | Puncaknya? Sesaat sebelum mulai. | Cincin putus-putus di puncak, flash, boom, jantung terbang ke puncak |
| 0:11.6 | ISI | Adrenalin naik. Jantung ngebut. | Crash zoom ke jantung, partikel, cincin denyut |
| 0:13.2 | ISI | Begitu kalimat pertama keluar, gugupnya biasanya turun pelan-pelan. | Tarik mundur, jantung ikut garis turun, panah |
| 0:16.4 | PAYOFF | Jadi tulis kalimat pertamamu, | Satu baris cahaya muncul dari mic (baru) |
| 0:18.0 | PAYOFF | taruh di Notes, latih sampai keluar tanpa mikir. | Baris itu memendek jadi satu garis padat, berdenyut tiap kata (baru) |
| 0:21.2 | PAYOFF | Itu jembatanmu lewat puncak. | Baris cahaya membentang jadi jembatan di atas puncak garis V (baru) |
| 0:22.8 | AJAKAN + LOOP | Simpan ini buat detik sebelum kamu ngomong. | Kamera kembali ke komposisi pembuka, frame akhir sama dengan frame 1 |

Total sekitar 24,8 detik, 11 beat, 62 kata. Loop: baris terakhir berakhir di "sebelum kamu ngomong", lalu hook mulai lagi dengan "Gugup terparah bukan pas kamu ngomong."

Flag yang dibiarkan: beat 1 tanpa angka atau nama. Angkanya dipindah ke kartu layar pertama supaya hook ucapan tetap di bawah 3 detik.

## Teks layar (terpisah dari ucapan, maksimal 6 kata, di dalam zona aman y 230 sampai 1440, 230 px kanan kosong)

| Waktu | Kartu |
| --- | --- |
| 0:00.0 (frame 1) | GUGUP TERPARAH? BUKAN PAS NGOMONG |
| 0:04.8 | BEHNKE DAN SAWYER, 1999 |
| 0:10.0 | PUNCAK: SESAAT SEBELUM MULAI |
| 0:13.2 | SETELAH MULAI: TURUN |
| 0:16.4 | TULIS KALIMAT PERTAMAMU |
| 0:22.8 | SIMPAN BUAT SEBELUM MAJU |

Catatan: brief animasi awal minta tanpa teks di layar. Rekomendasi saya tetap pasang kartu hook di frame 1 dan subtitle terbakar, karena kebanyakan orang menonton tanpa suara dulu.

## Cek

- hookscore: 52,2 OK (#22 Contrarian Flip)
- beats.py: panjang sesuai target, tidak ada beat lebih dari 4 detik, loop terdeteksi
- ig-human detect: skor manusia 75,1 PASS, tanpa em dash, tanpa kata klise
- Akurasi: tidak ada klaim "jantung paling kencang sebelum mulai" (data fisik menunjukkan puncak detak di awal tampil). "Tulis kalimat pertamamu" adalah saran praktis dari pola itu, bukan temuan penelitian.
