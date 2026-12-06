// =====================================================================================
//  DI BALIK MIC · EP 03 KELIHATAN GUGUP? (vertikal 1080x1920, 24 fps)
//  Gaya serial: tokoh kartun datar kepala putih bergaris tebal, kelas 3D terang.
//  Perangkat baru EP 03: dua kamera. KAMERA KEPALAMU (yang dirasakan Arti: merah, fisheye,
//  penuh mata) lawan KAMERA PENONTON (yang sebenarnya terlihat: kelas tenang).
//  Arahan per frame: berarti-ig/di-balik-mic/ep03-animation-direction.md
//  Semua waktu menempel ke kata VO (scripts/words.json dari faster-whisper).
// =====================================================================================
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import WORDS from '../scripts/words.json';
import ENV from '../scripts/env.json';
import {Tokoh, Ekspresi, Lengan, Rambut, Baju} from './tokoh';
import {Kelas, JurnalProp, CatatanProp, StatusPapan} from './kelas';
import {EffectComposer, DepthOfField, Vignette} from '@react-three/postprocessing';

export const FPS = 24, W = 1080, H = 1920;
const VO_DUR = 66.59;
export const DURASI = VO_DUR + 1.2;
const P = 'ep03';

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
  berhenti: w('berhenti'), maaf: w('maaf'), grogi: w('grogi'), n30: w('30'), belum: w('belum'),
  tanganmu: w('tanganmu'), gemetar: w('gemetar'), suaramu: w('suaramu'), goyang: w('goyang'),
  rasanya: w('rasanya'), n30b: w('30', 2), semuanya: w('semuanya'), di2: w('di', 2), balik: w('balik'), ternyata: w('ternyata'), ilusi: w('ilusi'),
  tahun: w('tahun'), th2003: w('2003'), mengujinya: w('mengujinya'), pembicara: w('pembicara'), terlihat: w('terlihat'),
  tapi2: w('tapi', 2), melihat: w('melihat'), tenang: w('tenang'), fenomena: w('fenomena'), ilusi2: w('ilusi', 2), transparansi: w('transparansi'),
  kamu: w('kamu'), kepalamu: w('kepalamu'), padahal: w('padahal'), belum2: w('belum', 2),
  dalam: w('dalam'), sebagian: w('sebagian'), diberitahu: w('diberitahu'), sebelum: w('sebelum'), tampil: w('tampil'),
  hasilnya: w('hasilnya'), dinilai: w('dinilai'), baik2: w('baik', 2), diri: w('diri'), maupun: w('maupun'), penonton2: w('penonton', 2),
  jadi: w('jadi', 2), maaf2: w('maaf', 2), grogi2: w('grogi', 2), kamu3: w('kamu', 3), mengungkapkan: w('mengungkapkan'),
  sekarang: w('sekarang'), jujur: w('jujur'), apa: w('apa'), tangan: w('tangan'), suara: w('suara'), muka: w('muka'), tulis: w('tulis'),
};
const pre = (x: number) => x - 0.12;

