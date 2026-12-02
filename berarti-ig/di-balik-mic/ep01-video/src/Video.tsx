// =====================================================================================
//  DI BALIK MIC · EP 01 GUGUP (vertikal 1080x1920, 24 fps)
//  Gaya: dunia 3D hangat + tokoh kartun kepala bulat (meniru 4 referensi di Drive).
//  Struktur shot mengikuti berarti-ig/di-balik-mic/ep01-gugup-animation-direction.md.
//  Semua waktu menempel ke kata VO (scripts/words.json dari faster-whisper).
// =====================================================================================
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import WORDS from '../scripts/words.json';
import ENV from '../scripts/env.json';
import {Tokoh, Ekspresi, Lengan, Pose, Rambut, Baju} from './tokoh';
import {Kelas, PapanKomen, Telepon, StatusPapan, JurnalProp, TumpukanNaskah, KartuProp, KURVA, U_PUNCAK, catmull} from './kelas';
import {EffectComposer, DepthOfField, Vignette, Bloom} from '@react-three/postprocessing';

export const FPS = 24, W = 1080, H = 1920;
const VO_DUR = 63.78;
const BUKA = 0.5; // hentakan wajah kaget sebelum kalender (frame pertama = sampul)
export const DURASI = VO_DUR + 1.5;
const P = 'ep01';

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
const outBack = (k: number, s = 1.8) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
type V3 = [number, number, number];
const lv = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ---------- posisi penting ----------
const KURSI_P: V3 = [0.8, 0, 0.8];
const SPOT_PODIUM: V3 = [2.0, 0, -3.55];
const MIC: V3 = [2.0, 1.2, -2.74];
const DOSEN: V3 = [-1.6, 0, -3.6];
const DEPAN: V3 = [1.6, 0, -1.4];
const JURNAL: V3 = [-2.35, 0.8, -3.25];
const TUMPUKAN: V3 = [-2.8, 0.92, -3.3];

// ---------- SHOT (kamera: posisi awal/akhir, titik lihat awal/akhir, fov) ----------
type Shot = {t0: number; t1: number; nama: string; pos: V3; pos2?: V3; lihat: V3 | 'P' | 'L'; lihat2?: V3; fov: number; fov2?: number; ikutP?: V3; ikutX?: number; roll?: number};
export const T = {
  mahasiswa: w('mahasiswa'), diukur: w('diukur'), tiga: w('3'), kapan: w('kapan'), kamu1: w('kamu', 2), pas: w('pas'), ternyata1: w('ternyata'),
  bukan1: w('bukan'), balik: w('balik'), ternyata2: w('ternyata', 2), gugup2: w('gugup', 3), sebelum1: w('sebelum'),
  waktu1: w('waktu'), dipanggil: w('dipanggil'), waktu2: w('waktu', 2), badan: w('badan'), adrenalin: w('adrenalin'),
  jantung: w('jantung'), kepala: w('kepala'), kosong: w('kosong'), lalu: w('lalu'), mulai2: w('mulai', 2), pelan: w('pelan-pelan'),
  gugupnya: w('gugupnya'), turun: w('turun'), penelitian: w('penelitian'), habituasi: w('habituasi'), penelitian2: w('penelitian', 2), menit: w('menit'), jadi: w('jadi'),
  bukan2: w('bukan', 2), bagian2: w('bagian', 2), kalimat1: w('kalimat'), pertamamu: w('pertamamu'), gak: w('nggak'),
  semuanya: w('semuanya'), hafalin2: w('hafalin', 2), sampai: w('sampai'), sambil: w('sambil'), begitu: w('begitu'),
  keluar: w('keluar'), titik1: w('titik'), lewat: w('lewat'), mau: w('mau'), komen: w('komen'),
  pertama2: w('pertama', 3), aku: w('aku'), dm: w('dm'),
};
const pre = (x: number) => x - 0.12; // potong sedikit sebelum kata

const PAPAN_CAM: V3 = [-0.78, 1.95, -1.45];
const PAPAN_LIHAT: V3 = [-0.72, 1.92, -4.45];
export const SHOTS: Shot[] = [
  {t0: 0, t1: BUKA, nama: 'buka-kaget', pos: [0.78, 1.5, -0.62], pos2: [0.79, 1.5, -0.5], lihat: 'P', fov: 50},
  {t0: BUKA, t1: pre(T.mahasiswa), nama: 'kalender', pos: [2.75, 1.95, 1.0], pos2: [3.15, 1.97, 1.0], lihat: [5.15, 2.0, 1.0], fov: 42},
  {t0: pre(T.mahasiswa), t1: pre(T.kapan), nama: 'kelas-lebar', pos: [3.9, 2.7, 4.7], pos2: [3.4, 2.5, 4.0], lihat: [-0.6, 1.1, -2.8], fov: 50},
  {t0: pre(T.kapan), t1: pre(T.kamu1), nama: 'dosen-dekat', pos: [-0.85, 1.35, -1.6], pos2: [-0.95, 1.35, -1.85], lihat: 'L', fov: 36},
  {t0: pre(T.kamu1), t1: pre(T.pas), nama: 'kamu-duduk', pos: [0.72, 1.45, -0.55], pos2: [0.76, 1.47, -0.4], lihat: 'P', fov: 46, roll: -4},
  {t0: pre(T.pas), t1: pre(T.ternyata1), nama: 'bayangan-podium', pos: [1.6, 1.35, -1.3], pos2: [1.65, 1.35, -1.6], lihat: [2.0, 1.4, -3.45], fov: 40, roll: 7},
  {t0: pre(T.ternyata1), t1: pre(T.balik) - 0.06, nama: 'dosen-bukan', pos: [-0.9, 1.5, -1.75], pos2: [-1.05, 1.5, -2.05], lihat: 'L', fov: 34},
  {t0: pre(T.balik) - 0.06, t1: T.balik + 0.44, nama: 'mic-crash', pos: [2.06, 1.3, -2.15], lihat: MIC, fov: 30, fov2: 5},
  {t0: T.balik + 0.44, t1: pre(T.waktu1), nama: 'papan-dosen', pos: PAPAN_CAM, pos2: [-0.8, 2.08, -1.95], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.waktu1), t1: T.dipanggil - 0.1, nama: 'dosen-panggil', pos: [-0.7, 1.45, -1.6], pos2: [-0.85, 1.45, -1.8], lihat: 'L', fov: 40, roll: -3},
  {t0: T.dipanggil - 0.1, t1: pre(T.waktu2), nama: 'kamu-kaget', pos: [0.78, 1.5, -0.65], lihat: 'P', fov: 50},
  {t0: pre(T.waktu2), t1: pre(T.badan), nama: 'jalan-samping', pos: [1.6, 1.6, -1.6], lihat: 'P', fov: 50, ikutP: [0, 1.6, -2.6], ikutX: 1.6},
  {t0: pre(T.badan), t1: pre(T.jantung), nama: 'jalan-depan', pos: [0.45, 1.7, -4.1], lihat: 'P', fov: 52},
  {t0: pre(T.jantung), t1: pre(T.kepala), nama: 'dada', pos: [1.5, 1.55, -2.05], lihat: [2.0, 1.15, -3.55], fov: 36},
  {t0: pre(T.kepala), t1: pre(T.lalu), nama: 'wajah-kosong', pos: [1.7, 1.62, -1.45], pos2: [1.75, 1.6, -1.7], lihat: 'P', fov: 40, roll: 9},
  {t0: pre(T.lalu), t1: pre(T.pelan), nama: 'podium-bicara', pos: [1.55, 0.95, -1.6], pos2: [1.6, 0.98, -1.85], lihat: [2.0, 1.55, -3.55], fov: 46},
  {t0: pre(T.pelan), t1: pre(T.gugupnya), nama: 'pov-penonton', pos: [1.6, 1.85, 3.4], pos2: [1.6, 1.8, 2.9], lihat: [2.0, 1.35, -3.4], fov: 30},
  {t0: pre(T.gugupnya), t1: pre(T.penelitian), nama: 'papan-turun', pos: [-0.6, 2.1, -1.7], lihat: [-0.55, 2.05, -4.45], fov: 48},
  {t0: pre(T.penelitian), t1: T.habituasi - 0.35, nama: 'dosen-jurnal', pos: [-1.0, 1.45, -1.85], pos2: [-1.1, 1.45, -2.1], lihat: [-1.55, 1.3, -3.6], fov: 40},
  {t0: T.habituasi - 0.35, t1: pre(T.penelitian2), nama: 'jurnal-dekat', pos: [-1.32, 1.32, -2.45], pos2: [-1.35, 1.32, -2.6], lihat: [-1.48, 1.25, -3.2], fov: 48},
  {t0: pre(T.penelitian2), t1: pre(T.jadi), nama: 'papan-menit', pos: [-0.62, 2.12, -1.75], pos2: [-0.55, 2.18, -2.1], lihat: [-0.5, 2.2, -4.45], fov: 52},
  {t0: pre(T.jadi), t1: pre(T.bukan2), nama: 'kamu-mikir', pos: [2.3, 1.56, -1.7], pos2: [2.25, 1.56, -1.95], lihat: 'P', fov: 38, roll: 4},
  {t0: pre(T.bukan2), t1: pre(T.bagian2), nama: 'papan-presentasi', pos: PAPAN_CAM, pos2: [-0.78, 2.05, -1.8], lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.bagian2), t1: T.pertamamu - 0.3, nama: 'papan-kuning', pos: [-0.5, 2.3, -2.1], pos2: [-0.47, 2.4, -2.5], lihat: [-0.44, 2.45, -4.45], fov: 54},
  {t0: T.pertamamu - 0.3, t1: pre(T.gak), nama: 'kamu-paham', pos: [0.74, 1.42, -0.5], pos2: [0.76, 1.44, -0.35], lihat: 'P', fov: 46},
  {t0: pre(T.gak), t1: pre(T.hafalin2), nama: 'naskah-peluk', pos: [0.8, 1.5, -0.75], lihat: [0.8, 1.15, 0.8], fov: 52},
  {t0: pre(T.hafalin2), t1: pre(T.sampai), nama: 'kartu-kamu', pos: [0.74, 1.4, -0.7], pos2: [0.76, 1.4, -0.55], lihat: [0.8, 1.2, 0.8], fov: 48},
  {t0: pre(T.sampai), t1: pre(T.begitu), nama: 'jalan-kartu', pos: [1.6, 1.0, 0], lihat: 'P', fov: 48, ikutP: [0, 1.0, -2.4], ikutX: 1.75},
  {t0: pre(T.begitu), t1: pre(T.titik1), nama: 'podium-keluar', pos: [1.55, 0.95, -1.6], pos2: [1.62, 0.98, -1.9], lihat: [2.0, 1.55, -3.55], fov: 46},
  {t0: pre(T.titik1), t1: pre(T.mau), nama: 'wajah-lega', pos: [1.65, 1.5, -1.5], lihat: 'P', fov: 42, roll: -5},
  {t0: pre(T.mau), t1: pre(T.komen), nama: 'papan-nomor', pos: PAPAN_CAM, lihat: PAPAN_LIHAT, fov: 56},
  {t0: pre(T.komen), t1: pre(T.aku), nama: 'papan-komen', pos: [1.6, 1.5, 1.0], pos2: [1.6, 1.5, 0.8], lihat: [1.6, 1.3, -1.4], fov: 38},
  {t0: pre(T.aku), t1: VO_DUR + 0.15, nama: 'telepon', pos: [1.65, 1.5, 1.15], pos2: [1.65, 1.5, 0.95], lihat: [1.65, 1.35, -1.4], fov: 38},
  {t0: VO_DUR + 0.15, t1: DURASI + 1, nama: 'kalender-akhir', pos: [3.05, 1.97, 1.0], pos2: [2.75, 1.95, 1.0], lihat: [5.15, 2.0, 1.0], fov: 42},
];
const shotAt = (t: number) => SHOTS.find((s) => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];

