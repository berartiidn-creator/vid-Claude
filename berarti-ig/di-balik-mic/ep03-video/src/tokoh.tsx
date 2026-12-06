// Tokoh kartun ala referensi: kepala bulat krem dengan wajah digambar, badan "kacang" berwarna, kaki dan tangan stik hitam.
import React, {useMemo} from 'react';
import * as THREE from 'three';

export type Ekspresi = 'netral' | 'gugup' | 'kaget' | 'kosong' | 'lega' | 'yakin' | 'tanya' | 'senyum' | 'sinis' | 'mikir' | 'semangat' | 'paham';
export type Rambut = 'firas' | 'poni' | 'samping' | 'panjang' | 'kuncir' | 'keriting' | 'cepak' | 'kerudung';
export type Baju = {jenis: 'kaos' | 'hoodie' | 'jaket' | 'flanel'; warna: string; luar?: string; celana: string; garis?: string};
export type Pose = 'berdiri' | 'duduk' | 'jalan';
export type Lengan = 'turun' | 'angkat' | 'tunjuk' | 'pegang' | 'dagu' | 'telepon' | 'pinggang' | 'rentang' | 'kepal' | 'garuk' | 'dada' | 'tenang' | 'goyang' | 'tunjukAtas' | 'peluk' | 'kapur';

export type TokohProps = {
  pos: [number, number, number];
  rotY: number;
  baju: Baju;
  warnaRambut: string;
  rambut: Rambut;
  kacamata?: boolean;
  kedip?: boolean;
  kumis?: boolean;
  miring?: number; // kepala miring (radian)
  pantul?: number; // squash dan stretch badan, -1..1
  pose: Pose;
  fase?: number; // fase langkah (radian)
  ekspresi: Ekspresi;
  mulut?: number; // 0 tertutup, 1 terbuka lebar
  lenganKiri?: Lengan;
  lenganKanan?: Lengan;
  gemetar?: number; // 0..1
  tolehY?: number; // putar kepala
  angguk?: number;
  lompat?: number; // tinggi lompat kaget (meter)
  children?: React.ReactNode; // benda yang dipegang (di depan dada)
};

const KULIT = '#fbfaf5'; // kepala putih seperti referensi
const TINTA = '#141414';

