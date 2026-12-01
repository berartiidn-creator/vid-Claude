// Tokoh kartun ala referensi: kepala bulat krem dengan wajah digambar, badan "kacang" berwarna, kaki dan tangan stik hitam.
import React, {useMemo} from 'react';
import * as THREE from 'three';

export type Ekspresi = 'netral' | 'gugup' | 'kaget' | 'kosong' | 'lega' | 'yakin' | 'tanya' | 'senyum';
export type Rambut = 'pendek' | 'uban' | 'topi' | 'jilbab' | 'keriting';
export type Pose = 'berdiri' | 'duduk' | 'jalan';
export type Lengan = 'turun' | 'angkat' | 'tunjuk' | 'pegang' | 'dagu' | 'telepon';

export type TokohProps = {
  pos: [number, number, number];
  rotY: number;
  warna: string;
  warnaRambut: string;
  rambut: Rambut;
  kacamata?: boolean;
  dasi?: string;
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

const KULIT = '#f4eee4';
const TINTA = '#141414';

// ---------- wajah (tekstur equirect, muka di u = 0.25) ----------
const cache = new Map<string, THREE.CanvasTexture>();
export function teksturWajah(ekspresi: Ekspresi, mulut: number, kacamata: boolean): THREE.CanvasTexture {
  const m = Math.round(Math.min(2, Math.max(0, mulut * 2)));
  const key = `${ekspresi}-${m}-${kacamata}`;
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
  // mata dan alis per ekspresi
  switch (ekspresi) {
    case 'kaget':
      for (const s of [-1, 1]) { g.fillStyle = '#fff'; oval(cx + s * dx, ey, 17, 19); g.lineWidth = 4; g.beginPath(); g.ellipse(cx + s * dx, ey, 17, 19, 0, 0, Math.PI * 2); g.stroke(); g.fillStyle = TINTA; oval(cx + s * dx, ey + 2, 6, 7); }
      garis([[cx - dx - 18, ey - 42], [cx - dx + 14, ey - 50]]); garis([[cx + dx - 14, ey - 50], [cx + dx + 18, ey - 42]]);
      break;
    case 'kosong':
      oval(cx - dx, ey, 4, 4); oval(cx + dx, ey, 4, 4);
      break;
    case 'lega':
      busur(cx - dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 6); busur(cx + dx, ey + 8, 15, Math.PI * 1.1, Math.PI * 1.9, 6);
      g.fillStyle = 'rgba(240,140,140,0.45)'; oval(cx - dx - 18, ey + 34, 16, 8); oval(cx + dx + 18, ey + 34, 16, 8); g.fillStyle = TINTA;
      break;
    case 'gugup':
      oval(cx - dx, ey + 2, 8, 11); oval(cx + dx, ey + 2, 8, 11); kilau(cx - dx, ey + 2); kilau(cx + dx, ey + 2);
      garis([[cx - dx - 18, ey - 26], [cx - dx + 12, ey - 36]]); garis([[cx + dx - 12, ey - 36], [cx + dx + 18, ey - 26]]);
      // keringat
      g.fillStyle = '#7fc6f0'; g.beginPath(); g.moveTo(cx + 104, ey - 52); g.quadraticCurveTo(cx + 92, ey - 22, cx + 104, ey - 16); g.quadraticCurveTo(cx + 116, ey - 22, cx + 104, ey - 52); g.fill();
      g.strokeStyle = TINTA; g.lineWidth = 3; g.stroke(); g.fillStyle = TINTA;
      break;
    case 'tanya':
      oval(cx - dx, ey, 9, 13); oval(cx + dx, ey, 9, 13); kilau(cx - dx, ey); kilau(cx + dx, ey);
      garis([[cx - dx - 18, ey - 44], [cx - dx + 14, ey - 50]]); garis([[cx + dx - 14, ey - 30], [cx + dx + 18, ey - 30]]);
      break;
    case 'senyum':
      oval(cx - dx, ey + 4, 9, 9); oval(cx + dx, ey + 4, 9, 9);
      garis([[cx - dx - 16, ey - 6], [cx - dx + 16, ey - 6]], 7); garis([[cx + dx - 16, ey - 6], [cx + dx + 16, ey - 6]], 7);
      garis([[cx - dx - 18, ey - 30], [cx - dx + 14, ey - 28]]); garis([[cx + dx - 14, ey - 28], [cx + dx + 18, ey - 30]]);
      break;
    case 'yakin':
      oval(cx - dx, ey, 9, 12); oval(cx + dx, ey, 9, 12); kilau(cx - dx, ey); kilau(cx + dx, ey);
      garis([[cx - dx - 18, ey - 30], [cx - dx + 14, ey - 34]]); garis([[cx + dx - 14, ey - 34], [cx + dx + 18, ey - 30]]);
      break;
    default:
      oval(cx - dx, ey, 9, 13); oval(cx + dx, ey, 9, 13); kilau(cx - dx, ey); kilau(cx + dx, ey);
      garis([[cx - dx - 16, ey - 32], [cx - dx + 14, ey - 34]]); garis([[cx + dx - 14, ey - 34], [cx + dx + 16, ey - 32]]);
  }
  if (kacamata) {
    g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * dx, ey, 27, 0, Math.PI * 2); g.stroke(); }
    garis([[cx - dx + 27, ey - 4], [cx + dx - 27, ey - 4]], 5);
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
      case 'gugup': garis([[cx - 24, my], [cx - 12, my - 6], [cx, my], [cx + 12, my - 6], [cx + 24, my]], 5); break;
      case 'kosong': garis([[cx - 10, my], [cx + 10, my]], 5); break;
      case 'lega': g.fillStyle = '#3a1414'; g.beginPath(); g.moveTo(cx - 30, my - 8); g.quadraticCurveTo(cx, my + 34, cx + 30, my - 8); g.closePath(); g.fill(); g.fillStyle = TINTA; break;
      case 'senyum': busur(cx + 6, my - 26, 26, Math.PI * 0.25, Math.PI * 0.75, 6); break;
      case 'tanya': garis([[cx - 14, my], [cx + 14, my - 3]], 5); break;
      case 'yakin': busur(cx, my - 30, 30, Math.PI * 0.25, Math.PI * 0.75, 6); break;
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
const geo = {
  kepala: new THREE.SphereGeometry(0.3, 48, 32),
  badan: new THREE.LatheGeometry([
    [0, 0], [0.13, 0.01], [0.21, 0.08], [0.235, 0.22], [0.225, 0.4], [0.19, 0.56], [0.12, 0.66], [0.0, 0.69],
  ].map(([x, y]) => new THREE.Vector2(x, y)), 40),
  tungkai: new THREE.CylinderGeometry(0.022, 0.022, 1, 10),
  kaki: new THREE.SphereGeometry(0.06, 16, 10),
  tangan: new THREE.SphereGeometry(0.048, 16, 10),
  rambutPendek: new THREE.SphereGeometry(0.315, 40, 20, 0, Math.PI * 2, 0, 1.25),
  rambutUban: new THREE.SphereGeometry(0.312, 40, 20, 0, Math.PI * 2, 0.55, 0.75),
  jilbab: new THREE.SphereGeometry(0.335, 40, 28, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 0, Math.PI * 0.86),
  keriting: new THREE.IcosahedronGeometry(0.33, 2),
};
const hitam = new THREE.MeshToonMaterial({color: TINTA});
const garisLuar = new THREE.MeshBasicMaterial({color: TINTA, side: THREE.BackSide});
const matKulit = new THREE.MeshToonMaterial({color: KULIT});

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

const Stik: React.FC<{a: [number, number, number]; b: [number, number, number]; r?: number}> = ({a, b, r = 1}) => {
  const {mid, len, q} = segmen(a, b);
  return <mesh geometry={geo.tungkai} material={hitam} position={mid} quaternion={q} scale={[r, len, r]} castShadow />;
};

// sudut lengan (dari bahu): [maju, keluar] dalam radian, panjang 0.42
const SUDUT: Record<Lengan, [number, number]> = {
  turun: [0.05, 0.18], angkat: [0.2, 2.6], tunjuk: [1.45, 0.25], pegang: [1.15, -0.15], dagu: [2.3, -0.35], telepon: [1.9, -0.05],
};

export const Tokoh: React.FC<TokohProps> = (p) => {
  const mat = useMemo(() => new THREE.MeshToonMaterial({color: p.warna}), [p.warna]);
  const matRambut = useMemo(() => new THREE.MeshToonMaterial({color: p.warnaRambut}), [p.warnaRambut]);
  const matDasi = useMemo(() => new THREE.MeshToonMaterial({color: p.dasi || '#b03030'}), [p.dasi]);
  const wajah = teksturWajah(p.ekspresi, p.mulut || 0, !!p.kacamata);
  const matWajah = useMemo(() => new THREE.MeshToonMaterial({map: wajah}), [wajah]);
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
  // lengan
  const bahuY = y0 + 0.5;
  const lengan = (s: number, jenis: Lengan) => {
    const [maju, keluar] = SUDUT[jenis];
    const ay = jalan && jenis === 'turun' ? -s * ayun * 0.6 : 0;
    const L = 0.42;
    const dir = new THREE.Vector3(s * Math.sin(keluar), -Math.cos(keluar) * Math.cos(maju + ay), Math.sin(maju + ay) * Math.cos(keluar * 0.5));
    if (jenis === 'angkat') dir.set(s * 0.35, 0.94, 0.1);
    if (jenis === 'dagu') dir.set(-s * 0.35, 0.55, 0.75);
    dir.normalize();
    const a: [number, number, number] = [s * 0.2, bahuY, 0.02];
    const b: [number, number, number] = [a[0] + dir.x * L, a[1] + dir.y * L, a[2] + dir.z * L];
    return (
      <group key={`l${s}`}>
        <Stik a={a} b={b} r={0.85} />
        <mesh geometry={geo.tangan} material={matKulit} position={b} />
        <Garis g={geo.tangan} pos={b} s={1.18} />
      </group>
    );
  };
  const hY = y0 + 0.69 + 0.25;
  return (
    <group position={[p.pos[0] + gx, p.pos[1], p.pos[2] + gz]} rotation={[0, p.rotY, 0]}>
      {kaki}
      <group position={[0, y0, 0]}>
        <mesh geometry={geo.badan} material={mat} scale={[1, 1, 0.82]} castShadow receiveShadow />
        <Garis g={geo.badan} scale={[1, 1, 0.82]} s={1.05} />
        {p.dasi && <mesh material={matDasi} position={[0, 0.36, 0.185]} rotation={[0.2, 0, 0]} scale={[0.06, 0.26, 0.02]}><boxGeometry /></mesh>}
      </group>
      {lengan(-1, p.lenganKiri || 'turun')}
      {lengan(1, p.lenganKanan || 'turun')}
      <group position={[0, hY, 0.02]} rotation={[p.angguk || 0, p.tolehY || 0, 0]}>
        <mesh geometry={geo.kepala} material={matWajah} castShadow />
        <Garis g={geo.kepala} s={1.04} />
        {p.rambut === 'pendek' && <mesh geometry={geo.rambutPendek} material={matRambut} rotation={[-0.42, 0, 0]} castShadow />}
        {p.rambut === 'uban' && <mesh geometry={geo.rambutUban} material={matRambut} rotation={[-0.55, 0, 0]} />}
        {p.rambut === 'keriting' && <mesh geometry={geo.keriting} material={matRambut} position={[0, 0.07, -0.06]} scale={[1, 0.8, 1]} />}
        {p.rambut === 'topi' && (
          <group>
            <mesh geometry={geo.rambutPendek} material={matRambut} rotation={[-0.15, 0, 0]} scale={1.03} />
            <mesh material={matRambut} position={[0, 0.2, 0.22]} rotation={[0.25, 0, 0]} scale={[0.3, 0.02, 0.2]}><cylinderGeometry args={[1, 1, 1, 24]} /></mesh>
          </group>
        )}
        {p.rambut === 'jilbab' && (
          <group>
            <mesh geometry={geo.jilbab} material={matRambut} rotation={[0, 0, 0]} />
            <mesh material={matRambut} position={[0, -0.27, -0.02]}><coneGeometry args={[0.3, 0.3, 32, 1, true]} /></mesh>
          </group>
        )}
      </group>
      <group position={[0, bahuY - 0.05, 0.42]}>{p.children}</group>
    </group>
  );
};