// ---------- jalur jalan ----------
type Jalur = {t0: number; t1: number; pts: V3[]};
const JALAN1: Jalur = {t0: T.dipanggil + 0.75, t1: T.jantung - 0.5, pts: [KURSI_P, [1.6, 0, 0.8], [1.6, 0, -2.2], SPOT_PODIUM]};
const JALAN2: Jalur = {t0: pre(T.sampai), t1: pre(T.begitu), pts: [[1.6, 0, 3.6], [1.6, 0, 0.9]]};
const posJalur = (j: Jalur, t: number): {pos: V3; rot: number; jalan: boolean; fase: number} => {
  const k = prog(t, j.t0, j.t1);
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < j.pts.length; i++) { const d = Math.hypot(j.pts[i][0] - j.pts[i - 1][0], j.pts[i][2] - j.pts[i - 1][2]); seg.push(d); total += d; }
  let s = k * total, i = 0;
  while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
  const a = j.pts[i], b = j.pts[i + 1], f = clamp(s / seg[i]);
  const pos = lv(a, b, f);
  const rot = Math.atan2(b[0] - a[0], b[2] - a[2]);
  return {pos, rot, jalan: k > 0 && k < 1, fase: t * 9};
};

// ---------- status tokoh utama (Kamu) ----------
type StatusTokoh = {pos: V3; rotY: number; pose: Pose; ekspresi: Ekspresi; mulut: number; lk: Lengan; lr: Lengan; gemetar: number; fase: number; lompat: number; pegang?: 'kartu' | 'komen' | 'telepon' | 'naskah'; miring: number; pantul: number};
const flap = (t: number, kuat = 1) => Math.max(0, Math.sin(t * 17) * 0.6 + Math.sin(t * 9.3) * 0.4) * kuat;
const env = ENV as number[];
const vo = (t: number) => env[Math.min(env.length - 1, Math.max(0, Math.round(t * FPS)))] || 0;
// amplop VO yang dihaluskan (untuk menurunkan musik saat ada suara)
const voHalus = (t: number) => { let m = 0; for (let d = -0.2; d <= 0.2001; d += 1 / FPS) m = Math.max(m, vo(t + d)); return m; };
type Ketuk = {t: number; e: Ekspresi; lk?: Lengan; lr?: Lengan; m?: number};
// ketukan akting tokoh utama: ekspresi dan gestur berganti mengikuti kata
const KETUK_P: Ketuk[] = [
  {t: 0, e: 'kaget', lk: 'rentang', lr: 'rentang'},
  {t: BUKA, e: 'netral', lk: 'turun', lr: 'turun'},
  {t: pre(T.kamu1), e: 'mikir', lr: 'dagu', m: 0.08},
  {t: pre(T.pas), e: 'gugup', lk: 'pegang', lr: 'pegang'},
  {t: w('ngomong') - 0.05, e: 'gugup', lk: 'turun', lr: 'garuk', m: -0.1},
  {t: pre(T.ternyata1), e: 'netral'},
  {t: T.dipanggil - 0.05, e: 'kaget', lk: 'rentang', lr: 'rentang'},
  {t: T.dipanggil + 0.7, e: 'gugup'},
  {t: T.adrenalin, e: 'kaget', lk: 'turun', lr: 'turun'},
  {t: T.jantung - 0.05, e: 'gugup', lk: 'dada'},
  {t: T.kepala - 0.1, e: 'gugup', lk: 'turun', lr: 'turun', m: 0.05},
  {t: T.kosong - 0.15, e: 'kosong', m: 0.16},
  {t: pre(T.lalu), e: 'gugup', m: 0},
  {t: T.mulai2 - 0.05, e: 'yakin', lr: 'tenang'},
  {t: T.mulai2 + 0.55, e: 'yakin', lr: 'tunjuk', lk: 'tenang'},
  {t: T.pelan, e: 'lega', lr: 'tenang', lk: 'turun', m: 0.06},
  {t: T.gugupnya, e: 'senyum', lr: 'tenang'},
  {t: pre(T.jadi), e: 'mikir', lr: 'dagu', lk: 'turun', m: 0.08},
  {t: T.pertamamu - 0.3, e: 'paham', lr: 'tunjukAtas', lk: 'turun', m: 0.1},
  {t: pre(T.gak), e: 'gugup', lk: 'peluk', lr: 'peluk', m: -0.06},
  {t: T.semuanya, e: 'kaget', lk: 'rentang', lr: 'rentang', m: 0},
  {t: pre(T.hafalin2), e: 'semangat', lk: 'pegang', lr: 'pegang'},
  {t: pre(T.sampai), e: 'yakin', lk: 'turun', lr: 'pegang'},
  {t: pre(T.begitu), e: 'yakin', lr: 'tenang', lk: 'turun'},
  {t: T.keluar - 0.05, e: 'semangat', lr: 'tunjuk'},
  {t: pre(T.titik1), e: 'lega', lr: 'turun'},
  {t: T.lewat - 0.05, e: 'semangat', lr: 'kepal', m: -0.08},
  {t: pre(T.komen), e: 'senyum', lk: 'pegang', lr: 'pegang', m: 0.06},
  {t: pre(T.aku), e: 'senyum', lk: 'turun', lr: 'telepon', m: 0},
  {t: T.dm + 0.6, e: 'semangat', m: 0.08},
];
const ketukAt = (list: Ketuk[], t: number) => {
  let cur = list[0], tb = 0;
  const acc: Ketuk = {...list[0], lk: 'turun', lr: 'turun', m: 0};
  for (const k of list) { if (k.t > t) break; cur = k; tb = k.t; if (k.lk) acc.lk = k.lk; if (k.lr) acc.lr = k.lr; if (k.m !== undefined) acc.m = k.m; acc.e = k.e; }
  void cur;
  const dt = t - tb;
  return {...acc, pantul: 0.07 * Math.exp(-dt * 7) * Math.sin(dt * 24)};
};

