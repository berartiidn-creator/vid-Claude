// =====================================================================================
//  VIDEO: Kapan gugup paling parah  (vertikal 1080x1920, 24 fps)
//  Semua yang perlu diganti untuk video berikutnya ada di BAGIAN ATAS file ini:
//    1. waktu kata (otomatis dari scripts/timing.py)
//    2. tekstur      3. ukuran dan posisi objek      4. keyframe kamera
//    5. jadwal grafis 6. daftar SFX dan musik
//  Mesin animasinya ada di src/mesin.tsx dan tidak perlu disentuh.
// =====================================================================================
import React from 'react';
import {staticFile} from 'remotion';
import {Mesin, type Config} from './mesin';

export type Kata = {w: string; start: number; end: number};
export type Kalimat = {file: string; start: number; trim: number; dur: number; words: Kata[]};

// ---------- 1. WAKTU KATA ----------------------------------------------------------
// AUTO-TIMING:START (ditulis scripts/timing.py, jangan diedit manual)
export const DURASI_DETIK = 20.941;
export const KALIMAT: Kalimat[] = [{"file": "l1.mp3", "start": 0.2, "trim": 0.149, "dur": 2.765, "words": [{"w": "kita", "start": 0.24, "end": 0.377}, {"w": "kira", "start": 0.377, "end": 0.828}, {"w": "gugup", "start": 1.206, "end": 1.447}, {"w": "paling", "start": 1.447, "end": 1.639}, {"w": "parah", "start": 1.639, "end": 1.904}, {"w": "saat", "start": 1.904, "end": 2.12}, {"w": "sedang", "start": 2.12, "end": 2.361}, {"w": "bicara", "start": 2.361, "end": 2.925}]}, {"file": "l2.mp3", "start": 3.365, "trim": 0.156, "dur": 5.308, "words": [{"w": "tapi", "start": 3.405, "end": 3.547}, {"w": "penelitian", "start": 3.547, "end": 4.064}, {"w": "pada", "start": 4.064, "end": 4.232}, {"w": "mahasiswa", "start": 4.232, "end": 4.701}, {"w": "yang", "start": 4.701, "end": 4.833}, {"w": "berpidato", "start": 4.833, "end": 5.242}, {"w": "menemukan", "start": 5.242, "end": 5.867}, {"w": "rasa", "start": 6.307, "end": 6.516}, {"w": "gugup", "start": 6.516, "end": 6.78}, {"w": "justru", "start": 6.78, "end": 7.117}, {"w": "memuncak", "start": 7.117, "end": 7.514}, {"w": "sesaat", "start": 7.514, "end": 7.862}, {"w": "sebelum", "start": 7.862, "end": 8.163}, {"w": "mulai", "start": 8.163, "end": 8.643}]}, {"file": "l3.mp3", "start": 9.074, "trim": 0.146, "dur": 2.903, "words": [{"w": "tubuh", "start": 9.114, "end": 9.314}, {"w": "melepas", "start": 9.314, "end": 9.627}, {"w": "adrenalin", "start": 9.627, "end": 10.326}, {"w": "jantung", "start": 10.724, "end": 11.033}, {"w": "berdetak", "start": 11.033, "end": 11.37}, {"w": "lebih", "start": 11.37, "end": 11.562}, {"w": "cepat", "start": 11.562, "end": 11.971}]}, {"file": "l4.mp3", "start": 12.376, "trim": 0.147, "dur": 3.168, "words": [{"w": "setelah", "start": 12.416, "end": 12.651}, {"w": "mulai", "start": 12.651, "end": 12.832}, {"w": "bicara", "start": 12.832, "end": 13.404}, {"w": "gugupnya", "start": 13.778, "end": 14.19}, {"w": "biasanya", "start": 14.19, "end": 14.623}, {"w": "turun", "start": 14.623, "end": 14.875}, {"w": "pelan-pelan", "start": 14.875, "end": 15.5}]}, {"file": "l5.mp3", "start": 15.944, "trim": 0.16, "dur": 3.498, "words": [{"w": "jadi", "start": 15.984, "end": 16.196}, {"w": "bagian", "start": 16.196, "end": 16.52}, {"w": "terberat", "start": 16.52, "end": 16.845}, {"w": "sudah", "start": 16.845, "end": 17.061}, {"w": "lewat", "start": 17.061, "end": 17.424}, {"w": "begitu", "start": 17.864, "end": 18.143}, {"w": "kalimat", "start": 18.143, "end": 18.479}, {"w": "pertamamu", "start": 18.479, "end": 18.9}, {"w": "keluar", "start": 18.9, "end": 19.405}]}];
// AUTO-TIMING:END

