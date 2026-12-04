"""Menulis ../ep02-animation-direction.md dari waktu kata VO (scripts/words.json). Jalankan setelah VO berubah."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
W = json.load(open(ROOT / 'scripts' / 'words.json'))
n = lambda s: re.sub(r'[^a-z0-9-]', '', s.lower())
def w(k, ke=1): return [x['s'] for x in W if n(x['w']) == k][ke - 1]
pre = lambda x: x - 0.12
T = dict(tiga=w('3'), natap=w('natap'), kalimat1=w('kalimat'), hilang=w('hilang'), kamu2=w('kamu', 2), materi=w('materi'), di=w('di'), balik=w('balik'),
         tahun=w('tahun'), th2009=w('2009'), yale=w('yale'), menurut=w('menurut'), stres2=w('stres', 2), ringan=w('ringan'), bisa=w('bisa'),
         melemahkan=w('melemahkan'), bagian2=w('bagian', 2), menyusun=w('menyusun'), kalimat2=w('kalimat', 2), hafalan=w('hafalanmu'), ada=w('ada'),
         macet=w('macet'), yang3=w('yang', 3), otomatis=w('otomatis'), makanya=w('makanya'), ucapkan=w('ucapkan'), keras=w('keras-keras'), tiga2=w('3', 2),
         contohnya=w('contohnya'), selamat=w('selamat'), hari=w('hari'), saya=w('saya'), jam=w('jam'), aku=w('aku'), seratus=w('100'), duapuluh=w('20'),
         mulai=w('mulai'), komen=w('komen'), aku2=w('aku', 2), dm=w('dm'), biar=w('biar'), kamuAkhir=w('kamu', 5),
         amy=w('amy'), merangkum=w('merangkum'), stres1=w('stres'), kendali=w('kendali'), tapi=w('tapi'), adalah=w('adalah'), latih1=w('latih'),
         sidang3=w('sidang', 3), rapat=w('rapat'), interview=w('interview'), mc=w('mc'))
VO = 69.94; END = VO + 1.2
F = lambda t: round(t * 24)
d = lambda t: f'{t:.2f}'.replace('.', ',')
rows = [
 ('pov-penguji', 0, pre(T['natap']), 'POV dari belakang podium. Tiga penguji di balik meja bertaplak hijau: kanan penguji berkerudung ungu (menulis catatan), tengah pria beruban berkacamata dan berkumis (sinis), kiri pria cepak (tangan di dagu). Dolly maju pelan.', f'Lencana SIDANG SKRIPSI. Kartu hook "SIDANG · 3 PENGUJI / KALIMAT PERTAMAMU HILANG" sejak frame 0. Angka 1, 2, 3 muncul di frame {F(T["tiga"])}, {F(T["tiga"]+0.16)}, {F(T["tiga"]+0.32)}; tiap penguji mengangkat kepala dan menatap kamera saat angkanya muncul.', 'tik lembut x3'),
 ('penguji-tatap', pre(T['natap']), pre(T['kalimat1']), 'Medium close-up penguji tengah, dagu sedikit terangkat, kepala miring, sinis.', 'Garis tatapan tajam di kiri dan kanan kepala. Detak jantung mulai pelan.', 'swish lembut, detak'),
 ('kamu-blank', pre(T['kalimat1']), T['kamu2'] - 0.1, f'Kamu di podium, gemetar, kaget lalu mencoba bicara (ekspresi tanya), wajah kosong di "hilang" (frame {F(T["hilang"])}), kepala miring, tangan jatuh.', 'Gelembung bicara mengetik "Selamat pagi, Bapak..." lalu hurufnya berhamburan. Gelembung pikiran kosong. Warna memudar ke 30 persen, vinyet merah berdenyut, kamera miring 5 derajat, guncangan.', 'detak, whoosh lembut'),
 ('kamu-materi', T['kamu2'] - 0.1, pre(T['di']), 'Kamu menggaruk kepala (gugup), lalu tangan di dagu (mikir), lalu menunjuk ke atas (paham).', 'Gelembung pikiran berisi tumpukan kertas dan centang hijau.', 'kilau lembut'),
 ('mic-crash', pre(T['di']), T['balik'] + 0.44, 'Crash zoom menembus mic, fov 30 ke 5.', f'Garis kecepatan, blur, kilatan putih di frame {F(T["balik"]+0.38)}.', 'whoosh lembut'),
 ('papan-otak', T['balik'] + 0.44, pre(T['tahun']), 'Papan tulis lurus, spanduk SIDANG SKRIPSI di atasnya.', 'Kapur menggambar otak tampak samping (depan di kiri), lekuk, batang otak.', 'kapur'),
 ('penguji-jurnal', pre(T['tahun']), pre(T['amy']), 'Penguji tengah mengangkat jurnal dengan yakin, wajahnya tetap terlihat di atas jurnal.', '', 'kertas, swish'),
 ('jurnal-dekat', pre(T['amy']), pre(T['merangkum']), 'Close-up sampul jurnal: NATURE REVIEWS NEUROSCIENCE, 2009, Amy Arnsten · Yale. Cukup 1,5 detik.', '', ''),
 ('kamu-tegang', pre(T['merangkum']), pre(T['menurut']), 'Kamu di podium, gugup dan menggaruk kepala, lalu kaget di "stres". Dolly maju, kamera miring 2 derajat.', f'Tanda stres merah bergetar di atas kepala (frame {F(T["stres1"])}).', 'swish lembut'),
 ('papan-stres', pre(T['menurut']), pre(T['kendali']), 'Papan, dolly mundur sedikit.', 'Bagian depan otak menyala kuning dengan label OTAK BAGIAN DEPAN. Petir STRES mulai dari kanan.', 'kilau, swish'),
 ('kamu-gauge', pre(T['kendali']), pre(T['bisa']), 'Kamu gugup, lalu kaget dengan tangan terbuka di "ringan".', f'Pengukur stres di atas kepala Kamu, jarum berhenti di RINGAN (frame {F(T["ringan"])}).', 'swish, tik'),
 ('papan-redup', pre(T['bisa']), pre(T['bagian2']), 'Zoom ke otak utuh. Petir sudah hilang.', f'Kuning meredup jadi gelap di frame {F(T["melemahkan"])}, label MELEMAH dengan panah turun di atas otak.', 'whoosh lembut'),
 ('kamu-susun', pre(T['bagian2']), pre(T['hafalan']), 'Kamu mikir, lalu mencoba (tanya), lalu kaget dengan tangan terbuka. Kamera miring -3 derajat.', 'Balok kata "Selamat / pagi, / Bapak / dan..." menumpuk lalu runtuh.', 'tik x4, kertas'),
 ('kamu-hafalan', pre(T['hafalan']), pre(T['tapi']), 'Kamu mikir (tangan di dagu), lalu paham dan menunjuk ke atas di "ada".', f'Gelembung pikiran berisi tumpukan kertas, centang hijau muncul di frame {F(T["ada"])}.', 'kilau, ding'),
 ('papan-macet', pre(T['tapi']), pre(T['yang3']), 'Papan, dolly mundur pelan.', f'Kotak HAFALAN dan MASIH ADA sudah ada. Gelembung KALIMAT, jalan dua jalur, silang merah MACET (frame {F(T["macet"])}).', 'kapur, thud lembut'),
 ('papan-otomatis', pre(T['yang3']), pre(T['adalah']), 'Sudut papan sedikit berbeda.', 'Jalan pintas kuning mulai digambar dari kotak HAFALAN ke gelembung KALIMAT.', 'kilau'),
 ('kamu-rakit', pre(T['adalah']), T['latih1'] + 0.3, 'Kamu yakin, lalu tersenyum dan mengepalkan tangan di "latih".', f'Kebalikan adegan kamu-susun: balok "Selamat / pagi, / Bapak / dan Ibu" keluar dari kepala dan tersusun rapi, lalu semuanya menyala kuning (frame {F(T["latih1"])}).', 'tik x4, kilau'),
 ('papan-otomatis2', T['latih1'] + 0.3, pre(T['makanya']), 'Papan, dolly pelan.', f'Label TERLATIH, titik cahaya mengalir, gelembung menyala OTOMATIS (frame {F(T["otomatis"])}).', 'ding'),
 ('rumah-lebar', pre(T['makanya']), pre(T['ucapkan']), 'Kamar malam H-1: jendela kota malam, poster SIDANG H-1, kasur, meja belajar, laptop, lampu. Kamu berhoodie memegang kartu KALIMAT PERTAMA: semangat, yakin, lalu tersenyum di "rumah".', 'Lencana DI RUMAH · H-1.', 'whoosh lembut'),
 ('rumah-dekat', pre(T['ucapkan']), pre(T['contohnya']), 'Kamu berlatih keras-keras, menunjuk, lalu mengepalkan tangan di "3 kali". Mulut mengikuti suara.', f'Hitungan 1x, 2x, 3x di frame {F(T["keras"])}, {F(T["keras"]+0.5)}, {F(T["tiga2"])}. Gelombang suara biru.', 'tik x3'),
 ('sidang-tadi', pre(T['contohnya']), pre(T['selamat']), 'Kembali ke sidang, sudut tinggi dari belakang kanan meja penguji: buku skripsi hijau, vas bunga, laptop, slide di papan.', 'Lencana SIDANG TADI.', 'whoosh lembut'),
 ('kamu-salam', pre(T['selamat']), pre(T['saya']), 'Kamu tersenyum dan mulai bicara, tangan menunjuk lalu ke dada. Kepala bergoyang halus saat bicara.', 'Kartu "CONTOH KALIMAT PERTAMA · SIDANG SKRIPSI" di bagian atas layar, baris menyala sesuai ucapan. Caption kata demi kata disembunyikan.', 'kilau lembut'),
 ('penguji-angguk', pre(T['saya']), pre(T['jam']), 'Ketiga penguji tersenyum lebar dan mengangguk, kepala menoleh pelan; penguji berkerudung menulis, penguji kiri menunjuk.', 'Kartu kutipan berlanjut.', ''),
 ('kamu-yakin', pre(T['jam']), pre(T['aku']), 'Sudut tinggi dari kanan belakang ke arah Kamu dan slide.', 'Baris terakhir kutipan menyala.', ''),
 ('ebook', pre(T['aku']), pre(T['komen']), 'Layar 2D krem.', f'Sampul e-book asli naik di frame {F(T["aku"])} dengan kilatan putih dan zoom pelan. Lingkaran 100 PEMBUKA menghitung naik (frame {F(T["seratus"])}), 20 SITUASI (frame {F(T["duapuluh"])}). Di "Mulai" sampul menghilang, judul KALIMAT PERTAMA naik ke atas, lalu kartu contoh dari e-book muncul satu per satu sesuai ucapan: Sidang skripsi (frame {F(T["sidang3"])}), Rapat mingguan ({F(T["rapat"])}), Interview kerja ({F(T["interview"])}), MC acara formal ({F(T["mc"])}). Teks kartu persis dari e-book; kalimatnya disapu stabilo kuning.', 'whoosh, kertas, ding, tik x5 (semua lembut)'),
 ('komen', pre(T['komen']), pre(T['aku2']), 'Kamu memegang papan KOMEN PERTAMA, kamera dari atas kanan supaya mic tidak menutupi papan.', 'Caption disembunyikan.', 'swish lembut'),
 ('telepon', pre(T['aku2']), pre(T['biar']), 'Kamu memegang telepon, lalu semangat saat pesan masuk.', f'Amplop terbang, notifikasi "Pesan baru · Link Kalimat Pertama" di frame {F(T["dm"]+0.55)}.', 'whoosh, notif lembut'),
 ('akhir-kamu', pre(T['biar']), pre(T['kamuAkhir']), 'Kamu presentasi dengan yakin, menunjuk, mulut bergerak.', '', ''),
 ('akhir-pov', pre(T['kamuAkhir']), END, 'Kembali ke POV pembuka. Kini ketiga penguji tersenyum dan mengangguk. Frame terakhir sama dengan frame pertama, jadi video berputar mulus.', '', 'kilau lembut'),
]
L = ['# Di Balik Mic · EP 02 BLANK: arahan animasi per frame', '',
     f'VO: ElevenLabs Nathan, {d(VO)} detik, kalimat "Saya Dita" sudah dihapus (dipotong di titik sunyi, bunyinya kini: "...Bapak dan Ibu penguji. Hari ini saya akan memaparkan penelitian..."). Video {d(END)} detik, 24 fps, 1080x1920, frame 0 sampai {F(END)-1}. Gaya sama dengan EP 01 v7. Proyek: `berarti-ig/di-balik-mic/ep02-video/`. Semua waktu menempel ke kata VO (`scripts/words.json`); dokumen ini ditulis ulang otomatis oleh `scripts/arahan.py`.', '',
     '## Pemeran dan set', '',
     '- **Kamu:** rambut gaya Firas. Sidang: kemeja putih dan jas almamater navy. Rumah: hoodie teal. Bergoyang halus sepanjang waktu, kepala bergerak saat bicara, ekspresi berganti hampir tiap kata.',
     '- **Penguji kanan (berkerudung):** kerudung ungu lembut menutup kepala dan leher sampai bahu, bros emas, kacamata, blazer marun.',
     '- **Penguji tengah:** pria beruban, kacamata, kumis, jas navy. Senyum lebar terbuka di bawah kumis.',
     '- **Penguji kiri:** pria cepak, kemeja flanel cokelat, sering tangan di dagu.',
     '- **Ruang sidang:** kelas EP 01 tanpa meja siswa, spanduk SIDANG SKRIPSI di atas papan, meja bertaplak hijau dengan papan nama, buku skripsi hijau bergaris emas, kertas, pulpen, botol air, dua vas bunga, laptop.',
     '- **Kamar malam H-1:** jendela kota malam, poster SIDANG H-1, kasur, meja belajar, laptop menyala, lampu meja, rak buku, karpet.', '',
     '## Shot per frame', '', '| No | Frame | Detik | Shot | Kamera dan akting | Grafis dan teks layar | SFX |', '|---|---|---|---|---|---|---|']
for i, (nm, a, b, k, g, sx) in enumerate(rows, 1):
    L.append(f'| {i} | {F(a)} sampai {F(b)-1} | {d(a)} sampai {d(b)} | {nm} | {k} | {g} | {sx} |')
L += ['', '## Caption', '', 'Kata demi kata, Inter Black 88 px, putih bergaris hitam; kata kunci kuning: hilang, materi, tertekan, ringan, melemahkan, macet, otomatis, pertama, rumah, 100, 20. Posisi y 1120 saat kartu hook, 1420 di shot papan, 1210 di shot lain. Disembunyikan saat kartu kutipan, adegan e-book, dan papan KOMEN.', '',
      '## Suara', '', 'Semua SFX memakai versi lembut (`scripts/lembut.py`): frekuensi tinggi diredam dalam, serangan diperlambat, ekor panjang, sedikit gema; volume 0,12 sampai 0,26. Dengung telinga dan dentuman dibuang. Musik orisinal 10 persen, turun 50 persen saat narator bicara: tegang, hening di "hilang", tegang, groove, pelan, cerah. Loudness akhir -14 LUFS dua tahap.', '',
      '## Teks layar yang dicek tidak keluar frame', '', '- Kartu hook: huruf 48 px dalam kotak 860 px.', '- Angka 1, 2, 3 di atas ketiga penguji: kamera POV mundur ke belakang podium supaya ketiganya masuk.', '- Label papan (OTAK BAGIAN DEPAN, STRES, MELEMAH, HAFALAN, KALIMAT, TERLATIH) di dalam area papan yang terlihat; petir hanya di shot stres.', '- Kartu kutipan di atas kepala Kamu, tidak tertutup mic.']
(ROOT.parent / 'ep02-animation-direction.md').write_text('\n'.join(L) + '\n')
print('ditulis', len(rows), 'shot')
