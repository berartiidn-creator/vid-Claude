# Naskah: Kenapa Komunikasi Jadi Skill Nomor Satu

Format: video vertikal 9:16, sekitar 20 detik, satu narator laki-laki yang tenang, bahasa Indonesia.

Konsep visual: topiknya abstrak, jadi diterjemahkan ke metafora luar angkasa.
**Planet Kamu** adalah subjek utama: planet berawan tebal yang di bawah awannya ada titik-titik cahaya biru es (keahlianmu).
Planet-planet lain yang kusam adalah orang lain: rekan kerja, atasan, perusahaan.
Semuanya ada di satu adegan 3D dengan ukuran dan jarak yang tetap, satu kamera, tanpa potong ke adegan lain.

---

## 1. Narasi

```
Perusahaan merekrut orang karena keahliannya.
Tapi keahlian yang tidak bisa kamu jelaskan, tidak terlihat oleh orang lain.
Wajar kalau di LinkedIn tahun 2024, skill paling dicari perusahaan adalah komunikasi.
Memimpin artinya membuat orang lain paham, lalu mau ikut.
Dan kamu baru paham semua ini, karena seseorang menjelaskannya.
```

Jumlah: 47 kata tertulis. "2024" dibaca "dua ribu dua puluh empat".

Alur:
- Fakta umum: baris 1
- "Tapi..." yang membalik dugaan: baris 2
- Jawaban: baris 3 dan 4
- Penutup yang bikin ingin menonton ulang: baris 5. Penonton sadar video ini sendiri contoh komunikasi, dan frame terakhir sama dengan frame pertama supaya video berputar mulus.

---

## 2. Shot list

| # | Waktu (kira-kira) | Narasi | Di layar | Kamera | Transisi masuk |
|---|---|---|---|---|---|
| 1 | 0,0 s sampai 2,5 s | Perusahaan merekrut orang karena keahliannya. | Planet Kamu di tengah layar, berputar pelan. Titik-titik cahaya biru es berdenyut di bawah awan. Braket HUD biru es mengunci planet dari empat sudut. Tiga planet kusam terlihat kecil di kejauhan. | Dorong maju pelan dari jauh ke Planet Kamu. | Langsung mulai (tanpa intro). Frame ini juga jadi frame terakhir. |
| 2 | 2,5 s sampai 7,0 s | Tapi keahlian yang tidak bisa kamu jelaskan, tidak terlihat oleh orang lain. | Sudut pandang pindah ke belakang salah satu planet kusam. Dari sini Planet Kamu hanya terlihat sebagai bola awan abu-abu, cahayanya tidak tembus. Tanda "?" muncul di atas planet kusam. Garis ukur putus-putus ditarik dari planet kusam ke Planet Kamu, lalu berhenti di tengah jalan dengan tanda silang merah. | Kamera berputar cepat mengelilingi adegan ke balik planet kusam, lalu diam. | Flash putih tepat di kata "Tapi". |
| 3 | 7,0 s sampai 12,5 s | Wajar kalau di LinkedIn tahun 2024, skill paling dicari perusahaan adalah komunikasi. | Awan Planet Kamu terbuka, titik cahaya terlihat. Gelombang cincin biru es memancar dari Planet Kamu, melewati jalur garis putus-putus tadi, dan garis itu berubah jadi garis utuh. Tanda silang merah pecah dan hilang. Di bagian bawah layar muncul deretan sepuluh cincin penanda kecil; cincin paling kiri membesar dan menyala biru es, sembilan lainnya tetap redup (menunjukkan "paling atas" tanpa angka). | Crash zoom balik ke Planet Kamu, lalu ikut gelombang cincin bergerak keluar. | Crash zoom. |
| 4 | 12,5 s sampai 16,5 s | Memimpin artinya membuat orang lain paham, lalu mau ikut. | Gambar lebar. Sinyal sampai ke planet-planet kusam, dan di permukaan mereka muncul titik cahaya biru es yang sama. Satu per satu mereka mulai mengorbit Planet Kamu. Panah tipis biru es menunjukkan arah orbit. | Kamera naik dan menjauh supaya semua orbit terlihat. | Sapuan cepat ke atas. |
| 5 | 16,5 s sampai 20,5 s | Dan kamu baru paham semua ini, karena seseorang menjelaskannya. | Satu gelombang cincin terakhir memancar dari Planet Kamu lurus ke arah kamera. Cincin penanda biru es mengunci tepat di tengah layar (ke arah penonton). Lalu semuanya tenang: orbit memudar, awan menutup lagi, braket HUD kembali ke posisi awal. | Kamera turun perlahan kembali ke posisi shot 1, persis sama. | Gerak kamera biasa (tanpa potong). Berakhir di frame yang sama dengan awal supaya bisa diputar ulang. |

