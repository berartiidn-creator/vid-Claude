// =====================================================================================
//  DI BALIK MIC · EP 02 BLANK (vertikal 1080x1920, 24 fps)
//  Gaya sama dengan EP 01 v7: tokoh kartun datar kepala putih bergaris tebal, cahaya terang.
//  Arahan per frame: berarti-ig/di-balik-mic/ep02-animation-direction.md
//  Semua waktu menempel ke kata VO (scripts/words.json dari faster-whisper).
// =====================================================================================
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import WORDS from '../scripts/words.json';
import ENV from '../scripts/env.json';
import {Tokoh, Ekspresi, Lengan, Rambut, Baju} from './tokoh';
import {Kelas, JurnalProp, KartuProp, PapanKomen, Telepon, StatusPapan} from './kelas';
import {EffectComposer, DepthOfField, Vignette} from '@react-three/postprocessing';

export const FPS = 24, W = 1080, H = 1920;
const VO_DUR = 69.94;
export const DURASI = VO_DUR + 1.2;
const P = 'ep02';

// ---------- waktu kata ----------
type Kata = {w: string; s: number; e: number};
const KATA = WORDS as Kata[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]/g, '');
const w = (kata: string, ke = 1): number => {
  const hits = KATA.filter((x) => norm(x.w) === kata);
  if (!hits[ke - 1]) throw new Error(`kata ${kata} ke-${ke} tidak ada`);
  return hits[ke - 1].s;
};

// ---------- easing ----------
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const outBack = (k: number, s = 1.8) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
type V3 = [number, number, number];
const lv = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

export const T = {
  tiga: w('3'), penguji1: w('penguji'), natap: w('natap'), kalimat1: w('kalimat'), pertamamu: w('pertamamu'), hilang: w('hilang'),
  kamu2: w('kamu', 2), materi: w('materi'), di: w('di'), balik: w('balik'), otakmu: w('otakmu'), tertekan: w('tertekan'),
  tahun: w('tahun'), th2009: w('2009'), yale: w('yale'), riset: w('riset'), menurut: w('menurut'), stres2: w('stres', 2),
  kendali: w('kendali'), bahkan: w('bahkan'), ringan: w('ringan'), bisa: w('bisa'), melemahkan: w('melemahkan'), otak: w('otak'), bagian2: w('bagian', 2),
  menyusun: w('menyusun'), kalimat2: w('kalimat', 2), hafalan: w('hafalanmu'), ada: w('ada'), tapi: w('tapi'), jalan: w('jalan'), mengaksesnya: w('mengaksesnya'), macet: w('macet'),
  yang3: w('yang', 3), keluar: w('keluar'), latih1: w('latih'), otomatis: w('otomatis'), makanya: w('makanya'), latih2: w('latih', 2),
  rumah: w('rumah'), ucapkan: w('ucapkan'), keras: w('keras-keras'), tiga2: w('3', 2), contohnya: w('contohnya'), selamat: w('selamat'),
  saya: w('saya'), hari: w('hari'), tentang2: w('tentang', 2), belajar: w('belajar'), jam: w('jam'), mahasiswa: w('mahasiswa'), aku: w('aku'), seratus: w('100'), duapuluh: w('20'), mulai: w('mulai'),
  sidang3: w('sidang', 3), rapat: w('rapat'), interview: w('interview'), mc: w('mc'), komen: w('komen'), aku2: w('aku', 2), dm: w('dm'),
  biar: w('biar'), kamuAkhir: w('kamu', 5), apa: w('apa'),
  amy: w('amy'), merangkum: w('merangkum'), stres1: w('stres'), adalah: w('adalah'),
};
const pre = (x: number) => x - 0.12;