export const PROYEK = 'gugup-memuncak-sebelum-bicara';
export const FPS = 24;
export const W = 1080;
export const H = 1920;

/** waktu mulai kata ke-n (n = 1) bernama `kata` di kalimat `baris` (1..5), dalam detik */
export const w = (baris: number, kata: string, n = 1, ujung: 'start' | 'end' = 'start') => {
  const hits = KALIMAT[baris - 1].words.filter((x) => x.w === kata.toLowerCase());
  if (!hits[n - 1]) throw new Error(`kata "${kata}" tidak ada di kalimat ${baris}`);
  return hits[n - 1][ujung];
};

// ---------- 2. TEKSTUR -------------------------------------------------------------
// Timpa file di public/<proyek>/tex dengan gambar Higgsfield yang namanya sama.
const tex = (f: string) => staticFile(`${PROYEK}/tex/${f}`);
export const TEKSTUR = {
  jantung: tex('jantung_tekstur.jpg'),
  mic: tex('mic_grille.jpg'),
  kayu: tex('kayu_panggung.jpg'),
  nebula: tex('nebula.jpg'),
};

// ---------- 3. UKURAN DAN POSISI OBJEK (meter, lantai panggung y = 0) ---------------
export const OBJEK = {
  jantungUkuran: 0.42, // tinggi jantung; sengaja lebih besar dari aslinya (12 cm) supaya terbaca
  jantungDiam: [0, 1.8, 0.05] as V3, // melayang di atas podium (shot 1 dan 5)
  jantungDiAtasGaris: 0.3, // jarak jantung di atas garis V
  podium: {lebar: 0.62, tinggi: 1.05, dalam: 0.42},
  micKepala: [0, 1.34, 0.24] as V3,
  micJari: 0.036,
  panggung: {lebar: 7, dalam: 6.4, tengahZ: 1.5},
  penonton: {barisZ: [2.9, 3.6], kursiX: [-2.0, -1.4, -0.8, 0.8, 1.4, 2.0]},
  // garis waktu berbentuk V (x = waktu, y = rasa gugup), berdiri di bidang z = garisZ
  garisZ: 0.95,
  garisTitik: [
    [-2.0, 0.55], [-1.55, 0.88], [-1.05, 0.5], [-0.3, 1.45], [0.35, 1.2], [1.0, 0.78], [1.7, 0.52],
  ] as [number, number][],
  jantungTurunSampaiX: 1.0, // shot 4: jantung ikut garis turun sampai x ini
};

// ---------- 4. KAMERA --------------------------------------------------------------
// Pose = titik yang dilihat + jarak + yaw (derajat, 0 = dari arah penonton) + pitch + fov.
// Gerak: {t0, t1, ke, gaya}. gaya: halus (pelan-cepat-pelan), sapu (cepat, garis kecepatan),
// crash (sekitar 10 frame, garis radial). Zoom selalu logaritmik. Di antara gerakan kamera tetap hanyut pelan.
type V3 = [number, number, number];
export type Pose = {lihat: V3; jarak: number; yaw: number; pitch: number; fov: number};
const P0: Pose = {lihat: [0, 1.42, 0.05], jarak: 5.8, yaw: 18, pitch: 10, fov: 28}; // pembuka = penutup (loop)

