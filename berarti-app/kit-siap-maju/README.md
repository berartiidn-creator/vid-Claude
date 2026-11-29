# Kit Siap Presentasi (Rp29.000)

Produk digital pertama turunan modul Public Speaking BERARTI (MP-1 dan MP-2). Web app satu halaman yang dibuka dari HP, tanpa install dan tanpa login. Isian pembeli tersimpan di perangkatnya sendiri.

Sasaran: mahasiswa (presentasi kelas, sidang) dan pekerja muda (rapat, presentasi ke atasan atau klien).

## Kenapa bentuknya begini (ringkasan riset, 29 November 2026)
- Kebutuhan: 63,9% mahasiswa takut bicara di depan umum dan 89,3% ingin ada kelas (Marinho dkk. 2017). Studi kampus Indonesia mencatat 38% mahasiswa sangat cemas saat presentasi (sampel kecil dan lokal).
- Penyebab yang paling sering disebut studi Indonesia: kurang percaya diri, takut dinilai, kurang persiapan, keterampilan bicara terbatas.
- Yang terbukti membantu: paparan bertahap, latihan keterampilan, dan pengubahan cara pikir; efeknya saling menambah dan secara keseluruhan kecil sampai sedang (Ebrahimi dkk. 2019; McWilliam dkk. 2025; Allen 1987).
- Napas lambat menurunkan kecemasan sesaat dan memperbaiki mood, tapi tidak lebih unggul dari meditasi biasa (Balban dkk. 2023). Dipakai hanya di hari H.
- "Aku semangat" (Brooks 2014) gagal direplikasi secara terukur pada penampilan (replikasi 2025), jadi tidak dijadikan langkah tersendiri.

Karena itu bobot terbesar kit ada di persiapan dan latihan, bukan di trik menit terakhir.

## Isi
| Tab | Fungsi | Dasar |
|---|---|---|
| Siapkan | Pelacak kesiapan 5 langkah. Kartu pesan inti (niat, kalimat pertama, pesan inti, 3 poin, ajakan). Kalimat pembuka dan penutup per situasi. Tiga pertanyaan yang paling mungkin dengan jawaban PREP otomatis | Latihan keterampilan, persiapan |
| Latihan | Stopwatch latihan bersuara dengan target waktu dan 4 cek mandiri per putaran (minimal 3 putaran). Tangga keberanian: sendiri, rekaman HP, satu orang, dua sampai tiga orang | Latihan berulang, paparan bertahap |
| Hari H | Rutinitas 3 menit: napas 4-6, kalimat pertama 3 kali, pesan inti dan cek terakhir. Tombol darurat: blank, ngebut, suara gemetar, ditanya dan tidak tahu, diminta bicara dadakan | Napas lambat untuk kecemasan sesaat |
| Catatan | Refleksi setelah bicara dan rencana jika-maka, dengan riwayat | Umpan balik spesifik, rencana jika-maka |

## Untuk rilis
1. Pasang di `berarti.id/kit` (halaman statis di `public/kit/index.html`, tambahkan rewrite seperti Speaking Index).
2. Akses berbayar: produk Lynk.id "Kit Siap Presentasi" Rp29.000. Pakai alur kode akses Signature (`api/lynk-webhook`, `api/redeem`) dengan tier baru `kit`, lalu tampilkan layar "Masukkan kode akses" sebelum app terbuka. Prototipe ini belum punya pengunci.
3. Di berarti.id, tombol "Rekam latihan" bisa ditambahkan langsung di app (mikrofon tidak tersedia di halaman pratinjau claude.ai).
4. Tawarkan di halaman hasil Speaking Index, terutama untuk peserta dengan pilar B atau R-Aksi rendah, dan di DM KOMUNIKASI.
5. Uji minat sebelum membangun pengunci: 5 sampai 10 orang dari peserta tes memakai kit untuk satu presentasi nyata, lalu tanyakan langkah mana yang paling membantu.