// ---------- posisi ----------
const SPOT_PODIUM: V3 = [2.0, 0, -3.55];
const MIC: V3 = [2.0, 1.2, -2.74];
const KEPALA_KAMU: V3 = [2.0, 1.47, -3.55];
const PENGUJI: {x: number; z: number; rambut: Rambut; wr: string; baju: Baju; kacamata?: boolean; kumis?: boolean}[] = [
  {x: 0.1, z: -0.5, rambut: 'kerudung', wr: '#7d6a8f', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#8a2f3d', celana: '#2f3b52'}, kacamata: true},
  {x: 1.1, z: -0.5, rambut: 'samping', wr: '#cfcfcf', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#1d2a44', celana: '#2a2f3a'}, kacamata: true, kumis: true},
  {x: 2.1, z: -0.5, rambut: 'cepak', wr: '#1b1b1b', baju: {jenis: 'flanel', warna: '#8a5a2b', garis: '#3b2412', celana: '#3a3a3a'}},
];
const KEPALA_PENGUJI = (i: number): V3 => [PENGUJI[i].x, 1.3, PENGUJI[i].z];
const RUMAH: V3 = [20, 0, 0];
const BAJU_SIDANG: Baju = {jenis: 'jaket', warna: '#ffffff', luar: '#1d2a44', celana: '#2a2f3a'};
const BAJU_RUMAH: Baju = {jenis: 'hoodie', warna: '#f3efe6', luar: '#22a39a', celana: '#34507d'};

// ---------- SHOT ----------
type Shot = {t0: number; t1: number; nama: string; pos: V3; pos2?: V3; lihat: V3 | 'P'; fov: number; fov2?: number; roll?: number};
const PAPAN_CAM: V3 = [-0.6, 2.05, -1.55];
const PAPAN_LIHAT: V3 = [-0.6, 2.08, -4.45];
const POV: V3 = [1.1, 1.62, -3.75];
const LIHAT_PENGUJI: V3 = [1.1, 1.18, -0.5];
const R = (v: V3): V3 => [RUMAH[0] + v[0], RUMAH[1] + v[1], RUMAH[2] + v[2]];
export const SHOTS: Shot[] = [
  {t0: 0, t1: pre(T.natap), nama: 'pov-penguji', pos: POV, pos2: [1.1, 1.6, -3.45], lihat: LIHAT_PENGUJI, fov: 72},
  {t0: pre(T.natap), t1: pre(T.kalimat1), nama: 'penguji-tatap', pos: [1.1, 1.38, -2.55], pos2: [1.1, 1.36, -2.3], lihat: KEPALA_PENGUJI(1), fov: 46},
  {t0: pre(T.kalimat1), t1: T.kamu2 - 0.1, nama: 'kamu-blank', pos: [2.0, 1.55, -1.55], pos2: [2.0, 1.52, -1.85], lihat: 'P', fov: 50},
  {t0: T.kamu2 - 0.1, t1: pre(T.di), nama: 'kamu-materi', pos: [1.15, 1.55, -1.75], pos2: [1.25, 1.55, -1.9], lihat: 'P', fov: 52},
  {t0: pre(T.di), t1: T.balik + 0.44, nama: 'mic-crash', pos: [2.05, 1.28, -2.15], lihat: MIC, fov: 30, fov2: 5},
  {t0: T.balik + 0.44, t1: pre(T.tahun), nama: 'papan-otak', pos: PAPAN_CAM, pos2: [-0.6, 2.05, -1.85], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.tahun), t1: pre(T.amy), nama: 'penguji-jurnal', pos: [1.1, 1.55, -2.55], pos2: [1.1, 1.52, -2.3], lihat: [1.1, 1.3, -0.6], fov: 50},
  {t0: pre(T.amy), t1: pre(T.merangkum), nama: 'jurnal-dekat', pos: [1.12, 1.22, -1.9], pos2: [1.1, 1.2, -1.75], lihat: [1.1, 1.13, -0.87], fov: 46},
  {t0: pre(T.merangkum), t1: pre(T.menurut), nama: 'kamu-tegang', pos: [2.55, 1.6, -1.7], pos2: [2.4, 1.58, -2.05], lihat: 'P', fov: 50, roll: 2},
  {t0: pre(T.menurut), t1: pre(T.kendali), nama: 'papan-stres', pos: [-0.55, 2.08, -1.4], pos2: [-0.6, 2.08, -1.62], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.kendali), t1: pre(T.bisa), nama: 'kamu-gauge', pos: [1.6, 1.62, -1.45], pos2: [1.7, 1.6, -1.7], lihat: 'P', fov: 54},
  {t0: pre(T.bisa), t1: pre(T.bagian2), nama: 'papan-redup', pos: [-0.7, 2.12, -1.55], pos2: [-0.72, 2.12, -1.8], lihat: [-0.72, 2.1, -4.45], fov: 52},
  {t0: pre(T.bagian2), t1: pre(T.hafalan), nama: 'kamu-susun', pos: [1.35, 1.55, -1.65], pos2: [1.4, 1.55, -1.85], lihat: 'P', fov: 52, roll: -3},
  {t0: pre(T.hafalan), t1: pre(T.tapi), nama: 'kamu-hafalan', pos: [2.6, 1.55, -1.75], pos2: [2.5, 1.55, -1.95], lihat: 'P', fov: 52},
  {t0: pre(T.tapi), t1: pre(T.yang3), nama: 'papan-macet', pos: [-0.45, 2.04, -1.45], pos2: [-0.6, 2.06, -1.8], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.yang3), t1: pre(T.adalah), nama: 'papan-otomatis', pos: [-0.45, 2.02, -1.7], pos2: [-0.55, 2.04, -1.85], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.adalah), t1: T.latih1 + 0.3, nama: 'kamu-rakit', pos: [1.35, 1.55, -1.65], pos2: [1.45, 1.55, -1.9], lihat: 'P', fov: 52},
  {t0: T.latih1 + 0.3, t1: pre(T.makanya), nama: 'papan-otomatis2', pos: [-0.55, 2.04, -1.85], pos2: [-0.6, 2.06, -1.95], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.makanya), t1: pre(T.ucapkan), nama: 'rumah-lebar', pos: R([0.55, 1.5, 2.1]), pos2: R([0.42, 1.48, 1.85]), lihat: R([-0.1, 1.28, -0.6]), fov: 52},
  {t0: pre(T.ucapkan), t1: pre(T.contohnya), nama: 'rumah-dekat', pos: R([0.25, 1.55, 2.35]), pos2: R([0.2, 1.55, 2.1]), lihat: 'P', fov: 50},
  {t0: pre(T.contohnya), t1: pre(T.selamat), nama: 'sidang-tadi', pos: [3.4, 2.3, 0.6], pos2: [3.25, 2.25, 0.35], lihat: [2.1, 1.3, -3.4], fov: 52},
  {t0: pre(T.selamat), t1: pre(T.saya), nama: 'kamu-salam', pos: [2.0, 1.62, -1.55], pos2: [2.0, 1.6, -1.75], lihat: [2.0, 1.72, -3.55], fov: 54},
  {t0: pre(T.saya), t1: pre(T.jam), nama: 'penguji-angguk', pos: [1.1, 1.4, -2.5], pos2: [1.1, 1.4, -2.3], lihat: [1.1, 1.22, -0.5], fov: 70},
  {t0: pre(T.jam), t1: pre(T.aku), nama: 'kamu-yakin', pos: [3.4, 2.45, 0.2], pos2: [3.25, 2.4, -0.05], lihat: [1.9, 1.4, -3.5], fov: 46},
  {t0: pre(T.aku), t1: pre(T.komen), nama: 'ebook', pos: [3.4, 2.3, 0.6], pos2: [3.25, 2.25, 0.35], lihat: [2.1, 1.3, -3.4], fov: 52},
  {t0: pre(T.komen), t1: pre(T.aku2), nama: 'komen', pos: [2.65, 2.0, -1.55], pos2: [2.6, 1.98, -1.7], lihat: [2.0, 1.32, -3.55], fov: 50},
  {t0: pre(T.aku2), t1: pre(T.biar), nama: 'telepon', pos: [2.0, 1.55, -1.6], pos2: [2.0, 1.55, -1.75], lihat: 'P', fov: 50},
  {t0: pre(T.biar), t1: pre(T.kamuAkhir), nama: 'akhir-kamu', pos: [1.3, 1.55, -1.6], pos2: [1.45, 1.55, -1.8], lihat: 'P', fov: 52},
  {t0: pre(T.kamuAkhir), t1: DURASI + 1, nama: 'akhir-pov', pos: [1.1, 1.6, -3.45], pos2: POV, lihat: LIHAT_PENGUJI, fov: 72},
];
const shotAt = (t: number) => SHOTS.find((s) => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
const DI_RUMAH = (n: string) => n.startsWith('rumah');

// ---------- akting ----------
const env = ENV as number[];
const vo = (t: number) => env[Math.min(env.length - 1, Math.max(0, Math.round(t * FPS)))] || 0;
const voHalus = (t: number) => { let m = 0; for (let d = -0.2; d <= 0.2001; d += 1 / FPS) m = Math.max(m, vo(t + d)); return m; };
const flap = (t: number, kuat = 1) => Math.max(0, Math.sin(t * 17) * 0.6 + Math.sin(t * 9.3) * 0.4) * kuat;
type Ketuk = {t: number; e: Ekspresi; lk?: Lengan; lr?: Lengan; m?: number};
const ketukAt = (list: Ketuk[], t: number) => {
  let tb = 0;
  const acc: Ketuk = {...list[0], lk: 'turun', lr: 'turun', m: 0};
  for (const k of list) { if (k.t > t) break; tb = k.t; if (k.lk) acc.lk = k.lk; if (k.lr) acc.lr = k.lr; if (k.m !== undefined) acc.m = k.m; acc.e = k.e; }
  const dt = t - tb;
  return {...acc, pantul: 0.11 * Math.exp(-dt * 6) * Math.sin(dt * 22)};
};
const KETUK_K: Ketuk[] = [
  {t: 0, e: 'gugup', lk: 'pegang', lr: 'pegang', m: -0.04},
  {t: T.natap - 0.05, e: 'kaget', lk: 'pegang', lr: 'pegang', m: 0.06},
  {t: T.natap + 0.5, e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.06},
  {t: pre(T.kalimat1), e: 'tanya', lk: 'pegang', lr: 'tenang', m: 0.05},
  {t: T.pertamamu, e: 'gugup', lk: 'pegang', lr: 'tenang', m: -0.04},
  {t: T.hilang - 0.05, e: 'kosong', lk: 'turun', lr: 'turun', m: 0.14},
  {t: T.kamu2 - 0.1, e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.08},
  {t: T.materi - 0.1, e: 'mikir', lk: 'pegang', lr: 'dagu', m: 0.08},
  {t: T.materi + 0.45, e: 'paham', lk: 'pegang', lr: 'tunjukAtas', m: -0.04},
  {t: pre(T.merangkum), e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.06},
  {t: T.stres1 - 0.05, e: 'kaget', lk: 'pegang', lr: 'pegang', m: 0.08},
  {t: pre(T.kendali), e: 'gugup', lk: 'pegang', lr: 'pegang', m: -0.05},
  {t: T.ringan - 0.05, e: 'kaget', lk: 'rentang', lr: 'rentang', m: 0.1},
  {t: pre(T.bagian2), e: 'mikir', lk: 'pegang', lr: 'dagu', m: 0.07},
  {t: T.menyusun, e: 'tanya', lk: 'pegang', lr: 'tenang', m: -0.05},
  {t: T.kalimat2 + 0.3, e: 'kaget', lk: 'rentang', lr: 'rentang', m: 0},
  {t: pre(T.hafalan), e: 'mikir', lk: 'pegang', lr: 'dagu', m: 0.07},
  {t: T.ada - 0.05, e: 'paham', lk: 'pegang', lr: 'tunjukAtas', m: -0.04},
  {t: pre(T.adalah), e: 'yakin', lk: 'pegang', lr: 'tenang', m: 0.04},
  {t: T.latih1 - 0.05, e: 'senyum', lk: 'pegang', lr: 'kepal', m: -0.05},
  {t: pre(T.makanya), e: 'semangat', lk: 'pegang', lr: 'pegang', m: 0.06},
  {t: T.latih2, e: 'yakin', lk: 'pegang', lr: 'pegang', m: -0.04},
  {t: T.rumah, e: 'senyum', lk: 'pegang', lr: 'pegang', m: 0.05},
  {t: T.ucapkan, e: 'yakin', lk: 'pegang', lr: 'tenang', m: 0},
  {t: T.keras, e: 'semangat', lk: 'pegang', lr: 'tunjuk', m: 0.05},
  {t: T.tiga2, e: 'semangat', lk: 'pegang', lr: 'kepal', m: -0.06},
  {t: pre(T.contohnya), e: 'yakin', lk: 'pegang', lr: 'pegang', m: 0},
  {t: T.selamat, e: 'senyum', lk: 'pegang', lr: 'tenang', m: 0.04},
  {t: T.hari, e: 'yakin', lk: 'pegang', lr: 'tunjuk', m: -0.03},
  {t: T.tentang2, e: 'yakin', lk: 'pegang', lr: 'dada', m: 0.04},
  {t: T.belajar, e: 'senyum', lk: 'pegang', lr: 'tenang', m: 0},
  {t: pre(T.komen), e: 'semangat', lk: 'pegang', lr: 'pegang', m: 0.05},
  {t: pre(T.aku2), e: 'senyum', lk: 'turun', lr: 'telepon', m: 0},
  {t: T.dm + 0.5, e: 'semangat', lk: 'turun', lr: 'telepon', m: 0.06},
  {t: pre(T.biar), e: 'yakin', lk: 'pegang', lr: 'tenang', m: 0},
  {t: T.biar + 0.8, e: 'yakin', lk: 'pegang', lr: 'tunjuk', m: -0.04},
  {t: T.kamuAkhir, e: 'senyum', lk: 'pegang', lr: 'tenang', m: 0.05},
];
const BICARA: [number, number][] = [[T.selamat, T.mahasiswa + 0.7], [pre(T.biar), VO_DUR]];
const kamu = (t: number) => {
  const k = ketukAt(KETUK_K, t);
  const s = shotAt(t);
  const rumah = DI_RUMAH(s.nama);
  let mulut = 0;
  if (t >= T.kalimat1 && t < T.hilang) mulut = flap(t, 0.5);
  if (rumah && t >= T.ucapkan && t < T.contohnya - 0.2) mulut = clamp(vo(t) * 1.4);
  for (const [a, b] of BICARA) if (t >= a && t < b) mulut = clamp(vo(t) * 1.3);
  const pegang = rumah ? 'kartu' : s.nama === 'komen' ? 'komen' : s.nama === 'telepon' ? 'telepon' : undefined;
  return {
    pos: (rumah ? R([0, 0, 0.1]) : SPOT_PODIUM) as V3, rotY: 0.04 * Math.sin(t * 0.8), ekspresi: k.e, mulut, lk: k.lk!, lr: k.lr!, miring: (k.m || 0) + 0.025 * Math.sin(t * 1.7) + (mulut > 0.05 ? 0.04 * Math.sin(t * 4.3) : 0), pantul: k.pantul,
    gemetar: t >= T.natap && t < T.materi ? 1 : 0, baju: rumah ? BAJU_RUMAH : BAJU_SIDANG, pegang,
  };
};
const pengujiAt = (i: number, t: number) => {
  const s = shotAt(t);
  // dasar: P1 (kerudung) menulis catatan, P2 tegas, P3 berpikir
  let e: Ekspresi = (['netral', 'sinis', 'mikir'] as Ekspresi[])[i], angguk = i === 0 ? 0.18 : 0, toleh = 0, miring = 0, pantul = 0;
  let lk: Lengan = 'pegang', lr: Lengan = (['pegang', 'pegang', 'dagu'] as Lengan[])[i];
  const lihat = (tb: number) => { const k = prog(t, tb, tb + 0.25); angguk *= 1 - k; return k; };
  if (t < T.natap + 0.3) { const k = lihat(T.tiga + i * 0.16); if (k > 0 && k < 1) pantul = 0.4 * Math.sin(k * Math.PI); if (i === 2 && k > 0.5) lr = 'pegang'; }
  if (t >= T.natap && t < T.hilang) { e = i === 1 ? 'sinis' : i === 0 ? 'netral' : 'mikir'; angguk = i === 1 ? -0.06 : 0; miring = i === 1 ? -0.06 : 0; }
  if (t >= T.hilang && t < T.kamu2) { e = (['tanya', 'sinis', 'mikir'] as Ekspresi[])[i]; miring = i === 0 ? 0.14 : i === 2 ? -0.1 : 0; lr = i === 2 ? 'dagu' : lr; }
  const jurnal = i === 1 && (s.nama === 'penguji-jurnal' || s.nama === 'jurnal-dekat');
  if (jurnal) { e = 'yakin'; lk = 'pegang'; lr = 'pegang'; }
  if (t >= T.selamat && t < pre(T.aku)) {
    e = t < T.hari ? (i === 1 ? 'yakin' : 'senyum') : 'senyum';
    angguk = 0.07 + 0.07 * Math.sin(t * 5 + i * 1.7); toleh = 0.08 * Math.sin(t * 0.9 + i);
    if (i === 0) lr = t > T.tentang2 ? 'pegang' : 'tenang';
    if (i === 2) lr = t > T.belajar ? 'tunjuk' : 'pegang';
  }
  if (t >= pre(T.biar)) { e = 'senyum'; angguk = t >= T.kamuAkhir ? 0.06 + 0.06 * Math.sin(t * 5 + i) : 0; lr = i === 2 ? 'tenang' : lr; }
  return {e, angguk, lk, lr, miring, jurnal, toleh, pantul};
};
const kedip = (t: number, seed: number) => ((t + seed * 0.83) % 3.4) < 0.13;

// ---------- detak jantung (blank) ----------
const DETAK: {t: number; v: number}[] = (() => {
  const out: {t: number; v: number}[] = [];
  let t = T.natap - 0.2;
  while (t < T.kamu2 + 0.6) {
    const bpm = t < T.hilang ? lerp(100, 135, prog(t, T.natap, T.hilang)) : lerp(135, 90, prog(t, T.hilang, T.kamu2 + 0.6));
    out.push({t, v: t < T.hilang ? lerp(0.35, 0.7, prog(t, T.natap, T.hilang)) : lerp(0.7, 0.3, prog(t, T.hilang, T.kamu2 + 0.6))});
    t += 60 / bpm;
  }
  return out;
})();
const denyut = (t: number) => { let d = 0; for (const b of DETAK) { const x = t - b.t; if (x >= 0 && x < 0.35) d = Math.max(d, b.v * (Math.exp(-x * 14) + 0.5 * Math.exp(-Math.pow((x - 0.19) * 18, 2)))); } return d; };
const GUNCANG: {t: number; a: number}[] = [{t: T.hilang, a: 12}, {t: T.macet, a: 8}, {t: T.kalimat2 + 0.3, a: 7}];
const guncang = (t: number) => { let x = 0, y = 0; for (const g of GUNCANG) { const d = t - g.t; if (d >= 0 && d < 0.4) { const k = g.a * Math.exp(-d * 9); x += k * Math.sin(d * 83); y += k * Math.cos(d * 71); } } return {x, y}; };

// ---------- papan kapur EP 02 ----------
const PW = 1536, PH = 768;
const gambarPapanEP02 = (t: number) => (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#28402f'; g.fillRect(0, 0, PW, PH);
  let sd = 99; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  g.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 70; i++) { g.beginPath(); g.ellipse(r() * PW, r() * PH, 40 + r() * 160, 10 + r() * 40, r() * 3, 0, Math.PI * 2); g.fill(); }
  const kapur = (lw: number, a = 0.92, warna = '240,240,232') => { g.strokeStyle = `rgba(${warna},${a})`; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; };
  const teks = (s: string, x: number, y: number, size: number, a: number, warna = '240,240,232', align: CanvasTextAlign = 'center') => {
    g.font = `800 ${size}px Inter, DejaVu Sans, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = `rgba(${warna},${a})`; g.fillText(s, x, y);
  };
  // garis kapur dengan getar halus yang tetap (tidak berkedip antar frame)
  const garis = (pts: [number, number][], k: number) => {
    if (k <= 0 || pts.length < 2) return;
    const n = Math.max(1, Math.floor((pts.length - 1) * clamp(k)));
    g.beginPath();
    for (let i = 0; i <= n; i++) { const [x, y] = pts[i]; const j = Math.sin(i * 12.9898) * 1.2; i ? g.lineTo(x + j, y - j) : g.moveTo(x, y); }
    if (k < 1 && n < pts.length - 1) { const f = (pts.length - 1) * k - n; const [x0, y0] = pts[n], [x1, y1] = pts[n + 1]; g.lineTo(lerp(x0, x1, f), lerp(y0, y1, f)); }
    g.stroke();
  };
  const busur = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 80): [number, number][] =>
    Array.from({length: n + 1}, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });

  const modeOtak = t >= T.di - 0.2 && t < pre(T.hafalan);
  const modeJalan = t >= pre(T.hafalan) && t < T.makanya;
  if (modeOtak) {
    const cx = 768, cy = 410;
    // otak tampak samping, depan di kiri
    const luar: [number, number][] = [];
    for (let i = 0; i <= 160; i++) {
      const a = Math.PI - (i / 160) * Math.PI * 2;
      const atas = Math.sin(a) > -0.2;
      const rr = 1 + (atas ? 0.045 * Math.sin(a * 9) : 0);
      luar.push([cx + 215 * Math.cos(a) * rr, cy - 150 * Math.sin(a) * rr * (atas ? 1 : 0.75)]);
    }
    const gb = prog(t, T.balik + 0.45, T.otakmu + 0.6);
    // bagian depan menyala, lalu meredup
    const nyala = prog(t, T.menurut, T.menurut + 0.5) * (1 - 0.82 * prog(t, T.melemahkan, T.otak));
    if (nyala > 0) {
      g.save(); g.beginPath(); luar.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip();
      const grd = g.createRadialGradient(cx - 190, cy - 40, 10, cx - 190, cy - 40, 190);
      grd.addColorStop(0, `rgba(255,211,77,${0.85 * nyala})`); grd.addColorStop(1, 'rgba(255,211,77,0)');
      g.fillStyle = grd; g.fillRect(cx - 380, cy - 240, 320, 480); g.restore();
    }
    const abu = prog(t, T.melemahkan, T.otak);
    if (abu > 0) { g.save(); g.beginPath(); luar.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); g.fillStyle = `rgba(20,30,24,${0.45 * abu})`; g.fillRect(cx - 230, cy - 180, 150, 360); g.restore(); }
    kapur(9); garis(luar, gb);
    // lekuk dalam otak
    kapur(6, 0.6);
    garis(busur(cx - 40, cy - 30, 90, 60, Math.PI * 1.1, Math.PI * 1.9), prog(gb, 0.4, 1));
    garis(busur(cx + 80, cy + 30, 70, 50, Math.PI * 0.9, Math.PI * 1.8), prog(gb, 0.5, 1));
    garis(busur(cx - 120, cy + 60, 60, 40, Math.PI * 1.2, Math.PI * 2.0), prog(gb, 0.6, 1));
    // batang otak
    kapur(9); garis([[cx + 90, cy + 120], [cx + 110, cy + 215]], prog(gb, 0.8, 1)); garis([[cx + 150, cy + 112], [cx + 160, cy + 215]], prog(gb, 0.8, 1));
    // label bagian depan
    if (t >= T.menurut) {
      const a = prog(t, T.menurut + 0.1, T.menurut + 0.5);
      teks('OTAK BAGIAN DEPAN', 650, 120, 32, a, '255,211,77');
      kapur(7, a, '255,211,77'); garis([[cx - 150, 145], [cx - 175, cy - 95]], a);
      garis([[cx - 197, cy - 113], [cx - 175, cy - 93], [cx - 163, cy - 121]], prog(a, 0.7, 1));
    }
    // petir stres
    const ps = prog(t, T.stres2, T.kendali + 0.2);
    if (ps > 0 && t < pre(T.bisa)) {
      for (const [ox, oy, d] of [[985, 235, 0], [1005, 385, 0.25], [975, 540, 0.5]] as [number, number, number][]) {
        const k = prog(ps, d, d + 0.5);
        const zig: [number, number][] = [[ox, oy], [ox - 50, oy + 40], [ox - 20, oy + 55], [ox - 85, oy + 100]];
        kapur(10, 0.95, '255,120,90'); garis(zig, k);
      }
      teks('STRES', 905, 190, 36, prog(ps, 0, 0.3), '255,120,90');
    }
    if (t >= T.melemahkan) {
      const a = prog(t, T.melemahkan, T.melemahkan + 0.4);
      teks('MELEMAH', 735, 190, 36, a, '255,120,90');
      kapur(8, a, '255,120,90'); garis([[860, 160], [860, 215]], a); garis([[842, 197], [860, 217], [878, 197]], prog(a, 0.6, 1));
    }
  } else if (modeJalan) {
    // HAFALAN --- jalan --- KALIMAT
    const kb = prog(t, pre(T.hafalan) + 0.1, T.hafalan + 0.7);
    kapur(8); garis([[505, 290], [660, 290], [660, 480], [505, 480], [505, 290]], kb);
    kapur(5, 0.7); for (let i = 0; i < 4; i++) garis([[525, 330 + i * 38], [635 - (i % 2) * 30, 330 + i * 38]], prog(kb, 0.5 + i * 0.1, 0.8 + i * 0.1));
    teks('HAFALAN', 570, 250, 38, kb);
    if (t >= T.ada) {
      const a = prog(t, T.ada, T.ada + 0.35);
      kapur(11, a, '120,230,140'); garis([[540, 525], [570, 555], [625, 500]], a);
      teks('MASIH ADA', 580, 600, 32, a, '120,230,140');
    }
    // gelembung kalimat
    const kg = prog(t, T.tapi, T.jalan + 0.3);
    kapur(8); garis(busur(975, 385, 72, 58, 0, Math.PI * 2, 60), kg);
    garis([[935, 430], [910, 475], [955, 440]], prog(kg, 0.8, 1));
    teks('KALIMAT', 975, 300, 30, kg);
    // jalan utama
    const kj = prog(t, T.jalan, T.mengaksesnya);
    kapur(7); garis([[665, 365], [900, 365]], kj); garis([[665, 405], [900, 405]], kj);
    g.setLineDash([18, 16]); kapur(4, 0.6); garis([[670, 385], [895, 385]], kj); g.setLineDash([]);
    if (t >= T.macet) {
      const a = prog(t, T.macet, T.macet + 0.25);
      kapur(13, a, '255,110,100'); garis([[760, 330], [840, 440]], a); garis([[840, 330], [760, 440]], prog(a, 0.5, 1));
      teks('MACET', 800, 480, 36, a, '255,110,100');
    }
    // jalan pintas terlatih (kuning)
    const kp = prog(t, T.yang3, T.keluar + 0.3);
    if (kp > 0) {
      g.shadowColor = 'rgba(255,210,60,0.9)'; g.shadowBlur = 24;
      kapur(14, 1, '255,211,77'); const jalur = busur(820, 300, 152, 170, Math.PI * 1.02, Math.PI * 1.98, 90); garis(jalur, kp);
      g.shadowBlur = 0;
      if (t >= T.latih1) teks('TERLATIH', 820, 100, 40, prog(t, T.latih1, T.latih1 + 0.3), '255,211,77');
      if (t >= T.otomatis) {
        for (let i = 0; i < 5; i++) { const u = ((t - T.otomatis) * 0.6 + i / 5) % 1; const [x, y] = jalur[Math.floor(u * (jalur.length - 1))]; g.fillStyle = 'rgba(255,240,180,0.95)'; g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2); g.fill(); }
        g.shadowColor = 'rgba(255,210,60,0.9)'; g.shadowBlur = 30; kapur(10, 1, '255,211,77'); garis(busur(975, 385, 72, 58, 0, Math.PI * 2, 60), 1); g.shadowBlur = 0;
        teks('OTOMATIS', 975, 385, 24, prog(t, T.otomatis, T.otomatis + 0.3), '255,211,77');
      }
    }
  } else {
    // slide sidang yang diproyeksikan
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(420, 70, 696, 620);
    g.fillStyle = '#fbfaf5'; g.fillRect(440, 90, 656, 580);
    g.fillStyle = '#0F3822'; g.fillRect(440, 90, 656, 96);
    teks('SIDANG SKRIPSI', 768, 138, 40, 1, '255,255,255');
    g.fillStyle = '#171A18'; g.font = '900 48px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('Jam Tidur dan', 768, 270); g.fillText('Fokus Belajar', 768, 330); g.fillText('Mahasiswa', 768, 390);
    g.fillStyle = '#F55000'; g.fillRect(668, 440, 200, 10);
    g.fillStyle = '#b9b2a4'; for (let i = 0; i < 3; i++) g.fillRect(530, 500 + i * 44, 476 - i * 90, 14);
  }
};
const PAPAN_KOSONG: StatusPapan = {sumbu: 0, naik: 0, turun: 0, lingkar: 0, panah: 0, labelPresentasi: 0, coret: 0, kuning: 0, nomor: -1, centang: 0};

// ---------- kamera ----------
const kameraAt = (t: number) => {
  const s = shotAt(t);
  const k = ease(prog(t, s.t0, s.t1));
  const pos = s.pos2 ? lv(s.pos, s.pos2, k) : s.pos;
  const kp = kamu(t);
  const lihat: V3 = s.lihat === 'P' ? [kp.pos[0], 1.42, kp.pos[2]] : s.lihat;
  let fov = s.fov;
  if (s.fov2) { const kc = prog(t, T.balik - 0.02, T.balik + 0.4); fov = Math.exp(lerp(Math.log(s.fov), Math.log(s.fov2), kc * kc * kc)); }
  const dr = 0.01;
  const p2: V3 = [pos[0] + dr * Math.sin(t * 0.9), pos[1] + dr * Math.sin(t * 1.3 + 1), pos[2] + dr * Math.cos(t * 0.7)];
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 80);
  cam.position.set(...p2); cam.lookAt(...lihat);
  const roll = (s.roll || 0) + (s.nama === 'kamu-blank' ? 5 * prog(t, T.hilang, T.hilang + 0.6) : 0);
  if (roll) cam.rotateZ((roll * Math.PI) / 180);
  cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  cam.userData.fokus = lihat;
  return cam;
};
const KameraRig: React.FC<{t: number}> = ({t}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c = kameraAt(t);
  camera.position.copy(c.position); camera.quaternion.copy(c.quaternion); camera.fov = c.fov; camera.aspect = c.aspect; camera.near = c.near; camera.far = c.far;
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  return null;
};
const Fokus: React.FC<{t: number}> = ({t}) => {
  const c = kameraAt(t);
  const f = c.userData.fokus as V3;
  const s = shotAt(t);
  const kuat = s.nama.startsWith('papan') || s.nama === 'mic-crash' ? 0.6 : 1.4;
  return (
    <EffectComposer multisampling={4}>
      <DepthOfField target={new THREE.Vector3(...f)} focalLength={0.04} bokehScale={kuat} height={960} />
      <Vignette offset={0.35} darkness={0.22} />
    </EffectComposer>
  );
};

// ---------- kamar di rumah (malam H-1) ----------
const langitMalam = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  const lg = g.createLinearGradient(0, 0, 0, 384); lg.addColorStop(0, '#0f1f45'); lg.addColorStop(1, '#2d4a7a'); g.fillStyle = lg; g.fillRect(0, 0, 512, 384);
  let a = 3; const r = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = 0.4 + r() * 0.6; g.fillRect(r() * 512, r() * 220, 2, 2); }
  g.globalAlpha = 1; g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(400, 80, 34, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 9; i++) { const w0 = 40 + r() * 50, h0 = 80 + r() * 120, x = i * 58; g.fillStyle = '#16233f'; g.fillRect(x, 384 - h0, w0, h0); g.fillStyle = '#ffd877'; for (let y = 384 - h0 + 12; y < 370; y += 22) for (let xx = x + 8; xx < x + w0 - 8; xx += 16) if (r() > 0.45) g.fillRect(xx, y, 6, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const posterH1 = () => {
  const c = document.createElement('canvas'); c.width = 300; c.height = 420;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 300, 420); g.fillStyle = '#c8372d'; g.fillRect(0, 0, 300, 90);
  g.fillStyle = '#fff'; g.font = '900 44px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SIDANG', 150, 48);
  g.fillStyle = '#1b1b1b'; g.font = '900 150px Inter, sans-serif'; g.fillText('H-1', 150, 230);
  g.strokeStyle = '#c8372d'; g.lineWidth = 10; g.beginPath(); g.ellipse(150, 232, 128, 92, 0, 0, Math.PI * 2); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Balok: React.FC<{p: V3; s: V3; c: string; r?: V3}> = ({p, s, c, r}) => (
  <mesh position={p} scale={s} rotation={r} castShadow receiveShadow><boxGeometry /><meshStandardMaterial color={c} /></mesh>
);
const Rumah: React.FC<{kayu: THREE.Texture}> = ({kayu}) => {
  const langit = useMemo(() => langitMalam(), []);
  const poster = useMemo(() => posterH1(), []);
  const lantai = useMemo(() => { const k = kayu.clone(); k.wrapS = k.wrapT = THREE.RepeatWrapping; k.repeat.set(3, 3); k.colorSpace = THREE.SRGBColorSpace; k.needsUpdate = true; return k; }, [kayu]);
  return (
    <group position={RUMAH}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[6, 6]} /><meshStandardMaterial map={lantai} color="#e8c49a" /></mesh>
      <Balok p={[0, 1.6, -1.9]} s={[6, 3.2, 0.1]} c="#f0d6ae" />
      <Balok p={[-2.6, 1.6, 0]} s={[0.1, 3.2, 6]} c="#e7c597" />
      <Balok p={[2.6, 1.6, 0]} s={[0.1, 3.2, 6]} c="#e7c597" />
      <Balok p={[0, 3.2, 0]} s={[6, 0.1, 6]} c="#f6ecdc" />
      {/* jendela malam */}
      <mesh position={[-0.9, 1.85, -1.84]}><planeGeometry args={[1.3, 1.0]} /><meshBasicMaterial map={langit} toneMapped={false} /></mesh>
      <Balok p={[-0.9, 2.37, -1.82]} s={[1.42, 0.07, 0.06]} c="#ffffff" />
      <Balok p={[-0.9, 1.33, -1.8]} s={[1.42, 0.08, 0.12]} c="#ffffff" />
      <Balok p={[-1.58, 1.85, -1.82]} s={[0.07, 1.1, 0.06]} c="#ffffff" />
      <Balok p={[-0.22, 1.85, -1.82]} s={[0.07, 1.1, 0.06]} c="#ffffff" />
      <Balok p={[-0.9, 1.85, -1.82]} s={[0.05, 1.0, 0.05]} c="#ffffff" />
      {/* poster SIDANG H-1 */}
      <mesh position={[0.3, 2.0, -1.84]}><planeGeometry args={[0.5, 0.7]} /><meshStandardMaterial map={poster} /></mesh>
      {/* kasur */}
      <Balok p={[-1.7, 0.22, -0.6]} s={[1.5, 0.44, 2.0]} c="#6b4a30" />
      <Balok p={[-1.7, 0.5, -0.6]} s={[1.42, 0.14, 1.92]} c="#4b7bd1" />
      <Balok p={[-1.7, 0.62, -1.35]} s={[1.0, 0.14, 0.4]} c="#fbf7ef" />
      {/* meja belajar, laptop, lampu */}
      <Balok p={[1.7, 0.75, -1.4]} s={[1.3, 0.06, 0.7]} c="#c98a3c" />
      {[[1.1, -1.7], [2.3, -1.7], [1.1, -1.1], [2.3, -1.1]].map(([x, z]) => <Balok key={`${x}${z}`} p={[x, 0.37, z]} s={[0.05, 0.74, 0.05]} c="#5a3d26" />)}
      <Balok p={[1.6, 0.79, -1.35]} s={[0.5, 0.02, 0.34]} c="#2a2a2a" />
      <Balok p={[1.6, 0.96, -1.52]} s={[0.5, 0.32, 0.02]} c="#2a2a2a" r={[-0.15, 0, 0]} />
      <mesh position={[1.6, 0.96, -1.505]} rotation={[-0.15, 0, 0]}><planeGeometry args={[0.46, 0.28]} /><meshBasicMaterial color="#8fe3ff" toneMapped={false} /></mesh>
      <Balok p={[2.15, 0.95, -1.55]} s={[0.04, 0.4, 0.04]} c="#333" />
      <mesh position={[2.1, 1.15, -1.45]} rotation={[0.6, 0, 0]}><coneGeometry args={[0.12, 0.16, 20, 1, true]} /><meshStandardMaterial color="#f2b91d" side={THREE.DoubleSide} /></mesh>
      <pointLight position={[2.0, 1.2, -1.2]} intensity={2.5} distance={4} color="#ffd59a" />
      <Balok p={[1.7, 1.75, -1.85]} s={[1.2, 0.04, 0.25]} c="#c98a3c" />
      {['#c8372d', '#2e5e9e', '#3c9d5d', '#f2b91d', '#7a5cc0'].map((c, i) => <Balok key={c} p={[1.25 + i * 0.12, 1.88, -1.82]} s={[0.08, 0.24 - (i % 2) * 0.04, 0.18]} c={c} />)}
      {/* karpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0.3]}><circleGeometry args={[1.0, 40]} /><meshStandardMaterial color="#e57a5a" /></mesh>
      <pointLight position={[0, 2.6, 1.0]} intensity={1.6} distance={6} color="#fff2dd" />
    </group>
  );
};

// ---------- spanduk sidang ----------
const spanduk = () => {
  const c = document.createElement('canvas'); c.width = 1300; c.height = 210;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0F3822'; g.fillRect(0, 0, 1300, 210);
  g.fillStyle = '#ffd34d'; g.fillRect(0, 0, 1300, 14); g.fillRect(0, 196, 1300, 14);
  g.fillStyle = '#fff'; g.font = '900 96px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SIDANG SKRIPSI', 650, 100);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Bunga: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.08, 0]} castShadow><cylinderGeometry args={[0.05, 0.04, 0.16, 16]} /><meshStandardMaterial color="#fbf7ef" /></mesh>
    {[[0, 0.26, 0, '#e57a5a'], [0.06, 0.22, 0.03, '#ffd34d'], [-0.06, 0.23, -0.02, '#ffffff'], [0.02, 0.21, -0.06, '#e57aa0']].map(([x, y, z, c], i) => (
      <mesh key={i} position={[x as number, y as number, z as number]}><sphereGeometry args={[0.045, 12, 10]} /><meshStandardMaterial color={c as string} /></mesh>
    ))}
    <mesh position={[0, 0.17, 0]}><cylinderGeometry args={[0.006, 0.006, 0.12, 6]} /><meshStandardMaterial color="#3c7f37" /></mesh>
  </group>
);

// ---------- dunia 3D ----------
export const Dunia: React.FC<{t: number}> = ({t}) => {
  const kayu = useLoader(THREE.TextureLoader, staticFile(`${P}/tex/kayu_panggung.jpg`));
  const s = shotAt(t);
  const kp = kamu(t);
  const papanKhusus = useMemo(() => gambarPapanEP02(t), [t]);
  const pov = s.nama === 'pov-penguji' || s.nama === 'akhir-pov';
  const texSpanduk = useMemo(() => spanduk(), []);
  const pegang = kp.pegang === 'kartu' ? <group position={[0, 0.08, 0.02]}><KartuProp nyala={0.6 + 0.4 * prog(t, T.ucapkan, T.ucapkan + 0.4)} /></group>
    : kp.pegang === 'komen' ? <group position={[0, 0.1, 0.08]}><PapanKomen /></group> : kp.pegang === 'telepon' ? <group position={[0.22, 0.2, -0.05]}><Telepon nyala={t >= T.dm ? 1 : 0} /></group> : null;
  return (
    <>
      <color attach="background" args={['#cfe9ff']} />
      <KameraRig t={t} />
      <hemisphereLight args={['#eaf5ff', '#b08a60', 1.05]} />
      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 5, 6]} intensity={0.9} color="#fff6e8" />
      <directionalLight position={[-7, 6.2, 2.0]} intensity={5.2} color="#fff1d6" castShadow
        shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0003} shadow-radius={1.2} />
      <directionalLight position={[2, 4.5, -8]} intensity={1.5} color="#dfeeff" />
      <pointLight position={[1.5, 3.6, -1]} intensity={5} distance={9} color="#ffe2b0" />
      <Kelas papan={PAPAN_KOSONG} tahun={2026} stempel={0} tumpukan={0} kartu={0} t={t} kayu={kayu} papanKhusus={papanKhusus} mejaSiswa={false} />
      {/* spanduk SIDANG SKRIPSI di atas papan */}
      {!s.nama.startsWith('papan') && s.nama !== 'sidang-tadi' && <mesh position={[-0.6, 3.5, -4.43]}><planeGeometry args={[2.8, 0.45]} /><meshStandardMaterial map={texSpanduk} /></mesh>}
      <Bunga p={[0.62, 0.765, -1.15]} /><Bunga p={[1.62, 0.765, -1.15]} />
      {/* laptop penguji kanan */}
      <mesh position={[2.45, 0.78, -1.05]}><boxGeometry args={[0.32, 0.015, 0.22]} /><meshStandardMaterial color="#9aa0a6" /></mesh>
      <mesh position={[2.45, 0.88, -1.17]} rotation={[0.35, 0, 0]}><boxGeometry args={[0.32, 0.2, 0.012]} /><meshStandardMaterial color="#9aa0a6" /></mesh>
      {/* meja penguji: taplak hijau, papan nama, kertas, botol air */}
      <group>
        <mesh position={[1.1, 0.74, -1.05]} castShadow receiveShadow><boxGeometry args={[3.4, 0.05, 0.62]} /><meshStandardMaterial color="#c98a3c" /></mesh>
        <mesh position={[1.1, 0.42, -1.34]} castShadow receiveShadow><boxGeometry args={[3.4, 0.64, 0.04]} /><meshStandardMaterial color="#0F3822" /></mesh>
        {[-0.5, 2.7].map((x) => <mesh key={x} position={[x, 0.37, -1.05]}><boxGeometry args={[0.05, 0.74, 0.55]} /><meshStandardMaterial color="#5a3d26" /></mesh>)}
        {PENGUJI.map((p, i) => (
          <group key={i}>
            <mesh position={[p.x, 0.83, -1.3]} rotation={[-0.5, 0, 0]}><boxGeometry args={[0.36, 0.12, 0.01]} /><meshStandardMaterial color="#fbf7ef" /></mesh>
            <mesh position={[p.x + 0.16, 0.775, -1.02]} rotation={[0, 0.25, 0]}><boxGeometry args={[0.26, 0.01, 0.34]} /><meshStandardMaterial color="#fdfbf6" /></mesh>
            {/* buku skripsi bersampul hijau */}
            <mesh position={[p.x - 0.05, 0.79, -1.12]} rotation={[0, -0.12, 0]} castShadow><boxGeometry args={[0.24, 0.035, 0.32]} /><meshStandardMaterial color="#0F5132" /></mesh>
            <mesh position={[p.x - 0.05, 0.809, -1.12]} rotation={[0, -0.12, 0]}><boxGeometry args={[0.16, 0.002, 0.03]} /><meshStandardMaterial color="#e3c15a" /></mesh>
            <mesh position={[p.x + 0.3, 0.79, -0.98]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.008, 0.008, 0.15, 8]} /><meshStandardMaterial color="#2e5e9e" /></mesh>
            <mesh position={[p.x - 0.22, 0.86, -0.95]}><cylinderGeometry args={[0.03, 0.03, 0.2, 12]} /><meshStandardMaterial color="#8fd0ff" transparent opacity={0.8} /></mesh>
            {/* kursi */}
            <mesh position={[p.x, 0.44, p.z - 0.05]}><boxGeometry args={[0.5, 0.04, 0.45]} /><meshStandardMaterial color="#2f3b52" /></mesh>
            <mesh position={[p.x, 0.75, p.z + 0.2]}><boxGeometry args={[0.5, 0.6, 0.05]} /><meshStandardMaterial color="#2f3b52" /></mesh>
          </group>
        ))}
      </group>
      {PENGUJI.map((p, i) => {
        const st = pengujiAt(i, t);
        return (
          <Tokoh key={i} pos={[p.x, 0, p.z]} rotY={Math.PI} baju={p.baju} warnaRambut={p.wr} rambut={p.rambut} kacamata={p.kacamata} kumis={p.kumis}
            kedip={kedip(t, i + 2)} pose="duduk" ekspresi={st.e} lenganKiri={st.lk} lenganKanan={st.lr} miring={st.miring} angguk={st.angguk} tolehY={st.toleh} pantul={st.pantul} fase={t + i}>
            {st.jurnal ? <group position={[0, 0.22, -0.05]}><JurnalProp stempel={0} isi={{kepala: 'NATURE REVIEWS NEUROSCIENCE', tahun: '2009', penulis: 'Amy Arnsten · Yale'}} /></group> : null}
          </Tokoh>
        );
      })}
      <Rumah kayu={kayu} />
      {!pov && (
        <Tokoh pos={kp.pos} rotY={kp.rotY} baju={kp.baju} warnaRambut="#141414" rambut="firas" kedip={kedip(t, 1)} pose="berdiri" fase={t * 3} ekspresi={kp.ekspresi}
          mulut={kp.mulut} lenganKiri={kp.lk} lenganKanan={kp.lr} gemetar={kp.gemetar} miring={kp.miring} pantul={kp.pantul}>{pegang}</Tokoh>
      )}
      <Fokus t={t} />
    </>
  );
};

// ---------- overlay 2D ----------
const proyek = (cam: THREE.Camera, v: V3) => { const p = new THREE.Vector3(...v).project(cam); return {x: ((p.x + 1) / 2) * W, y: ((1 - p.y) / 2) * H}; };
const KUNING = '#ffd34d', OREN = '#F55000', GELAP = '#171A18', ES = '#8fe3ff';
const SOROT = new Set(['hilang', 'materi', 'tertekan', 'ringan', 'melemahkan', 'macet', 'otomatis', 'pertama', 'rumah', '100', '20']);
const LENCANA: {t0: number; t1: number; teks: string}[] = [
  {t0: 0.05, t1: pre(T.natap), teks: 'SIDANG SKRIPSI'},
  {t0: pre(T.makanya) + 0.1, t1: pre(T.contohnya), teks: 'DI RUMAH · H-1'},
  {t0: pre(T.contohnya) + 0.1, t1: pre(T.selamat), teks: 'SIDANG TADI'},
];
const SEMBUNYI_CAPTION = (t: number) => (t >= pre(T.selamat) && t < pre(T.aku)) || (t >= pre(T.aku) && t < pre(T.komen)) || shotAt(t).nama === 'komen';

const Overlay: React.FC<{t: number}> = ({t}) => {
  const cam = kameraAt(t);
  const el: React.ReactNode[] = [];
  const s = shotAt(t);
  // caption kata demi kata
  const kata = KATA.find((k, i) => t >= k.s - 0.05 && t < (KATA[i + 1]?.s ?? k.e + 0.6) - 0.05 && t < k.e + 0.7);
  if (kata && t < VO_DUR + 0.1 && !SEMBUNYI_CAPTION(t)) {
    const n = norm(kata.w);
    const tampil = n === 'pertama' && t > T.komen ? 'PERTAMA' : kata.w;
    const kk = outBack(prog(t, kata.s - 0.05, kata.s + 0.08), 2.2);
    const warna = SOROT.has(n) || tampil === 'PERTAMA' ? KUNING : '#ffffff';
    const capY = t < pre(T.kamu2) ? 1120 : s.nama.startsWith('papan') || s.nama.includes('jurnal') ? 1420 : s.nama === 'rumah-lebar' ? 1060 : 1210;
    el.push(
      <text key="cap" x={W / 2} y={capY} textAnchor="middle" fontFamily="Inter, DejaVu Sans, sans-serif" fontWeight={900} fontSize={88}
        fill={warna} stroke="#111" strokeWidth={11} paintOrder="stroke" strokeLinejoin="round"
        transform={`translate(${W / 2} ${capY - 30}) scale(${0.82 + 0.18 * kk}) translate(${-W / 2} ${30 - capY})`} style={{filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))'}}>{tampil}</text>,
    );
  }
  // kartu hook di frame pertama
  if (t < pre(T.kamu2)) {
    const keluar = prog(t, pre(T.kamu2) - 0.25, pre(T.kamu2));
    el.push(
      <g key="hook" transform={`translate(${W / 2} 1330) rotate(-2) scale(${(1 - keluar).toFixed(3)})`}>
        <rect x={-210} y={-118} width={420} height={54} rx={27} fill={GELAP} stroke="#fff" strokeWidth={4} />
        <text x={0} y={-80} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={31} fill="#fff" letterSpacing={2}>SIDANG · 3 PENGUJI</text>
        <rect x={-430} y={-56} width={860} height={116} rx={30} fill={KUNING} stroke={GELAP} strokeWidth={8} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={48} fill={GELAP}>KALIMAT PERTAMAMU HILANG</text>
      </g>,
    );
  }
  // lencana kiri atas
  for (const l of LENCANA) {
    if (t < l.t0 || t >= l.t1) continue;
    const k = outBack(prog(t, l.t0, l.t0 + 0.25));
    const lebar = 36 + l.teks.length * 27;
    el.push(
      <g key={l.teks} opacity={Math.min(1, k * 1.5)} transform={`translate(70 262) scale(${Math.max(0, k).toFixed(3)})`}>
        <rect x={0} y={0} width={lebar} height={72} rx={36} fill="#1d2a44" stroke="#fff" strokeWidth={4} />
        <text x={lebar / 2} y={49} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={40} fill="#fff">{l.teks}</text>
      </g>,
    );
  }
  // hitungan 1 2 3 di atas kepala penguji
  if (s.nama === 'pov-penguji') {
    for (let i = 0; i < 3; i++) {
      const k = outBack(prog(t, T.tiga + i * 0.16, T.tiga + i * 0.16 + 0.25), 2.4);
      if (k <= 0) continue;
      const p = proyek(cam, [PENGUJI[i].x, 1.72, PENGUJI[i].z]);
      el.push(
        <g key={`n${i}`} transform={`translate(${p.x} ${p.y}) scale(${k})`}>
          <circle r={44} fill={OREN} stroke="#fff" strokeWidth={6} />
          <text y={17} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={50} fill="#fff">{i + 1}</text>
        </g>,
      );
    }
  }
  // garis tatapan tajam
  if (s.nama === 'penguji-tatap') {
    const k = prog(t, T.natap, T.natap + 0.25);
    const p = proyek(cam, [1.1, 1.36, -0.5]);
    el.push(<g key="tatap" opacity={k}>{[-1, 1].map((sx) => [0, 1, 2].map((j) => <path key={`${sx}${j}`} d={`M${p.x + sx * (170 + j * 18)},${p.y - 70 + j * 60} l${sx * 60},${-14 + j * 14}`} stroke={GELAP} strokeWidth={9} strokeLinecap="round" />))}</g>);
  }
  // kalimat pertama mengetik lalu berhamburan saat "hilang"
  if (s.nama === 'kamu-blank') {
    const p = proyek(cam, [2.0, 1.62, -3.55]);
    const kalimat = 'Selamat pagi, Bapak...';
    const tampil = Math.floor(kalimat.length * prog(t, T.kalimat1, T.hilang - 0.1));
    const pecah = prog(t, T.hilang, T.hilang + 1.0);
    const bx = p.x + 40, by = Math.max(330, p.y - 330);
    if (pecah < 1 && tampil > 0) {
      el.push(<path key="bub" d={`M${bx - 300},${by - 70} h600 a36,36 0 0 1 36,36 v70 a36,36 0 0 1 -36,36 h-330 l-40,46 l-10,-46 h-220 a36,36 0 0 1 -36,-36 v-70 a36,36 0 0 1 36,-36 z`} fill="#fff" stroke={GELAP} strokeWidth={7} opacity={1 - pecah} />);
      kalimat.slice(0, tampil).split('').forEach((c, i) => {
        const vx = Math.sin(i * 7.1) * 520, vy = -200 + Math.cos(i * 3.3) * 380;
        const x = bx - 270 + i * 26.5 + vx * pecah, y = by + 18 + vy * pecah + 900 * pecah * pecah;
        el.push(<text key={`c${i}`} x={x} y={y} fontFamily="DejaVu Sans Mono, monospace" fontWeight={700} fontSize={44} fill={GELAP} opacity={1 - pecah} transform={`rotate(${pecah * Math.sin(i) * 160} ${x} ${y})`}>{c}</text>);
      });
    }
    if (t >= T.hilang + 0.45) {
      const k = outBack(prog(t, T.hilang + 0.45, T.hilang + 0.8));
      el.push(
        <g key="kosong" opacity={clamp(k)}>
          <circle cx={p.x + 130} cy={p.y - 40} r={16 * k} fill="#fff" stroke={GELAP} strokeWidth={5} />
          <circle cx={p.x + 180} cy={p.y - 110} r={26 * k} fill="#fff" stroke={GELAP} strokeWidth={5} />
          <ellipse cx={p.x + 230} cy={p.y - 260} rx={190 * k} ry={120 * k} fill="#fff" stroke={GELAP} strokeWidth={7} />
        </g>,
      );
    }
    // jantung berdebar
    const d = denyut(t);
    if (t >= T.natap && t < T.kamu2) {
      el.push(<rect key="merah" x={0} y={0} width={W} height={H} fill="url(#merah)" opacity={0.9 * d} />);
    }
  }
  // materi masih ada: tumpukan kertas di gelembung pikiran
  if ((s.nama === 'kamu-materi' && t >= T.materi - 0.2) || s.nama === 'kamu-hafalan') {
    const p = proyek(cam, [2.0, 1.75, -3.55]);
    const tm = s.nama === 'kamu-hafalan' ? T.hafalan - 0.1 : T.materi - 0.2;
    const k = outBack(prog(t, tm, tm + 0.35));
    const cek = s.nama === 'kamu-hafalan' ? outBack(prog(t, T.ada - 0.1, T.ada + 0.2), 2.4) : 1;
    const cx = p.x + 200, cy = Math.max(420, p.y - 280);
    el.push(
      <g key="materi" transform={`translate(${cx} ${cy}) scale(${k})`}>
        <circle cx={-150} cy={190} r={16} fill="#fff" stroke={GELAP} strokeWidth={5} />
        <circle cx={-110} cy={130} r={24} fill="#fff" stroke={GELAP} strokeWidth={5} />
        <ellipse cx={0} cy={0} rx={200} ry={140} fill="#fff" stroke={GELAP} strokeWidth={7} />
        {[0, 1, 2].map((i) => <rect key={i} x={-70 + i * 12} y={-70 + i * 12} width={120} height={150} rx={8} fill="#fdfbf6" stroke={GELAP} strokeWidth={5} />)}
        {[0, 1, 2, 3].map((i) => <rect key={`l${i}`} x={-36} y={-20 + i * 24} width={70 - (i % 2) * 20} height={8} fill="#bdb6a8" />)}
        <g transform={`translate(95 65) scale(${cek})`}><circle r={42} fill="#2fb35a" stroke={GELAP} strokeWidth={6} />
        <path d="M-20,0 l14,14 l28,-30" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>,
    );
  }
  // garis kecepatan di mic-crash
  if (s.nama === 'mic-crash') {
    const k = prog(t, T.balik - 0.05, T.balik + 0.4);
    const garis: React.ReactNode[] = [];
    for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2 + 0.3; const r0 = 260 + (i % 4) * 40; garis.push(<path key={i} d={`M${W / 2 + Math.cos(a) * r0},${H / 2 + Math.sin(a) * r0} L${W / 2 + Math.cos(a) * (r0 + 900)},${H / 2 + Math.sin(a) * (r0 + 900)}`} stroke="#fff" strokeWidth={5} opacity={0.75 * k} />); }
    el.push(<g key="laju">{garis}</g>);
  }
  // kartu bukti Arnsten
  if (false) {
    const k = outBack(prog(t, T.th2009 - 0.1, T.th2009 + 0.2));
    el.push(
      <g key="bukti" transform={`translate(70 352) scale(${k.toFixed(3)})`}>
        <rect x={0} y={0} width={640} height={140} rx={22} fill="#fffaf0" stroke={GELAP} strokeWidth={5} />
        <rect x={0} y={0} width={18} height={140} rx={9} fill={OREN} />
        <text x={44} y={62} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} fill={GELAP}>Arnsten, Yale · 2009</text>
        <text x={44} y={110} fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#5a5a5a">Nature Reviews Neuroscience</text>
      </g>,
    );
  }
  // pengukur stres: jarum berhenti di RINGAN
  if (s.nama === 'kamu-gauge') {
    const muncul = outBack(prog(t, pre(T.kendali), pre(T.kendali) + 0.3));
    const ang = lerp(-80, -48, ease(prog(t, T.bahkan, T.ringan + 0.2))) + Math.sin(t * 30) * 1.5;
    el.push(
      <g key="gauge" transform={`translate(${W / 2} 470) scale(${0.72 * muncul})`}>
        <rect x={-270} y={-230} width={540} height={360} rx={36} fill="#fffaf0" stroke="#111" strokeWidth={8} />
        <path d="M-200,40 A200,200 0 0,1 -70,-148" fill="none" stroke="#3cb371" strokeWidth={40} />
        <path d="M-70,-148 A200,200 0 0,1 70,-148" fill="none" stroke="#f0c419" strokeWidth={40} />
        <path d="M70,-148 A200,200 0 0,1 200,40" fill="none" stroke="#e0483e" strokeWidth={40} />
        <g transform={`rotate(${ang})`}><path d="M-10,40 L0,-170 L10,40 Z" fill="#111" /></g>
        <circle cx={0} cy={40} r={24} fill="#111" />
        <text x={0} y={105} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={46} fill="#111">STRES: {t >= T.ringan ? 'RINGAN' : '...'}</text>
      </g>,
    );
  }
  // balok kata mencoba menyusun kalimat, lalu runtuh
  if (s.nama === 'kamu-susun') {
    const p = proyek(cam, [2.0, 1.95, -3.55]);
    const kataB = ['Selamat', 'pagi,', 'Bapak', 'dan...'];
    const runtuh = prog(t, T.kalimat2 + 0.3, T.kalimat2 + 1.1);
    kataB.forEach((kb, i) => {
      const k = outBack(prog(t, T.menyusun + i * 0.18, T.menyusun + i * 0.18 + 0.2), 2.2);
      if (k <= 0) return;
      const x0 = p.x - 230 + (i % 2) * 210, y0 = Math.max(380, p.y - 120) - Math.floor(i / 2) * 96;
      const x = x0 + Math.sin(i * 2.1) * 260 * runtuh, y = y0 + 1100 * runtuh * runtuh, rot = (i % 2 ? 1 : -1) * 70 * runtuh + Math.sin(t * 12 + i) * 3 * (1 - runtuh);
      el.push(
        <g key={`b${i}`} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={1 - runtuh}>
          <rect x={-95} y={-40} width={190} height={80} rx={14} fill={i % 2 ? '#fffaf0' : KUNING} stroke={GELAP} strokeWidth={6} />
          <text y={14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={36} fill={GELAP}>{kb}</text>
        </g>,
      );
    });
  }
  // tanda stres di kepala saat kata "stres"
  if (s.nama === 'kamu-tegang') {
    const p = proyek(cam, [2.0, 1.95, -3.55]);
    [[150, -60, -20], [200, 20, 15], [110, -130, -45]].forEach(([dx, dy, r], i) => {
      const k = outBack(prog(t, T.stres1 - 0.05 + i * 0.08, T.stres1 + 0.2 + i * 0.08), 2.6);
      if (k <= 0) return;
      const getar = Math.sin(t * 40 + i) * 3;
      el.push(
        <g key={`st${i}`} transform={`translate(${p.x + dx + getar} ${p.y + dy}) rotate(${r}) scale(${k})`}>
          <path d="M-34,-10 L-12,-10 L-12,-34 M34,-10 L12,-10 L12,-34 M-34,10 L-12,10 L-12,34 M34,10 L12,10 L12,34" fill="none" stroke="#e0483e" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        </g>,
      );
    });
  }
  // balok kata tersusun rapi dan menyala (kebalikan dari kamu-susun)
  if (s.nama === 'kamu-rakit') {
    const p = proyek(cam, [2.0, 1.95, -3.55]);
    const kataB = ['Selamat', 'pagi,', 'Bapak', 'dan Ibu'];
    const nyala = prog(t, T.latih1 - 0.1, T.latih1 + 0.2);
    kataB.forEach((kb, i) => {
      const t0 = T.adalah + i * 0.22;
      const k = ease(prog(t, t0, t0 + 0.3));
      if (k <= 0) return;
      const tx = W / 2 - 105 + (i % 2) * 210, ty = Math.max(400, p.y - 170) - (1 - Math.floor(i / 2)) * 96;
      const x = lerp(p.x, tx, k), y = lerp(p.y - 40, ty, k), sc = lerp(0.3, 1, outBack(prog(t, t0, t0 + 0.3), 2));
      el.push(
        <g key={`r${i}`} transform={`translate(${x} ${y}) scale(${sc})`} style={nyala > 0 ? {filter: `drop-shadow(0 0 ${(18 * nyala).toFixed(1)}px rgba(255,211,77,0.95))`} : undefined}>
          <rect x={-100} y={-40} width={200} height={80} rx={14} fill={nyala > 0.5 ? KUNING : i % 2 ? '#fffaf0' : KUNING} stroke={GELAP} strokeWidth={6} />
          <text y={14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={36} fill={GELAP}>{kb}</text>
        </g>,
      );
    });
  }
  // latihan 3 kali di rumah
  if (s.nama === 'rumah-dekat') {
    const p = proyek(cam, [RUMAH[0], 1.62, RUMAH[2] + 0.1]);
    [T.keras, T.keras + 0.5, T.tiga2].forEach((tb, i) => {
      const k = outBack(prog(t, tb, tb + 0.22), 2.4);
      if (k <= 0) return;
      el.push(
        <g key={`x${i}`} transform={`translate(${W / 2 - 230 + i * 230} 470) scale(${k})`}>
          <circle r={70} fill={i === 2 ? OREN : '#fffaf0'} stroke={GELAP} strokeWidth={7} />
          <text y={22} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={62} fill={i === 2 ? '#fff' : GELAP}>{i + 1}x</text>
        </g>,
      );
    });
    for (let i = 0; i < 3; i++) {
      const kk = ((t - T.ucapkan) * 1.3 - i * 0.33) % 1;
      if (t < T.ucapkan + i * 0.25 || kk < 0) continue;
      el.push(<path key={`g${i}`} d={`M${p.x + 120 + 160 * kk},${p.y - 80 - 110 * kk} A${80 + 200 * kk},${80 + 200 * kk} 0 0,1 ${p.x + 120 + 160 * kk},${p.y + 80 + 110 * kk}`} fill="none" stroke={ES} strokeWidth={12 * (1 - kk) + 2} opacity={1 - kk} strokeLinecap="round" />);
    }
  }
  // kartu kutipan e-book saat contoh diucapkan
  if (t >= pre(T.selamat) && t < pre(T.aku)) {
    const k = outBack(prog(t, pre(T.selamat), T.selamat + 0.2));
    const keluar = prog(t, pre(T.aku) - 0.25, pre(T.aku));
    const baris: [string, number][] = [['Selamat pagi, Bapak dan Ibu penguji.', T.selamat], ['Hari ini saya akan memaparkan', T.hari], ['penelitian tentang jam tidur dan', T.tentang2 - 0.5], ['fokus belajar mahasiswa.', T.belajar - 0.4]];
    el.push(
      <g key="kutip" opacity={1 - keluar} transform={`translate(${W / 2} ${470 - 60 * keluar}) scale(${k.toFixed(3)})`}>
        <rect x={-505} y={-210} width={1010} height={110 + 78 * Math.max(1, baris.reduce((a, [, tb]) => a + ease(prog(t, tb - 0.42, tb - 0.14)), 0))} rx={30} fill="#fffaf0" stroke={GELAP} strokeWidth={7} />
        <rect x={-505} y={-210} width={1010} height={74} rx={30} fill="#0F3822" />
        <rect x={-505} y={-160} width={1010} height={24} fill="#0F3822" />
        <text x={-470} y={-160} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={32} fill={KUNING} letterSpacing={2}>CONTOH KALIMAT PERTAMA · SIDANG SKRIPSI</text>
        {baris.map(([b, tb], i) => (
          <text key={i} x={-470} y={-62 + i * 78} fontFamily="Inter, sans-serif" fontWeight={i === 0 ? 900 : 800} fontSize={51} fill={GELAP} opacity={prog(t, tb - 0.12, tb + 0.15)}>{b}</text>
        ))}
      </g>,
    );
  }
  // amplop DM dan notifikasi
  if ((s.nama === 'telepon' || (t < T.biar + 0.9 && t >= T.dm)) && t >= T.dm - 0.1) {
    const p = proyek(cam, [2.22, 1.15, -3.13]);
    const k = ease(prog(t, T.dm - 0.1, T.dm + 0.6));
    const x = lerp(W - 140, p.x, k), y = lerp(330, p.y, k), sc = lerp(1.3, 0.6, k);
    if (k < 1 && s.nama === 'telepon') el.push(
      <g key="amplop" transform={`translate(${x} ${y}) rotate(${lerp(-18, 0, k)}) scale(${sc})`}>
        <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#fff" stroke="#111" strokeWidth={8} />
        <path d="M-90,-55 L0,15 L90,-55" fill="none" stroke="#111" strokeWidth={8} strokeLinejoin="round" />
      </g>,
    );
    const kn = outBack(prog(t, T.dm + 0.55, T.dm + 0.85)), kx = prog(t, T.biar + 0.6, T.biar + 0.9);
    if (kn > 0 && kx < 1) el.push(
      <g key="notif" opacity={1 - kx} transform={`translate(${W / 2} ${330 - 60 * kx}) scale(${kn})`}>
        <rect x={-270} y={-70} width={540} height={140} rx={30} fill="#fff" stroke="#111" strokeWidth={8} />
        <circle cx={-200} cy={0} r={38} fill={ES} stroke="#111" strokeWidth={6} />
        <path d="M-222,-14 l22,18 l22,-18" fill="none" stroke="#111" strokeWidth={6} />
        <text x={-140} y={-10} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} fill="#111">Pesan baru</text>
        <text x={-140} y={38} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={28} fill="#555">Link Kalimat Pertama</text>
      </g>,
    );
  }
  // kilatan putih
  const kilat = [T.balik + 0.38, T.aku].map((tf) => { const fr = (t - tf) * FPS; return fr < 0 || fr >= 5 ? 0 : fr < 1 ? 0.85 : 0.85 * Math.pow(1 - (fr - 1) / 4, 1.5); }).reduce((a, b) => Math.max(a, b), 0);
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="merah" cx="50%" cy="50%" r="70%"><stop offset="55%" stopColor="#c80014" stopOpacity={0} /><stop offset="100%" stopColor="#c80014" stopOpacity={0.55} /></radialGradient>
        </defs>
        {el}
      </svg>
      {kilat > 0 && <AbsoluteFill style={{backgroundColor: '#fff', opacity: kilat}} />}
    </AbsoluteFill>
  );
};

// ---------- adegan e-book (2D) ----------
// kartu contoh: teks persis dari e-book (bagian LANGSUNG), [..] = bagian yang diisi sendiri
type KartuEb = {no: number; judul: string; untuk: string; teks: string; tc: number};
const KARTU_EB: KartuEb[] = [
  {no: 1, judul: 'Sidang skripsi', untuk: 'Dosen penguji', teks: 'Selamat pagi, Bapak dan Ibu penguji. Saya [nama], dan hari ini saya paparkan penelitian tentang [topik].', tc: T.sidang3},
  {no: 5, judul: 'Rapat mingguan', untuk: 'Tim sendiri', teks: 'Update dari saya: dua hal selesai, satu masih tertahan di [hal].', tc: T.rapat},
  {no: 8, judul: 'Interview kerja', untuk: 'HR dan calon atasan', teks: 'Saya [nama], [pengalaman singkat]. Posisi [posisi] ini cocok dengan keahlian saya di [bidang].', tc: T.interview},
  {no: 14, judul: 'MC acara formal', untuk: 'Hadirin acara resmi', teks: 'Hadirin yang saya hormati, acara akan segera dimulai. Mohon menempati tempat duduk masing-masing.', tc: T.mc},
];
const LapisEbook: React.FC<{t: number}> = ({t}) => {
  if (t < pre(T.aku) || t >= pre(T.komen)) return null;
  const masuk = prog(t, pre(T.aku), pre(T.aku) + 0.4), keluar = prog(t, pre(T.komen) - 0.3, pre(T.komen));
  const ka = outBack(prog(t, T.aku, T.aku + 0.5), 1.6);
  const fan = ease(prog(t, T.mulai - 0.15, T.mulai + 0.35));
  const n100 = Math.round(100 * ease(prog(t, T.seratus - 0.1, T.seratus + 0.5)));
  return (
    <AbsoluteFill style={{opacity: (1 - keluar) * masuk}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #fffaf0 0%, #F5F2EA 60%, #e9e2d2 100%)'}} />
      <Img src={staticFile(`${P}/img/ebook-01.png`)} style={{position: 'absolute', left: W / 2 - 280, top: lerp(1400, 290, ka), width: 560, borderRadius: 18, boxShadow: '0 24px 60px rgba(0,0,0,0.35)', transform: `scale(${(1 + 0.05 * prog(t, T.aku, T.mulai) - 0.4 * fan).toFixed(3)}) rotate(${(-3 + 2 * prog(t, T.aku, T.mulai)).toFixed(2)}deg)`, transformOrigin: '50% 30%', opacity: 1 - fan}} />
      {fan > 0 && (
        <div style={{position: 'absolute', left: 0, top: 210, width: W, textAlign: 'center', opacity: fan, fontFamily: 'Inter, sans-serif'}}>
          <div style={{fontWeight: 900, fontSize: 50, color: '#0F3822', letterSpacing: 1}}>KALIMAT PERTAMA</div>
          <div style={{fontWeight: 700, fontSize: 30, color: '#5a5a5a', marginTop: 6}}>satu contoh per situasi</div>
        </div>
      )}
      <div style={{position: 'absolute', left: 40, top: 360, width: W - 80, display: 'flex', flexDirection: 'column', gap: 22, fontFamily: 'Inter, sans-serif'}}>
        {KARTU_EB.map((k) => {
          const m = prog(t, k.tc - 0.12, k.tc + 0.18);
          const sapu = Math.round(100 * prog(t, k.tc + 0.12, k.tc + 0.55));
          return (
            <div key={k.no} style={{opacity: m, transform: `translateY(${(50 * (1 - ease(m))).toFixed(1)}px) scale(${(m > 0 ? outBack(m, 1.4) : 0).toFixed(3)})`, background: '#fff', border: `5px solid ${GELAP}`, borderRadius: 26, padding: '20px 26px 24px', boxShadow: '0 14px 30px rgba(0,0,0,0.18)'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{width: 62, height: 62, borderRadius: 16, background: '#0F3822', color: '#fff', fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `5px 5px 0 ${OREN}`}}>{k.no}</div>
                <div>
                  <div style={{fontWeight: 900, fontSize: 42, color: '#0F3822', lineHeight: 1.05}}>{k.judul}</div>
                  <div style={{fontWeight: 600, fontSize: 26, color: '#6a6a6a'}}>Untuk: {k.untuk}</div>
                </div>
              </div>
              <div style={{marginTop: 14, fontWeight: 600, fontSize: 36, lineHeight: 1.36, color: '#1b1b1b'}}>
                <span style={{background: `linear-gradient(to right, rgba(255,214,0,0.5) ${sapu}%, transparent ${sapu}%)`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: '0 4px'}}>
                  {k.teks.split(/(\[[^\]]+\])/).map((bg, j) => bg.startsWith('[')
                    ? <span key={j} style={{background: '#fde9a6', color: '#7a4a00', fontWeight: 800, borderRadius: 6, padding: '0 3px', margin: '0 -1px'}}>{bg}</span>
                    : <span key={j}>{bg}</span>)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        {t >= T.seratus - 0.1 && (
          <g transform={`translate(${lerp(190, 120, fan)} ${lerp(820, 250, fan)}) scale(${(outBack(prog(t, T.seratus - 0.1, T.seratus + 0.2)) * lerp(1, 0.62, fan)).toFixed(3)})`}>
            <circle r={120} fill={OREN} stroke="#fff" strokeWidth={8} />
            <text y={18} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={84} fill="#fff">{n100}</text>
            <text y={70} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={26} fill="#fff">PEMBUKA</text>
          </g>
        )}
        {t >= T.duapuluh - 0.1 && (
          <g transform={`translate(${lerp(W - 190, W - 120, fan)} ${lerp(820, 250, fan)}) scale(${(outBack(prog(t, T.duapuluh - 0.1, T.duapuluh + 0.2)) * lerp(1, 0.66, fan)).toFixed(3)})`}>
            <circle r={110} fill="#0F3822" stroke="#fff" strokeWidth={8} />
            <text y={14} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={80} fill={KUNING}>20</text>
            <text y={62} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={26} fill="#fff">SITUASI</text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- audio ----------
type Sfx = {t: number; f: string; v: number};
// semua SFX memakai versi lembut (_l.wav, scripts/lembut.py), volume rendah supaya tidak menimpa suara
const sfx: Sfx[] = [
  ...Array.from({length: 3}, (_, i) => ({t: T.tiga + i * 0.16, f: 'tik_l.wav', v: 0.18})),
  {t: T.natap - 0.05, f: 'swish_l.wav', v: 0.14},
  ...DETAK.map((d) => ({t: d.t, f: 'detak2_l.wav', v: d.v * 0.42})),
  {t: T.hilang - 0.05, f: 'whoosh_l.wav', v: 0.2},
  {t: T.materi - 0.2, f: 'kilau_l.wav', v: 0.16},
  {t: T.balik - 0.12, f: 'whoosh_cepat_l.wav', v: 0.3},
  {t: T.balik + 0.45, f: 'kapur_l.wav', v: 0.12},
  {t: pre(T.tahun), f: 'kertas_l.wav', v: 0.18},
  {t: T.th2009 - 0.1, f: 'swish_l.wav', v: 0.12},
  {t: T.menurut, f: 'kilau_l.wav', v: 0.13},
  {t: T.stres2, f: 'swish_l.wav', v: 0.14},
  {t: T.ringan, f: 'tik_l.wav', v: 0.16},
  {t: T.melemahkan, f: 'whoosh_l.wav', v: 0.12},
  ...Array.from({length: 4}, (_, i) => ({t: T.menyusun + i * 0.18, f: 'tik_l.wav', v: 0.13})),
  {t: T.kalimat2 + 0.3, f: 'kertas_l.wav', v: 0.2},
  {t: T.hafalan - 0.1, f: 'kilau_l.wav', v: 0.13},
  ...Array.from({length: 4}, (_, i) => ({t: T.adalah + i * 0.22 + 0.28, f: 'tik_l.wav', v: 0.13})),
  {t: T.latih1 - 0.1, f: 'kilau_l.wav', v: 0.16},
  {t: T.stres1 - 0.05, f: 'swish_l.wav', v: 0.12},
  {t: pre(T.kendali), f: 'swish_l.wav', v: 0.12},
  {t: T.ada, f: 'ding_l.wav', v: 0.1},
  {t: T.jalan, f: 'kapur_l.wav', v: 0.1},
  {t: T.macet, f: 'stempel_l.wav', v: 0.22},
  {t: T.yang3, f: 'kilau_l.wav', v: 0.18},
  {t: T.otomatis, f: 'ding_l.wav', v: 0.18},
  {t: pre(T.makanya), f: 'whoosh_l.wav', v: 0.16},
  {t: T.keras, f: 'tik_l.wav', v: 0.18}, {t: T.keras + 0.5, f: 'tik_l.wav', v: 0.18}, {t: T.tiga2, f: 'tik_l.wav', v: 0.2},
  {t: pre(T.contohnya), f: 'whoosh_l.wav', v: 0.16},
  {t: pre(T.selamat), f: 'kilau_l.wav', v: 0.14},
  {t: pre(T.aku), f: 'whoosh_l.wav', v: 0.18},
  {t: T.aku + 0.1, f: 'kertas_l.wav', v: 0.14},
  {t: T.seratus, f: 'ding_l.wav', v: 0.16},
  {t: T.duapuluh, f: 'tik_l.wav', v: 0.18},
  {t: T.mulai, f: 'kertas_l.wav', v: 0.13},
  ...[T.sidang3, T.rapat, T.interview, T.mc].map((tc) => ({t: tc, f: 'tik_l.wav', v: 0.15})),
  {t: T.komen, f: 'swish_l.wav', v: 0.15},
  {t: T.dm - 0.1, f: 'whoosh_l.wav', v: 0.14},
  {t: T.dm + 0.55, f: 'notif_l.wav', v: 0.26},
  {t: pre(T.biar), f: 'swish_l.wav', v: 0.12},
  {t: T.kamuAkhir, f: 'kilau_l.wav', v: 0.15},
];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = shotAt(t);
  const sat = s.nama === 'kamu-blank' ? lerp(1, 0.3, prog(t, T.hilang, T.hilang + 0.4)) : 1;
  const dn = s.nama === 'kamu-blank' ? denyut(t) : 0;
  const gc = guncang(t);
  const blur = t >= T.balik - 0.06 && t < T.balik + 0.44 ? Math.sin(Math.PI * prog(t, T.balik - 0.06, T.balik + 0.44)) * 6 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{filter: `saturate(${sat}) blur(${blur.toFixed(2)}px)`, transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px) scale(${(1 + 0.022 * dn).toFixed(4)})`}}>
        <ThreeCanvas width={W} height={H} shadows gl={{antialias: true}} camera={{fov: 40, near: 0.05, far: 80}} onCreated={({gl}) => { gl.toneMappingExposure = 1.32; }}>
          <Dunia t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapisEbook t={t} />
      <AbsoluteFill style={{transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px)`}}><Overlay t={t} /></AbsoluteFill>
      <Audio src={staticFile(`${P}/vo/vo.mp3`)} />
      <Audio src={staticFile(`${P}/sfx/musik_ceria.wav`)} volume={(fr) => { const tt = fr / FPS; const duk = 1 - 0.5 * clamp(voHalus(tt) * 1.6); return tt > VO_DUR ? 0.1 * (1 - prog(tt, VO_DUR, DURASI)) : 0.1 * duk; }} />
      {sfx.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} layout="none">
          <Audio src={staticFile(`${P}/sfx/${x.f}`)} volume={x.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
