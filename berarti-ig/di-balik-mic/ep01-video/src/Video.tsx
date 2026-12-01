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
import {Kelas, PapanKomen, Telepon, StatusPapan} from './kelas';

export const FPS = 24, W = 1080, H = 1920;
const VO_DUR = 61.23;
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
type Shot = {t0: number; t1: number; nama: string; pos: V3; pos2?: V3; lihat: V3 | 'P' | 'L'; lihat2?: V3; fov: number; fov2?: number; ikutP?: V3; ikutX?: number};
const T = {
  mahasiswa: w('mahasiswa'), ditanya: w('ditanya'), kapan: w('kapan'), kamu1: w('kamu'), pas: w('pas'), ternyata1: w('ternyata'),
  bukan1: w('bukan'), balik: w('balik'), ternyata2: w('ternyata', 2), gugup2: w('gugup', 2), sebelum1: w('sebelum'),
  waktu1: w('waktu'), dipanggil: w('dipanggil'), waktu2: w('waktu', 2), badan: w('badan'), adrenalin: w('adrenalin'),
  jantung: w('jantung'), kepala: w('kepala'), kosong: w('kosong'), lalu: w('lalu'), mulai2: w('mulai', 2), pelan: w('pelan-pelan'),
  gugupnya: w('gugupnya'), turun: w('turun'), penelitian: w('penelitian'), habituasi: w('habituasi'), jadi: w('jadi'),
  bukan2: w('bukan', 2), bagian2: w('bagian', 2), kalimat1: w('kalimat'), pertamamu: w('pertamamu'), gak: w('gak'),
  semuanya: w('semuanya'), hafalin2: w('hafalin', 2), sampai: w('sampai'), sambil: w('sambil'), begitu: w('begitu'),
  keluar: w('keluar'), titik1: w('titik'), lewat: w('lewat'), kamu_akhir: w('kamu', 5), mana: w('mana'), komen: w('komen'),
  pertama2: w('pertama', 2), aku: w('aku'), dm: w('dm'),
};
const pre = (x: number) => x - 0.12; // potong sedikit sebelum kata