// ---------- wajah (tekstur equirect, muka di u = 0.25) ----------
const cache = new Map<string, THREE.CanvasTexture>();
export function teksturWajah(ekspresi: Ekspresi, mulut: number, kacamata: boolean, kedip = false, kumis = false): THREE.CanvasTexture {
  const m = Math.round(Math.min(2, Math.max(0, mulut * 2)));
  const tutup = kedip && !['lega', 'kosong', 'sinis', 'semangat'].includes(ekspresi);
  const key = `${ekspresi}-${m}-${kacamata}-${tutup}-${kumis}`;
  const ada = cache.get(key);
  if (ada) return ada;
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = KULIT; g.fillRect(0, 0, 1024, 512);
  const cx = 256, ey = 232, dx = 52;
  g.save(); g.translate(cx, 262); g.scale(1.28, 1.28); g.translate(-cx, -262);
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = TINTA; g.fillStyle = TINTA;
  const oval = (x: number, y: number, rx: number, ry: number) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); };
  const garis = (pts: number[][], w = 6) => { g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  const busur = (x: number, y: number, r: number, a0: number, a1: number, w = 6) => { g.lineWidth = w; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); };
  const kilau = (x: number, y: number) => { g.fillStyle = '#fff'; oval(x + 3, y - 5, 3, 4); g.fillStyle = TINTA; };
  // alis tebal (gaya referensi): [y kiri luar, y kiri dalam, y kanan dalam, y kanan luar]
  const alis = (yl: number, yi: number, yr: number, yo: number, w = 11) => { garis([[cx - dx - 22, ey + yl], [cx - dx + 16, ey + yi]], w); garis([[cx + dx - 16, ey + yr], [cx + dx + 22, ey + yo]], w); };
  const mata = (rx = 9, ry = 13, ox = 0, oy = 0) => { oval(cx - dx + ox, ey + oy, rx, ry); oval(cx + dx + ox, ey + oy, rx, ry); kilau(cx - dx + ox, ey + oy); kilau(cx + dx + ox, ey + oy); };
  const pipi = (a = 0.4) => { g.fillStyle = `rgba(240,130,120,${a})`; oval(cx - dx - 20, ey + 40, 17, 9); oval(cx + dx + 20, ey + 40, 17, 9); g.fillStyle = TINTA; };
  const keringat = (x: number, y: number, k = 1) => {
    g.fillStyle = '#7fc6f0'; g.beginPath(); g.moveTo(x, y - 30 * k); g.quadraticCurveTo(x - 12 * k, y, x, y + 6 * k); g.quadraticCurveTo(x + 12 * k, y, x, y - 30 * k); g.fill();
    g.strokeStyle = TINTA; g.lineWidth = 3; g.stroke(); g.fillStyle = TINTA;
  };
  switch (ekspresi) {
    case 'kaget':
      for (const sx of [-1, 1]) { g.fillStyle = '#fff'; oval(cx + sx * dx, ey, 17, 19); g.lineWidth = 4; g.beginPath(); g.ellipse(cx + sx * dx, ey, 17, 19, 0, 0, Math.PI * 2); g.stroke(); g.fillStyle = TINTA; oval(cx + sx * dx, ey + 2, 6, 7); }
      alis(-44, -54, -54, -44); keringat(cx + 108, ey - 30, 0.9);
      break;
    case 'paham':
      for (const sx of [-1, 1]) { g.fillStyle = '#fff'; oval(cx + sx * dx, ey, 15, 17); g.lineWidth = 4; g.beginPath(); g.ellipse(cx + sx * dx, ey, 15, 17, 0, 0, Math.PI * 2); g.stroke(); g.fillStyle = TINTA; oval(cx + sx * dx, ey + 1, 7, 8); kilau(cx + sx * dx, ey + 1); }
      alis(-40, -50, -50, -40); pipi(0.3);
      break;
    case 'kosong':
      oval(cx - dx, ey, 4, 4); oval(cx + dx, ey, 4, 4);
      break;
    case 'lega':
      busur(cx - dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 7); busur(cx + dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 7);
      alis(-26, -32, -32, -26, 9); pipi();
      break;
    case 'semangat':
      busur(cx - dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 7); busur(cx + dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 7);
      alis(-40, -46, -46, -40); pipi(0.5);
      break;
    case 'gugup':
      mata(8, 11, 0, 2);
      alis(-24, -38, -38, -24, 10);
      keringat(cx + 104, ey - 24); keringat(cx - 112, ey - 8, 0.6);
      break;
    case 'tanya':
      mata();
      alis(-44, -54, -32, -32);
      break;
    case 'mikir':
      mata(9, 12, 10, -4);
      alis(-34, -36, -48, -40);
      break;
    case 'sinis':
      oval(cx - dx, ey + 5, 9, 9); oval(cx + dx, ey + 5, 9, 9);
      garis([[cx - dx - 17, ey - 4], [cx - dx + 17, ey - 4]], 8); garis([[cx + dx - 17, ey - 4], [cx + dx + 17, ey - 4]], 8);
      alis(-26, -22, -22, -26);
      break;
    case 'senyum':
      busur(cx - dx, ey + 10, 14, Math.PI * 1.12, Math.PI * 1.88, 7); busur(cx + dx, ey + 10, 14, Math.PI * 1.12, Math.PI * 1.88, 7);
      alis(-34, -38, -38, -34, 10); pipi(0.45);
      break;
    case 'yakin':
      mata(9, 12);
      alis(-30, -36, -36, -30);
      break;
    default:
      mata();
      alis(-32, -36, -36, -32);
  }
  if (tutup) {
    g.fillStyle = KULIT; g.fillRect(cx - dx - 32, ey - 24, 64, 46); g.fillRect(cx + dx - 32, ey - 24, 64, 46);
    garis([[cx - dx - 14, ey + 2], [cx - dx + 14, ey + 2]], 7); garis([[cx + dx - 14, ey + 2], [cx + dx + 14, ey + 2]], 7);
  }
  if (kacamata) {
    g.lineWidth = 5; for (const sx of [-1, 1]) { g.beginPath(); g.arc(cx + sx * dx, ey, 27, 0, Math.PI * 2); g.stroke(); }
    garis([[cx - dx + 27, ey - 4], [cx + dx - 27, ey - 4]], 5);
  }
  if (kumis) {
    g.fillStyle = '#d9d4cc'; g.strokeStyle = TINTA; g.lineWidth = 4;
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(cx + sx * 20, 276, 24, 10, sx * 0.25, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.fillStyle = TINTA;
  }
  // mulut
  const my = 300;
  if (m > 0) {
    const rx = 12 + 7 * m, ry = 7 + 9 * m;
    g.fillStyle = '#3a1414'; oval(cx, my, rx, ry); g.lineWidth = 4; g.beginPath(); g.ellipse(cx, my, rx, ry, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#d9666f'; oval(cx, my + ry * 0.45, rx * 0.6, ry * 0.35); g.fillStyle = TINTA;
  } else {
    switch (ekspresi) {
      case 'kaget': g.fillStyle = '#3a1414'; oval(cx, my, 11, 15); g.fillStyle = TINTA; break;
      case 'paham': g.fillStyle = '#3a1414'; oval(cx, my + 2, 9, 9); g.fillStyle = TINTA; break;
      case 'gugup': garis([[cx - 24, my], [cx - 12, my - 6], [cx, my], [cx + 12, my - 6], [cx + 24, my]], 5); break;
      case 'kosong': garis([[cx - 10, my], [cx + 10, my]], 5); break;
      case 'lega': case 'semangat': g.fillStyle = '#3a1414'; g.beginPath(); g.moveTo(cx - 32, my - 8); g.quadraticCurveTo(cx, my + 38, cx + 32, my - 8); g.closePath(); g.fill(); g.fillStyle = '#d9666f'; oval(cx, my + 12, 12, 6); g.fillStyle = TINTA; break;
      case 'senyum': g.fillStyle = '#3a1414'; g.beginPath(); g.moveTo(cx - 26, my - 2); g.quadraticCurveTo(cx, my + 28, cx + 26, my - 2); g.closePath(); g.fill(); g.fillStyle = '#d9666f'; oval(cx, my + 9, 9, 4); g.fillStyle = TINTA; break;
      case 'sinis': busur(cx + 10, my - 22, 24, Math.PI * 0.28, Math.PI * 0.7, 6); break;
      case 'tanya': garis([[cx - 14, my], [cx + 14, my - 3]], 5); break;
      case 'mikir': garis([[cx - 12, my + 2], [cx + 14, my - 4]], 5); break;
      case 'yakin': busur(cx, my - 34, 36, Math.PI * 0.22, Math.PI * 0.78, 7); break;
      default: busur(cx, my - 24, 22, Math.PI * 0.3, Math.PI * 0.7, 6);
    }
  }
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  cache.set(key, t);
  return t;
}

// ---------- geometri bersama ----------
const V = (pts: number[][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));
const PROFIL = [[0, 0], [0.13, 0.01], [0.21, 0.08], [0.235, 0.22], [0.225, 0.4], [0.19, 0.56], [0.12, 0.66], [0.0, 0.69]];
const geo = {
  kepala: new THREE.SphereGeometry(0.3, 48, 32),
  badan: new THREE.LatheGeometry(V(PROFIL), 40),
  celana: new THREE.LatheGeometry(V([[0, 0], [0.13, 0.01], [0.21, 0.08], [0.236, 0.22], [0.236, 0.25], [0, 0.25]]), 40),
  baju: new THREE.LatheGeometry(V([[0, 0.235], [0.238, 0.235], [0.226, 0.4], [0.191, 0.56], [0.121, 0.66], [0.0, 0.692]]), 40),
  luar: new THREE.LatheGeometry(V([[0.246, 0.2], [0.247, 0.4], [0.205, 0.56], [0.14, 0.64], [0.1, 0.67]]), 40, 0.42, Math.PI * 2 - 0.84),
  kerah: new THREE.TorusGeometry(0.1, 0.028, 10, 32),
  tudung: new THREE.TorusGeometry(0.15, 0.06, 12, 32, Math.PI * 1.25),
  tungkai: new THREE.CylinderGeometry(0.022, 0.022, 1, 10),
  lengan: new THREE.CylinderGeometry(0.05, 0.058, 1, 14),
  kaki: new THREE.SphereGeometry(0.06, 16, 10),
  tangan: new THREE.SphereGeometry(0.048, 16, 10),
  tutup: (theta: number) => new THREE.SphereGeometry(0.318, 40, 20, 0, Math.PI * 2, 0, theta),
  jumbai: new THREE.SphereGeometry(0.075, 16, 12),
  ikal: new THREE.SphereGeometry(0.095, 14, 10),
  duri: new THREE.ConeGeometry(0.05, 0.12, 10),
  kapsul: new THREE.CapsuleGeometry(0.1, 0.3, 6, 14),
  kancing: new THREE.SphereGeometry(0.012, 8, 6),
};
const TUTUP = {pendek: geo.tutup(1.22), sedang: geo.tutup(1.32), panjang: geo.tutup(1.42)};
// shading kartun datar: dua nada (terang dan bayangan lembut), tanpa kilau plastik
const GRADASI = (() => { const d = new Uint8Array([178, 178, 178, 255, 255, 255, 255, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toonMat = (p: THREE.MeshToonMaterialParameters) => new THREE.MeshToonMaterial({gradientMap: GRADASI, ...p});
const hitam = new THREE.MeshBasicMaterial({color: TINTA});
const garisLuar = new THREE.MeshBasicMaterial({color: TINTA, side: THREE.BackSide});
const matKulit = toonMat({color: KULIT});
const toon = new Map<string, THREE.Material>();
const mt = (c: string) => { let m = toon.get(c); if (!m) { m = toonMat({color: c}); toon.set(c, m); } return m; };
const gelap = (hex: string, k = 0.72) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return `#${c.getHexString()}`; };

// motif kotak-kotak flanel
const kotak = new Map<string, THREE.Material>();
const matFlanel = (dasar: string, garis: string) => {
  const key = dasar + garis;
  let m = kotak.get(key);
  if (!m) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = dasar; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.55; g.fillStyle = garis;
    for (let i = 0; i < 256; i += 64) { g.fillRect(i, 0, 22, 256); g.fillRect(0, i, 256, 22); }
    g.globalAlpha = 0.35; g.fillStyle = '#ffffff';
    for (let i = 30; i < 256; i += 64) { g.fillRect(i, 0, 4, 256); g.fillRect(0, i, 256, 4); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2);
    m = toonMat({map: t}); kotak.set(key, m);
  }
  return m;
};

const Garis: React.FC<{g: THREE.BufferGeometry; s?: number; pos?: [number, number, number]; scale?: [number, number, number]}> = ({g, s = 1.045, pos, scale = [1, 1, 1]}) => (
  <mesh geometry={g} material={garisLuar} position={pos} scale={[scale[0] * s, scale[1] * s, scale[2] * s]} />
);

const segmen = (a: [number, number, number], b: [number, number, number]) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5);
  const len = va.distanceTo(vb);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  return {mid, len, q};
};

const Stik: React.FC<{a: [number, number, number]; b: [number, number, number]; r?: number; g?: THREE.BufferGeometry; m?: THREE.Material; garis?: boolean}> = ({a, b, r = 1, g = geo.tungkai, m = hitam, garis}) => {
  const {mid, len, q} = segmen(a, b);
  return (
    <group>
      <mesh geometry={g} material={m} position={mid} quaternion={q} scale={[r, len, r]} castShadow />
      {garis && <mesh geometry={g} material={garisLuar} position={mid} quaternion={q} scale={[r * 1.18, len * 1.02, r * 1.18]} />}
    </group>
  );
};

// titik di permukaan kepala: polar dari atas, azimut dari depan (+z)
const dikepala = (polar: number, az: number, r = 0.312): [number, number, number] => [r * Math.sin(polar) * Math.sin(az), r * Math.cos(polar), r * Math.sin(polar) * Math.cos(az)];

// jumbai berlapis outline hitam (gaya ilustrasi)
const Jumbai: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]; g?: THREE.BufferGeometry}> = ({m, p, s, r = [0, 0, 0], g = geo.jumbai}) => (
  <group position={p} rotation={r}>
    <mesh geometry={g} material={m} scale={s} castShadow />
    <mesh geometry={g} material={garisLuar} scale={[s[0] * 1.13, s[1] * 1.15, s[2] * 1.13]} />
  </group>
);

