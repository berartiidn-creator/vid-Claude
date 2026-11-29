# Portofolio produk digital BERARTI (draf, 29 November 2026)

Dasar: keahlian public speaking dan BERARTI Framework (kurikulum MP-1 sampai MP-4), audiens mahasiswa dan pekerja muda 20 sampai 35 tahun, anggaran kecil dengan alat yang sudah ada (Lynk.id, berarti.id di Vercel, Google Sheet, Canva). Prinsip: sekali dibuat, dijual berulang, pemenuhan otomatis. Kelas tatap muka tetap jadi produk puncak.

Riset kebutuhan dan efektivitas ada di `berarti-app/kit-siap-maju/README.md`. Inti: 63,9% mahasiswa takut bicara di depan umum dan 89,3% ingin ada kelas (Marinho dkk. 2017). Yang paling membantu adalah persiapan, latihan bertahap di depan orang, dan umpan balik.

## Tangga produk
```
Reels serial (gratis) → Speaking Index (gratis) → Kit Rp29 rb / Laporan Rp49 rb
   → Paket Sidang Rp59 rb → Kursus 14 hari Rp149 rb → Klub Latihan Rp49 rb per bulan → Kelas tatap muka
```

## Lima produk terkuat

### 1. Laporan Speaking Pribadi (Rp49.000)
- **Konsep:** laporan otomatis dari 35 jawaban tes: profil tipe, celah tahu dan lakukan, pola grogi, bedah 7 pilar, rencana latihan 30 hari.
- **Pembeli:** peserta Speaking Index yang penasaran dengan hasilnya.
- **Nilai unik:** satu-satunya laporan speaking berbahasa Indonesia yang dipersonalisasi dari 7 pilar BERARTI, tanpa langganan.
- **Harga:** Rp49.000 sekali bayar, sejajar Signature.
- **Roadmap:** minggu 1 tulis isi (6 profil tipe, 7 pilar dengan 3 tingkat skor), minggu 2 halaman laporan di server, minggu 3 uji.
- **Pengiriman otomatis:** Lynk.id, webhook, kode akses ke email, laporan terbuka di `berarti.id/speaking/laporan` (mekanisme Signature).

### 2. Kit Siap Presentasi (Rp29.000)
- **Konsep:** web app di HP: kartu pesan inti, 3 pertanyaan dengan jawaban PREP, latihan bersuara dengan stopwatch, tangga keberanian, rutinitas hari H. Prototipe sudah jadi.
- **Pembeli:** mahasiswa dan pekerja yang punya presentasi dalam waktu dekat.
- **Nilai unik:** alat latihan, bukan bacaan. Langkahnya mengikuti riset yang terbukti menurunkan grogi.
- **Harga:** Rp29.000, harga impulsif di halaman hasil tes.
- **Roadmap:** minggu 1 uji ke 5 sampai 10 peserta, minggu 2 pengunci kode akses dan tombol rekam, minggu 3 rilis.
- **Pengiriman otomatis:** Lynk.id, kode akses, `berarti.id/kit`.

### 3. Paket Sidang dan Presentasi Kampus (Rp59.000)
- **Konsep:** template slide Canva (presentasi kelas, seminar proposal, sidang skripsi), struktur bicara per bagian, bank pertanyaan penguji yang umum beserta pola jawaban PREP, dan paket prompt AI untuk mensimulasikan penguji dari materi sendiri.
- **Pembeli:** mahasiswa tingkat akhir menjelang seminar atau sidang. Kebutuhannya datang setiap semester.
- **Nilai unik:** bukan cuma template slide, tapi juga cara bicara dan cara menjawab penguji, dalam satu paket.
- **Harga:** Rp59.000. Ditawarkan juga dalam paket bersama Kit.
- **Roadmap:** minggu 1 pra-jual ke 10 orang (lihat validasi), minggu 2 sampai 3 buat template dan bank pertanyaan, minggu 4 rilis.
- **Pengiriman otomatis:** produk digital Lynk.id. Pembeli langsung menerima link template Canva dan PDF di email.

### 4. Kursus mandiri "Berani Presentasi 14 Hari" (Rp149.000)
- **Konsep:** 14 video pendek (5 sampai 8 menit) dari MP-1 dan MP-2, satu tugas latihan bersuara per hari, rubrik penilaian diri 7 pilar, tes ulang Speaking Index di hari ke-14.
- **Pembeli:** yang mau berubah serius tapi belum bisa ikut kelas tatap muka (di luar Cirebon atau jadwal bentrok).
- **Nilai unik:** setiap hari ada tugas bicara, bukan cuma menonton. Kemajuannya terlihat dari skor tes sebelum dan sesudah.
- **Harga:** Rp149.000. Pembeli Kit atau Laporan dapat potongan.
- **Roadmap:** bulan 1 rekam 14 video, bulan 2 halaman kursus di berarti.id dengan kode akses, lalu rilis.
- **Pengiriman otomatis:** Lynk.id, kode akses, halaman kursus. Tugas harian bisa dikirim lewat email terjadwal dari Apps Script.

### 5. Klub Latihan Bicara (Rp49.000 per bulan)
- **Konsep:** dua sesi latihan online per bulan dalam kelompok kecil (6 sampai 8 orang). Setiap anggota bicara 2 menit dan mendapat umpan balik berdasarkan rubrik. Ada tantangan topik bulanan dan grup Telegram.
- **Pembeli:** alumni kursus dan kelas yang butuh tempat latihan rutin.
- **Nilai unik:** tempat latihan di depan orang sungguhan secara rutin, bagian yang paling ampuh menurut riset dan yang paling sulit dilakukan sendiri.
- **Harga:** Rp49.000 per bulan, bisa berhenti kapan saja.
- **Roadmap:** mulai setelah ada sekitar 30 alumni. Uji 2 bulan dengan satu fasilitator.
- **Pengiriman:** sebagian otomatis (pembayaran berulang, link sesi, rekaman). Sesi live tetap butuh fasilitator, jadi ini satu-satunya produk dengan pemenuhan berjalan. Pemasukannya berulang setiap bulan.

## Rencana validasi dan 10 pelanggan pertama
1. **Rilis Speaking Index dulu** dengan data masuk ke Google Sheet. Setiap peserta adalah calon pembeli yang sudah tertarik.
2. **Pra-jual sebelum membuat.** Untuk Paket Sidang, buka 10 slot harga awal Rp29.000 lewat Story dan DM ke peserta tes berstatus mahasiswa. Kalau dalam 7 hari tidak ada 10 pembeli, ubah isinya atau sasarannya sebelum dibuat.
3. **Uji gratis ke 5 sampai 10 orang** untuk Kit, sebagai tukar testimoni asli dan masukan langkah mana yang paling membantu.
4. **Jaringan langsung Firas:** himpunan mahasiswa, BEM, dosen, dan kantor yang pernah ikut kelas. Tawarkan sesi gratis 30 menit tentang presentasi, lalu tutup dengan tes dan Kit.
5. **Konten serial** dengan CTA ke tes. Halaman hasil menawarkan Kit dan Laporan sesuai pilar terlemah.
6. **Ukur setiap minggu:** peserta tes, persen yang membeli (target awal 3%), produk yang paling laku, dan alasan orang tidak membeli (tanyakan lewat WA ke 5 orang).

## Yang ditahan dulu
- Workshop kampus dan kantor (Rp3 sampai 15 juta per sesi): bernilai besar, tapi butuh waktu Firas. Kerjakan setelah ada testimoni.
- Ebook umum public speaking: pasarnya penuh dan sulit dibedakan. Isinya lebih baik masuk ke Kit dan Paket Sidang.