export const SHOTS: Shot[] = [
  {t0: 0, t1: pre(T.mahasiswa), nama: 'kalender', pos: [2.75, 1.95, 1.0], pos2: [3.15, 1.97, 1.0], lihat: [5.15, 2.0, 1.0], fov: 42},
  {t0: pre(T.mahasiswa), t1: pre(T.kapan), nama: 'kelas-lebar', pos: [3.9, 2.7, 4.7], pos2: [3.4, 2.5, 4.0], lihat: [-0.4, 1.0, -2.6], fov: 50},
  {t0: pre(T.kapan), t1: pre(T.kamu1), nama: 'dosen-dekat', pos: [-0.95, 1.62, -1.55], pos2: [-1.05, 1.6, -1.8], lihat: 'L', fov: 34},
  {t0: pre(T.kamu1), t1: pre(T.pas), nama: 'kamu-duduk', pos: [0.75, 1.55, -0.55], pos2: [0.78, 1.53, -0.4], lihat: 'P', fov: 46},
  {t0: pre(T.pas), t1: pre(T.balik) - 0.06, nama: 'bayangan-podium', pos: [1.6, 1.62, -1.1], pos2: [1.65, 1.6, -1.45], lihat: [2.0, 1.3, -3.4], fov: 40},
  {t0: pre(T.balik) - 0.06, t1: T.balik + 0.44, nama: 'mic-crash', pos: [2.06, 1.3, -2.15], lihat: MIC, fov: 30, fov2: 5},
  {t0: T.balik + 0.44, t1: pre(T.waktu1), nama: 'papan', pos: [-0.6, 2.15, -1.45], pos2: [-0.6, 2.15, -1.8], lihat: [-0.6, 2.15, -4.45], fov: 46},
  {t0: pre(T.waktu1), t1: T.dipanggil - 0.1, nama: 'dosen-panggil', pos: [-0.7, 1.6, -1.6], pos2: [-0.85, 1.6, -1.8], lihat: 'L', fov: 40},
  {t0: T.dipanggil - 0.1, t1: pre(T.waktu2), nama: 'kamu-kaget', pos: [0.78, 1.55, -0.5], lihat: 'P', fov: 46},
  {t0: pre(T.waktu2), t1: pre(T.badan), nama: 'jalan-samping', pos: [1.6, 1.75, -1.6], lihat: 'P', fov: 44, ikutP: [0, 1.75, -2.4], ikutX: 1.6},
  {t0: pre(T.badan), t1: pre(T.jantung), nama: 'jalan-depan', pos: [0.45, 1.7, -4.1], lihat: 'P', fov: 52},
  {t0: pre(T.jantung), t1: pre(T.kepala), nama: 'dada', pos: [1.5, 1.55, -2.05], lihat: [2.0, 1.15, -3.55], fov: 36},
  {t0: pre(T.kepala), t1: pre(T.lalu), nama: 'wajah-kosong', pos: [1.7, 1.62, -1.45], pos2: [1.75, 1.6, -1.7], lihat: 'P', fov: 40},
  {t0: pre(T.lalu), t1: pre(T.pelan), nama: 'podium-bicara', pos: [1.6, 1.62, -1.1], pos2: [1.65, 1.6, -1.4], lihat: [2.0, 1.3, -3.4], fov: 40},
  {t0: pre(T.pelan), t1: pre(T.gugupnya), nama: 'pov-penonton', pos: [1.6, 1.95, 3.4], pos2: [1.6, 1.9, 2.9], lihat: [2.0, 1.35, -3.4], fov: 26},
  {t0: pre(T.gugupnya), t1: pre(T.penelitian), nama: 'papan-turun', pos: [-0.45, 2.15, -2.0], pos2: [-0.42, 2.15, -2.2], lihat: [-0.45, 2.1, -4.45], fov: 44},
  {t0: pre(T.penelitian), t1: pre(T.jadi), nama: 'jurnal', pos: [-2.25, 1.85, -2.55], pos2: [-2.3, 1.6, -2.75], lihat: JURNAL, fov: 36},
  {t0: pre(T.jadi), t1: pre(T.bagian2), nama: 'papan-presentasi', pos: [-0.6, 2.15, -1.5], pos2: [-0.55, 2.15, -1.75], lihat: [-0.55, 2.15, -4.45], fov: 46},
  {t0: pre(T.bagian2), t1: pre(T.gak), nama: 'papan-kuning', pos: [-0.5, 2.3, -2.3], pos2: [-0.47, 2.4, -2.75], lihat: [-0.44, 2.45, -4.45], fov: 42},
  {t0: pre(T.gak), t1: pre(T.hafalin2), nama: 'tumpukan', pos: [-2.55, 1.65, -2.35], lihat: TUMPUKAN, fov: 42},
  {t0: pre(T.hafalin2), t1: pre(T.sampai), nama: 'kartu', pos: [-2.95, 1.75, -2.2], pos2: [-3.0, 1.7, -2.4], lihat: [-3.15, 1.1, -3.25], fov: 38},
  {t0: pre(T.sampai), t1: pre(T.begitu), nama: 'jalan-kartu', pos: [1.6, 1.6, 0], lihat: 'P', fov: 42, ikutP: [0, 1.6, -2.6], ikutX: 1.6},
  {t0: pre(T.begitu), t1: pre(T.titik1), nama: 'podium-keluar', pos: [1.6, 1.62, -1.1], pos2: [1.65, 1.6, -1.45], lihat: [2.0, 1.3, -3.4], fov: 40},
  {t0: pre(T.titik1), t1: pre(T.kamu_akhir), nama: 'wajah-lega', pos: [1.7, 1.62, -1.5], lihat: 'P', fov: 40},
  {t0: pre(T.kamu_akhir), t1: pre(T.komen), nama: 'papan-nomor', pos: [-0.6, 2.15, -1.5], lihat: [-0.6, 2.15, -4.45], fov: 46},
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
type StatusTokoh = {pos: V3; rotY: number; pose: Pose; ekspresi: Ekspresi; mulut: number; lk: Lengan; lr: Lengan; gemetar: number; fase: number; lompat: number; pegang?: 'kartu' | 'komen' | 'telepon'; toleh?: number};
const flap = (t: number, kuat = 1) => Math.max(0, Math.sin(t * 17) * 0.6 + Math.sin(t * 9.3) * 0.4) * kuat;
const kamu = (t: number): StatusTokoh => {
  const dasar: StatusTokoh = {pos: KURSI_P, rotY: Math.PI, pose: 'duduk', ekspresi: 'netral', mulut: 0, lk: 'turun', lr: 'turun', gemetar: 0, fase: t * 3, lompat: 0};
  if (t >= pre(T.pas) && t < pre(T.balik)) {
    return {...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri', ekspresi: t >= T.bukan1 ? 'kaget' : 'gugup', gemetar: 1, mulut: t < T.ternyata1 ? flap(t, 0.5) : 0, fase: t * 5};
  }
  if (t < JALAN1.t0) {
    const kaget = t >= T.dipanggil;
    return {...dasar, ekspresi: kaget ? 'kaget' : t >= pre(T.kamu1) && t < pre(T.pas) ? 'tanya' : 'netral', lr: t >= pre(T.kamu1) && t < pre(T.pas) ? 'dagu' : 'turun',
      lompat: kaget ? 0.1 * Math.max(0, Math.sin(Math.PI * prog(t, T.dipanggil, T.dipanggil + 0.35))) : 0};
  }
  if (t < JALAN1.t1) {
    const j = posJalur(JALAN1, t);
    return {...dasar, pos: j.pos, rotY: j.rot, pose: 'jalan', fase: j.fase, ekspresi: 'gugup', gemetar: t > T.badan ? 0.5 : 0};
  }
  if (t < pre(T.lalu)) {
    return {...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri', ekspresi: t >= T.kosong - 0.15 ? 'kosong' : 'gugup', gemetar: t < T.kepala ? 1 : 0.3, fase: t * 5};
  }
  if (t < pre(T.penelitian)) {
    const bicara = t >= T.mulai2;
    return {...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri', ekspresi: t >= T.pelan ? 'lega' : 'yakin', mulut: bicara ? flap(t, t >= T.pelan ? 0.6 : 1) : 0, lk: 'turun', lr: t >= T.pelan ? 'tunjuk' : 'turun'};
  }
  if (t >= JALAN2.t0 && t < JALAN2.t1) {
    const j = posJalur(JALAN2, t);
    return {...dasar, pos: j.pos, rotY: Math.PI, pose: 'jalan', fase: j.fase, ekspresi: 'yakin', mulut: flap(t, 0.8), lk: 'turun', lr: 'pegang', pegang: 'kartu'};
  }
  if (t >= pre(T.begitu) && t < pre(T.kamu_akhir)) {
    const lega = t >= T.titik1;
    return {...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri', ekspresi: lega ? 'lega' : 'yakin', mulut: !lega && t < T.keluar + 0.6 ? flap(t) : 0, lr: lega ? 'angkat' : 'turun'};
  }
  if (t >= pre(T.komen) && t < pre(T.aku)) return {...dasar, pos: DEPAN, rotY: 0, pose: 'berdiri', ekspresi: 'senyum', lk: 'pegang', lr: 'pegang', pegang: 'komen'};
  if (t >= pre(T.aku) && t < VO_DUR + 0.15) return {...dasar, pos: DEPAN, rotY: 0, pose: 'berdiri', ekspresi: 'senyum', lr: 'telepon', pegang: 'telepon', mulut: flap(t, 0.4)};
  return {...dasar, pos: SPOT_PODIUM, rotY: 0, pose: 'berdiri'};
};

const dosen = (t: number) => {
  const tanya = t >= pre(T.kapan) && t < pre(T.kamu1);
  const env = ENV as number[];
  const amp = env[Math.min(env.length - 1, Math.round(t * FPS))] || 0;
  const panggil = t >= T.waktu1 && t < T.dipanggil + 0.4;
  return {
    pos: DOSEN, rotY: panggil ? 0.75 : 0.3,
    ekspresi: (tanya ? 'tanya' : panggil ? 'yakin' : 'netral') as Ekspresi,
    mulut: tanya || panggil ? clamp(amp * 1.3) : 0,
    lr: (t >= T.ditanya && t < pre(T.kamu1) ? 'angkat' : panggil ? 'tunjuk' : 'turun') as Lengan,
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
  const nomorAktif = t >= T.kamu_akhir - 0.1 && t < T.komen ? Math.min(4, Math.floor((t - T.kamu_akhir) / 0.45)) : -1;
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
  let lihat: V3 = s.lihat === 'P' ? [kp.pos[0], kp.pose === 'duduk' ? 1.3 : 1.42, kp.pos[2]] : s.lihat === 'L' ? [DOSEN[0], 1.42, DOSEN[2]] : s.lihat;
  if (s.lihat2) lihat = lv(lihat, s.lihat2, k);
  if (s.ikutP) pos = [s.ikutX ?? kp.pos[0] + s.ikutP[0], s.ikutP[1], kp.pos[2] + s.ikutP[2]];
  let fov = s.fov;
  if (s.fov2) { const kc = prog(t, T.balik - 0.02, T.balik + 0.4); fov = Math.exp(lerp(Math.log(s.fov), Math.log(s.fov2), kc * kc * kc)); }
  // goyang tangan halus
  const dr = 0.012;
  pos = [pos[0] + dr * Math.sin(t * 0.9), pos[1] + dr * Math.sin(t * 1.3 + 1), pos[2] + dr * Math.cos(t * 0.7)];
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 60);
  cam.position.set(...pos); cam.lookAt(...lihat); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  return cam;
};

const KameraRig: React.FC<{t: number}> = ({t}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const c = kameraAt(t);
  camera.position.copy(c.position); camera.quaternion.copy(c.quaternion); camera.fov = c.fov; camera.aspect = c.aspect; camera.near = c.near; camera.far = c.far;
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  return null;
};

const Dunia: React.FC<{t: number}> = ({t}) => {
  const kayu = useLoader(THREE.TextureLoader, staticFile(`${P}/tex/kayu_panggung.jpg`));
  const kp = kamu(t);
  const ds = dosen(t);
  const tahun = t < 3 ? Math.round(lerp(2026, 1999, ease(prog(t, 0.15, 1.45)))) : t > VO_DUR ? 2026 : 1999;
  const tumpukan = ease(prog(t, T.semuanya, T.semuanya + 0.6));
  const kartu = t >= T.hafalin2 - 0.1 && t < pre(T.sampai) ? outBack(prog(t, T.hafalin2 - 0.1, T.hafalin2 + 0.5)) : 0;
  const pegang = kp.pegang === 'kartu' ? (
    <mesh rotation={[-0.3, 0, 0]} position={[0, 0.05, 0]}><planeGeometry args={[0.3, 0.18]} /><meshBasicMaterial color="#ffe27a" toneMapped={false} /></mesh>
  ) : kp.pegang === 'komen' ? <PapanKomen /> : kp.pegang === 'telepon' ? <group position={[0.22, 0.2, -0.05]}><Telepon nyala={t >= T.dm ? 1 : 0} /></group> : null;
  return (
    <>
      <color attach="background" args={['#cfe9ff']} />
      <KameraRig t={t} />
      <hemisphereLight args={['#dff1ff', '#9a7650', 1.1]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-7, 7.5, 2.5]} intensity={2.6} color="#fff0d2" castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-bias={-0.0004} />
      <pointLight position={[1.5, 3.6, -1]} intensity={6} distance={9} color="#ffe2b0" />
      <Kelas papan={papanAt(t)} tahun={tahun} stempel={prog(t, T.habituasi, T.habituasi + 0.18)} tumpukan={tumpukan} kartu={kartu} t={t} kayu={kayu} />
      <Tokoh pos={kp.pos} rotY={kp.rotY} baju={BAJU_KAMU} warnaRambut="#141414" rambut="firas" kedip={kedip(t, 1)} pose={kp.pose} fase={kp.fase} ekspresi={kp.ekspresi}
        mulut={kp.mulut} lenganKiri={kp.lk} lenganKanan={kp.lr} gemetar={kp.gemetar} lompat={kp.lompat}>{pegang}</Tokoh>
      <Tokoh pos={ds.pos} rotY={ds.rotY} baju={BAJU_DOSEN} warnaRambut="#cfcfcf" rambut="samping" kacamata kedip={kedip(t, 2)} pose="berdiri" ekspresi={ds.ekspresi}
        mulut={ds.mulut} lenganKanan={ds.lr} fase={t * 2} />
      {SISWA.map((s, i) => (
        <Tokoh key={i} pos={[s.x, 0, s.z + 0.2]} rotY={Math.PI + Math.sin(t * 0.5 + i) * 0.08} baju={s.baju} warnaRambut={s.wr} rambut={s.rambut} kedip={kedip(t, i + 3)} pose="duduk"
          ekspresi={i % 3 === 0 ? 'senyum' : 'netral'} fase={t + i} />
      ))}
    </>
  );
};

// ---------- overlay 2D ----------
const proyek = (cam: THREE.Camera, v: V3) => { const p = new THREE.Vector3(...v).project(cam); return {x: ((p.x + 1) / 2) * W, y: ((1 - p.y) / 2) * H}; };
const KUNING = '#ffd34d', ES = '#8fe3ff';
const SOROT = new Set(['bukan', 'sebelum', 'mulai', 'habituasi', 'pertamamu', 'kosong', 'turun', 'lewat']);
const LENCANA: {t0: number; t1: number; teks: string; warna?: string}[] = [
  {t0: T.mahasiswa, t1: pre(T.kapan), teks: 'KELAS PIDATO · 1999'},
  {t0: T.pas, t1: T.bukan1, teks: 'PAS NGOMONG?'},
  {t0: T.dipanggil, t1: pre(T.waktu2), teks: 'DIPANGGIL'},
  {t0: T.waktu2 + 0.1, t1: pre(T.badan), teks: 'JALAN KE DEPAN'},
  {t0: T.penelitian, t1: pre(T.jadi), teks: 'PENELITIAN · 2009'},
  {t0: T.sambil, t1: pre(T.begitu), teks: 'SAMBIL JALAN'},
];

const Overlay: React.FC<{t: number; f: number}> = ({t, f}) => {
  const cam = kameraAt(t);
  const el: React.ReactNode[] = [];
  const s = shotAt(t);
  // caption kata demi kata
  const kata = KATA.find((k, i) => t >= k.s - 0.05 && t < (KATA[i + 1]?.s ?? k.e + 0.6) - 0.05 && t < k.e + 0.7);
  if (kata && t < VO_DUR + 0.1 && s.nama !== 'papan-komen') {
    const n = norm(kata.w);
    const tampil = n === 'pertama' && t > T.komen ? 'PERTAMA' : kata.w.replace(/^-/, '');
    const kk = outBack(prog(t, kata.s - 0.05, kata.s + 0.08), 2.2);
    const warna = SOROT.has(n) || tampil === 'PERTAMA' ? KUNING : '#ffffff';
    el.push(
      <text key="cap" x={W / 2} y={s.nama === 'dada' ? 820 : 1210} textAnchor="middle" fontFamily="Inter, DejaVu Sans, sans-serif" fontWeight={900} fontSize={104}
        fill={warna} stroke="#111" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round"
        transform={`translate(${W / 2} ${s.nama === 'dada' ? 790 : 1180}) scale(${0.82 + 0.18 * kk}) translate(${-W / 2} ${s.nama === 'dada' ? -790 : -1180})`} style={{filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))'}}>{tampil}</text>,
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
      <g key="stempel" transform={`translate(${W / 2 + goyang} 640) rotate(-9) scale(${sc})`} opacity={clamp(k * 2)}>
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
      <g key="gauge" transform={`translate(${W / 2} 600) scale(${muncul})`}>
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
  if (t >= T.lewat && t < pre(T.kamu_akhir)) {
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
        <text x={-130} y={38} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={34} fill="#555">Tes gratis untukmu</text>
      </g>,
    );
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

// ---------- audio ----------
type Sfx = {t: number; f: string; v: number};
const sfx: Sfx[] = [
  {t: 0.05, f: 'whoosh.wav', v: 0.3},
  ...Array.from({length: 9}, (_, i) => ({t: 0.2 + i * 0.14, f: 'tik.wav', v: 0.25})),
  {t: pre(T.mahasiswa), f: 'whoosh.wav', v: 0.3},
  {t: T.mahasiswa, f: 'swish.wav', v: 0.25},
  {t: T.pas, f: 'swish.wav', v: 0.25},
  {t: T.bukan1, f: 'stempel.wav', v: 0.7},
  {t: T.balik - 0.12, f: 'whoosh_cepat.wav', v: 0.6},
  {t: T.gugup2, f: 'kapur.wav', v: 0.12},
  {t: T.gugup2 + 1.1, f: 'kapur.wav', v: 0.1},
  {t: T.sebelum1, f: 'boom.wav', v: 0.75},
  {t: T.dipanggil, f: 'swish.wav', v: 0.35},
  {t: T.adrenalin - 0.3, f: 'swish.wav', v: 0.3},
  ...Array.from({length: 4}, (_, i) => ({t: T.jantung + i * (60 / 128), f: 'detak.wav', v: 0.7})),
  {t: T.kosong - 0.2, f: 'swish.wav', v: 0.2},
  {t: T.mulai2, f: 'swish.wav', v: 0.3},
  {t: T.gugupnya, f: 'kapur.wav', v: 0.1},
  {t: T.habituasi, f: 'stempel.wav', v: 0.6},
  {t: T.bukan2, f: 'kapur.wav', v: 0.1},
  {t: T.kalimat1, f: 'kapur.wav', v: 0.1},
  {t: T.pertamamu, f: 'boom.wav', v: 0.7},
  {t: T.semuanya, f: 'whoosh.wav', v: 0.35},
  {t: T.hafalin2, f: 'swish.wav', v: 0.3},
  {t: T.keluar - 0.1, f: 'swish.wav', v: 0.3},
  {t: T.lewat, f: 'swish.wav', v: 0.3},
  ...Array.from({length: 4}, (_, i) => ({t: T.kamu_akhir + i * 0.45, f: 'tik.wav', v: 0.3})),
  {t: T.komen, f: 'swish.wav', v: 0.3},
  {t: T.dm, f: 'whoosh.wav', v: 0.3},
];

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const s = shotAt(t);
  const sat = s.nama === 'wajah-kosong' ? lerp(1, 0.18, prog(t, T.kosong - 0.1, T.kosong + 0.3)) : s.nama === 'podium-bicara' ? lerp(0.18, 1, prog(t, s.t0, s.t0 + 0.5)) : 1;
  const blur = t >= T.balik - 0.06 && t < T.balik + 0.44 ? Math.sin(Math.PI * prog(t, T.balik - 0.06, T.balik + 0.44)) * 6 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{filter: `saturate(${sat}) blur(${blur.toFixed(2)}px)`}}>
        <ThreeCanvas width={W} height={H} shadows gl={{antialias: true}} camera={{fov: 40, near: 0.05, far: 60}}>
          <Dunia t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(0,0,0,0.28) 100%)'}} />
      <Overlay t={t} f={f} />
      <Audio src={staticFile(`${P}/vo/vo.mp3`)} />
      <Audio src={staticFile(`${P}/sfx/musik_latar.wav`)} loop volume={(fr) => { const tt = fr / FPS; return tt >= T.kosong && tt < T.lalu ? 0.03 : tt > VO_DUR ? 0.13 * (1 - prog(tt, VO_DUR, DURASI)) : 0.13; }} />
      {sfx.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} layout="none">
          <Audio src={staticFile(`${P}/sfx/${x.f}`)} volume={x.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
void useMemo;
