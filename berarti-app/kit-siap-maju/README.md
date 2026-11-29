# Kit Siap Maju 5 Menit (Rp29.000)

Produk digital pertama turunan modul Public Speaking BERARTI (MP-1 dan MP-2). Bentuknya web app satu halaman yang dibuka dari HP, tanpa install dan tanpa login. Semua isian pembeli tersimpan di perangkatnya sendiri.

Sasaran: mahasiswa (presentasi kelas, sidang) dan pekerja muda (rapat, presentasi ke atasan atau klien).

## Isi
| Tab | Fungsi | Dari modul |
|---|---|---|
| Siap Maju | Latihan 5 langkah dengan timer: napas 4-6, ubah grogi jadi semangat, kalimat pertama 3 kali, pesan inti, cek terakhir. Tombol darurat: blank, ngebut, suara gemetar, ditanya dan tidak tahu, diminta bicara dadakan | Napas 4-6, reappraisal, kurva V, jeda di setiap titik, satu kalimat satu pasang mata, "mereka paham nggak?" |
| Kartu | Kartu pesan inti: situasi, audiens, niat, kalimat pertama, pesan inti, 3 poin, ajakan | Niat bicara, pesan inti bukan naskah, ajakan siapa-apa-kapan |
| Kalimat | Perangkai PREP otomatis dan bank kalimat (pembuka, pindah poin, menjawab, penutup) yang disaring per situasi | PREP, pembuka tanpa maaf |
| Catatan | Refleksi setelah bicara dan rencana jika-maka, dengan riwayat | Umpan balik spesifik, rencana jika-maka |

## Untuk rilis
1. Pasang di `berarti.id/kit` (halaman statis di `public/kit/index.html`, tambahkan rewrite seperti Speaking Index).
2. Akses berbayar: buat produk Lynk.id "Kit Siap Maju" Rp29.000. Pakai alur kode akses yang sama dengan Signature (`api/lynk-webhook`, `api/redeem`) dengan tier baru `kit`, lalu tampilkan layar "Masukkan kode akses" sebelum app terbuka. Prototipe ini belum punya pengunci.
3. Tawarkan di halaman hasil Speaking Index, terutama untuk peserta dengan pilar B atau R-Aksi rendah, dan di DM KOMUNIKASI.
4. Data contoh (kartu presentasi kelas dan satu catatan) ditandai "Contoh" dan hilang saat pembeli mengisi miliknya.
