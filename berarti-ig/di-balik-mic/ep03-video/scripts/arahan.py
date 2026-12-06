"""Menulis ../ep03-animation-direction.md dari waktu kata VO (scripts/words.json). Jalankan setelah VO berubah."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
W = json.load(open(ROOT / 'scripts' / 'words.json'))
n = lambda s: re.sub(r'[^a-z0-9-]', '', s.lower())
def w(k, ke=1): return [x['s'] for x in W if n(x['w']) == k][ke - 1]
pre = lambda x: x - 0.12
VO = 66.59; END = VO + 1.2
F = lambda t: round(t * 24)
d = lambda t: f'{t:.2f}'.replace('.', ',')
T = {k: w(*v) if isinstance(v, tuple) else w(v) for k, v in dict(
    berhenti='berhenti', n30='30', belum='belum', tanganmu='tanganmu', suaramu='suaramu', rasanya='rasanya', n30b=('30', 2), semuanya='semuanya',
    di2=('di', 2), balik='balik', ternyata='ternyata', ilusi='ilusi', tahun='tahun', th2003='2003', mengujinya='mengujinya', pembicara='pembicara',
    terlihat='terlihat', tapi2=('tapi', 2), melihat='melihat', fenomena='fenomena', ilusi2=('ilusi', 2), transparansi='transparansi', kamu='kamu',
    kepalamu='kepalamu', padahal='padahal', belum2=('belum', 2), dalam='dalam', sebagian='sebagian', diberitahu='diberitahu', sebelum='sebelum',
    hasilnya='hasilnya', dinilai='dinilai', baik2=('baik', 2), diri='diri', maupun='maupun', penonton2=('penonton', 2), jadi=('jadi', 2),
    maaf2=('maaf', 2), kamu3=('kamu', 3), mengungkapkan='mengungkapkan', sekarang='sekarang', apa='apa', tangan='tangan', suara='suara', muka='muka', tulis='tulis').items()}
rows = [
 ('hook', 0, pre(T['n30']), 'Wide dari lorong belakang kelas, di atas kepala siswa baris belakang. Dolly maju pelan. Arti berdiri di depan papan, gugup, memegang kartu, mulut bergerak.', f'Frame 0: kartu hook "PRESENTASI · 30 ORANG / STOP BILANG \\"MAAF, SAYA GROGI\\"" dan gelembung bicara Arti "Maaf, saya grogi...". Di frame {F(T["berhenti"]+0.05)} silang oranye menghantam gelembung, layar berguncang.', 'stempel lembut'),
 ('siswa', pre(T['n30']), pre(T['tanganmu']), 'Dari belakang bahu kanan Arti ke arah 12 siswa. Siswa menatap Arti, lalu di "belum tentu" (frame %d) sebagian menunduk menulis, satu menguap, satu menoleh ke teman.' % F(T['belum']), f'Lencana oranye menghitung 1 sampai 30 ORANG mulai frame {F(T["n30"])}.', 'tik x2, swish'),
 ('tangan', pre(T['tanganmu']), pre(T['suaramu']), 'Close-up tangan Arti memegang kartu, gemetar.', 'Garis getar di kiri kanan tangan.', 'whoosh lembut'),
 ('suara', pre(T['suaramu']), pre(T['rasanya']), 'Close-up wajah Arti, gugup, keringat, mulut bergerak.', 'Gelombang suara biru bergelombang keluar dari mulut ke kanan.', 'swish'),
 ('mata', pre(T['rasanya']), pre(T['di2']), 'KAMERA KEPALAMU: sudut pandang Arti ke kelas, fisheye 96 derajat, kamera miring pelan. Semua siswa menatap kamera dengan wajah kaget atau sinis.', f'Layar merah gelap di tepi, siku jendela bidik merah, label "● KAMERA KEPALAMU". 30 pasang mata muncul satu per satu di kegelapan dari frame {F(T["n30b"])} sampai {F(T["semuanya"]+0.2)}, melirik ke tengah, berkedip. Layar berdenyut mengikuti detak jantung.', 'detak jantung, tik lembut'),
 ('mic-crash', pre(T['di2']), T['balik'] + 0.44, 'Crash zoom menembus mic di podium (fov 30 ke 5), ciri serial.', f'Masih merah. Blur dan kilatan putih di frame {F(T["balik"]+0.38)}.', 'whoosh cepat'),
 ('ilusi', T['balik'] + 0.44, pre(T['tahun']), 'Dari lorong di antara siswa, setinggi mata siswa. Arti terlihat biasa saja sambil presentasi.', f'Lapisan merah retak jadi pecahan kaca di "ternyata" (frame {F(T["ternyata"])}), lalu pecahan berjatuhan di "ilusi" (frame {F(T["ilusi"])}). Label berganti "● KAMERA PENONTON" hijau.', 'tik, kilau'),
 ('jurnal', pre(T['tahun']), pre(T['pembicara']), 'Dosen di samping meja mengangkat jurnal, dolly mundur.', f'Kartu bukti "Savitsky dan Gilovich · 2003 / Journal of Experimental Social Psychology" masuk frame {F(T["th2003"]-0.1)}. Stempel merah DIUJI di sampul jurnal frame {F(T["mengujinya"])}.', 'kertas, swish, stempel'),
 ('rasa', pre(T['pembicara']), pre(T['tapi2']), 'KAMERA KEPALAMU: close-up Arti gugup, gemetar, kamera miring.', f'Kartu meteran "GUGUP YANG KAMU RASA" terisi merah hampir penuh di "terlihat jelas" (frame {F(T["terlihat"])}). Label kecil "ilustrasi", tanpa angka.', 'detak, whoosh'),
 ('lihat', pre(T['tapi2']), pre(T['fenomena']), 'KAMERA PENONTON: dari kursi siswa, Arti terlihat tenang sambil menunjuk materinya.', f'Meteran kedua "YANG MEREKA LIHAT" terisi hijau jauh lebih pendek di "melihat mereka lebih tenang" (frame {F(T["melihat"])}).', 'ding'),
 ('papan-judul', pre(T['fenomena']), pre(T['kamu']), 'Papan lurus, dolly mundur.', f'Kapur menggambar kepala kaca dengan tanda tanya kuning, lalu ILUSI (frame {F(T["ilusi2"])}) dan TRANSPARANSI kuning (frame {F(T["transparansi"])}).', 'kapur x2'),
 ('kepala-kaca', pre(T['kamu']), pre(T['dalam']), 'Close-up Arti berpikir (tangan di dagu), lalu lega di "padahal".', f'Kepala Arti jadi kubah kaca di "kepalamu" (frame {F(T["kepalamu"])}): jantung berdetak, tanda !!, coretan kusut, tetes keringat terlihat. Di "padahal" (frame {F(T["padahal"])}) kaca membeku buram dan isinya hilang. Label "DARI LUAR TERTUTUP" frame {F(T["belum2"])}.', 'kilau, swish'),
 ('papan-riset', pre(T['dalam']), pre(T['hasilnya']), 'Papan, dolly mundur.', f'8 orang lidi digambar berurutan. Empat di kiri jadi kuning dengan kurung SEBAGIAN (frame {F(T["sebagian"])}). Kartu kuning ILUSI TRANSPARANSI turun ke mereka (frame {F(T["diberitahu"])}). Panah LALU TAMPIL (frame {F(T["sebelum"])}).', 'kapur, tik, kilau, swish'),
 ('tampil', pre(T['hasilnya']), pre(T['baik2']), 'Arti presentasi dengan yakin, menunjuk ke atas, dari sisi kiri depan.', f'Lencana hijau naik "DINILAI LEBIH BAIK" frame {F(T["dinilai"]-0.1)}.', 'ding'),
 ('diri', pre(T['baik2']), pre(T['maupun']), 'Close-up Arti tersenyum, tangan di dada, mengangguk.', f'Lencana centang "DIRI SENDIRI" frame {F(T["diri"]-0.1)}.', 'tik'),
 ('angguk', pre(T['maupun']), pre(T['jadi']), 'Dari belakang bahu Arti: semua siswa tersenyum dan mengangguk.', f'Lencana DIRI SENDIRI tetap, lalu centang "PENONTON" frame {F(T["penonton2"]-0.1)}.', 'tik'),
 ('bilang', pre(T['jadi']), pre(T['kamu3']), 'KAMERA PENONTON, framing sama dengan pembuka: kelas tenang, siswa sibuk mencatat.', f'Gelembung "Maaf, saya grogi..." muncul lagi frame {F(T["maaf2"]-0.25)}, Arti menggaruk kepala.', 'swish'),
 ('sadar', pre(T['kamu3']), pre(T['sekarang']), 'Dari pojok depan dekat dosen: semua kepala siswa menoleh ke Arti, kaget. Lampu sorot menyala menyorot Arti, cahaya kelas meredup.', f'Tanda seru oranye muncul berurutan di atas kepala siswa mulai frame {F(T["kamu3"]+0.1)}. Kartu kuning "KAMU YANG MEMBERI TAHU" frame {F(T["mengungkapkan"]-0.1)}.', 'whoosh, ding'),
 ('tanya', pre(T['sekarang']), pre(T['tangan']), 'Arti menatap kamera dan bicara langsung ke penonton (mulut mengikuti VO): senyum, menunjuk, lalu tangan di dagu.', f'Kartu gelap "PALING TAKUT KELIHATAN APA?" frame {F(T["apa"]-0.15)}.', 'swish'),
 ('pilihan', pre(T['tangan']), pre(T['tulis']), 'Medium Arti memeragakan tiap pilihan: tangan gemetar, lalu kaget dengan tangan di dada (suara), lalu malu menggaruk kepala dengan pipi merah.', f'Tiga kartu pilihan berikon muncul sesuai ucapan: TANGAN GEMETAR (frame {F(T["tangan"]-0.1)}), SUARA GOYANG ({F(T["suara"]-0.1)}), MUKA MERAH ({F(T["muka"]-0.1)}); yang sedang diucapkan menyala kuning. Garis getar, gelombang suara, dan pipi merah di tubuh Arti. Caption disembunyikan.', 'tik x3'),
 ('akhir', pre(T['tulis']), END, 'Arti menunjuk penonton, lalu kamera tarik mundur ke framing pembuka (frame terakhir sama dengan frame 0, jadi video berputar mulus).', f'Kartu oranye "TULIS DI KOMENTAR" dengan ikon gelembung komentar frame {F(T["tulis"]-0.1)}. Semua kartu memudar di frame {F(VO)}.', 'notif, kilau'),
]
L = ['# Di Balik Mic · EP 03 KELIHATAN GUGUP?: arahan animasi per frame', '',
     f'VO: ElevenLabs Nathan, {d(VO)} detik (naskah versi Firas, penutup pertanyaan pilihan). Video {d(END)} detik, 24 fps, 1080x1920, frame 0 sampai {F(END)-1}. Proyek: `berarti-ig/di-balik-mic/ep03-video/`. Semua waktu menempel ke kata VO (`scripts/words.json`); dokumen ini ditulis ulang otomatis oleh `scripts/arahan.py`.', '',
     '## Rekomendasi visual: dua kamera', '',
     'Gaya tetap sama dengan EP 01 dan EP 02 (kelas 3D kartun, kepala putih bergaris tebal) karena merek serial dibangun lewat gaya yang konsisten. Yang baru di EP 03 adalah satu perangkat visual yang langsung memperlihatkan isi riset:', '',
     '- **KAMERA KEPALAMU**: dunia yang dirasakan Arti. Merah gelap di tepi, fisheye, kamera miring, layar berdenyut mengikuti detak jantung, 30 pasang mata di kegelapan. Label jendela bidik merah "● KAMERA KEPALAMU".',
     '- **KAMERA PENONTON**: dunia yang sebenarnya. Cahaya normal, setinggi mata siswa, siswa santai mencatat. Label hijau "● KAMERA PENONTON".',
     '- Peralihan keduanya adalah momen "di balik mic-nya": lapisan merah retak lalu pecah seperti kaca saat kata "ilusi".',
     '- Kepala kaca untuk "isi kepalamu terlihat dari luar", lalu kacanya membeku buram di "padahal, belum tentu".',
     '- Ending kembali ke framing pembuka untuk loop, dengan tiga kartu pilihan yang diperagakan Arti supaya penonton mudah menjawab di komentar.', '',
     '## Pemeran dan set', '',
     '- **Arti**: rambut gaya Firas, hoodie teal (sama dengan EP 01), berdiri di depan papan dekat podium, memegang kartu.',
     '- **12 siswa** di meja (dua berkerudung), menghadap Arti. **Dosen** beruban berkacamata di samping meja dosen, memegang jurnal saat bukti disebut.',
     '- Papan: grafik batang tanpa tulisan sebagai materi presentasi Arti; berubah jadi gambar kapur ILUSI TRANSPARANSI dan skema riset; kembali ke grafik setelahnya.', '',
     '## Shot per frame', '',
     '| # | Frame | Detik | Shot | Kamera dan akting | Grafis | SFX |', '|---|---|---|---|---|---|---|']
for i, (nama, a, b, kam, gra, sfx) in enumerate(rows, 1):
    L.append(f'| {i} | {F(a)} sampai {F(b)-1} | {d(a)} sampai {d(b)} | {nama} | {kam} | {gra} | {sfx} |')
L += ['', '## Caption, teks, dan suara', '',
      '- Caption kata demi kata, Inter 900 ukuran 88, putih dengan garis hitam; kata kunci kuning (grogi, ilusi, 2003, transparansi, jelas, tenang, baik, penonton, mengungkapkan, gemetar, goyang, merah, komentar). Posisi y 1120 saat hook, 1420 di papan dan jurnal, 1210 di tempat lain, disembunyikan saat kartu pilihan tampil.',
      '- Semua kartu di dalam zona aman (y 230 sampai 1440, 230 px kanan kosong).',
      '- Meteran rasa lawan lihat diberi label "ilustrasi" dan tanpa angka, karena angka paper belum dibaca langsung.',
      '- Musik orisinal (marimba, bas, shaker): tegang di kamera kepalamu, hening sesaat di mic, groove saat riset, pelan saat "maaf" membocorkan, cerah di pertanyaan. Ducking di bawah VO. Semua SFX versi lembut.', '']
(ROOT.parent / 'ep03-animation-direction.md').write_text('\n'.join(L), encoding='utf-8')
print('ditulis', len(rows), 'shot')