const RambutMesh: React.FC<{jenis: Rambut; m: THREE.Material}> = ({jenis, m}) => {
  const jumbai = (pol: number, azs: number[], sk: [number, number, number] = [1, 0.75, 0.6]) =>
    azs.map((az, i) => <mesh key={i} geometry={geo.jumbai} material={m} position={dikepala(pol, az)} rotation={[pol - 0.3, az, 0]} scale={sk} />);
  switch (jenis) {
    case 'firas':
      // rambut Firas: hitam, tebal bervolume di atas, disisir naik dan ke samping (+x), helai ikal jatuh di dahi, sisi pendek
      return (
        <group>
          <mesh geometry={TUTUP.pendek} material={m} rotation={[-0.3, 0, 0]} castShadow />
          <mesh geometry={TUTUP.pendek} material={garisLuar} rotation={[-0.3, 0, 0]} scale={1.03} />
          {/* belahan di sisi kanan tokoh (-x); volume naik dan disisir ke sisi kiri (+x) */}
          <Jumbai m={m} p={[-0.19, 0.27, 0.06]} s={[1.2, 0.6, 1.4]} r={[0.3, 0, 0.45]} />
          <Jumbai m={m} p={[0.0, 0.34, -0.09]} s={[2.3, 0.75, 1.7]} r={[0.1, 0, -0.18]} />
          <Jumbai m={m} p={[0.05, 0.37, 0.07]} s={[2.3, 0.82, 1.25]} r={[0.35, 0, -0.3]} />
          <Jumbai m={m} p={[0.07, 0.32, 0.19]} s={[2.2, 0.75, 1.0]} r={[0.6, 0, -0.38]} />
          <Jumbai m={m} p={[0.25, 0.26, 0.05]} s={[1.0, 1.0, 1.55]} r={[0.1, 0, -0.7]} />
          {/* helai ikal jatuh di dahi */}
          <Jumbai m={m} p={[0.17, 0.21, 0.26]} s={[0.5, 1.2, 0.45]} r={[0.5, 0, 0.6]} />
          {/* pelipis pendek */}
          <Jumbai m={m} p={[-0.27, 0.12, 0.02]} s={[0.55, 1.2, 1.0]} r={[0, 0, 0.15]} />
          <Jumbai m={m} p={[0.27, 0.12, 0.02]} s={[0.55, 1.2, 1.0]} r={[0, 0, -0.15]} />
        </group>
      );
    case 'poni':
      return (
        <group>
          <mesh geometry={TUTUP.pendek} material={m} rotation={[-0.32, 0, 0]} castShadow />
          {jumbai(0.86, [-0.5, -0.25, 0, 0.25, 0.5])}
          {[[-0.08, 0.31, 0.02, 0.9], [0.06, 0.32, -0.04, 1.0], [0.0, 0.3, 0.1, 0.8]].map(([x, y, z, k], i) => <mesh key={i} geometry={geo.jumbai} material={m} position={[x, y, z]} rotation={[-0.5, 0, x * 3]} scale={[0.9 * k, 0.55 * k, 1.1 * k]} />)}
        </group>
      );
    case 'samping':
      return (
        <group>
          <mesh geometry={TUTUP.sedang} material={m} rotation={[-0.36, 0, 0]} castShadow />
          <mesh geometry={geo.jumbai} material={m} position={[0.1, 0.27, 0.14]} rotation={[0.5, 0, -0.4]} scale={[2.2, 0.8, 0.9]} />
          {jumbai(1.25, [-1.35, 1.35], [0.8, 1.2, 0.8])}
        </group>
      );
    case 'panjang':
      return (
        <group>
          <mesh geometry={TUTUP.panjang} material={m} rotation={[-0.3, 0, 0]} castShadow />
          <mesh geometry={geo.kapsul} material={m} position={[0, -0.12, -0.16]} scale={[2.6, 1.15, 1.2]} castShadow />
          <mesh geometry={geo.kapsul} material={m} position={[-0.25, -0.13, -0.02]} scale={[0.75, 1.0, 0.8]} />
          <mesh geometry={geo.kapsul} material={m} position={[0.25, -0.13, -0.02]} scale={[0.75, 1.0, 0.8]} />
          {jumbai(0.9, [-0.4, -0.13, 0.13, 0.4])}
        </group>
      );
    case 'kuncir':
      return (
        <group>
          <mesh geometry={TUTUP.sedang} material={m} rotation={[-0.3, 0, 0]} castShadow />
          <mesh geometry={geo.ikal} material={m} position={[0, 0.08, -0.38]} scale={[1.1, 1.5, 1.1]} castShadow />
          <mesh geometry={geo.kancing} material={mt('#e0483e')} position={[0, 0.13, -0.3]} scale={4} />
          {jumbai(0.9, [-0.35, 0, 0.35])}
        </group>
      );
    case 'kerudung': {
      // kerudung: menutup kepala dan sisi, wajah terbuka di depan (+z), kain menjuntai ke bahu
      const r = 0.322;
      const atas = new THREE.SphereGeometry(r, 48, 16, 0, Math.PI * 2, 0, 0.66);
      const sisi = new THREE.SphereGeometry(r, 48, 28, Math.PI / 2 + 0.98, Math.PI * 2 - 1.96, 0.6, Math.PI - 0.72);
      const juntai = new THREE.CylinderGeometry(0.25, 0.43, 0.42, 40, 1, true);
      return (
        <group>
          <mesh geometry={atas} material={m} castShadow /><mesh geometry={atas} material={garisLuar} scale={1.045} />
          <mesh geometry={sisi} material={m} castShadow /><mesh geometry={sisi} material={garisLuar} scale={1.045} />
          <mesh geometry={juntai} material={m} position={[0, -0.37, -0.01]} castShadow />
          <mesh geometry={juntai} material={garisLuar} position={[0, -0.37, -0.01]} scale={[1.05, 1.0, 1.05]} />
          <mesh material={m} position={[0, -0.215, 0.215]} scale={[0.2, 0.05, 0.07]}><sphereGeometry args={[1, 20, 12]} /></mesh>
          <mesh material={mt('#f2d27a')} position={[0, -0.24, 0.27]}><sphereGeometry args={[0.022, 12, 10]} /></mesh>
        </group>
      );
    }
    case 'keriting':
      return (
        <group>
          <mesh geometry={TUTUP.pendek} material={m} rotation={[-0.32, 0, 0]} />
          {[[0, 0.3, 0], [0.15, 0.27, 0.06], [-0.15, 0.27, 0.06], [0.2, 0.22, -0.12], [-0.2, 0.22, -0.12], [0, 0.24, -0.2], [0.09, 0.2, 0.2], [-0.09, 0.2, 0.2], [0.26, 0.1, -0.02], [-0.26, 0.1, -0.02], [0, 0.08, -0.29]].map(([x, y, z], i) => (
            <mesh key={i} geometry={geo.ikal} material={m} position={[x, y, z]} castShadow />
          ))}
        </group>
      );
    default:
      return (
        <group>
          <mesh geometry={TUTUP.pendek} material={m} rotation={[-0.38, 0, 0]} castShadow />
          {jumbai(0.9, [-0.35, 0, 0.35], [0.9, 0.5, 0.5])}
        </group>
      );
  }
};