export const KAMERA_AWAL = P0;
export const KAMERA: {t0: number; t1: number; ke: Partial<Pose> | 'jantung'; gaya: 'halus' | 'sapu' | 'crash' | 'linear'}[] = [];
// diisi di bawah setelah fungsi w() siap (waktu menempel ke kata)

// ---------- 5. JADWAL GRAFIS (detik, menempel ke kata) -----------------------------
export const GRAFIS = {} as Config['grafis'];

// ---------- 6. SFX DAN MUSIK -------------------------------------------------------
// Tanpa "pop" dan "whip". Musik sekitar 13 persen.
const sfx = (f: string) => staticFile(`${PROYEK}/sfx/${f}`);
export const MUSIK = {src: sfx('musik_latar.wav'), volume: 0.13};
export const SFX: {t: number; src: string; vol: number; ket: string}[] = [];

function isiJadwal() {
  if (KAMERA.length) return;
  KAMERA.push(
    // shot 1: masuk sambil berputar, lalu dolly-in ke jantung
    {t0: 0, t1: 1.3, ke: {jarak: 5.0, yaw: 8, pitch: 7}, gaya: 'halus'},
    {t0: 1.3, t1: w(1, 'bicara') + 0.5, ke: {lihat: [0, 1.62, 0.08], jarak: 2.9, yaw: 6, pitch: 4, fov: 32}, gaya: 'halus'},
    // shot 2: sapuan cepat ke awal garis, lalu ikut garis sampai puncak di depan podium
    {t0: w(2, 'mahasiswa'), t1: w(2, 'mahasiswa') + 0.5, ke: {lihat: [-1.62, 0.78, 0.95], jarak: 2.3, yaw: -20, pitch: 24, fov: 34}, gaya: 'sapu'},
    {t0: w(2, 'berpidato'), t1: w(2, 'memuncak'), ke: {lihat: [-0.2, 1.52, 0.5], jarak: 3.4, yaw: 8, pitch: 6}, gaya: 'halus'},
    // shot 3: crash zoom ke jantung (sudah di puncak), lalu mengorbit pelan
    {t0: w(3, 'tubuh') - 0.04, t1: w(3, 'tubuh') + 10 / FPS, ke: 'jantung', gaya: 'crash'},
    {t0: w(3, 'tubuh') + 10 / FPS + 0.05, t1: w(4, 'setelah') - 0.05, ke: {yaw: 44, pitch: 8}, gaya: 'linear'},
    // shot 4: tarik mundur pelan sampai podium, garis, dan jantung terlihat bersama
    {t0: w(4, 'setelah'), t1: w(4, 'gugupnya') - 0.05, ke: {lihat: [0.25, 1.3, 0.8], jarak: 5.2, yaw: 30, pitch: 15, fov: 34}, gaya: 'halus'},
    {t0: w(4, 'gugupnya'), t1: w(5, 'jadi') - 0.05, ke: {lihat: [0.5, 1.15, 0.8], jarak: 4.8, yaw: 27, pitch: 14}, gaya: 'halus'},
    // shot 5: kembali ke komposisi pembuka (dorong pelan), berakhir tepat di pose pembuka
    {t0: w(5, 'jadi'), t1: w(5, 'begitu'), ke: {lihat: [0.3, 1.4, 0.3], jarak: 6.6, yaw: 26, pitch: 11, fov: 28}, gaya: 'halus'},
    {t0: w(5, 'begitu'), t1: DURASI_DETIK, ke: P0, gaya: 'halus'},
  );

  Object.assign(GRAFIS, {
    tanyaMuncul: w(1, 'gugup'), // "?" ditulis pelan di samping jantung
    tanyaHilang: w(2, 'memuncak'), // hilang saat jawaban datang
    braketMic: w(1, 'sedang'), // braket HUD berkedip mengunci mikrofon
    silangMerah: w(2, 'tapi'),
    braketSelesai: w(2, 'mahasiswa'),
    garisMulai: w(2, 'mahasiswa') + 0.5,
    garisPuncak: w(2, 'memuncak'), // garis tergambar sampai puncak tepat di kata ini
    cincinPuncak: w(2, 'memuncak'),
    jantungKePuncak: [w(2, 'sesaat'), w(2, 'sesaat') + 0.6] as [number, number],
    partikel: [w(3, 'adrenalin') + 0.12, w(4, 'setelah')] as [number, number],
    detak: [
      // [detik, denyut per menit]
      [0, 64], [w(3, 'jantung'), 66], [w(3, 'cepat'), 128], [w(4, 'setelah'), 120], [w(4, 'pelan-pelan') + 0.6, 78], [DURASI_DETIK, 64],
    ] as [number, number][],
    cincinDenyut: [w(3, 'jantung'), w(4, 'setelah') + 0.3] as [number, number],
    jantungTurun: [w(4, 'gugupnya'), w(4, 'pelan-pelan') + 0.55] as [number, number],
    panahTurun: w(4, 'turun'),
    garisUkur: w(4, 'pelan-pelan') + 0.35,
    garisHilang: w(5, 'lewat'),
    jantungPulang: [w(5, 'lewat') + 0.4, w(5, 'lewat') + 1.0] as [number, number],
    gelombangSuara: [w(5, 'pertamamu'), w(5, 'keluar'), w(5, 'keluar') + 0.45],
    flash: [w(2, 'tapi'), w(2, 'memuncak'), w(3, 'tubuh') - 0.04, w(5, 'lewat')],
  } satisfies Config['grafis']);

  const g = GRAFIS;
  SFX.push(
    {t: 0, src: sfx('whoosh.wav'), vol: 0.35, ket: 'kamera masuk berputar'},
    {t: g.tanyaMuncul, src: sfx('swish.wav'), vol: 0.3, ket: 'tanda tanya'},
    {t: g.braketMic, src: sfx('swish.wav'), vol: 0.25, ket: 'braket HUD'},
    {t: g.silangMerah, src: sfx('swish.wav'), vol: 0.4, ket: 'silang merah'},
    {t: w(2, 'mahasiswa') - 0.12, src: sfx('whoosh_cepat.wav'), vol: 0.55, ket: 'sapuan kamera'},
    {t: g.garisPuncak, src: sfx('boom.wav'), vol: 0.75, ket: 'jawaban: memuncak'},
    {t: g.jantungKePuncak[0], src: sfx('swish.wav'), vol: 0.35, ket: 'jantung terbang ke puncak'},
    {t: w(3, 'tubuh') - 0.1, src: sfx('whoosh_cepat.wav'), vol: 0.6, ket: 'crash zoom'},
    {t: g.partikel[0], src: sfx('swish.wav'), vol: 0.3, ket: 'partikel adrenalin'},
    {t: w(4, 'setelah') - 0.05, src: sfx('whoosh.wav'), vol: 0.4, ket: 'kamera tarik mundur'},
    {t: g.panahTurun, src: sfx('swish.wav'), vol: 0.28, ket: 'panah turun'},
    {t: g.garisUkur, src: sfx('swish.wav'), vol: 0.25, ket: 'garis ukur'},
    {t: w(5, 'jadi') - 0.05, src: sfx('whoosh.wav'), vol: 0.35, ket: 'kamera dorong kembali'},
    {t: g.garisHilang, src: sfx('boom.wav'), vol: 0.65, ket: 'jawaban: sudah lewat'},
    {t: g.jantungPulang[0], src: sfx('swish.wav'), vol: 0.32, ket: 'jantung pulang ke atas podium'},
    {t: g.gelombangSuara[0], src: sfx('swish.wav'), vol: 0.25, ket: 'gelombang suara'},
  );
}

export const Video: React.FC = () => {
  isiJadwal();
  return (
    <Mesin
      cfg={{
        proyek: PROYEK, fps: FPS, w: W, h: H, durasi: DURASI_DETIK, kalimat: KALIMAT,
        tekstur: TEKSTUR, objek: OBJEK, kameraAwal: KAMERA_AWAL, kamera: KAMERA,
        grafis: GRAFIS, musik: MUSIK, sfx: SFX,
      }}
    />
  );
};