const KURSI_P_DUDUK = KURSI_P;
const kamu = (t: number): StatusTokoh => {
  const k = ketukAt(KETUK_P, t);
  const dasar: StatusTokoh = {pos: KURSI_P_DUDUK, rotY: Math.PI, pose: 'duduk', ekspresi: k.e, mulut: 0, lk: k.lk!, lr: k.lr!, gemetar: 0, fase: t * 3, lompat: 0, miring: k.m || 0, pantul: k.pantul};
  const podium = (extra: Partial<StatusTokoh>): StatusTokoh => ({...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri', fase: t * 5, ...extra});
  if (t >= pre(T.pas) && t < pre(T.ternyata1)) return podium({gemetar: 1, mulut: flap(t, 0.5)});
  if (t < JALAN1.t0) {
    const kaget = t >= T.dipanggil;
    return {...dasar, lompat: kaget ? 0.12 * Math.max(0, Math.sin(Math.PI * prog(t, T.dipanggil, T.dipanggil + 0.35))) : t < BUKA ? 0.1 * Math.sin(Math.PI * prog(t, 0, BUKA)) : 0, miring: dasar.miring};
  }
  if (t < JALAN1.t1) {
    const j = posJalur(JALAN1, t);
    return {...dasar, pos: j.pos, rotY: j.rot, pose: 'jalan', fase: j.fase, gemetar: t > T.badan ? 0.5 : 0, lk: k.lk === 'rentang' ? 'turun' : k.lk!, lr: k.lr === 'rentang' ? 'turun' : k.lr!};
  }
  if (t < pre(T.lalu)) return podium({gemetar: t < T.kepala ? 1 : 0.3});
  if (t < pre(T.penelitian)) return podium({mulut: t >= T.mulai2 ? flap(t, t >= T.pelan ? 0.6 : 1) : 0});
  if (t >= T.pertamamu - 0.3 && t < pre(T.sampai)) {
    const sebar = t >= T.semuanya;
    return {...dasar, pegang: t >= pre(T.gak) && t < pre(T.hafalin2) && !sebar ? 'naskah' : t >= pre(T.hafalin2) ? 'kartu' : undefined,
      lompat: sebar && t < T.semuanya + 0.4 ? 0.06 * Math.sin(Math.PI * prog(t, T.semuanya, T.semuanya + 0.4)) : 0};
  }
  if (t >= JALAN2.t0 && t < JALAN2.t1) {
    const j = posJalur(JALAN2, t);
    return {...dasar, pos: j.pos, rotY: Math.PI, pose: 'jalan', fase: j.fase, mulut: flap(t, 0.8), pegang: 'kartu'};
  }
  if (t >= pre(T.begitu) && t < pre(T.mau)) return podium({mulut: t < T.titik1 ? flap(t) : 0});
  if (t >= pre(T.komen) && t < pre(T.aku)) return {...dasar, pos: DEPAN, rotY: 0, pose: 'berdiri', pegang: 'komen'};
  if (t >= pre(T.aku) && t < VO_DUR + 0.15) return {...dasar, pos: DEPAN, rotY: 0, pose: 'berdiri', pegang: 'telepon', mulut: flap(t, 0.4)};
  return podium({});
};

// dosen: posisi (meja, papan) dan ketukan akting
const DOSEN_PAPAN: V3 = [-1.38, 0, -3.9];
const ADEGAN_PAPAN = ['papan-dosen', 'papan-turun', 'papan-menit', 'papan-presentasi', 'papan-kuning', 'papan-nomor'];
const KETUK_L: Ketuk[] = [
  {t: 0, e: 'netral'},
  {t: T.diukur - 0.05, e: 'tanya', lr: 'tunjukAtas', m: 0.08},
  {t: pre(T.kamu1), e: 'netral', lr: 'turun', m: 0},
  {t: pre(T.ternyata1), e: 'sinis', lr: 'goyang', m: -0.1},
  {t: T.balik + 0.44, e: 'yakin', lr: 'kapur', m: 0},
  {t: pre(T.waktu1), e: 'yakin', lr: 'tunjuk', m: 0.05},
  {t: T.dipanggil + 0.4, e: 'senyum', lr: 'turun', m: 0},
  {t: pre(T.gugupnya), e: 'yakin', lr: 'kapur'},
  {t: pre(T.penelitian), e: 'yakin', lk: 'pegang', lr: 'pegang'},
  {t: pre(T.penelitian2), e: 'yakin', lk: 'turun', lr: 'tunjuk', m: 0.05},
  {t: pre(T.jadi), e: 'sinis', lk: 'turun', lr: 'kapur'},
  {t: pre(T.bagian2), e: 'senyum', lr: 'kapur'},
  {t: pre(T.mau), e: 'senyum', lr: 'tunjuk', m: 0.06},
];
const dosen = (t: number) => {
  const k = ketukAt(KETUK_L, t);
  const s = shotAt(t);
  const diPapan = ADEGAN_PAPAN.includes(s.nama);
  const bicara = (t >= pre(T.kapan) && t < pre(T.kamu1)) || (t >= pre(T.ternyata1) && t < pre(T.balik)) || (t >= T.waktu1 && t < T.dipanggil + 0.4) || s.nama === 'dosen-jurnal';
  return {
    pos: diPapan ? DOSEN_PAPAN : DOSEN, rotY: diPapan ? 1.2 : t >= T.waktu1 && t < T.dipanggil + 0.4 ? 0.75 : 0.3,
    ekspresi: k.e, mulut: bicara ? clamp(vo(t) * 1.3) : 0, lk: k.lk!, lr: k.lr!, miring: k.m || 0, pantul: k.pantul,
    jurnal: s.nama === 'dosen-jurnal' || s.nama === 'jurnal-dekat',
  };
};

const SISWA: {x: number; z: number; rambut: Rambut; wr: string; baju: Baju}[] = [
  {x: -2.6, z: -0.9, rambut: 'cepak', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#d9534f', celana: '#3d5a8a'}},
  {x: -1.0, z: -0.9, rambut: 'panjang', wr: '#3a2416', baju: {jenis: 'jaket', warna: '#f3efe6', luar: '#e9b949', celana: '#4a6fa5'}},
  {x: 2.6, z: -0.9, rambut: 'keriting', wr: '#1b1b1b', baju: {jenis: 'flanel', warna: '#3c7d5d', garis: '#16352a', celana: '#c8b08a'}},
  {x: -2.6, z: 0.6, rambut: 'poni', wr: '#1b1b1b', baju: {jenis: 'hoodie', warna: '#f3efe6', luar: '#4b7bd1', celana: '#2f3b52'}},
  {x: -1.0, z: 0.6, rambut: 'kuncir', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#e57aa0', celana: '#4a6fa5'}},
  {x: 2.6, z: 0.6, rambut: 'samping', wr: '#3a2416', baju: {jenis: 'jaket', warna: '#ffffff', luar: '#6b4a30', celana: '#3d5a8a'}},
  {x: -1.0, z: 2.1, rambut: 'panjang', wr: '#1b1b1b', baju: {jenis: 'hoodie', warna: '#f3efe6', luar: '#9b6fd0', celana: '#2f3b52'}},
  {x: 2.6, z: 2.1, rambut: 'cepak', wr: '#2a1a12', baju: {jenis: 'kaos', warna: '#f0a830', celana: '#5a5a5a'}},
];
const BAJU_KAMU: Baju = {jenis: 'hoodie', warna: '#f3efe6', luar: '#22a39a', celana: '#34507d'};
const BAJU_DOSEN: Baju = {jenis: 'flanel', warna: '#a8653c', garis: '#4a2412', celana: '#c8b08a'};
const kedip = (t: number, seed: number) => ((t + seed * 0.83) % 3.4) < 0.13;


// ---------- status papan ----------
const papanAt = (t: number): StatusPapan => {
  const nomorAktif = t >= T.mau - 0.1 && t < T.komen ? Math.min(4, Math.floor((t - T.mau) / 0.45)) : -1;
  return {
    sumbu: prog(t, T.balik + 0.5, T.balik + 1.2),
    naik: ease(prog(t, T.gugup2, T.sebelum1)),
    turun: ease(prog(t, T.gugupnya - 0.05, T.turun + 0.3)),
    lingkar: prog(t, T.sebelum1, T.sebelum1 + 0.4),
    panah: prog(t, T.turun, T.turun + 0.25),
    labelPresentasi: prog(t, T.jadi + 0.3, T.jadi + 0.8),
    coret: prog(t, T.bukan2, T.bukan2 + 0.35),
    kuning: prog(t, T.kalimat1, T.kalimat1 + 0.6),
    nomor: nomorAktif,
    centang: 0,
  };
};

// ---------- kamera ----------
const kameraAt = (t: number) => {
  const s = shotAt(t);
  const k = ease(prog(t, s.t0, s.t1));
  let pos = s.pos2 ? lv(s.pos, s.pos2, k) : s.pos;
  const kp = kamu(t);
  let lihat: V3 = s.lihat === 'P' ? [kp.pos[0], kp.pose === 'duduk' ? 1.3 : 1.42, kp.pos[2]] : s.lihat === 'L' ? [DOSEN[0], 1.4, DOSEN[2]] : s.lihat;
  if (s.lihat2) lihat = lv(lihat, s.lihat2, k);
  if (s.ikutP) pos = [s.ikutX ?? kp.pos[0] + s.ikutP[0], s.ikutP[1], kp.pos[2] + s.ikutP[2]];
  let fov = s.fov;
  if (s.fov2) { const kc = prog(t, T.balik - 0.02, T.balik + 0.4); fov = Math.exp(lerp(Math.log(s.fov), Math.log(s.fov2), kc * kc * kc)); }
  // goyang tangan halus
  const dr = 0.012;
  pos = [pos[0] + dr * Math.sin(t * 0.9), pos[1] + dr * Math.sin(t * 1.3 + 1), pos[2] + dr * Math.cos(t * 0.7)];
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 60);
  cam.position.set(...pos); cam.lookAt(...lihat);
  if (s.roll) cam.rotateZ((s.roll * Math.PI) / 180);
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
  const kuat = ['kalender', 'kalender-akhir', 'papan-dosen', 'papan-turun', 'papan-presentasi', 'papan-nomor', 'mic-crash'].includes(s.nama) ? 1.2 : 3.2;
  return (
    <EffectComposer multisampling={4}>
      <DepthOfField target={new THREE.Vector3(...f)} focalLength={0.04} bokehScale={kuat} height={960} />
      <Bloom intensity={0.5} luminanceThreshold={0.8} luminanceSmoothing={0.25} mipmapBlur />
      <Vignette offset={0.32} darkness={0.42} />
    </EffectComposer>
  );
};

// debu halus yang melayang di cahaya kelas (posisi deterministik dari t)
const DEBU_N = 320;
const DEBU_DASAR = (() => { const r: number[] = []; let a = 12345; const acak = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; for (let i = 0; i < DEBU_N; i++) r.push(acak() * 10 - 5, 0.3 + acak() * 3.2, acak() * 8.4 - 4.4, acak() * 6.28); return r; })();
const Debu: React.FC<{t: number}> = ({t}) => {
  const geo = useMemo(() => new THREE.BufferGeometry(), []);
  const pos = new Float32Array(DEBU_N * 3);
  for (let i = 0; i < DEBU_N; i++) {
    const [x, y, z, f] = DEBU_DASAR.slice(i * 4, i * 4 + 4);
    pos[i * 3] = x + 0.18 * Math.sin(t * 0.21 + f);
    pos[i * 3 + 1] = 0.3 + ((y - 0.3 + t * 0.035 + 0.1 * Math.sin(t * 0.4 + f * 2)) % 3.2);
    pos[i * 3 + 2] = z + 0.15 * Math.cos(t * 0.17 + f);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.022} color="#fff1cf" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
};

export const Dunia: React.FC<{t: number}> = ({t}) => {
  const kayu = useLoader(THREE.TextureLoader, staticFile(`${P}/tex/kayu_panggung.jpg`));
  const kp = kamu(t);
  const ds = dosen(t);
  const tahun = t < 3 ? Math.round(lerp(2026, 1999, ease(prog(t, BUKA + 0.05, BUKA + 0.85)))) : t > VO_DUR ? 2026 : 1999;
  const sebar = prog(t, T.semuanya, T.semuanya + 0.9);
  const pegang = kp.pegang === 'kartu' ? <group position={[0, 0.08, 0.02]}><KartuProp nyala={outBack(prog(t, pre(T.hafalin2), pre(T.hafalin2) + 0.4))} /></group>
    : kp.pegang === 'naskah' || (t >= T.semuanya && t < pre(T.hafalin2)) ? <group position={[0, -0.12, -0.12]}><TumpukanNaskah sebar={sebar} /></group>
    : kp.pegang === 'komen' ? <PapanKomen /> : kp.pegang === 'telepon' ? <group position={[0.22, 0.2, -0.05]}><Telepon nyala={t >= T.dm ? 1 : 0} /></group> : null;
  // siswa menoleh ke tokoh utama saat dipanggil dan berjalan; mengangguk saat ia bicara
  const menoleh = t >= T.dipanggil && t < pre(T.jantung);
  const mengangguk = t >= T.mulai2 && t < pre(T.penelitian) || t >= pre(T.begitu) && t < pre(T.mau);
  return (
    <>
      <color attach="background" args={['#cfe9ff']} />
      <KameraRig t={t} />
      <hemisphereLight args={['#e6f3ff', '#a07a52', 1.05]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[-7, 7.5, 2.5]} intensity={3.4} color="#fff0d2" castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0004} shadow-radius={4} />
      <directionalLight position={[2, 4.5, -8]} intensity={1.5} color="#dfeeff" />
      <pointLight position={[1.5, 3.6, -1]} intensity={5} distance={9} color="#ffe2b0" />
      <Kelas papan={papanAt(t)} tahun={tahun} stempel={0} tumpukan={0} kartu={0} t={t} kayu={kayu} />
      <Debu t={t} />
      <Tokoh pos={kp.pos} rotY={kp.rotY} baju={BAJU_KAMU} warnaRambut="#141414" rambut="firas" kedip={kedip(t, 1)} pose={kp.pose} fase={kp.fase} ekspresi={kp.ekspresi}
        mulut={kp.mulut} lenganKiri={kp.lk} lenganKanan={kp.lr} gemetar={kp.gemetar} lompat={kp.lompat} miring={kp.miring} pantul={kp.pantul}>{pegang}</Tokoh>
      <Tokoh pos={ds.pos} rotY={ds.rotY} baju={BAJU_DOSEN} warnaRambut="#cfcfcf" rambut="samping" kacamata kumis kedip={kedip(t, 2)} pose="berdiri" ekspresi={ds.ekspresi}
        mulut={ds.mulut} lenganKiri={ds.lk} lenganKanan={ds.lr} miring={ds.miring} pantul={ds.pantul} fase={t * 2}>
        {ds.jurnal ? <group position={[0, 0.22, -0.05]}><JurnalProp stempel={prog(t, T.habituasi, T.habituasi + 0.18)} /></group> : null}
      </Tokoh>
      {SISWA.map((s, i) => {
        const pos: V3 = [s.x, 0, s.z + 0.2];
        const ke = Math.atan2(kp.pos[0] - pos[0], kp.pos[2] - pos[2]) - Math.PI;
        const sudut = ((ke + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        return (
          <Tokoh key={i} pos={pos} rotY={Math.PI + Math.sin(t * 0.5 + i) * 0.08} baju={s.baju} warnaRambut={s.wr} rambut={s.rambut} kedip={kedip(t, i + 3)} pose="duduk"
            ekspresi={menoleh ? (i % 2 ? 'kaget' : 'tanya') : mengangguk ? 'senyum' : i % 3 === 0 ? 'senyum' : 'netral'} fase={t + i}
            tolehY={menoleh ? clamp(sudut, -1.1, 1.1) : 0} angguk={mengangguk ? 0.1 + 0.08 * Math.sin(t * 6 + i) : 0} />
        );
      })}
      <Fokus t={t} />
    </>
  );
};

// ---------- hentakan kata besar ----------
const SLAM: {t: number; d: number; teks: string; kata: string[]; y?: number}[] = [
  {t: T.sebelum1, d: 1.0, teks: 'SEBELUM', kata: ['sebelum']},
  {t: T.pertamamu, d: 1.1, teks: 'KALIMAT|PERTAMA', kata: ['pertamamu'], y: 1230},
];
const slamAt = (t: number) => SLAM.find((x) => t >= x.t - 0.04 && t < x.t + x.d);
// ---------- overlay 2D ----------
const proyek = (cam: THREE.Camera, v: V3) => { const p = new THREE.Vector3(...v).project(cam); return {x: ((p.x + 1) / 2) * W, y: ((1 - p.y) / 2) * H}; };
const KUNING = '#ffd34d', ES = '#8fe3ff';
const SOROT = new Set(['menit', 'diukur', 'bukan', 'sebelum', 'mulai', 'habituasi', 'pertamamu', 'kosong', 'turun', 'lewat']);
const LENCANA: {t0: number; t1: number; teks: string; warna?: string}[] = [
  {t0: T.mahasiswa, t1: pre(T.kapan), teks: 'KELAS PIDATO · 1999'},
  {t0: T.pas, t1: T.bukan1, teks: 'PAS NGOMONG?'},
  {t0: T.dipanggil, t1: pre(T.waktu2), teks: 'DIPANGGIL'},
  {t0: T.waktu2 + 0.1, t1: pre(T.badan), teks: 'JALAN KE DEPAN'},
  {t0: T.penelitian, t1: pre(T.penelitian2), teks: 'PENELITIAN · 2009'},
  {t0: T.penelitian2, t1: pre(T.jadi), teks: 'PENELITIAN · 2004'},
  {t0: T.sambil, t1: pre(T.begitu), teks: 'SAMBIL JALAN'},
];

const Overlay: React.FC<{t: number; f: number}> = ({t, f}) => {
  const cam = kameraAt(t);
  const el: React.ReactNode[] = [];
  const s = shotAt(t);
  // caption kata demi kata
  const kata = KATA.find((k, i) => t >= k.s - 0.05 && t < (KATA[i + 1]?.s ?? k.e + 0.6) - 0.05 && t < k.e + 0.7);
  const sl = slamAt(t);
  if (kata && t < VO_DUR + 0.1 && s.nama !== 'papan-komen' && !(sl && sl.kata.includes(norm(kata.w)))) {
    const n = norm(kata.w);
    const tampil = n === 'pertama' && t > T.komen ? 'PERTAMA' : kata.w.replace(/^-/, '');
    const kk = outBack(prog(t, kata.s - 0.05, kata.s + 0.08), 2.2);
    const warna = (SOROT.has(n) && t < T.mau) || tampil === 'PERTAMA' ? KUNING : '#ffffff';
    const capY = t < pre(T.kamu1) ? 1195 : s.nama === 'dada' ? 820 : s.nama === 'naskah-peluk' ? 970 : s.nama === 'jalan-kartu' ? 1430 : 1210;
    el.push(
      <text key="cap" x={W / 2} y={capY} textAnchor="middle" fontFamily="Inter, DejaVu Sans, sans-serif" fontWeight={900} fontSize={88}
        fill={warna} stroke="#111" strokeWidth={11} paintOrder="stroke" strokeLinejoin="round"
        transform={`translate(${W / 2} ${capY - 30}) scale(${0.82 + 0.18 * kk}) translate(${-W / 2} ${30 - capY})`} style={{filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))'}}>{tampil}</text>,
    );
  }
  // lencana kiri atas
  for (const l of LENCANA) {
    if (t < l.t0 || t >= l.t1) continue;
    const k = outBack(prog(t, l.t0, l.t0 + 0.25));
    const lebar = 36 + l.teks.length * 27;
    el.push(
      <g key={l.teks} transform={`translate(${70 - (1 - k) * 420} 262)`}>
        <rect x={0} y={0} width={lebar} height={72} rx={36} fill="#1d2a44" stroke="#fff" strokeWidth={4} />
        <text x={lebar / 2} y={49} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={40} fill="#fff">{l.teks}</text>
      </g>,
    );
  }
  // stempel BUKAN!
  if (t >= T.bukan1 && t < pre(T.balik)) {
    const k = prog(t, T.bukan1, T.bukan1 + 4 / FPS);
    const sc = lerp(2.2, 1, ease(k)), goyang = k < 1 ? 0 : Math.sin((t - T.bukan1) * 60) * 4 * Math.max(0, 1 - (t - T.bukan1) * 4);
    el.push(
      <g key="stempel" transform={`translate(${W / 2 + goyang} 1430) rotate(-9) scale(${sc * 0.9})`} opacity={clamp(k * 2)}>
        <rect x={-290} y={-95} width={580} height={190} rx={18} fill="#fff4ef" stroke="#d23b2f" strokeWidth={14} />
        <text x={0} y={42} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={128} fill="#d23b2f">BUKAN!</text>
      </g>,
    );
  }
  // tanda tanya ditulis di samping dosen
  if (s.nama === 'dosen-dekat') {
    const p = proyek(cam, [DOSEN[0] + 0.45, 1.75, DOSEN[2]]);
    const k = prog(t, T.kapan, T.kapan + 0.9);
    const len = 420;
    el.push(
      <g key="tanya" transform={`translate(${p.x} ${p.y}) scale(1.6)`}>
        <path d="M-40,-30 C-40,-80 40,-90 42,-40 C44,-5 2,0 2,35 L2,55" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} style={{filter: 'drop-shadow(0 0 3px #000)'}} />
        <circle cx={2} cy={92} r={12 * clamp((k - 0.85) * 7)} fill="#fff" stroke="#111" strokeWidth={4} />
      </g>,
    );
  }
  // crash zoom: garis radial
  if (t >= T.balik - 0.06 && t < T.balik + 0.44) {
    const k = prog(t, T.balik - 0.06, T.balik + 0.44);
    let sd = 5; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    const garis: React.ReactNode[] = [];
    for (let i = 0; i < 48; i++) { const a = r() * Math.PI * 2, r0 = 240 + r() * 300 - k * 150, r1 = r0 + 380 + r() * 600; garis.push(<path key={i} d={`M${W / 2 + Math.cos(a) * r0},${H / 2 + Math.sin(a) * r0}L${W / 2 + Math.cos(a) * r1},${H / 2 + Math.sin(a) * r1}`} stroke="#fff" strokeWidth={3 + r() * 6} strokeLinecap="round" />); }
    el.push(<g key="radial" opacity={Math.sin(Math.PI * k) * 0.85}>{garis}</g>);
  }
  // gauge adrenalin
  if (s.nama === 'jalan-depan' && t >= T.adrenalin - 0.3) {
    const k = prog(t, T.adrenalin, T.adrenalin + 0.5);
    const ang = lerp(-75, 62, outBack(k, 2.5)) + (k >= 1 ? Math.sin(t * 40) * 3 : 0);
    const muncul = outBack(prog(t, T.adrenalin - 0.3, T.adrenalin));
    el.push(
      <g key="gauge" transform={`translate(${W * 0.74} 380) scale(${0.62 * muncul})`}>
        <rect x={-270} y={-230} width={540} height={330} rx={36} fill="#fffaf0" stroke="#111" strokeWidth={8} />
        <path d="M-200,40 A200,200 0 0,1 -70,-148" fill="none" stroke="#3cb371" strokeWidth={40} />
        <path d="M-70,-148 A200,200 0 0,1 70,-148" fill="none" stroke="#f0c419" strokeWidth={40} />
        <path d="M70,-148 A200,200 0 0,1 200,40" fill="none" stroke="#e0483e" strokeWidth={40} />
        <g transform={`rotate(${ang})`}><path d="M-10,40 L0,-170 L10,40 Z" fill="#111" /></g>
        <circle cx={0} cy={40} r={24} fill="#111" />
        <text x={0} y={-188 + 260} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44} fill="#111" dy={-30}>ADRENALIN</text>
      </g>,
    );
  }
  // jantung berdebar di dada
  if (s.nama === 'dada') {
    const p0 = proyek(cam, [2.0, 1.02, -3.4]); const p = {x: p0.x + 30, y: Math.min(p0.y, 1250)};
    const fase = ((t - T.jantung) * 128) / 60;
    const pul = Math.exp(-Math.pow(((fase % 1) - 0.08) / 0.07, 2)) + 0.6 * Math.exp(-Math.pow(((fase % 1) - 0.3) / 0.07, 2));
    const sc = 1.9 * (1 + 0.22 * pul) * outBack(prog(t, T.jantung - 0.1, T.jantung + 0.2));
    const cincin: React.ReactNode[] = [];
    for (let i = 0; i < 4; i++) { const tb = T.jantung + i * (60 / 128); const kk = (t - tb) / 0.6; if (kk > 0 && kk < 1) cincin.push(<circle key={i} cx={p.x} cy={p.y} r={110 + 140 * kk} fill="none" stroke="#ff6b6b" strokeWidth={10 * (1 - kk)} opacity={1 - kk} />); }
    el.push(
      <g key="jantung">{cincin}
        <g transform={`translate(${p.x} ${p.y}) scale(${sc})`}>
          <path d="M0,40 C-60,0 -70,-45 -38,-60 C-18,-70 -4,-56 0,-42 C4,-56 18,-70 38,-60 C70,-45 60,0 0,40 Z" fill="#e0353f" stroke="#111" strokeWidth={6} />
          <path d="M-30,-45 C-40,-38 -42,-25 -36,-15" stroke="#ffb3b3" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        {[[-150, -40], [150, -30], [-130, 60], [140, 70]].map(([dx, dy], i) => <path key={i} d={`M${p.x + dx},${p.y + dy} l${dx > 0 ? 30 : -30},${-10 + (i % 2) * 20}`} stroke="#111" strokeWidth={7} strokeLinecap="round" opacity={pul > 0.3 ? 1 : 0.2} />)}
      </g>,
    );
  }
  // pikiran kosong
  if (s.nama === 'wajah-kosong' && t >= T.kosong - 0.2) {
    const p = proyek(cam, [2.0, 1.95, -3.55]);
    const k = outBack(prog(t, T.kosong - 0.2, T.kosong + 0.2));
    el.push(
      <g key="kosong" opacity={clamp(k)}>
        <circle cx={p.x + 150} cy={p.y + 90} r={16 * k} fill="#fff" stroke="#111" strokeWidth={5} />
        <circle cx={p.x + 200} cy={p.y + 30} r={26 * k} fill="#fff" stroke="#111" strokeWidth={5} />
        <ellipse cx={p.x + 250} cy={p.y - 120} rx={190 * k} ry={120 * k} fill="#fff" stroke="#111" strokeWidth={7} />
      </g>,
    );
  }
  // gelombang suara dari mikrofon
  for (const [a, b] of [[T.mulai2, pre(T.pelan)], [T.keluar - 0.1, pre(T.titik1)]] as [number, number][]) {
    if (t < a || t >= b) continue;
    const p = proyek(cam, MIC);
    for (let i = 0; i < 3; i++) {
      const kk = ((t - a) * 1.4 - i * 0.33) % 1;
      if (t - a < i * 0.24 || kk < 0) continue;
      el.push(<path key={`g${a}${i}`} d={`M${p.x - 60 - 230 * kk},${p.y + 30 - 170 * kk} A${80 + 260 * kk},${80 + 260 * kk} 0 0,0 ${p.x - 60 - 230 * kk},${p.y + 30 + 170 * kk}`} fill="none" stroke={ES} strokeWidth={14 * (1 - kk) + 2} opacity={1 - kk} strokeLinecap="round" />);
      el.push(<path key={`h${a}${i}`} d={`M${p.x + 60 + 230 * kk},${p.y + 30 - 170 * kk} A${80 + 260 * kk},${80 + 260 * kk} 0 0,1 ${p.x + 60 + 230 * kk},${p.y + 30 + 170 * kk}`} fill="none" stroke={ES} strokeWidth={14 * (1 - kk) + 2} opacity={1 - kk} strokeLinecap="round" />);
    }
  }
  // gelembung kalimat pertama
  if (s.nama === 'podium-keluar' && t >= T.keluar - 0.1) {
    const p = proyek(cam, [2.0, 1.85, -3.55]);
    const k = outBack(prog(t, T.keluar - 0.1, T.keluar + 0.25));
    el.push(
      <g key="bubble" transform={`translate(${p.x + 60} ${Math.max(360, p.y - 170)}) scale(${k})`}>
        <path d="M-230,-90 h460 a40,40 0 0 1 40,40 v100 a40,40 0 0 1 -40,40 h-200 l-40,50 l-10,-50 h-210 a40,40 0 0 1 -40,-40 v-100 a40,40 0 0 1 40,-40 z" fill="#fff" stroke="#111" strokeWidth={8} />
        <rect x={-180} y={-12} width={360} height={30} rx={15} fill={KUNING} style={{filter: 'drop-shadow(0 0 12px #ffd34d)'}} />
      </g>,
    );
  }
  // lencana LEWAT dengan centang
  if (t >= T.lewat && t < pre(T.mau)) {
    const k = outBack(prog(t, T.lewat, T.lewat + 0.25));
    el.push(
      <g key="lewat" transform={`translate(${W / 2} 330) scale(${k})`}>
        <rect x={-250} y={-62} width={500} height={124} rx={62} fill="#2fb35a" stroke="#111" strokeWidth={8} />
        <path d="M-200,0 l32,32 l64,-70" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <text x={55} y={24} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={70} fill="#fff">LEWAT</text>
      </g>,
    );
  }
  // amplop DM terbang ke telepon
  if (s.nama === 'telepon' && t >= T.dm - 0.1) {
    const p = proyek(cam, [0.62, 1.53, -1.95]);
    const k = ease(prog(t, T.dm - 0.1, T.dm + 0.6));
    const x = lerp(W - 140, p.x, k), y = lerp(330, p.y, k), sc = lerp(1.3, 0.6, k);
    if (k < 1) el.push(
      <g key="amplop" transform={`translate(${x} ${y}) rotate(${lerp(-18, 0, k)}) scale(${sc})`}>
        <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#fff" stroke="#111" strokeWidth={8} />
        <path d="M-90,-55 L0,15 L90,-55" fill="none" stroke="#111" strokeWidth={8} strokeLinejoin="round" />
      </g>,
    );
    const kn = outBack(prog(t, T.dm + 0.55, T.dm + 0.85));
    if (kn > 0) el.push(
      <g key="notif" transform={`translate(${W / 2} 330) scale(${kn})`}>
        <rect x={-260} y={-70} width={520} height={140} rx={30} fill="#fff" stroke="#111" strokeWidth={8} />
        <circle cx={-190} cy={0} r={38} fill={ES} stroke="#111" strokeWidth={6} />
        <path d="M-212,-14 l22,18 l22,-18" fill="none" stroke="#111" strokeWidth={6} />
        <text x={-130} y={-10} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} fill="#111">Pesan baru</text>
        <text x={-130} y={38} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={29} fill="#555">Latihan kalimat pertama</text>
      </g>,
    );
  }
  // garis kejut di sekitar kepala saat kaget
  for (const tk of [T.dipanggil, T.semuanya]) {
    if (t < tk - 0.05 || t >= tk + 0.75) continue;
    const kp = kamu(t);
    const p = proyek(cam, [kp.pos[0], (kp.pose === 'duduk' ? 1.41 : 1.49) + kp.lompat, kp.pos[2]]);
    const pr = proyek(cam, [kp.pos[0] + 0.3, (kp.pose === 'duduk' ? 1.41 : 1.49), kp.pos[2]]);
    const R0 = Math.abs(pr.x - p.x) * 1.15;
    const k = outBack(prog(t, tk - 0.05, tk + 0.15));
    const garis: React.ReactNode[] = [];
    [-2.5, -2.0, -1.55, -1.0, -0.55, -0.1].forEach((a, i) => {
      const r0 = R0 * (1.05 + 0.05 * Math.sin(t * 30 + i)), r1 = r0 + R0 * 0.35 * k;
      garis.push(<path key={i} d={`M${p.x + Math.cos(a) * r0},${p.y + Math.sin(a) * r0}L${p.x + Math.cos(a) * r1},${p.y + Math.sin(a) * r1}`} stroke="#111" strokeWidth={10} strokeLinecap="round" />);
    });
    el.push(<g key={`kejut${tk}`} opacity={1 - prog(t, tk + 0.5, tk + 0.75)}>{garis}</g>);
  }
  // bola lampu ide di atas kepala
  if (s.nama === 'kamu-paham' && t >= T.pertamamu - 0.25) {
    const kp = kamu(t);
    const p = proyek(cam, [kp.pos[0] - 0.05, 1.95, kp.pos[2]]);
    const k = outBack(prog(t, T.pertamamu - 0.25, T.pertamamu + 0.05), 2.2);
    const kedut = 1 + 0.04 * Math.sin(t * 18);
    el.push(
      <g key="lampu" transform={`translate(${Math.min(p.x + 250, W - 200)} ${Math.max(360, p.y - 40)}) scale(${1.5 * k * kedut})`}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = -Math.PI + (i / 6) * Math.PI; return <path key={i} d={`M${Math.cos(a) * 95},${Math.sin(a) * 95 - 10}L${Math.cos(a) * 135},${Math.sin(a) * 135 - 10}`} stroke={KUNING} strokeWidth={12} strokeLinecap="round" />; })}
        <circle cx={0} cy={-10} r={62} fill="#fff3a6" stroke="#111" strokeWidth={8} style={{filter: 'drop-shadow(0 0 18px #ffd34d)'}} />
        <rect x={-28} y={46} width={56} height={34} rx={6} fill="#9aa3ad" stroke="#111" strokeWidth={7} />
        <path d="M-18,-10 q18,-26 36,0" fill="none" stroke="#e0a800" strokeWidth={6} />
      </g>,
    );
  }
  // kartu hook di frame pertama: terbaca walau tanpa suara
  if (t < pre(T.kamu1)) {
    const keluar = prog(t, pre(T.kamu1) - 0.25, pre(T.kamu1));
    el.push(
      <g key="hook" transform={`translate(${W / 2} 1355) rotate(-2) scale(${(1 - keluar).toFixed(3)})`}>
        <rect x={-210} y={-118} width={420} height={54} rx={27} fill="#171A18" stroke="#fff" strokeWidth={4} />
        <text x={0} y={-80} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={31} fill="#fff" letterSpacing={2}>1999 · DIUKUR 3 KALI</text>
        <rect x={-475} y={-56} width={950} height={116} rx={30} fill={KUNING} stroke="#171A18" strokeWidth={8} />
        <text x={0} y={20} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={54} fill="#171A18">KAPAN KAMU PALING GUGUP?</text>
      </g>,
    );
  }
  // kartu bukti: siapa yang mengukur, dan 3 titik ukur
  const kartuBukti = (kunci: string, judul: string, sub: string, t0: number, y = 352) => {
    const k = outBack(prog(t, t0, t0 + 0.3));
    el.push(
      <g key={kunci} transform={`translate(70 ${y}) scale(${k.toFixed(3)})`}>
        <rect x={0} y={0} width={610} height={140} rx={22} fill="#fffaf0" stroke="#171A18" strokeWidth={5} />
        <rect x={0} y={0} width={18} height={140} rx={9} fill="#F55000" />
        <text x={44} y={62} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} fill="#171A18">{judul}</text>
        <text x={44} y={110} fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#5a5a5a">{sub}</text>
      </g>,
    );
  };
  if (t >= T.diukur - 0.1 && t < pre(T.kamu1)) {
    kartuBukti('bukti99', 'Behnke dan Sawyer, 1999', 'Communication Education', T.diukur - 0.1);
    for (let i = 0; i < 3 && t < pre(T.kapan); i++) {
      const k = outBack(prog(t, T.tiga + i * 0.15, T.tiga + i * 0.15 + 0.25), 2.4);
      if (k <= 0) continue;
      el.push(
        <g key={`ukur${i}`} transform={`translate(${118 + i * 96} 560) scale(${k.toFixed(3)})`}>
          <circle r={38} fill="#F55000" stroke="#fff" strokeWidth={5} />
          <text y={15} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} fill="#fff">{i + 1}</text>
        </g>,
      );
    }
  }
  // menit pertama disorot di garis turun
  if (s.nama === 'papan-menit') {
    kartuBukti('bukti04', 'Behnke dan Sawyer, 2004', 'Communication Education', s.t0 + 0.1);
    const k = ease(prog(t, T.menit - 0.25, T.menit + 0.45));
    if (k > 0) {
      const u0 = U_PUNCAK + 0.02, u1 = u0 + 0.15 * k;
      const pts: string[] = [];
      for (let i = 0; i <= 16; i++) { const q = proyek(cam, papanKeDunia(lerp(u0, u1, i / 16))); pts.push(`${q.x.toFixed(1)},${q.y.toFixed(1)}`); }
      const a = proyek(cam, papanKeDunia(u0 + 0.075));
      const kl = outBack(prog(t, T.menit + 0.1, T.menit + 0.4));
      el.push(
        <g key="menit">
          <polyline points={pts.join(' ')} fill="none" stroke="#F55000" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={0.92} />
          <g transform={`translate(${(a.x + 34).toFixed(1)} ${(a.y + 20).toFixed(1)}) scale(${kl.toFixed(3)})`}>
            <rect x={0} y={-40} width={330} height={66} rx={33} fill="#F55000" stroke="#fff" strokeWidth={4} />
            <text x={165} y={6} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={36} fill="#fff">MENIT PERTAMA</text>
          </g>
        </g>,
      );
    }
  }
  // kapur di ujung garis saat dosen menggambar
  {
    const st = papanAt(t);
    let u = -1;
    if (s.nama === 'papan-dosen' && st.naik > 0 && st.naik < 1) u = U_PUNCAK * (0.5 * st.naik + 0.5 * (st.naik));
    if (s.nama === 'papan-dosen' && st.naik > 0 && st.naik < 1) u = U_PUNCAK * ease(prog(t, T.gugup2, T.sebelum1));
    if (s.nama === 'papan-turun' && st.turun > 0 && st.turun < 1) u = U_PUNCAK + (1 - U_PUNCAK) * st.turun;
    if (u >= 0) {
      const p = proyek(cam, papanKeDunia(u));
      const debu: React.ReactNode[] = [];
      for (let i = 0; i < 5; i++) { const a = t * 9 + i * 1.3; debu.push(<circle key={i} cx={p.x + Math.cos(a) * (10 + i * 5)} cy={p.y + 10 + ((t * 60 + i * 17) % 40)} r={2.5} fill="#fff" opacity={0.6} />); }
      el.push(<g key="kapur">{debu}<g transform={`translate(${p.x} ${p.y}) rotate(-35)`}><rect x={-6} y={-46} width={14} height={50} rx={5} fill="#fafafa" stroke="#555" strokeWidth={2} /></g></g>);
    }
  }
  // halaman kalender berbalik saat tahun berputar
  if (s.nama === 'kalender' && t > BUKA + 0.05 && t < BUKA + 0.9) {
    const fase = ((t - BUKA - 0.05) % 0.09) / 0.09;
    const lipat = Math.max(0.02, 1 - fase);
    // sudut kertas kalender di dunia: bidang 0.8 x 1.0 di x 5.13, menghadap kamera
    const [tl, tr, bl, br] = ([[5.12, 2.5, 0.6], [5.12, 2.5, 1.4], [5.12, 1.5, 0.6], [5.12, 1.5, 1.4]] as V3[]).map((v) => proyek(cam, v));
    const lp = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => ({x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});
    const kiri = lp(tl, bl, lipat), kanan = lp(tr, br, lipat);
    const hk = lp(tl, bl, Math.min(lipat, 0.234)), hn = lp(tr, br, Math.min(lipat, 0.234));
    const poly = (q: {x: number; y: number}[]) => q.map((o) => `${o.x.toFixed(1)},${o.y.toFixed(1)}`).join(' ');
    el.push(
      <g key="halaman">
        <polygon points={poly([tl, tr, kanan, kiri])} fill="#fbf7ef" stroke="#b8b0a2" strokeWidth={3} />
        <polygon points={poly([tl, tr, hn, hk])} fill="#c8372d" />
        {lipat > 0.5 && (() => {
          // angka tahun lama di halaman yang sedang terlipat (posisi kanvas 290/640)
          const kT = 290 / 640 / lipat;
          const ki = lp(tl, bl, 290 / 640), ka = lp(tr, br, 290 / 640);
          const c = lp(lp(tl, tr, 0.5), lp(bl, br, 0.5), 290 / 640 * lipat);
          const lebar = Math.hypot(ka.x - ki.x, ka.y - ki.y);
          const thn = Math.round(lerp(2026, 1999, ease(prog(t - 0.09, BUKA + 0.05, BUKA + 0.85))));
          const ch = lp(lp(tl, tr, 0.5), lp(bl, br, 0.5), 95 / 640 * lipat);
          return kT <= 1 ? <><text x={ch.x} y={ch.y} fontSize={lebar * 0.105} fontWeight={800} fontFamily="Inter, sans-serif" textAnchor="middle" dominantBaseline="middle" fill="#fff"
            transform={`translate(${ch.x} ${ch.y}) scale(1 ${lipat.toFixed(3)}) translate(${-ch.x} ${-ch.y})`}>TAHUN</text><text x={c.x} y={c.y} fontSize={lebar * 0.33} fontWeight={900} fontFamily="Inter, sans-serif" textAnchor="middle" dominantBaseline="middle" fill="#1b1b1b"
            transform={`translate(${c.x} ${c.y}) scale(1 ${lipat.toFixed(3)}) translate(${-c.x} ${-c.y})`}>{thn}</text></> : null;
        })()}
        <polygon points={poly([tl, tr, kanan, kiri])} fill="#000" opacity={0.2 * fase} />
        <polygon points={poly([kiri, kanan, lp(kanan, br, 0.04), lp(kiri, bl, 0.04)])} fill="#000" opacity={0.25} />
      </g>,
    );
  }
  // kata besar menghentak, dengan sinar di belakang
  if (sl) {
    const k = prog(t, sl.t - 0.04, sl.t + 0.18), keluar = prog(t, sl.t + sl.d - 0.2, sl.t + sl.d);
    const sc = lerp(1.9, 1, outBack(k, 2.2)) * (1 - 0.15 * keluar);
    const sinar: React.ReactNode[] = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + t * 0.6; sinar.push(<path key={i} d={`M0,0 L${Math.cos(a - 0.09) * 620},${Math.sin(a - 0.09) * 620} L${Math.cos(a + 0.09) * 620},${Math.sin(a + 0.09) * 620} Z`} fill="#F55000" opacity={0.22} />); }
    el.push(
      <g key="slam" opacity={1 - keluar}>
        <g transform={`translate(${W / 2} ${sl.y ?? 1000}) scale(${(0.6 + 0.4 * k).toFixed(3)})`}>{sinar}</g>
        <g transform={`translate(${W / 2} ${sl.y ?? 1000}) rotate(-5) scale(${sc.toFixed(3)})`}>
          {sl.teks.split('|').map((baris, i, semua) => (
            <text key={i} x={0} y={(i - (semua.length - 1) / 2) * 175} textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={170}
              fill={KUNING} stroke="#171A18" strokeWidth={20} paintOrder="stroke" strokeLinejoin="round" style={{filter: 'drop-shadow(0 12px 0 rgba(0,0,0,0.4))'}}>{baris}</text>
          ))}
        </g>
      </g>,
    );
  }
  // konfeti saat berhasil lewat
  if (s.nama === 'wajah-lega' && t >= T.lewat - 0.05 && t < T.lewat + 1.8) {
    const dt = t - T.lewat + 0.05;
    const warnaK = ['#F55000', KUNING, '#2fb36d', '#4b7bd1', '#e57aa0', '#ffffff'];
    const pk: React.ReactNode[] = [];
    for (let i = 0; i < 46; i++) {
      const a = -Math.PI / 2 + ((i * 137.5) % 360 - 180) * (Math.PI / 180) * 0.45, v = 900 + ((i * 53) % 500);
      const x = W / 2 + Math.cos(a) * v * dt, y = 520 + Math.sin(a) * v * dt + 1300 * dt * dt;
      pk.push(<rect key={i} x={-13} y={-7} width={26} height={14} rx={3} fill={warnaK[i % 6]} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 47 + dt * 540 * (i % 2 ? 1 : -1)) % 360})`} opacity={clamp(1.8 - dt)} />);
    }
    el.push(<g key="konfeti">{pk}</g>);
  }
  // kilau bintang di sekitar kartu saat muncul
  if (s.nama === 'kartu-kamu' && t < pre(T.hafalin2) + 1.4) {
    const dt = t - pre(T.hafalin2);
    const bt: React.ReactNode[] = [];
    for (let i = 0; i < 10; i++) {
      const fase = prog(dt, i * 0.09, i * 0.09 + 0.6), r = 26 * Math.sin(Math.PI * fase);
      if (r <= 0) continue;
      const x = 190 + ((i * 263) % 700), y = 1080 + ((i * 151) % 330);
      bt.push(<path key={i} d={`M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r} Z`} fill="#fff6c8" opacity={0.95} />);
    }
    el.push(<g key="kilauKartu">{bt}</g>);
  }
  // kilatan putih
  const kilat = [T.balik + 0.38, T.sebelum1, T.pertamamu].map((tf) => { const fr = (t - tf) * FPS; return fr < 0 || fr >= 5 ? 0 : fr < 1 ? 0.9 : 0.9 * Math.pow(1 - (fr - 1) / 4, 1.5); }).reduce((a, b) => Math.max(a, b), 0);
  return (
    <AbsoluteFill>
      {s.nama === 'bayangan-podium' && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(255,255,255,0) 55%, rgba(255,255,255,0.55) 100%)'}} />}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{el}</svg>
      <AbsoluteFill style={{backgroundColor: '#fff', opacity: kilat}} />
    </AbsoluteFill>
  );
};

// ---------- detak jantung: tempo naik saat berjalan, kencang di 'jantung berdebar', melambat di 'kepala kosong' ----------
const DETAK: {t: number; v: number}[] = (() => {
  const out: {t: number; v: number}[] = [];
  let t = T.badan - 0.3;
  // data: gugup memuncak sebelum mulai, masih tinggi saat mulai bicara, lalu turun di menit pertama
  const puncakAkhir = T.mulai2 + 0.8, selesai = T.turun + 0.6;
  while (t < selesai) {
    const bpm = t < T.jantung - 0.15 ? lerp(96, 118, prog(t, T.badan, T.jantung)) : t < puncakAkhir ? 132 : lerp(124, 64, prog(t, puncakAkhir, selesai));
    const v = t < T.jantung - 0.15 ? lerp(0.35, 0.6, prog(t, T.badan, T.jantung)) : t < T.kosong + 0.4 ? 1.0 : t < puncakAkhir ? 0.8 : lerp(0.7, 0.25, prog(t, puncakAkhir, selesai));
    out.push({t, v});
    t += 60 / bpm;
  }
  return out;
})();
const denyutLayar = (t: number) => {
  let d = 0;
  for (const b of DETAK) { const x = t - b.t; if (x >= 0 && x < 0.35) d = Math.max(d, b.v * (Math.exp(-x * 14) + 0.5 * Math.exp(-Math.pow((x - 0.19) * 18, 2)))); }
  return d;
};
// guncangan kamera saat kaget dan hentakan stempel
const GUNCANG: {t: number; a: number}[] = [
  {t: 0.02, a: 9}, {t: T.bukan1, a: 14}, {t: T.dipanggil, a: 10}, {t: T.semuanya, a: 9}, {t: T.habituasi, a: 8}, {t: T.sebelum1, a: 6}, {t: T.pertamamu, a: 6},
];
const guncang = (t: number) => {
  let x = 0, y = 0;
  for (const g of GUNCANG) { const d = t - g.t; if (d >= 0 && d < 0.4) { const k = g.a * Math.exp(-d * 9); x += k * Math.sin(d * 83); y += k * Math.cos(d * 71); } }
  return {x, y};
};
// titik ujung kapur di papan (koordinat dunia)
const papanKeDunia = (u: number): V3 => {
  const [x, y] = catmull(KURVA, u);
  const CW = 1536, CH = 768, X0 = CW * 0.355, X1 = CW * 0.665, Y0 = CH - 120, Y1 = 110;
  const cx = X0 + x * (X1 - X0), cy = Y0 - y * (Y0 - Y1);
  return [-0.6 + (cx / CW - 0.5) * 3.7, 2.15 + (0.5 - cy / CH) * 1.8, -4.42];
};

// ---------- audio ----------
type Sfx = {t: number; f: string; v: number};
const sfx: Sfx[] = [
  {t: 0, f: 'detak2.wav', v: 0.3},
  {t: 0.02, f: 'ding.wav', v: 0.1},
  {t: BUKA - 0.08, f: 'whoosh.wav', v: 0.3},
  ...Array.from({length: 9}, (_, i) => ({t: BUKA + 0.05 + i * 0.09, f: 'halaman.wav', v: 0.3})),
  {t: pre(T.mahasiswa), f: 'whoosh.wav', v: 0.25},
  {t: T.mahasiswa, f: 'swish.wav', v: 0.2},
  {t: T.pas, f: 'swish.wav', v: 0.2},
  {t: T.diukur - 0.1, f: 'swish.wav', v: 0.2},
  ...Array.from({length: 3}, (_, i) => ({t: T.tiga + i * 0.15, f: 'tik.wav', v: 0.3})),
  {t: T.bukan1, f: 'stempel.wav', v: 0.8},
  {t: T.balik - 0.12, f: 'whoosh_cepat.wav', v: 0.55},
  {t: T.gugup2, f: 'kapur.wav', v: 0.12},
  {t: T.gugup2 + 1.1, f: 'kapur.wav', v: 0.1},
  {t: T.sebelum1, f: 'boom.wav', v: 0.7},
  {t: T.dipanggil, f: 'swish.wav', v: 0.35},
  {t: T.dipanggil + 0.02, f: 'ding.wav', v: 0.12},
  {t: T.adrenalin - 0.3, f: 'swish.wav', v: 0.25},
  ...DETAK.map((d) => ({t: d.t, f: 'detak2.wav', v: d.v * 0.6})),
  {t: T.kosong - 0.2, f: 'dengung.wav', v: 0.03},
  {t: T.mulai2, f: 'swish.wav', v: 0.25},
  {t: T.gugupnya, f: 'kapur.wav', v: 0.1},
  {t: T.habituasi, f: 'stempel.wav', v: 0.65},
  {t: pre(T.penelitian2), f: 'whoosh.wav', v: 0.22},
  {t: T.menit - 0.2, f: 'kapur.wav', v: 0.12},
  {t: T.menit + 0.1, f: 'swish.wav', v: 0.25},
  {t: T.bukan2, f: 'kapur.wav', v: 0.1},
  {t: T.kalimat1, f: 'kapur.wav', v: 0.1},
  {t: T.pertamamu - 0.25, f: 'ding.wav', v: 0.5},
  {t: T.pertamamu, f: 'boom.wav', v: 0.55},
  {t: T.semuanya, f: 'kertas.wav', v: 0.6},
  {t: pre(T.hafalin2), f: 'kilau.wav', v: 0.4},
  {t: T.keluar - 0.1, f: 'swish.wav', v: 0.25},
  {t: T.lewat - 0.1, f: 'tepuk.wav', v: 0.35},
  ...Array.from({length: 4}, (_, i) => ({t: T.mau + i * 0.45, f: 'tik.wav', v: 0.25})),
  {t: T.komen, f: 'swish.wav', v: 0.25},
  {t: T.dm - 0.1, f: 'whoosh.wav', v: 0.25},
  {t: T.dm + 0.55, f: 'notif.wav', v: 0.45},
];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = shotAt(t);
  const sat = s.nama === 'wajah-kosong' ? lerp(1, 0.18, prog(t, T.kosong - 0.1, T.kosong + 0.3)) : s.nama === 'podium-bicara' ? lerp(0.18, 1, prog(t, s.t0, s.t0 + 0.5)) : 1;
  const dn = ['jalan-depan', 'dada', 'wajah-kosong', 'podium-bicara'].includes(s.nama) ? denyutLayar(t) : 0;
  const gc = guncang(t);
  // hentakan di setiap potongan shot: zoom kecil dan blur yang langsung reda
  const dcut = t - s.t0;
  const hentak = s.t0 > 0.01 && !['mic-crash', 'kalender', 'kalender-akhir'].includes(s.nama) && dcut < 0.2 ? Math.pow(1 - dcut / 0.2, 2) : 0;
  const blur = (t >= T.balik - 0.06 && t < T.balik + 0.44 ? Math.sin(Math.PI * prog(t, T.balik - 0.06, T.balik + 0.44)) * 6 : 0) + 2.5 * hentak;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{filter: `saturate(${sat}) blur(${blur.toFixed(2)}px)`, transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px) scale(${(1 + 0.022 * dn + 0.07 * hentak).toFixed(4)})`}}>
        <ThreeCanvas width={W} height={H} shadows gl={{antialias: true}} camera={{fov: 40, near: 0.05, far: 60}} onCreated={({gl}) => { gl.toneMappingExposure = 1.12; }}>
          <Dunia t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      {s.nama === 'dada' && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(200,0,20,0) 50%, rgba(200,0,20,0.45) 100%)', opacity: dn}} />}
      <AbsoluteFill style={{transform: `translate(${gc.x.toFixed(1)}px, ${gc.y.toFixed(1)}px)`}}><Overlay t={t} f={f} /></AbsoluteFill>
      <Audio src={staticFile(`${P}/vo/vo.mp3`)} />
      <Audio src={staticFile(`${P}/sfx/musik_ceria.wav`)} volume={(fr) => { const tt = fr / FPS; const duk = 1 - 0.5 * clamp(voHalus(tt) * 1.6); return tt > VO_DUR ? 0.12 * (1 - prog(tt, VO_DUR, DURASI)) : 0.12 * duk; }} />
      {sfx.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} layout="none">
          <Audio src={staticFile(`${P}/sfx/${x.f}`)} volume={x.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
void useMemo;