// arah lengan dari bahu (x dikali sisi: -1 kanan tokoh, +1 kiri tokoh), panjang 0.42
const ARAH: Record<Lengan, [number, number, number]> = {
  turun: [0.18, -0.98, 0.05], angkat: [0.35, 0.94, 0.1], tunjuk: [0.25, -0.05, 0.97], pegang: [-0.15, -0.4, 0.9], dagu: [-0.35, 0.55, 0.75],
  telepon: [-0.05, 0.33, 0.94], pinggang: [0.8, -0.6, -0.05], rentang: [0.95, -0.12, 0.28], kepal: [0.22, 0.95, 0.22], garuk: [0.32, 0.94, -0.05],
  dada: [-0.6, 0.05, 0.8], tenang: [0.45, -0.38, 0.81], goyang: [0.15, 0.62, 0.77], tunjukAtas: [0.12, 0.86, 0.5], peluk: [-0.3, -0.2, 0.93], kapur: [0.6, 0.45, 0.66],
};

export const Tokoh: React.FC<TokohProps> = (p) => {
  const b = p.baju;
  const matBaju = b.jenis === 'flanel' ? matFlanel(b.warna, b.garis || '#7a1f1f') : mt(b.warna);
  const matLuar = mt(b.luar || b.warna);
  const matCelana = mt(b.celana);
  const matRambut = mt(p.warnaRambut);
  const wajah = teksturWajah(p.ekspresi, p.mulut || 0, !!p.kacamata, !!p.kedip, !!p.kumis);
  const matWajah = useMemo(() => toonMat({map: wajah}), [wajah]);
  const fase = p.fase || 0;
  const duduk = p.pose === 'duduk';
  const jalan = p.pose === 'jalan';
  const ayun = jalan ? Math.sin(fase) * 0.55 : 0;
  const naik = jalan ? Math.abs(Math.cos(fase)) * 0.035 : 0;
  const gem = (p.gemetar || 0) * 0.012;
  const gx = gem * Math.sin(fase * 7.3), gz = gem * Math.cos(fase * 6.1);
  const pinggul = duduk ? 0.47 : 0.55;
  const y0 = pinggul + naik + (p.lompat || 0);
  // kaki
  const kaki: React.ReactNode[] = [];
  for (const s of [-1, 1]) {
    const x = s * 0.09;
    if (duduk) {
      kaki.push(<Stik key={`t${s}`} a={[x, pinggul + 0.02, 0.02]} b={[x, pinggul, 0.42]} />);
      kaki.push(<Stik key={`s${s}`} a={[x, pinggul, 0.42]} b={[x, 0.04, 0.44]} />);
      kaki.push(<mesh key={`k${s}`} geometry={geo.kaki} material={hitam} position={[x, 0.04, 0.48]} scale={[1, 0.6, 1.5]} />);
    } else {
      const a = s * ayun;
      const fx = Math.sin(a) * 0.53, fy = Math.cos(a) * 0.53;
      kaki.push(<Stik key={`t${s}`} a={[x, y0 + 0.02, 0]} b={[x, y0 - fy, fx]} />);
      kaki.push(<mesh key={`k${s}`} geometry={geo.kaki} material={hitam} position={[x, Math.max(0.03, y0 - fy), fx + 0.04]} scale={[1, 0.6, 1.5]} castShadow />);
    }
  }
  // lengan dengan lengan baju
  const bahuY = y0 + 0.5;
  const panjangLenganBaju = b.jenis === 'kaos' ? 0.13 : b.jenis === 'flanel' ? 0.24 : 0.33;
  const matLenganBaju = b.jenis === 'kaos' || b.jenis === 'flanel' ? matBaju : matLuar;
  const lengan = (s: number, jenis: Lengan) => {
    const [ax, ay0, az] = ARAH[jenis];
    const ay = jalan && jenis === 'turun' ? -s * ayun * 0.6 : 0;
    const L = 0.42;
    const goyang = jenis === 'goyang' ? Math.sin(fase * 3.5) * 0.35 : 0;
    const dir = new THREE.Vector3(s * ax + goyang, ay0, az + ay).normalize();
    const a: [number, number, number] = [s * 0.19, bahuY, 0.02];
    const e: [number, number, number] = [a[0] + dir.x * L, a[1] + dir.y * L, a[2] + dir.z * L];
    const lb: [number, number, number] = [a[0] + dir.x * panjangLenganBaju, a[1] + dir.y * panjangLenganBaju, a[2] + dir.z * panjangLenganBaju];
    return (
      <group key={`l${s}`}>
        <Stik a={a} b={e} r={0.85} />
        <Stik a={[a[0] - dir.x * 0.03, a[1] - dir.y * 0.03, a[2] - dir.z * 0.03]} b={lb} g={geo.lengan} m={matLenganBaju} garis />
        <mesh geometry={geo.tangan} material={matKulit} position={e} />
        <Garis g={geo.tangan} pos={e} s={1.22} />
      </group>
    );
  };
  const hY = y0 + 0.69 + 0.25;
  const sz: [number, number, number] = [1, 1, 0.82];
  return (
    <group position={[p.pos[0] + gx, p.pos[1], p.pos[2] + gz]} rotation={[0, p.rotY, 0]}>
      {kaki}
      <group position={[0, y0, 0]} scale={[sz[0] * (1 - (p.pantul || 0) * 0.5), sz[1] * (1 + (p.pantul || 0)), sz[2] * (1 - (p.pantul || 0) * 0.5)]}>
        <mesh geometry={geo.celana} material={matCelana} castShadow receiveShadow />
        <mesh geometry={geo.baju} material={matBaju} castShadow receiveShadow />
        <Garis g={geo.badan} s={1.06} />
        {/* ikat pinggang */}
        <mesh material={mt('#2a2a2a')} position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.236, 0.012, 6, 40]} /></mesh>
        {/* kerah */}
        <mesh geometry={geo.kerah} material={mt(b.jenis === 'kaos' ? gelap(b.warna) : b.jenis === 'flanel' ? gelap(b.warna, 0.85) : '#f4f4f4')} position={[0, 0.645, 0.01]} rotation={[Math.PI / 2, 0, 0]} />
        {/* kancing flanel */}
        {b.jenis === 'flanel' && [0.5, 0.4, 0.3].map((y) => <mesh key={y} geometry={geo.kancing} material={mt('#f2efe6')} position={[0, y, 0.235 - (y - 0.3) * 0.18]} />)}
        {/* jaket atau hoodie terbuka di depan */}
        {(b.jenis === 'jaket' || b.jenis === 'hoodie') && (
          <group>
            <mesh geometry={geo.luar} material={matLuar} castShadow />
            <mesh geometry={geo.luar} material={garisLuar} scale={[1.03, 1.0, 1.03]} />
          </group>
        )}
        {b.jenis === 'hoodie' && (
          <group>
            <mesh geometry={geo.tudung} material={matLuar} position={[0, 0.63, -0.06]} rotation={[Math.PI / 2 - 0.25, 0, Math.PI * 0.62]} />
            <mesh material={mt('#f4f4f4')} position={[-0.05, 0.53, 0.205]} scale={[0.008, 0.12, 0.008]}><cylinderGeometry args={[1, 1, 1, 6]} /></mesh>
            <mesh material={mt('#f4f4f4')} position={[0.05, 0.53, 0.205]} scale={[0.008, 0.12, 0.008]}><cylinderGeometry args={[1, 1, 1, 6]} /></mesh>
          </group>
        )}
        {b.jenis === 'jaket' && <mesh material={mt(gelap(b.luar || b.warna))} position={[0, 0.64, -0.02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.13, 0.035, 10, 32]} /></mesh>}
      </group>
      {lengan(-1, p.lenganKiri || 'turun')}
      {lengan(1, p.lenganKanan || 'turun')}
      <group position={[0, hY + (p.pantul || 0) * 0.06, 0.02]} rotation={[p.angguk || 0, p.tolehY || 0, p.miring || 0]}>
        <mesh geometry={geo.kepala} material={matWajah} castShadow />
        <Garis g={geo.kepala} s={1.055} />
        <RambutMesh jenis={p.rambut} m={matRambut} />
      </group>
      <group position={[0, bahuY - 0.05, 0.42]}>{p.children}</group>
    </group>
  );
};