Catatan: tidak ada teks, subtitle, atau angka di layar. Tahun 2024 hanya disebut di narasi.

---

## 3. Daftar gambar

Hanya 4 gambar. Semua grafis (braket HUD, "?", tanda silang merah, garis putus-putus, panah, cincin penanda, gelombang sinyal, cahaya titik) dibuat oleh animasi, bukan digambar di gambar.

| Nama file | Isi |
|---|---|
| `planet_kamu_permukaan.png` | Tekstur equirectangular 2:1 untuk dibungkus ke bola: permukaan planet berbatu gelap kebiruan, dengan titik-titik dan urat cahaya biru es yang tersebar tidak rata, seperti lampu kota dilihat dari orbit. |
| `planet_kamu_awan.png` | Tekstur equirectangular 2:1 dengan latar transparan: lapisan awan tebal putih keabu-abuan, cukup rapat untuk menutup cahaya di bawahnya. Dipasang sebagai bola kedua yang sedikit lebih besar, supaya bisa dibuka dan ditutup oleh animasi. |
| `planet_lain.png` | Tekstur equirectangular 2:1: permukaan planet berbatu abu-abu kusam tanpa cahaya, banyak kawah. Dipakai untuk semua planet kusam, dengan ukuran dan rotasi berbeda. |
| `latar_bintang.png` | Tekstur equirectangular 2:1 untuk bola langit: luar angkasa hitam pekat dengan bintang kecil yang halus dan jarang, tanpa nebula terang. |

---

## 4. Kalimat gaya visual

Ditulis dalam bahasa Inggris karena dipakai sebagai prompt gambar. Tempel kata per kata di setiap gambar:

```
Photorealistic NASA-style space imagery, deep black space with faint fine stars, soft single light source from the left, one ice-blue accent color (#9FE3FF) for all glow and light, high detail, no text, no labels, no numbers, no logos, no watermark.
```

---

## 5. Daftar fakta

| Di narasi | Fakta | Sumber | Status |
|---|---|---|---|
| "di LinkedIn tahun 2024, skill paling dicari perusahaan adalah komunikasi" | Di laporan *Most In-Demand Skills 2024* dari LinkedIn (Februari 2024), komunikasi ada di urutan pertama, dua tahun berturut-turut. Peringkatnya dihitung dari skill yang paling sering muncul di lowongan kerja di LinkedIn (Mei sampai Oktober 2023) dan skill yang dimiliki anggota yang baru direkrut. | [Fortune, 8 Feb 2024](https://fortune.com/2024/02/08/linkedin-most-in-demand-skills-of-2024/), [NBC Chicago / CNBC](https://www.nbcchicago.com/news/business/money-report/the-no-1-soft-skill-you-need-to-get-hired-right-now-according-to-linkedin-and-how-to-mention-it-in-an-interview/3352149/), [UMass Isenberg](https://iconnect.isenberg.umass.edu/blog/2024/03/21/linkedin-2024-most-in-demand-skills/) | Dicek. Syaratnya (LinkedIn, 2024) disebut di narasi. |

Baris lain di narasi tidak memuat angka:
- Baris 1 dan 4 adalah definisi umum (merekrut karena keahlian; memimpin berarti membuat orang paham dan mau ikut).
- Baris 2 adalah penalaran, bukan data.
- Baris 5 merujuk ke video itu sendiri.

Yang sengaja dibuang karena tidak bisa dipertanggungjawabkan:
- "7% kata, 38% nada, 55% bahasa tubuh" (Mehrabian). Angka ini sering disalahpahami. Penelitian aslinya hanya berlaku untuk pesan soal perasaan, bukan komunikasi secara umum.
- "85% kesuksesan karier datang dari people skills" (sering dikaitkan dengan Carnegie atau Harvard). Sumber aslinya tidak jelas.
- Klaim bahwa komunikasi adalah faktor yang "paling menentukan" kesuksesan. Tidak ada satu data kuat yang membuktikannya. Yang bisa dibuktikan hanya bahwa komunikasi skill yang paling dicari perusahaan menurut LinkedIn 2024.