// ---------- pemeran ----------
const ARTI: V3 = [1.2, 0, -3.2];
const KEPALA_ARTI: V3 = [1.2, 1.42, -3.2];
const DOSEN: V3 = [-2.35, 0, -2.85];
const MIC: V3 = [2.0, 1.2, -2.74];
const BAJU_ARTI: Baju = {jenis: 'hoodie', warna: '#f3efe6', luar: '#22a39a', celana: '#34507d'};
const BAJU_DOSEN: Baju = {jenis: 'flanel', warna: '#a8653c', garis: '#4a2412', celana: '#c8b08a'};
const SISWA: {x: number; z: number; rambut: Rambut; wr: string; baju: Baju}[] = [
  {x: -2.6, z: -0.9, rambut: 'cepak', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#d9534f', celana: '#3d5a8a'}},
  {x: -1.0, z: -0.9, rambut: 'panjang', wr: '#3a2416', baju: {jenis: 'jaket', warna: '#f3efe6', luar: '#e9b949', celana: '#4a6fa5'}},
  {x: 2.6, z: -0.9, rambut: 'keriting', wr: '#1b1b1b', baju: {jenis: 'flanel', warna: '#3c7d5d', garis: '#16352a', celana: '#c8b08a'}},
  {x: -2.6, z: 0.6, rambut: 'poni', wr: '#1b1b1b', baju: {jenis: 'hoodie', warna: '#f3efe6', luar: '#4b7bd1', celana: '#2f3b52'}},
  {x: -1.0, z: 0.6, rambut: 'kerudung', wr: '#3c7d8f', baju: {jenis: 'kaos', warna: '#e57aa0', celana: '#4a6fa5'}},
  {x: 0.8, z: 0.6, rambut: 'cepak', wr: '#1b1b1b', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#34507d', celana: '#2a2f3a'}},
  {x: 2.6, z: 0.6, rambut: 'samping', wr: '#3a2416', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#6b4a30', celana: '#3d5a8a'}},
  {x: -2.6, z: 2.1, rambut: 'keriting', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#3c9d5d', celana: '#5a5a5a'}},
  {x: -1.0, z: 2.1, rambut: 'panjang', wr: '#1b1b1b', baju: {jenis: 'hoodie', warna: '#f3efe6', luar: '#9b6fd0', celana: '#2f3b52'}},
  {x: 0.8, z: 2.1, rambut: 'kerudung', wr: '#c8372d', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#2e5e9e', celana: '#2f3b52'}},
  {x: 2.6, z: 2.1, rambut: 'cepak', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#f0a830', celana: '#5a5a5a'}},
];
const kepalaSiswa = (i: number): V3 => [SISWA[i].x, 1.2, SISWA[i].z + 0.2];

// ---------- shot ----------
type Shot = {t0: number; t1: number; nama: string; pos: V3; pos2?: V3; lihat: V3 | 'P'; fov: number; fov2?: number; roll?: number};
const PAPAN_CAM: V3 = [-0.6, 2.05, -1.55];
const PAPAN_LIHAT: V3 = [-0.6, 2.08, -4.45];
const LIHAT_KELAS: V3 = [1.2, 1.3, -3.2];
const AWAL: V3 = [2.05, 2.45, 1.7];
export const SHOTS: Shot[] = [
  {t0: 0, t1: pre(T.n30), nama: 'hook', pos: AWAL, pos2: [2.0, 2.35, 1.2], lihat: LIHAT_KELAS, fov: 46},
  {t0: pre(T.n30), t1: pre(T.tanganmu), nama: 'siswa', pos: [2.35, 1.75, -3.7], pos2: [2.3, 1.72, -3.5], lihat: [0.4, 0.95, 1.0], fov: 60},
  {t0: pre(T.tanganmu), t1: pre(T.suaramu), nama: 'tangan', pos: [1.25, 1.25, -1.7], pos2: [1.24, 1.22, -1.85], lihat: [1.2, 1.05, -3.15], fov: 46},
  {t0: pre(T.suaramu), t1: pre(T.rasanya), nama: 'suara', pos: [1.2, 1.5, -1.2], pos2: [1.2, 1.5, -1.4], lihat: 'P', fov: 44},
  {t0: pre(T.rasanya), t1: pre(T.di2), nama: 'mata', pos: [1.2, 1.52, -3.1], pos2: [1.2, 1.5, -2.8], lihat: [1.0, 1.05, 1.0], fov: 96, roll: 4},
  {t0: pre(T.di2), t1: T.balik + 0.44, nama: 'mic-crash', pos: [2.05, 1.28, -2.15], lihat: MIC, fov: 30, fov2: 5},
  {t0: T.balik + 0.44, t1: pre(T.tahun), nama: 'ilusi', pos: [1.65, 1.32, 0.35], pos2: [1.65, 1.32, 0.05], lihat: [1.2, 1.35, -3.2], fov: 44},
  {t0: pre(T.tahun), t1: pre(T.pembicara), nama: 'jurnal', pos: [-1.55, 1.6, -1.15], pos2: [-1.68, 1.58, -1.45], lihat: [-2.3, 1.35, -2.85], fov: 46},
  {t0: pre(T.pembicara), t1: pre(T.tapi2), nama: 'rasa', pos: [1.2, 1.5, -1.25], pos2: [1.2, 1.48, -1.5], lihat: 'P', fov: 50, roll: -3},
  {t0: pre(T.tapi2), t1: pre(T.fenomena), nama: 'lihat', pos: [-0.3, 1.3, 0.4], pos2: [-0.2, 1.3, 0.1], lihat: [1.2, 1.35, -3.2], fov: 42},
  {t0: pre(T.fenomena), t1: pre(T.kamu), nama: 'papan-judul', pos: PAPAN_CAM, pos2: [-0.6, 2.05, -1.8], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.kamu), t1: pre(T.dalam), nama: 'kepala-kaca', pos: [1.2, 1.5, -1.2], pos2: [1.2, 1.5, -1.45], lihat: 'P', fov: 46},
  {t0: pre(T.dalam), t1: pre(T.hasilnya), nama: 'papan-riset', pos: [-0.5, 2.05, -1.5], pos2: [-0.6, 2.05, -1.75], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.hasilnya), t1: pre(T.baik2), nama: 'tampil', pos: [-0.45, 1.72, -1.2], pos2: [0.0, 1.66, -1.0], lihat: [1.2, 1.35, -3.2], fov: 48},
  {t0: pre(T.baik2), t1: pre(T.maupun), nama: 'diri', pos: [1.05, 1.5, -1.3], pos2: [1.1, 1.5, -1.5], lihat: 'P', fov: 46},
  {t0: pre(T.maupun), t1: pre(T.jadi), nama: 'angguk', pos: [2.4, 1.78, -3.75], pos2: [2.3, 1.74, -3.5], lihat: [0.4, 0.95, 1.0], fov: 58},
  {t0: pre(T.jadi), t1: pre(T.kamu3), nama: 'bilang', pos: AWAL, pos2: [2.0, 2.35, 1.2], lihat: LIHAT_KELAS, fov: 46},
  {t0: pre(T.kamu3), t1: pre(T.sekarang), nama: 'sadar', pos: [-1.5, 1.9, -3.7], pos2: [-1.35, 1.85, -3.5], lihat: [1.0, 1.0, 0.3], fov: 60},
  {t0: pre(T.sekarang), t1: pre(T.tangan), nama: 'tanya', pos: [1.2, 1.5, -1.25], pos2: [1.2, 1.5, -1.5], lihat: 'P', fov: 48},
  {t0: pre(T.tangan), t1: pre(T.tulis), nama: 'pilihan', pos: [1.2, 1.38, -1.0], pos2: [1.2, 1.38, -1.15], lihat: [1.2, 1.22, -3.2], fov: 50},
  {t0: pre(T.tulis), t1: DURASI + 1, nama: 'akhir', pos: [1.2, 1.38, -1.15], lihat: [1.2, 1.22, -3.2], fov: 50},
];
const shotAt = (t: number) => SHOTS.find((s) => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
// kamera kepalamu: dunia yang dirasakan Arti
const subjektif = (t: number) => {
  const s = shotAt(t);
  if (s.nama === 'mata') return 1;
  if (s.nama === 'mic-crash') return 1;
  if (s.nama === 'rasa') return 0.75;
  return 0;
};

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
const KETUK_ARTI: Ketuk[] = [
  {t: 0, e: 'gugup', lk: 'pegang', lr: 'pegang', m: -0.04},
  {t: T.n30 - 0.1, e: 'kaget', lk: 'pegang', lr: 'pegang', m: 0.06},
  {t: T.belum, e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.05},
  {t: pre(T.tanganmu), e: 'gugup', lk: 'pegang', lr: 'pegang', m: 0},
  {t: pre(T.suaramu), e: 'gugup', lk: 'pegang', lr: 'pegang', m: 0.05},
  {t: T.balik + 0.44, e: 'netral', lk: 'pegang', lr: 'tenang', m: 0.02},
  {t: pre(T.pembicara), e: 'gugup', lk: 'pegang', lr: 'pegang', m: -0.07},
  {t: pre(T.tapi2), e: 'netral', lk: 'pegang', lr: 'tunjuk', m: 0.03},
  {t: pre(T.kamu), e: 'mikir', lk: 'pegang', lr: 'dagu', m: 0.07},
  {t: T.padahal, e: 'lega', lk: 'pegang', lr: 'tenang', m: -0.03},
  {t: pre(T.hasilnya), e: 'yakin', lk: 'pegang', lr: 'tunjuk', m: 0.03},
  {t: T.dinilai, e: 'semangat', lk: 'pegang', lr: 'tunjukAtas', m: -0.04},
  {t: pre(T.baik2), e: 'senyum', lk: 'pegang', lr: 'dada', m: 0.05},
  {t: pre(T.jadi), e: 'netral', lk: 'pegang', lr: 'tenang', m: 0},
  {t: T.maaf2 - 0.15, e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.06},
  {t: T.kamu3 - 0.05, e: 'kaget', lk: 'rentang', lr: 'rentang', m: 0.08},
  {t: T.mengungkapkan + 0.3, e: 'gugup', lk: 'pegang', lr: 'garuk', m: -0.05},
  {t: pre(T.sekarang), e: 'senyum', lk: 'pegang', lr: 'tenang', m: 0.04},
  {t: T.jujur, e: 'yakin', lk: 'pegang', lr: 'tunjuk', m: -0.03},
  {t: T.apa, e: 'tanya', lk: 'pegang', lr: 'dagu', m: 0.08},
  {t: T.tangan - 0.05, e: 'gugup', lk: 'pegang', lr: 'pegang', m: 0},
  {t: T.suara - 0.05, e: 'kaget', lk: 'pegang', lr: 'dada', m: 0.05},
  {t: T.muka - 0.05, e: 'senyum', lk: 'pegang', lr: 'garuk', m: -0.06},
  {t: T.tulis - 0.05, e: 'semangat', lk: 'pegang', lr: 'tunjuk', m: 0.04},
  {t: VO_DUR, e: 'senyum', lk: 'pegang', lr: 'tenang', m: 0},
];
// rentang Arti benar-benar bicara (bukan hanya narator)
const BICARA: [number, number][] = [[T.balik + 0.44, pre(T.tahun)], [pre(T.tapi2), pre(T.fenomena)], [pre(T.hasilnya), pre(T.baik2)], [pre(T.jadi), T.grogi2 + 0.5], [pre(T.sekarang), VO_DUR]];
const arti = (t: number) => {
  const k = ketukAt(KETUK_ARTI, t);
  let mulut = 0;
  if (t < T.grogi + 0.4) mulut = flap(t, 0.5);
  for (const [a, b] of BICARA) if (t >= a && t < b) mulut = clamp(vo(t) * 1.3);
  const gemetar = (t >= pre(T.tanganmu) && t < pre(T.rasanya)) || (t >= pre(T.pembicara) && t < pre(T.tapi2)) || (t >= T.tangan - 0.05 && t < T.suara - 0.05) ? 1 : 0;
  const angguk = t >= pre(T.baik2) && t < pre(T.jadi) ? 0.08 + 0.08 * Math.sin(t * 6) : 0;
  return {ekspresi: k.e, mulut, lk: k.lk!, lr: k.lr!, gemetar, angguk, miring: (k.m || 0) + 0.025 * Math.sin(t * 1.7) + (mulut > 0.05 ? 0.04 * Math.sin(t * 4.3) : 0), pantul: k.pantul, rotY: 0.05 * Math.sin(t * 0.8)};
};
const keArti = (x: number, z: number) => {
  const ke = Math.atan2(ARTI[0] - x, ARTI[2] - z) - Math.PI;
  return clamp(((ke + Math.PI * 3) % (Math.PI * 2)) - Math.PI, -1.1, 1.1);
};
const siswaAt = (i: number, t: number) => {
  const s = shotAt(t);
  const p = SISWA[i];
  let e: Ekspresi = (['netral', 'senyum', 'netral', 'mikir'] as Ekspresi[])[i % 4];
  let angguk = 0.03 * Math.sin(t * 1.1 + i), toleh = keArti(p.x, p.z) * 0.6, mulut = 0;
  const santai = () => {
    if (i % 3 === 0) { angguk = 0.32; toleh = 0; e = 'netral'; }
    else if (i % 3 === 1) { e = i % 2 ? 'senyum' : 'netral'; }
    else { toleh = (i % 2 ? 0.7 : -0.7); e = 'senyum'; }
  };
  if (s.nama === 'siswa' && t >= T.belum) { santai(); if (i === 6) { e = 'kosong'; mulut = 0.6 * Math.max(0, Math.sin(prog(t, T.belum, T.belum + 1.4) * Math.PI)); } }
  if (s.nama === 'mata') { e = i % 2 ? 'kaget' : 'sinis'; toleh = keArti(p.x, p.z); angguk = -0.05; }
  if (s.nama === 'ilusi' || s.nama === 'lihat' || (s.nama === 'bilang' && t < T.kamu3)) santai();
  if (s.nama === 'tampil' || s.nama === 'angguk' || s.nama === 'diri') { e = 'senyum'; toleh = keArti(p.x, p.z); angguk = 0.09 + 0.08 * Math.sin(t * 6 + i); }
  if (t >= T.kamu3 && t < pre(T.sekarang)) {
    const k = prog(t, T.kamu3 + i * 0.04, T.kamu3 + i * 0.04 + 0.2);
    toleh = lerp(toleh, keArti(p.x, p.z), k); angguk = lerp(angguk, -0.08, k); if (k > 0.5) e = i % 3 === 0 ? 'tanya' : 'kaget';
  }
  if (t >= pre(T.sekarang)) { e = i % 2 ? 'senyum' : 'netral'; }
  return {e, angguk, toleh, mulut};
};
const dosenAt = (t: number) => {
  const s = shotAt(t);
  const jurnal = s.nama === 'jurnal';
  return {jurnal, e: (jurnal ? 'yakin' : 'netral') as Ekspresi, lk: (jurnal ? 'pegang' : 'tenang') as Lengan, lr: (jurnal ? 'pegang' : 'tenang') as Lengan, angguk: jurnal ? 0 : 0.04 * Math.sin(t * 0.9)};
};
const kedip = (t: number, seed: number) => ((t + seed * 0.83) % 3.4) < 0.13;

// ---------- detak jantung (kamera kepalamu) ----------
const DETAK: {t: number; v: number}[] = (() => {
  const out: {t: number; v: number}[] = [];
  for (const [a, b] of [[pre(T.rasanya), T.balik + 0.2], [pre(T.pembicara), pre(T.tapi2)]]) {
    let t = a;
    while (t < b) { out.push({t, v: lerp(0.45, 0.75, prog(t, a, b))}); t += 60 / lerp(105, 135, prog(t, a, b)); }
  }
  return out;
})();
const denyut = (t: number) => { let d = 0; for (const b of DETAK) { const x = t - b.t; if (x >= 0 && x < 0.35) d = Math.max(d, b.v * (Math.exp(-x * 14) + 0.5 * Math.exp(-Math.pow((x - 0.19) * 18, 2)))); } return d; };
const GUNCANG: {t: number; a: number}[] = [{t: T.berhenti + 0.2, a: 9}, {t: T.ilusi, a: 10}, {t: T.kamu3, a: 8}];
const guncang = (t: number) => { let x = 0, y = 0; for (const g of GUNCANG) { const d = t - g.t; if (d >= 0 && d < 0.4) { const k = g.a * Math.exp(-d * 9); x += k * Math.sin(d * 83); y += k * Math.cos(d * 71); } } return {x, y}; };

// ---------- papan kapur EP 03 ----------
const PW = 1536, PH = 768;
const gambarPapanEP03 = (t: number) => (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#28402f'; g.fillRect(0, 0, PW, PH);
  let sd = 99; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  g.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 70; i++) { g.beginPath(); g.ellipse(r() * PW, r() * PH, 40 + r() * 160, 10 + r() * 40, r() * 3, 0, Math.PI * 2); g.fill(); }
  const kapur = (lw: number, a = 0.92, warna = '240,240,232') => { g.strokeStyle = `rgba(${warna},${a})`; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; };
  const teks = (s: string, x: number, y: number, size: number, a: number, warna = '240,240,232', align: CanvasTextAlign = 'center') => {
    g.font = `800 ${size}px Inter, DejaVu Sans, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = `rgba(${warna},${a})`; g.fillText(s, x, y);
  };
  const garis = (pts: [number, number][], k: number) => {
    if (k <= 0 || pts.length < 2) return;
    const n = Math.max(1, Math.floor((pts.length - 1) * clamp(k)));
    g.beginPath();
    for (let i = 0; i <= n; i++) { const [x, y] = pts[i]; const j = Math.sin(i * 12.9898) * 1.2; i ? g.lineTo(x + j, y - j) : g.moveTo(x, y); }
    if (k < 1 && n < pts.length - 1) { const f = (pts.length - 1) * k - n; const [x0, y0] = pts[n], [x1, y1] = pts[n + 1]; g.lineTo(lerp(x0, x1, f), lerp(y0, y1, f)); }
    g.stroke();
  };
  const busur = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 60): [number, number][] =>
    Array.from({length: n + 1}, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  // orang lidi: kepala, badan, tangan, kaki
  const orang = (x: number, y: number, k: number, warna = '240,240,232') => {
    kapur(6, 0.92, warna);
    garis(busur(x, y - 70, 18, 18, 0, Math.PI * 2, 24), prog(k, 0, 0.4));
    garis([[x, y - 52], [x, y + 5]], prog(k, 0.3, 0.6));
    garis([[x - 26, y - 30], [x, y - 40], [x + 26, y - 30]], prog(k, 0.5, 0.8));
    garis([[x - 20, y + 50], [x, y + 5], [x + 20, y + 50]], prog(k, 0.7, 1));
  };

  if (t < pre(T.fenomena) || t >= pre(T.hasilnya)) {
    // materi presentasi Arti: grafik batang tanpa tulisan
    kapur(7); garis([[560, 560], [1000, 560]], 1); garis([[560, 560], [560, 220]], 1);
    [[620, 380], [720, 300], [820, 420], [920, 250]].forEach(([x, y]) => { kapur(6); garis([[x - 30, 560], [x - 30, y], [x + 30, y], [x + 30, 560]], 1); });
    kapur(5, 0.7, '255,211,77'); garis([[600, 400], [720, 320], [820, 440], [930, 270]], 1);
  } else if (t < pre(T.dalam)) {
    // judul ILUSI TRANSPARANSI dan kepala kaca
    const kk = prog(t, T.fenomena, T.fenomena + 1.0);
    kapur(7); garis(busur(768, 230, 95, 105, Math.PI * 0.5, Math.PI * 2.5, 60), kk);
    kapur(4, 0.7); for (let i = 0; i < 3; i++) garis([[720 + i * 18, 180 + i * 8], [745 + i * 18, 160 + i * 8]], prog(kk, 0.6, 1));
    // tanda tanya di dalam kepala kaca
    if (t >= T.fenomena + 0.6) teks('?', 768, 238, 92, prog(t, T.fenomena + 0.6, T.fenomena + 1.0), '255,211,77');
    if (t >= T.ilusi2 - 0.1) teks('ILUSI', 768, 430, 104, prog(t, T.ilusi2 - 0.1, T.ilusi2 + 0.3));
    if (t >= T.transparansi - 0.1) teks('TRANSPARANSI', 768, 545, 64, prog(t, T.transparansi - 0.1, T.transparansi + 0.35), '255,211,77');
  } else {
    // riset: 8 pembicara, sebagian diberi tahu, lalu tampil
    const xs = [520, 590, 660, 730, 840, 910, 980, 1050];
    xs.forEach((x, i) => orang(x, 410, prog(t, T.dalam + i * 0.12, T.dalam + i * 0.12 + 0.5), i < 4 && t >= T.sebagian ? '255,211,77' : '240,240,232'));
    if (t >= T.sebagian) {
      const a = prog(t, T.sebagian, T.sebagian + 0.35);
      kapur(6, a, '255,211,77'); garis([[495, 480], [495, 500], [755, 500], [755, 480]], a);
      teks('SEBAGIAN', 625, 540, 36, a, '255,211,77');
    }
    if (t >= T.diberitahu - 0.1) {
      const a = prog(t, T.diberitahu - 0.1, T.diberitahu + 0.35);
      g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,211,77,0.95)'; g.beginPath(); g.roundRect(480, 150, 290, 100, 18); g.fill();
      g.fillStyle = '#28402f'; g.font = '900 30px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ILUSI', 625, 183); g.fillText('TRANSPARANSI', 625, 220); g.restore();
      kapur(5, a, '255,211,77'); [520, 590, 660, 730].forEach((x) => garis([[x, 258], [x, 300]], a));
    }
    if (t >= T.sebelum - 0.05) {
      const a = prog(t, T.sebelum - 0.05, T.sebelum + 0.4);
      kapur(6, a, '255,211,77'); garis([[640, 590], [1010, 590]], a); garis([[985, 572], [1012, 590], [985, 608]], prog(a, 0.7, 1));
      teks('LALU TAMPIL', 825, 630, 34, a, '255,211,77');
    }
  }
};

// ---------- kamera ----------
const PAPAN_KOSONG: StatusPapan = {sumbu: 0, naik: 0, turun: 0, lingkar: 0, panah: 0, labelPresentasi: 0, coret: 0, kuning: 0, nomor: -1, centang: 0};
const kameraAt = (t: number) => {
  const s = shotAt(t);
  const dur = s.nama === 'akhir' ? Math.max(0.1, DURASI - 0.15 - VO_DUR) : s.t1 - s.t0;
  let pos: V3, lihat: V3;
  if (s.nama === 'akhir') {
    // tarik mundur ke frame pembuka supaya video berputar mulus
    const k = ease(prog(t, VO_DUR - 0.2, VO_DUR - 0.2 + dur));
    pos = lv(s.pos, AWAL, k);
    lihat = lv(s.lihat as V3, LIHAT_KELAS, k);
    const fov = lerp(s.fov, 46, k);
    const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 80);
    cam.position.set(...pos); cam.lookAt(...lihat); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); cam.userData.fokus = lihat;
    return cam;
  }
  const k = ease(prog(t, s.t0, s.t0 + dur));
  pos = s.pos2 ? lv(s.pos, s.pos2, k) : s.pos;
  lihat = s.lihat === 'P' ? KEPALA_ARTI : s.lihat;
  let fov = s.fov;
  if (s.fov2) { const kc = prog(t, T.balik - 0.02, T.balik + 0.4); fov = Math.exp(lerp(Math.log(s.fov), Math.log(s.fov2), kc * kc * kc)); }
  const dr = 0.01;
  const p2: V3 = [pos[0] + dr * Math.sin(t * 0.9), pos[1] + dr * Math.sin(t * 1.3 + 1), pos[2] + dr * Math.cos(t * 0.7)];
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 80);
  cam.position.set(...p2); cam.lookAt(...lihat);
  const roll = (s.roll || 0) * Math.sin(t * 0.7);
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
  const kuat = s.nama.startsWith('papan') || s.nama === 'mic-crash' ? 0.6 : s.nama === 'mata' ? 2.2 : 1.4;
  return (
    <EffectComposer multisampling={4}>
      <DepthOfField target={new THREE.Vector3(...f)} focalLength={0.04} bokehScale={kuat} height={960} />
      <Vignette offset={0.35} darkness={0.22 + 0.4 * subjektif(t)} />
    </EffectComposer>
  );
};

// ---------- lampu sorot saat "maaf, saya grogi" membocorkan ----------
const Sorot: React.FC<{k: number}> = ({k}) => {
  const target = useMemo(() => { const o = new THREE.Object3D(); o.position.set(ARTI[0], 0.9, ARTI[2]); return o; }, []);
  if (k <= 0) return null;
  return (
    <group>
      <primitive object={target} />
      <spotLight position={[ARTI[0], 3.9, ARTI[2] + 0.6]} target={target} angle={0.32} penumbra={0.5} intensity={18 * k} distance={7} color="#fff4c8" />
      <mesh position={[ARTI[0], 2.3, ARTI[2] + 0.3]} rotation={[0.18, 0, 0]}>
        <coneGeometry args={[0.72, 3.2, 40, 1, true]} />
        <meshBasicMaterial color="#fff6c8" transparent opacity={0.16 * k} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
};

// ---------- dunia 3D ----------
export const Dunia: React.FC<{t: number}> = ({t}) => {
  const kayu = useLoader(THREE.TextureLoader, staticFile(`${P}/tex/kayu_panggung.jpg`));
  const s = shotAt(t);
  const a = arti(t);
  const ds = dosenAt(t);
  const papanKhusus = useMemo(() => gambarPapanEP03(t), [t]);
  const sorot = t >= T.kamu3 - 0.05 && t < pre(T.sekarang) ? prog(t, T.kamu3 - 0.05, T.kamu3 + 0.25) : 0;
  return (
    <>
      <color attach="background" args={['#cfe9ff']} />
      <KameraRig t={t} />
      <hemisphereLight args={['#eaf5ff', '#b08a60', 1.05 - 0.4 * sorot]} />
      <ambientLight intensity={0.32 - 0.12 * sorot} />
      <directionalLight position={[4, 5, 6]} intensity={0.9} color="#fff6e8" />
      <directionalLight position={[-7, 6.2, 2.0]} intensity={5.2 - 2.2 * sorot} color="#fff1d6" castShadow
        shadow-mapSize-width={4096} shadow-mapSize-height={4096} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0003} shadow-radius={1.2} />
      <directionalLight position={[2, 4.5, -8]} intensity={1.5} color="#dfeeff" />
      <pointLight position={[1.5, 3.6, -1]} intensity={5} distance={9} color="#ffe2b0" />
      <Kelas papan={PAPAN_KOSONG} tahun={2026} stempel={0} tumpukan={0} kartu={0} t={t} kayu={kayu} papanKhusus={papanKhusus} />
      <Sorot k={sorot} />
      {s.nama !== 'mata' && (
        <Tokoh pos={ARTI} rotY={a.rotY} baju={BAJU_ARTI} warnaRambut="#141414" rambut="firas" kedip={kedip(t, 1)} pose="berdiri" fase={t * 3} ekspresi={a.ekspresi}
          mulut={a.mulut} lenganKiri={a.lk} lenganKanan={a.lr} gemetar={a.gemetar} miring={a.miring} pantul={a.pantul} angguk={a.angguk}>
          {a.lk === 'pegang' && a.lr === 'pegang' ? <group position={[0, 0.06, 0.03]}><CatatanProp /></group> : null}
        </Tokoh>
      )}
      <Tokoh pos={DOSEN} rotY={0.5} baju={BAJU_DOSEN} warnaRambut="#cfcfcf" rambut="samping" kacamata kumis kedip={kedip(t, 2)} pose="berdiri" ekspresi={ds.e}
        lenganKiri={ds.lk} lenganKanan={ds.lr} angguk={ds.angguk} fase={t * 2}>
        {ds.jurnal ? <group position={[0, 0.22, -0.05]}><JurnalProp stempel={prog(t, T.mengujinya, T.mengujinya + 0.18)} isi={{kepala: 'JOURNAL OF EXPERIMENTAL SOCIAL PSYCHOLOGY', tahun: '2003', penulis: 'Savitsky · Gilovich', stempel: 'DIUJI'}} /></group> : null}
      </Tokoh>
      {SISWA.map((p, i) => {
        const st = siswaAt(i, t);
        return (
          <Tokoh key={i} pos={[p.x, 0, p.z + 0.2]} rotY={Math.PI + Math.sin(t * 0.5 + i) * 0.05} baju={p.baju} warnaRambut={p.wr} rambut={p.rambut} kedip={kedip(t, i + 3)} pose="duduk"
            ekspresi={st.e} mulut={st.mulut} fase={t + i} tolehY={st.toleh} angguk={st.angguk} />
        );
      })}
      <Fokus t={t} />
    </>
  );
};

// ---------- overlay 2D ----------
const proyek = (cam: THREE.Camera, v: V3) => { const p = new THREE.Vector3(...v).project(cam); return {x: ((p.x + 1) / 2) * W, y: ((1 - p.y) / 2) * H}; };
const radiusLayar = (cam: THREE.PerspectiveCamera, v: V3, r: number) => {
  const c = proyek(cam, v);
  const kanan = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion).multiplyScalar(r);
  const e = proyek(cam, [v[0] + kanan.x, v[1] + kanan.y, v[2] + kanan.z]);
  return Math.hypot(e.x - c.x, e.y - c.y);
};
const KUNING = '#ffd34d', OREN = '#F55000', GELAP = '#171A18', HIJAU = '#3cb371', MERAH = '#e0483e', KREM = '#fffaf0';
const FONT = 'Inter, DejaVu Sans, sans-serif';
let kanvasUkur: CanvasRenderingContext2D | null = null;
const ukur = (teks: string, size: number, berat = 900) => {
  if (!kanvasUkur) kanvasUkur = document.createElement('canvas').getContext('2d');
  kanvasUkur!.font = `${berat} ${size}px ${FONT}`;
  return kanvasUkur!.measureText(teks).width;
};
const BAYANG: React.CSSProperties = {filter: 'drop-shadow(0 8px 0 rgba(0,0,0,0.16)) drop-shadow(0 16px 22px rgba(0,0,0,0.16))'};
// pil dan kartu: lebar mengikuti teks yang diukur, jadi teks tidak pernah keluar dari kotak
type PilProps = {teks: string; size: number; bg: string; fg: string; garis?: string; ikon?: React.ReactNode; ikonW?: number; padX?: number; h?: number; rx?: number; kiri?: boolean; maxW?: number; minW?: number};
const Pil: React.FC<PilProps> = ({teks, size, bg, fg, garis = GELAP, ikon, ikonW = 0, padX = 36, h, rx, kiri, maxW = 790, minW = 0}) => {
  const jarakIkon = ikon ? ikonW + 18 : 0;
  let fs = size, tw = ukur(teks, fs);
  while (tw + padX * 2 + jarakIkon > maxW && fs > 20) { fs -= 1; tw = ukur(teks, fs); }
  const tinggi = h ?? Math.round(size * 2.4);
  const lebar = Math.max(minW, Math.ceil(tw + padX * 2 + jarakIkon));
  const x0 = kiri ? 0 : -lebar / 2;
  return (
    <g style={BAYANG}>
      <rect x={x0} y={-tinggi / 2} width={lebar} height={tinggi} rx={rx ?? tinggi / 2} fill={bg} stroke={garis} strokeWidth={6} />
      {ikon && <g transform={`translate(${x0 + padX + ikonW / 2} 0)`}>{ikon}</g>}
      <text x={x0 + padX + jarakIkon} y={fs * 0.35} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{teks}</text>
    </g>
  );
};
const PUSAT = W / 2 - 60; // pusat horizontal kartu, 230 px kanan tetap kosong
const SOROT = new Set(['grogi', 'ilusi', '2003', 'transparansi', 'jelas', 'tenang', 'baik', 'penonton', 'mengungkapkan', 'gemetar', 'goyang', 'merah', 'komentar']);
const SEMBUNYI_CAPTION = (t: number) => shotAt(t).nama === 'pilihan' || shotAt(t).nama === 'akhir';
// kartu pilihan di akhir
const PILIHAN: {teks: string; t: number; ikon: 'tangan' | 'suara' | 'muka'}[] = [
  {teks: 'TANGAN GEMETAR', t: T.tangan, ikon: 'tangan'},
  {teks: 'SUARA GOYANG', t: T.suara, ikon: 'suara'},
  {teks: 'MUKA MERAH', t: T.muka, ikon: 'muka'},
];
const Ikon: React.FC<{jenis: 'tangan' | 'suara' | 'muka' | 'komen'; t: number}> = ({jenis, t}) => {
  if (jenis === 'tangan') {
    const g = Math.sin(t * 40) * 4;
    return (
      <g transform={`translate(${g} 0)`}>
        <path d="M-18,26 L-18,-6 Q-18,-12 -12,-12 L-12,-26 Q-12,-32 -6,-32 Q0,-32 0,-26 L0,-30 Q0,-36 6,-36 Q12,-36 12,-30 L12,-22 Q12,-28 18,-28 Q24,-28 24,-22 L24,14 Q24,30 6,30 L-8,30 Q-18,30 -18,26 Z" fill="#fff" stroke={GELAP} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-34,-14 l-8,-6 M-34,4 l-10,0 M38,-14 l8,-6 M38,4 l10,0" stroke={GELAP} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  }
  if (jenis === 'suara') return <path d={`M-40,0 ${Array.from({length: 9}, (_, i) => `L${-40 + i * 10},${(i % 2 ? -1 : 1) * (6 + 14 * Math.abs(Math.sin(t * 9 + i)))}`).join(' ')} L50,0`} fill="none" stroke={GELAP} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />;
  if (jenis === 'muka') return (
    <g>
      <circle r={32} fill="#fff" stroke={GELAP} strokeWidth={5} />
      <ellipse cx={-16} cy={8} rx={9} ry={5} fill="#f08278" /><ellipse cx={16} cy={8} rx={9} ry={5} fill="#f08278" />
      <circle cx={-10} cy={-6} r={4} fill={GELAP} /><circle cx={10} cy={-6} r={4} fill={GELAP} />
      <path d="M-8,16 q8,5 16,0" stroke={GELAP} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <path d="M-30,-22 h60 a10,10 0 0 1 10,10 v30 a10,10 0 0 1 -10,10 h-34 l-16,14 v-14 h-10 a10,10 0 0 1 -10,-10 v-30 a10,10 0 0 1 10,-10 z" fill="#fff" stroke={GELAP} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-14} cy={3} r={4} fill={GELAP} /><circle cx={0} cy={3} r={4} fill={GELAP} /><circle cx={14} cy={3} r={4} fill={GELAP} />
    </g>
  );
};
// label jendela bidik: KAMERA KEPALAMU / KAMERA PENONTON
const LabelKamera: React.FC<{teks: string; warna: string; k: number; t: number}> = ({teks, warna, k, t}) => (
  <g opacity={k} transform={`translate(64 300) scale(${(0.7 + 0.3 * k).toFixed(3)})`}>
    <Pil kiri teks={teks} size={34} bg="rgba(17,17,17,0.82)" fg="#fff" garis="rgba(255,255,255,0.9)" padX={26} h={70}
      ikon={<circle r={11} fill={warna} opacity={Math.sin(t * 6) > -0.3 ? 1 : 0.3} />} ikonW={22} />
  </g>
);
const Siku: React.FC<{warna: string; k: number}> = ({warna, k}) => (
  <g opacity={k} stroke={warna} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M52,250 v-56 h56" /><path d={`M${W - 52},250 v-56 h-56`} /><path d="M52,1540 v56 h56" /><path d={`M${W - 52},1540 v56 h-56`} />
  </g>
);
// pecahan kaca merah saat ilusi runtuh
const PECAHAN: {pts: [number, number][]; cx: number; cy: number; d: number; arah: number}[] = (() => {
  const titik: [number, number][] = [[0, 0], [W, 0], [W, H], [0, H]];
  const pusat: [number, number] = [W / 2 + 40, H / 2 - 120];
  const tepi: [number, number][] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.35;
    const r = 3000;
    tepi.push([clamp(pusat[0] + Math.cos(a) * r, -50, W + 50), clamp(pusat[1] + Math.sin(a) * r, -50, H + 50)]);
  }
  void titik;
  return tepi.map((p, i) => {
    const q = tepi[(i + 1) % tepi.length];
    const pts: [number, number][] = [pusat, p, q];
    return {pts, cx: (pusat[0] + p[0] + q[0]) / 3, cy: (pusat[1] + p[1] + q[1]) / 3, d: (i % 5) * 0.05, arah: i % 2 ? 1 : -1};
  });
})();
// 30 pasang mata di kegelapan
const MATA: {x: number; y: number; s: number; t: number}[] = (() => {
  let sd = 11; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const out: {x: number; y: number; s: number; t: number}[] = [];
  let n = 0;
  while (out.length < 30 && n < 2000) {
    n++;
    const x = 80 + r() * (W - 160), y = 260 + r() * 1300;
    const dx = (x - W / 2) / (W / 2), dy = (y - 980) / 700;
    if (dx * dx + dy * dy < 0.5) continue;
    if (y < 400 && x < 640) continue; // jangan di belakang label kamera
    if (out.some((o) => Math.hypot(o.x - x, o.y - y) < 150)) continue;
    out.push({x, y, s: 0.7 + r() * 0.6, t: 0});
  }
  out.forEach((o, i) => (o.t = lerp(T.n30b, T.semuanya + 0.2, i / 29)));
  return out;
})();

const Overlay: React.FC<{t: number}> = ({t}) => {
  const cam = kameraAt(t);
  const el: React.ReactNode[] = [];
  const s = shotAt(t);
  const sub = subjektif(t);

  // kamera kepalamu: merah, gelap di tepi
  if (sub > 0) {
    el.push(<rect key="merah" x={0} y={0} width={W} height={H} fill="url(#merahKepala)" opacity={0.85 * sub} />);
  }
  // 30 pasang mata
  if (s.nama === 'mata' || (s.nama === 'mic-crash' && t < T.balik)) {
    MATA.forEach((m, i) => {
      const k = outBack(prog(t, m.t, m.t + 0.2), 2.2);
      if (k <= 0) return;
      const kd = ((t + i * 0.37) % 2.9) < 0.12 ? 0.15 : 1;
      const lx = clamp((W / 2 - m.x) / 60, -9, 9), ly = clamp((980 - m.y) / 80, -6, 6);
      el.push(
        <g key={`m${i}`} transform={`translate(${m.x} ${m.y}) scale(${(m.s * k).toFixed(3)})`}>
          {[-34, 34].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0) scale(1 ${kd})`}>
              <ellipse rx={28} ry={20} fill="#fff8f0" stroke="#2a0a0a" strokeWidth={5} />
              <circle cx={lx} cy={ly} r={10} fill="#1a0505" />
              <circle cx={lx + 3} cy={ly - 3} r={3} fill="#fff" />
            </g>
          ))}
        </g>,
      );
    });
  }
  // pecahan kaca: retak di "ternyata", runtuh di "ilusi"
  if (s.nama === 'ilusi' && t < T.ilusi + 1.2) {
    const retak = prog(t, T.ternyata - 0.05, T.ternyata + 0.25);
    PECAHAN.forEach((p, i) => {
      const jatuh = clamp((t - T.ilusi - p.d) / 0.9);
      const dy = 1900 * jatuh * jatuh, rot = p.arah * 50 * jatuh;
      const op = 1 - jatuh;
      if (op <= 0) return;
      el.push(
        <g key={`p${i}`} transform={`translate(0 ${dy.toFixed(1)}) rotate(${rot.toFixed(1)} ${p.cx} ${p.cy})`} opacity={op}>
          <path d={`M${p.pts.map(([x, y]) => `${x},${y}`).join(' L')} Z`} fill="rgba(120,10,16,0.42)" stroke="#ffffff" strokeWidth={3.5 * retak} strokeOpacity={0.75} strokeLinejoin="round" />
        </g>,
      );
    });
  }
  // label kamera
  if (sub > 0 || s.nama === 'ilusi' && t < T.ilusi) {
    el.push(<Siku key="siku-m" warna="#ff5a5a" k={1} />);
    el.push(<LabelKamera key="lk-m" teks="KAMERA KEPALAMU" warna="#ff3b3b" k={1} t={t} />);
  } else if ((s.nama === 'ilusi' && t >= T.ilusi) || s.nama === 'lihat' || s.nama === 'bilang') {
    const t0 = s.nama === 'ilusi' ? T.ilusi : s.t0;
    const k = outBack(prog(t, t0, t0 + 0.3));
    el.push(<Siku key="siku-p" warna="#7CFFB2" k={k} />);
    el.push(<LabelKamera key="lk-p" teks="KAMERA PENONTON" warna="#3cff8a" k={k} t={t} />);
  }

  // kartu hook sejak frame pertama
  if (t < pre(T.tanganmu)) {
    const keluar = prog(t, pre(T.tanganmu) - 0.3, pre(T.tanganmu));
    el.push(
      <g key="hook" opacity={1 - keluar} transform={`translate(${W / 2} ${1330 + 40 * keluar}) rotate(-2)`}>
        <g transform="translate(0 -108)"><Pil teks="PRESENTASI · 30 ORANG" size={30} bg={GELAP} fg="#fff" garis="#fff" padX={28} h={58} /></g>
        <Pil teks={'STOP BILANG "MAAF, SAYA GROGI"'} size={46} bg={KUNING} fg={GELAP} padX={40} h={118} rx={30} maxW={940} />
      </g>,
    );
  }
  // gelembung "Maaf, saya grogi..." dari Arti, dicoret di awal; muncul lagi di "jadi, saat kamu bilang"
  const gelembung = (t0: number, t1: number, coret: boolean, key: string) => {
    if (t < t0 || t >= t1) return;
    const p = proyek(cam, [KEPALA_ARTI[0], 1.95, KEPALA_ARTI[2]]);
    const k = outBack(prog(t, t0, t0 + 0.25));
    const kel = prog(t, t1 - 0.2, t1);
    const tw = ukur('Maaf, saya grogi...', 50, 800);
    const lw = tw / 2 + 44;
    const x = clamp(p.x + 150, lw + 40, W - 230 - lw), y = clamp(p.y - 40, 380, 1100);
    el.push(
      <g key={key} opacity={1 - kel} transform={`translate(${x} ${y}) scale(${k.toFixed(3)})`} style={BAYANG}>
        <path d={`M${-lw + 30},-62 H${lw - 30} A30,30 0 0 1 ${lw},-32 V32 A30,30 0 0 1 ${lw - 30},62 H${-lw + 150} L${-lw + 100},104 V62 H${-lw + 30} A30,30 0 0 1 ${-lw},32 V-32 A30,30 0 0 1 ${-lw + 30},-62 Z`} fill="#fff" stroke={GELAP} strokeWidth={7} strokeLinejoin="round" />
        <text x={0} y={17} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={GELAP}>Maaf, saya grogi...</text>
        {coret && (() => {
          const kc = prog(t, T.berhenti + 0.05, T.berhenti + 0.3);
          return (
            <g transform={`scale(${outBack(kc, 2.6).toFixed(3)})`} opacity={kc > 0 ? 1 : 0}>
              <path d={`M${-lw + 24},-48 L${lw - 24},48 M${lw - 24},-48 L${-lw + 24},48`} stroke={OREN} strokeWidth={22} strokeLinecap="round" />
            </g>
          );
        })()}
      </g>,
    );
  };
  gelembung(0, pre(T.n30), true, 'gel1');
  gelembung(T.maaf2 - 0.25, T.kamu3 + 0.5, false, 'gel2');

  // hitungan 30 orang
  if (s.nama === 'siswa') {
    const k = outBack(prog(t, pre(T.n30), T.n30 + 0.2));
    const n = Math.round(lerp(1, 30, ease(prog(t, T.n30, T.n30 + 0.8))));
    el.push(
      <g key="n30" transform={`translate(${PUSAT} 470) scale(${k.toFixed(3)})`}>
        <Pil teks={`${String(n).padStart(2, '0')} ORANG`} size={72} bg={OREN} fg="#fff" garis="#fff" padX={44} h={132} rx={34} />
      </g>,
    );
  }
  // garis getar di tangan
  if (s.nama === 'tangan' || (s.nama === 'pilihan' && t >= T.tangan - 0.05 && t < T.suara - 0.05)) {
    const p = proyek(cam, [ARTI[0], 1.02, ARTI[2] + 0.15]);
    const r = s.nama === 'tangan' ? 300 : 210;
    for (let i = 0; i < 4; i++) {
      const sisi = i % 2 ? 1 : -1, dy = (i < 2 ? -1 : 1) * 50;
      const j = Math.sin(t * 38 + i) * 8;
      el.push(<path key={`g${i}`} d={`M${p.x + sisi * r + j},${p.y + dy - 30} q${sisi * 24},30 0,60`} fill="none" stroke={GELAP} strokeWidth={9} strokeLinecap="round" opacity={0.85} />);
    }
  }
  // gelombang suara goyang dari mulut
  if (s.nama === 'suara' || (s.nama === 'pilihan' && t >= T.suara - 0.05 && t < T.muka - 0.05)) {
    const p = proyek(cam, [KEPALA_ARTI[0], 1.32, KEPALA_ARTI[2] + 0.3]);
    for (let i = 0; i < 3; i++) {
      const kk = ((t * 1.4 - i * 0.33) % 1 + 1) % 1;
      const x0 = p.x + 120 + 220 * kk;
      const pts = Array.from({length: 12}, (_, j) => `${j ? 'L' : 'M'}${x0 + Math.sin(j * 1.3 + t * 20) * 14 * (1 + kk)},${p.y - 110 * (1 + kk) + j * 20 * (1 + kk)}`).join(' ');
      el.push(<path key={`s${i}`} d={pts} fill="none" stroke="#8fe3ff" strokeWidth={12 * (1 - kk) + 3} opacity={1 - kk} strokeLinecap="round" strokeLinejoin="round" />);
    }
  }
  // pipi merah
  if (s.nama === 'pilihan' && t >= T.muka - 0.05) {
    const k = prog(t, T.muka - 0.05, T.muka + 0.3);
    const pk = proyek(cam, [KEPALA_ARTI[0], 1.36, KEPALA_ARTI[2] + 0.3]);
    const rr = radiusLayar(cam, KEPALA_ARTI, 0.36);
    [-1, 1].forEach((sisi) => el.push(<ellipse key={`pipi${sisi}`} cx={pk.x + sisi * rr * 0.45} cy={pk.y} rx={rr * 0.18} ry={rr * 0.1} fill="#ff6a6a" opacity={0.55 * k} />));
  }
  // kartu bukti: garis aksen di dalam kartu (dipotong klip), satu bingkai
  if (s.nama === 'jurnal' && t >= T.th2003 - 0.1) {
    const k = outBack(prog(t, T.th2003 - 0.1, T.th2003 + 0.2));
    const lebar = Math.ceil(Math.max(ukur('Savitsky dan Gilovich · 2003', 44), ukur('Journal of Experimental Social Psychology', 28, 600)) + 84);
    el.push(
      <g key="bukti" transform={`translate(64 352) scale(${k.toFixed(3)})`} style={BAYANG}>
        <clipPath id="klipBukti"><rect x={0} y={0} width={lebar} height={150} rx={24} /></clipPath>
        <rect x={0} y={0} width={lebar} height={150} rx={24} fill={KREM} />
        <rect x={0} y={0} width={16} height={150} fill={OREN} clipPath="url(#klipBukti)" />
        <rect x={0} y={0} width={lebar} height={150} rx={24} fill="none" stroke={GELAP} strokeWidth={6} />
        <text x={46} y={66} fontFamily={FONT} fontWeight={900} fontSize={44} fill={GELAP}>Savitsky dan Gilovich · 2003</text>
        <text x={46} y={114} fontFamily={FONT} fontWeight={600} fontSize={28} fill="#5a5a5a">Journal of Experimental Social Psychology</text>
      </g>,
    );
  }
  // meteran: yang kamu rasa lawan yang mereka lihat (ilustrasi, tanpa angka)
  if (s.nama === 'rasa' || s.nama === 'lihat') {
    const k = outBack(prog(t, s.t0, s.t0 + 0.3));
    const isi1 = s.nama === 'rasa' ? ease(prog(t, T.terlihat - 0.2, T.terlihat + 0.6)) * 0.92 : 0.92;
    const isi2 = s.nama === 'lihat' ? ease(prog(t, T.melihat - 0.1, T.tenang + 0.2)) * 0.4 : 0;
    const BW = 680;
    const baris = (y: number, label: string, isi: number, warna: string) => (
      <g key={label} transform={`translate(0 ${y})`}>
        <text x={40} y={0} fontFamily={FONT} fontWeight={900} fontSize={32} fill={GELAP}>{label}</text>
        <rect x={40} y={20} width={BW} height={46} rx={23} fill="#ece5d6" />
        {isi > 0.01 && <rect x={40} y={20} width={Math.max(46, BW * isi)} height={46} rx={23} fill={warna} />}
        <rect x={40} y={20} width={BW} height={46} rx={23} fill="none" stroke={GELAP} strokeWidth={5} />
      </g>
    );
    const tinggi = s.nama === 'lihat' ? 266 : 136;
    el.push(
      <g key="meter" transform={`translate(64 360) scale(${k.toFixed(3)})`} style={BAYANG}>
        <rect x={0} y={0} width={760} height={tinggi} rx={26} fill={KREM} stroke={GELAP} strokeWidth={6} />
        {baris(56, 'GUGUP YANG KAMU RASA', isi1, MERAH)}
        {s.nama === 'lihat' && baris(186, 'YANG MEREKA LIHAT', isi2, HIJAU)}
        <text x={720} y={56} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#9a9488">ILUSTRASI</text>
      </g>,
    );
  }
  // kepala kaca: isi kepala terlihat, lalu membeku dan hilang ("padahal, belum tentu")
  if (s.nama === 'kepala-kaca') {
    const c = proyek(cam, [KEPALA_ARTI[0], 1.45, KEPALA_ARTI[2]]);
    const rr = radiusLayar(cam, [KEPALA_ARTI[0], 1.45, KEPALA_ARTI[2]], 0.37);
    const kaca = prog(t, T.kepalamu - 0.15, T.kepalamu + 0.35);
    const buram = prog(t, T.padahal, T.padahal + 0.4);
    const hilang = prog(t, T.padahal + 0.45, T.padahal + 0.9);
    if (kaca > 0 && hilang < 1) {
      const detak = 1 + 0.12 * Math.max(0, Math.sin(t * 9));
      const spiral = Array.from({length: 60}, (_, i) => { const a = i * 0.32; const r = rr * (0.03 + 0.0042 * i); return `${i ? 'L' : 'M'}${(c.x + rr * 0.05 + Math.cos(a) * r).toFixed(1)},${(c.y - rr * 0.48 + Math.sin(a) * r * 0.8).toFixed(1)}`; }).join(' ');
      el.push(
        <g key="kaca" opacity={kaca * (1 - hilang)}>
          <defs>
            <radialGradient id="kacaIsi" cx="38%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#f2fbff" stopOpacity={0.9} /><stop offset="100%" stopColor="#a9dcf5" stopOpacity={0.88} />
            </radialGradient>
          </defs>
          <circle cx={c.x} cy={c.y} r={rr} fill="url(#kacaIsi)" />
          <g opacity={1 - buram}>
            <path transform={`translate(${c.x - rr * 0.32} ${c.y + rr * 0.12}) scale(${(rr / 165 * detak).toFixed(3)})`} d="M0,30 C-60,-10 -40,-70 0,-40 C40,-70 60,-10 0,30 Z" fill={MERAH} stroke={GELAP} strokeWidth={5} strokeLinejoin="round" />
            <text x={c.x + rr * 0.33} y={c.y + rr * 0.18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={rr * 0.5} fill={OREN} stroke={GELAP} strokeWidth={4} paintOrder="stroke">!!</text>
            <path d={spiral} fill="none" stroke={GELAP} strokeWidth={5} strokeLinecap="round" />
            <path transform={`translate(${c.x + rr * 0.02} ${c.y + rr * 0.52})`} d="M0,-18 C10,0 14,8 0,14 C-14,8 -10,0 0,-18 Z" fill="#8fe3ff" stroke={GELAP} strokeWidth={4} strokeLinejoin="round" />
          </g>
          <circle cx={c.x} cy={c.y} r={rr} fill="#f4f7f8" opacity={0.93 * buram} />
          <circle cx={c.x} cy={c.y} r={rr} fill="none" stroke="#fff" strokeWidth={7} />
          <path d={`M${c.x - rr * 0.62},${c.y - rr * 0.42} A${rr * 0.78},${rr * 0.78} 0 0 1 ${c.x + rr * 0.05},${c.y - rr * 0.78}`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>,
      );
    }
    if (t >= T.belum2 - 0.1) {
      const k = outBack(prog(t, T.belum2 - 0.1, T.belum2 + 0.2));
      el.push(<g key="tertutup" transform={`translate(${PUSAT} 430) scale(${k.toFixed(3)})`}><Pil teks="DARI LUAR TERTUTUP" size={48} bg={GELAP} fg="#fff" garis="#fff" h={120} rx={30} /></g>);
    }
  }
  // lencana hasil
  const lencana = (key: string, teks: string, y: number, t0: number, warna: string, ikon: 'naik' | 'centang', minW = 0) => {
    const k = outBack(prog(t, t0, t0 + 0.25), 2.2);
    if (k <= 0) return;
    const gIkon = (
      <g>
        <circle r={34} fill={warna} stroke={GELAP} strokeWidth={5} />
        {ikon === 'naik'
          ? <path d="M0,16 v-32 M-15,-2 l15,-15 l15,15" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M-15,0 l11,11 l20,-22" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    );
    el.push(<g key={key} transform={`translate(${PUSAT} ${y}) scale(${k.toFixed(3)})`}><Pil teks={teks} size={46} bg={KREM} fg={GELAP} ikon={gIkon} ikonW={68} padX={26} h={112} rx={30} minW={minW} /></g>);
  };
  if (s.nama === 'tampil') lencana('lb', 'DINILAI LEBIH BAIK', 470, T.dinilai - 0.1, HIJAU, 'naik');
  if (s.nama === 'diri' || s.nama === 'angguk') lencana('ld', 'DIRI SENDIRI', 430, s.nama === 'diri' ? T.diri - 0.1 : s.t0, HIJAU, 'centang', 440);
  if (s.nama === 'angguk') lencana('lp', 'PENONTON', 566, T.penonton2 - 0.1, HIJAU, 'centang', 440);
  // tanda seru di atas kepala siswa saat mereka baru sadar
  if (s.nama === 'sadar') {
    SISWA.forEach((p, i) => {
      const k = outBack(prog(t, T.kamu3 + 0.1 + i * 0.05, T.kamu3 + 0.35 + i * 0.05), 2.6);
      if (k <= 0) return;
      const q = proyek(cam, [p.x, 1.75, p.z + 0.2]);
      el.push(
        <g key={`seru${i}`} transform={`translate(${q.x} ${q.y}) scale(${(k * 0.8).toFixed(3)})`}>
          <path d="M-14,-60 h28 l-6,58 h-16 z" fill={OREN} stroke={GELAP} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={18} r={13} fill={OREN} stroke={GELAP} strokeWidth={5} />
        </g>,
      );
    });
    if (t >= T.mengungkapkan - 0.1) {
      const k = outBack(prog(t, T.mengungkapkan - 0.1, T.mengungkapkan + 0.2));
      el.push(<g key="bocor" transform={`translate(${PUSAT} 400) scale(${k.toFixed(3)})`}><Pil teks="KAMU YANG MEMBERI TAHU" size={46} bg={KUNING} fg={GELAP} h={120} rx={30} /></g>);
    }
  }
  // pertanyaan ke penonton
  if ((s.nama === 'tanya' && t >= T.apa - 0.15) || s.nama === 'pilihan' || (s.nama === 'akhir' && t < VO_DUR - 0.1)) {
    const k = outBack(prog(t, T.apa - 0.15, T.apa + 0.15));
    const kel = s.nama === 'akhir' ? prog(t, T.tulis - 0.1, T.tulis + 0.15) : 0;
    if (kel < 1) el.push(<g key="tanya" opacity={1 - kel} transform={`translate(${PUSAT} 400) scale(${k.toFixed(3)})`}><Pil teks="PALING TAKUT KELIHATAN APA?" size={44} bg={GELAP} fg="#fff" garis="#fff" h={120} rx={30} /></g>);
  }
  if (s.nama === 'pilihan' || s.nama === 'akhir') {
    const kelAkhir = prog(t, VO_DUR - 0.1, VO_DUR + 0.4);
    const lebarPil = Math.ceil(Math.max(...PILIHAN.map((pl) => ukur(pl.teks, 50))) + 36 + 100 + 14 + 40);
    PILIHAN.forEach((pl, i) => {
      const k = outBack(prog(t, pl.t - 0.1, pl.t + 0.2), 2.2);
      if (k <= 0) return;
      const aktif = t >= pl.t - 0.1 && (i === 2 || t < PILIHAN[i + 1].t - 0.1) && s.nama === 'pilihan';
      el.push(
        <g key={`pl${i}`} opacity={1 - kelAkhir} transform={`translate(${PUSAT} ${1090 + i * 146}) scale(${(k * (aktif ? 1.05 : 1)).toFixed(3)})`} style={BAYANG}>
          <rect x={-lebarPil / 2} y={-56} width={lebarPil} height={112} rx={30} fill={aktif ? KUNING : KREM} stroke={GELAP} strokeWidth={6} />
          <g transform={`translate(${-lebarPil / 2 + 36 + 50} 0) scale(0.92)`}><Ikon jenis={pl.ikon} t={t} /></g>
          <text x={-lebarPil / 2 + 36 + 100 + 14} y={18} fontFamily={FONT} fontWeight={900} fontSize={50} fill={GELAP}>{pl.teks}</text>
        </g>,
      );
    });
    if (s.nama === 'akhir') {
      const k = outBack(prog(t, T.tulis - 0.1, T.tulis + 0.2));
      el.push(<g key="komen" opacity={1 - kelAkhir} transform={`translate(${PUSAT} 400) scale(${k.toFixed(3)})`}><Pil teks="TULIS DI KOMENTAR" size={50} bg={OREN} fg="#fff" garis="#fff" ikon={<g transform="scale(0.9)"><Ikon jenis="komen" t={t} /></g>} ikonW={80} padX={32} h={124} rx={30} /></g>);
    }
  }
  // caption kata demi kata, selalu di lapisan paling atas
  const kata = KATA.find((k, i) => t >= k.s - 0.05 && t < (KATA[i + 1]?.s ?? k.e + 0.6) - 0.05 && t < k.e + 0.7);
  if (kata && t < VO_DUR + 0.1 && !SEMBUNYI_CAPTION(t)) {
    const n = norm(kata.w);
    const kk = outBack(prog(t, kata.s - 0.05, kata.s + 0.08), 2.2);
    const warna = SOROT.has(n) ? KUNING : '#ffffff';
    const capY = t < pre(T.tanganmu) ? 1120 : s.nama.startsWith('papan') || s.nama === 'jurnal' ? 1420 : 1210;
    el.push(
      <text key="cap" x={W / 2} y={capY} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={88}
        fill={warna} stroke="#111" strokeWidth={11} paintOrder="stroke" strokeLinejoin="round"
        transform={`translate(${W / 2} ${capY - 30}) scale(${0.82 + 0.18 * kk}) translate(${-W / 2} ${30 - capY})`} style={{filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))'}}>{kata.w}</text>,
    );
  }
  // kilatan putih
  const kilat = [T.balik + 0.38].map((tf) => { const fr = (t - tf) * FPS; return fr < 0 || fr >= 5 ? 0 : fr < 1 ? 0.85 : 0.85 * Math.pow(1 - (fr - 1) / 4, 1.5); }).reduce((a, b) => Math.max(a, b), 0);
  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="merahKepala" cx="50%" cy="48%" r="70%">
            <stop offset="0%" stopColor="#ff2a2a" stopOpacity={0.12} />
            <stop offset="55%" stopColor="#b3121c" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#1a0204" stopOpacity={0.95} />
          </radialGradient>
        </defs>
        {el}
      </svg>
      {kilat > 0 && <AbsoluteFill style={{backgroundColor: '#fff', opacity: kilat}} />}
    </AbsoluteFill>
  );
};

// ---------- audio ----------
type Sfx = {t: number; f: string; v: number};
// semua SFX memakai versi lembut (_l.wav), volume rendah supaya tidak menimpa suara
const sfx: Sfx[] = [
  {t: T.berhenti + 0.05, f: 'stempel_l.wav', v: 0.2},
  {t: T.n30, f: 'tik_l.wav', v: 0.14}, {t: T.n30 + 0.4, f: 'tik_l.wav', v: 0.12},
  {t: T.belum, f: 'swish_l.wav', v: 0.1},
  {t: pre(T.tanganmu), f: 'whoosh_l.wav', v: 0.12},
  {t: pre(T.suaramu), f: 'swish_l.wav', v: 0.1},
  ...DETAK.map((d) => ({t: d.t, f: 'detak2_l.wav', v: d.v * 0.42})),
  ...MATA.filter((_, i) => i % 5 === 0).map((m) => ({t: m.t, f: 'tik_l.wav', v: 0.08})),
  {t: T.balik - 0.12, f: 'whoosh_cepat_l.wav', v: 0.28},
  {t: T.ternyata, f: 'tik_l.wav', v: 0.15},
  {t: T.ilusi, f: 'kilau_l.wav', v: 0.18},
  {t: pre(T.tahun), f: 'kertas_l.wav', v: 0.16},
  {t: T.th2003 - 0.1, f: 'swish_l.wav', v: 0.1},
  {t: T.mengujinya, f: 'stempel_l.wav', v: 0.16},
  {t: T.terlihat, f: 'whoosh_l.wav', v: 0.1},
  {t: T.tenang, f: 'ding_l.wav', v: 0.12},
  {t: T.fenomena, f: 'kapur_l.wav', v: 0.1},
  {t: T.transparansi, f: 'kapur_l.wav', v: 0.1},
  {t: T.kepalamu, f: 'kilau_l.wav', v: 0.14},
  {t: T.padahal, f: 'swish_l.wav', v: 0.12},
  {t: T.dalam, f: 'kapur_l.wav', v: 0.1},
  {t: T.sebagian, f: 'tik_l.wav', v: 0.12},
  {t: T.diberitahu, f: 'kilau_l.wav', v: 0.14},
  {t: T.sebelum, f: 'swish_l.wav', v: 0.1},
  {t: T.dinilai, f: 'ding_l.wav', v: 0.15},
  {t: T.diri, f: 'tik_l.wav', v: 0.14},
  {t: T.penonton2, f: 'tik_l.wav', v: 0.14},
  {t: T.maaf2 - 0.25, f: 'swish_l.wav', v: 0.1},
  {t: T.kamu3, f: 'whoosh_l.wav', v: 0.16},
  {t: T.mengungkapkan, f: 'ding_l.wav', v: 0.1},
  {t: T.apa, f: 'swish_l.wav', v: 0.12},
  {t: T.tangan, f: 'tik_l.wav', v: 0.16}, {t: T.suara, f: 'tik_l.wav', v: 0.16}, {t: T.muka, f: 'tik_l.wav', v: 0.16},
  {t: T.tulis, f: 'notif_l.wav', v: 0.2},
  {t: VO_DUR, f: 'kilau_l.wav', v: 0.12},
];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sub = subjektif(t);
  const dn = sub > 0 ? denyut(t) : 0;
  const gc = guncang(t);
  const blur = t >= T.balik - 0.06 && t < T.balik + 0.44 ? Math.sin(Math.PI * prog(t, T.balik - 0.06, T.balik + 0.44)) * 6 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{filter: `saturate(${(1 - 0.35 * sub).toFixed(3)}) blur(${blur.toFixed(2)}px)`, transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px) scale(${(1 + 0.03 * dn).toFixed(4)})`}}>
        <ThreeCanvas width={W} height={H} shadows gl={{antialias: true}} camera={{fov: 40, near: 0.05, far: 80}} onCreated={({gl}) => { gl.toneMappingExposure = 1.32; }}>
          <Dunia t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px)`}}><Overlay t={t} /></AbsoluteFill>
      <Audio src={staticFile(`${P}/vo/vo.mp3`)} />
      <Audio src={staticFile(`${P}/sfx/musik_ep03.wav`)} volume={(fr) => { const tt = fr / FPS; const duk = 1 - 0.5 * clamp(voHalus(tt) * 1.6); return tt > VO_DUR ? 0.1 * (1 - prog(tt, VO_DUR, DURASI)) : 0.1 * duk; }} />
      {sfx.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} layout="none">
          <Audio src={staticFile(`${P}/sfx/${x.f}`)} volume={x.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
