# Rilis BERARTI Speaking Index di berarti.id

Target: Speaking Index jalan di domain sendiri, data peserta dan hasil tesnya tersimpan, dan semua link dari Instagram tercatat sumbernya. Ditulis 28 November 2026.

## Kondisi sekarang

| Bagian | Kondisi |
|---|---|
| Speaking Index | Satu file HTML: `speaking-index/index.html` (salinan dari halaman claude.ai yang sekarang dipakai). 35 soal, skor dan tipe dihitung di browser. Jawaban hanya tersimpan di `localStorage` HP peserta. |
| Penyimpanan | `CONFIG.SHEET_ENDPOINT` kosong, jadi **semua data peserta hilang**. File `apps-script.gs` yang disebut di komentar kode tidak pernah dibuat. |
| Hasil tes | Tidak punya link. Hasil hilang kalau peserta ganti HP atau menghapus data browser, dan admin tidak bisa membukanya. |
| WhatsApp | `CONFIG.WA_NUMBER` masih nomor contoh `6281234567890`. |
| Situs `berarti-app` (berarti.id) | Berisi BERARTI Index (arah hidup), Signature, dan Arah90, dengan backend Vercel, Apps Script, dan Lynk. Speaking Index belum ada di situs ini. Apakah berarti.id sudah live belum bisa dicek dari server penulis. |
| Instagram | Bio @berarti.academy menautkan berarti.id. Semua CTA konten (keyword KOMUNIKASI dan PEDE) menjanjikan "tes gratis lewat DM" dengan link `?src=ig-epNN`, `ig-raka`, atau `ig-bio`. |

## Versi landing baru

`speaking-index/landing-v2.html` adalah versi Speaking Index dengan alur: landing (pilihan situasi bicara sebagai klik pertama, mockup HP, dua ilustrasi manfaat, angka, cara kerja, daftar yang didapat), halaman pedoman tes, soal dengan skala lingkaran berwarna dan progres persen, halaman "Hasil speaking-mu sudah siap!" dengan pratinjau buram dan form, lalu hasil gratis. Mesin tes dan hasilnya sama dengan `index.html`, ditambah field `konteks` (pilihan situasi) di payload. Kalau versi ini disetujui, pakai file ini sebagai `public/speaking/index.html` dan tambahkan kolom `konteks` di tab `speaking`.

## Wajib sebelum rilis (P0)

### 1. Pindahkan Speaking Index ke berarti.id
- Taruh file ini di `public/speaking/index.html`, supaya terbuka di `https://berarti.id/speaking`.
- `vercel.json` saat ini mengarahkan semua path selain `/api/` ke SPA. Tambahkan rewrite **sebelum** rewrite SPA:
  ```json
  { "source": "/speaking", "destination": "/speaking/index.html" }
  ```
  Lakukan hal yang sama untuk `/speaking/hasil` (lihat poin 3).
- Port ke React (`src/pages/Speaking.jsx`) boleh nanti. Untuk rilis besok, halaman statis lebih cepat dan lebih kecil risikonya.

### 2. Simpan data peserta lewat backend yang sudah ada
Jangan isi `SHEET_ENDPOINT` langsung dengan URL Apps Script, karena Apps Script mewajibkan `SECRET` dan secret tidak boleh ada di halaman publik. Caranya:

- **Apps Script (`apps-script/Code.gs`):** tambah tab `speaking` di `SHEETS`:
  ```
  speaking: ['at', 'nama', 'wa', 'email', 'status', 'kota', 'consent', 'skor', 'level', 'tipe',
             'pengetahuan', 'keterampilan', 'motivasi', 'B', 'R-Makna', 'E', 'A', 'R-Aksi', 'T', 'I',
             'jawaban', 'sumber', 'hasilUrl']
  ```
  Lalu tambah `case 'saveSpeaking': append('speaking', Object.assign({ at: now }, p.row)); return out({ ok: true });`. Jalankan `setup` sekali lagi supaya tab baru dibuat, lalu buat deployment versi baru.
- **API baru `api/speaking-lead.js`:** pola sama dengan `api/lead.js`. Validasi nama, WA (minimal 9 digit), status, dan consent. Bersihkan semua field dengan `clean()`, lalu panggil `store('saveSpeaking', { row })`. Kalau email diisi, kirim email hasil (poin 4).
- **Di halaman:** ganti fungsi `send()` supaya memanggil `fetch('/api/speaking-lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body })` tanpa `mode: 'no-cors'`, sehingga gagal atau suksesnya ketahuan. Kalau gagal, hasil tetap ditampilkan, lalu coba kirim ulang sekali.
- Kolom `jawaban` berisi 35 jawaban mentah (misalnya string dipisah koma), supaya skor bisa dihitung ulang kalau rumusnya berubah.
- Kolom `sumber` diambil dari `?src=` (sudah ada di kode). Nilai yang akan muncul: `ig-ep01` sampai `ig-ep30`, `ig-s01`, `ig-raka`, `ig-bio`, `langsung`.

### 3. Link hasil yang bisa dibuka ulang
- Buat `https://berarti.id/speaking/hasil?r=KODE`. KODE berisi skor 7 pilar dan 3 komponen, misalnya base36 seperti `encodeScores` di `shared/index-model.js`, ditambah nama depan.
- Halaman hasil membaca `r` dari URL, bukan dari `localStorage`. Hasilnya bisa dibuka di HP lain, dikirim lewat email, dan dibuka admin dari sheet (kolom `hasilUrl`).
- Pembahasan kuis per soal hanya muncul kalau jawabannya ada di perangkat itu. Di link hasil cukup tampilkan skor, tipe, radar, dan 3 latihan.

### 4. Tepati janji di form
Form saat ini berbunyi: "Kami juga akan mengirim ringkasan hasil dan satu latihan gratis lewat WhatsApp." Belum ada yang mengirim pesan itu. Untuk besok:
- Kalau email diisi, kirim email otomatis berisi link hasil dan satu latihan, pakai `sendMail` yang sudah ada di Apps Script.
- WhatsApp dikirim **manual** oleh admin dari tab `speaking` setiap hari. Template pesan ada di bawah.
- Atau ubah kalimat form menjadi "Kami akan mengirim link hasil ke email atau WhatsApp-mu" supaya tidak menjanjikan pengiriman otomatis.

Template WA untuk admin:
```
Halo {nama}! Ini hasil BERARTI Speaking Index-mu: skor {skor} ({level}), tipe {tipe}.
Link hasil lengkap: {hasilUrl}
Satu latihan untukmu minggu ini: {latihan pilar terlemah}
Kalau mau dilatih langsung, balas pesan ini ya.
```

### 5. Nomor WhatsApp dan teks kelas
- Isi `CONFIG.WA_NUMBER` di Speaking Index dan `NOMOR_WA` di `src/config.js` dengan nomor admin yang sama (format 62...).
- `CONFIG.KELAS` berbunyi: "4 pertemuan tatap muka di Cirebon, praktik 81%, pendampingan 30 hari." Konfirmasi ke Firas bahwa jadwal, kota, dan isinya masih benar sebelum tayang.

### 6. Privasi
Halaman `/privasi` (`src/pages/Legal.jsx`, masih draf) harus menyebut data yang dikumpulkan Speaking Index (nama, WA, email, status, kota, skor), tujuannya, dan cara berhenti (balas STOP). Tambahkan link ke `/privasi` di bawah checkbox persetujuan.

### 7. Uji sebelum diumumkan
Kerjakan dari HP:
1. Buka `https://berarti.id/speaking?src=ig-test` dan selesaikan tes.
2. Baris baru muncul di tab `speaking` dengan `sumber = ig-test` dan semua skor terisi.
3. Email hasil masuk (kalau email diisi), dan link di dalamnya membuka hasil yang sama di perangkat lain.
4. Tombol "Tanya jadwal kelas" membuka WhatsApp ke nomor admin yang benar, dengan pesan otomatis berisi skor.
5. Tombol "Unduh kartu untuk Story" menghasilkan gambar 1080x1920.
6. Ulangi dengan WA kosong atau consent tidak dicentang: muncul pesan error, tidak ada baris tersimpan.

## Minggu ini (P1)
- **Event funnel:** kirim `view`, `start`, `q12`, `q24`, `finish`, `form`, `result`, `story` ke `/api/event` dengan `detail: 'speaking'`, supaya terlihat di soal ke berapa orang berhenti.
- **Link bio Instagram:** tentukan link bio menuju `berarti.id/speaking?src=ig-bio` atau landing yang tombol utamanya tes speaking. Saat ini semua konten serial mengarah ke tes speaking. Keputusan ini milik Firas.
- **DM otomatis** (misalnya ManyChat) untuk keyword KOMUNIKASI dan PEDE, dengan link `https://berarti.id/speaking?src=ig-epNN` sesuai episode. Ganti placeholder `[link BERARTI Speaking Index]` di file naskah episode.
- **Akun Instagram:** `src/config.js` masih menaut `instagram.com/firasbyzi`. Akun yang aktif adalah @berarti.academy. Samakan.

## Tidak dibutuhkan untuk rilis Speaking Index
Pembayaran Lynk.id (Signature Rp49.000, Signature + Arah90 Rp99.000, Upgrade Rp50.000) hanya dipakai BERARTI Index. Speaking Index belum punya produk berbayar; CTA-nya WhatsApp ke kelas. Langkah Lynk, env Vercel, isi laporan, dan foto Firas ada di `berarti-app/README.md` bagian "Yang harus disiapkan sebelum rilis". Kerjakan setelah Speaking Index stabil.
