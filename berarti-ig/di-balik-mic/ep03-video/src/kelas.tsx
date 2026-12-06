// Set ruang kelas pidato: lantai kayu, dinding krem-hijau, jendela bercahaya, papan tulis dinamis, podium, meja, kalender, properti.
import React, {useMemo} from 'react';
import * as THREE from 'three';

export type StatusPapan = {
  sumbu: number; // 0..1 sumbu dan label muncul
  naik: number; // 0..1 kurva digambar dari kiri sampai puncak
  turun: number; // 0..1 kurva dari puncak sampai kanan
  lingkar: number; // 0..1 lingkaran merah di puncak
  panah: number; // 0..1 panah turun
  labelPresentasi: number;
  coret: number; // 0..1 coretan di bagian presentasi
  kuning: number; // 0..1 sorotan kalimat pertama
  nomor: number; // -1 mati, 0..3 nomor yang sedang berkedip, 4 semua menyala
  centang: number; // 0..1 centang di puncak
};

// titik kurva (x 0..1 kiri ke kanan, y 0..1 bawah ke atas)
export const KURVA: [number, number][] = [[0.07, 0.2], [0.2, 0.27], [0.3, 0.4], [0.44, 0.6], [0.55, 0.82], [0.6, 0.86], [0.67, 0.74], [0.78, 0.5], [0.9, 0.34], [0.96, 0.3]];
export const X_MULAI = 0.63;
export const U_PUNCAK = 0.55;
export const TITIK_NOMOR: [number, number, string][] = [[0.3, 0.4, 'DIPANGGIL'], [0.44, 0.6, 'JALAN'], [0.6, 0.86, 'SEBELUM MULAI'], [0.84, 0.42, 'SETELAH MULAI']];

export const catmull = (pts: [number, number][], u: number): [number, number] => {
  const n = pts.length - 1, f = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(f), t = f - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t * t + (-a + 3 * b - 3 * cc + d) * t * t * t);
  return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
};

const W = 1536, H = 768;
const kapurNoise = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

export function gambarPapan(g: CanvasRenderingContext2D, st: StatusPapan, t: number) {
  g.fillStyle = '#28402f'; g.fillRect(0, 0, W, H);
  // noda kapur halus (tetap, tidak berubah tiap frame)
  let s = 99; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 70; i++) { g.beginPath(); g.ellipse(r() * W, r() * H, 40 + r() * 160, 10 + r() * 40, r() * 3, 0, Math.PI * 2); g.fill(); }
  const X0 = W * 0.355, X1 = W * 0.665, Y0 = H - 120, Y1 = 110;
  const px = (x: number) => X0 + x * (X1 - X0), py = (y: number) => Y0 - y * (Y0 - Y1);
  const kapur = (w: number, a = 0.92, warna = '240,240,232') => { g.strokeStyle = `rgba(${warna},${a})`; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; };
  const teks = (str: string, x: number, y: number, size: number, a: number, warna = '240,240,232', align: CanvasTextAlign = 'center', rot = 0) => {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `800 ${size}px Inter, DejaVu Sans, sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
    g.fillStyle = `rgba(${warna},${a})`; g.fillText(str, 0, 0); g.restore();
  };
  if (st.sumbu > 0) {
    const a = Math.min(1, st.sumbu * 1.5);
    kapur(7, 0.85 * a);
    g.beginPath(); g.moveTo(X0, Y1 - 10); g.lineTo(X0, Y0); g.lineTo(X0 + (X1 - X0) * Math.min(1, st.sumbu), Y0); g.stroke();
    teks('RASA GUGUP', X0 - 42, (Y0 + Y1) / 2, 32, a, '240,240,232', 'center', -Math.PI / 2);
    // garis putus-putus mulai bicara
    g.setLineDash([22, 18]); kapur(5, 0.7 * a); g.beginPath(); g.moveTo(px(X_MULAI), Y0); g.lineTo(px(X_MULAI), Y1 + 10); g.stroke(); g.setLineDash([]);
    teks('MULAI BICARA', px(X_MULAI), Y0 + 48, 30, a);
    teks('MENUNGGU', px(0.14), Y0 + 48, 26, 0.75 * a);
  }
  const drawSeg = (u0: number, u1: number, w: number, warna: string, alpha: number) => {
    if (u1 <= u0) return;
    kapur(w, alpha, warna); g.beginPath();
    const N = Math.ceil((u1 - u0) * 300) + 2;
    for (let i = 0; i <= N; i++) { const [x, y] = catmull(KURVA, u0 + (u1 - u0) * (i / N)); const jx = (kapurNoise() - 0.5) * 1.5; i ? g.lineTo(px(x) + jx, py(y)) : g.moveTo(px(x), py(y)); }
    g.stroke();
  };
  const uNaik = U_PUNCAK * st.naik;
  const uTurun = U_PUNCAK + (1 - U_PUNCAK) * st.turun;
  const redup = st.coret > 0 ? 0.35 : 0.95;
  drawSeg(0, uNaik, 9, '240,240,232', 0.95);
  if (st.turun > 0) {
    // bagian presentasi (setelah mulai bicara) bisa diredupkan
    const uMulai = 0.66;
    drawSeg(U_PUNCAK, Math.min(uTurun, uMulai), 11, '240,240,232', 0.95);
    drawSeg(uMulai, uTurun, 11, '240,240,232', redup);
  }
  if (st.kuning > 0) {
    const uA = 0.5, uB = 0.5 + 0.2 * Math.min(1, st.kuning);
    g.shadowColor = 'rgba(255,210,60,0.9)'; g.shadowBlur = 30;
    drawSeg(uA, uB, 18, '255,211,77', 1);
    g.shadowBlur = 0;
    teks('KALIMAT PERTAMA', px(0.52), py(1.0), 34, Math.min(1, st.kuning * 2), '255,211,77');
  }
  if (st.lingkar > 0) {
    const [x, y] = catmull(KURVA, U_PUNCAK + 0.02);
    kapur(8, 0.95, '255,110,100'); g.beginPath();
    g.ellipse(px(x), py(y), 48, 38, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.1 * Math.min(1, st.lingkar)); g.stroke();
  }
  if (st.centang > 0) {
    const [x, y] = catmull(KURVA, U_PUNCAK + 0.02);
    kapur(12, 1, '120,230,140'); g.beginPath();
    const k = Math.min(1, st.centang);
    g.moveTo(px(x) - 40, py(y) + 60); g.lineTo(px(x) - 40 + 30 * Math.min(1, k * 2), py(y) + 60 + 30 * Math.min(1, k * 2));
    if (k > 0.5) g.lineTo(px(x) - 10 + 70 * (k - 0.5) * 2, py(y) + 90 - 90 * (k - 0.5) * 2);
    g.stroke();
  }
  if (st.panah > 0) {
    const [x, y] = catmull(KURVA, 0.97), [x0, y0] = catmull(KURVA, 0.93);
    const ang = Math.atan2(py(y) - py(y0), px(x) - px(x0)), L = 40 * Math.min(1, st.panah);
    kapur(10); g.beginPath(); g.moveTo(px(x) - L * Math.cos(ang - 0.5), py(y) - L * Math.sin(ang - 0.5)); g.lineTo(px(x), py(y)); g.lineTo(px(x) - L * Math.cos(ang + 0.5), py(y) - L * Math.sin(ang + 0.5)); g.stroke();
  }
  if (st.labelPresentasi > 0) teks('PRESENTASI', px(0.8), py(0.68), 32, Math.min(1, st.labelPresentasi * 2));
  if (st.coret > 0) {
    kapur(12, 0.95, '255,110,100');
    const k = Math.min(1, st.coret), c = [px(0.8), py(0.6)];
    g.beginPath(); g.moveTo(c[0] - 95, c[1] - 45); g.lineTo(c[0] - 95 + 190 * Math.min(1, k * 2), c[1] - 45 + 90 * Math.min(1, k * 2)); g.stroke();
    if (k > 0.5) { g.beginPath(); g.moveTo(c[0] + 95, c[1] - 45); g.lineTo(c[0] + 95 - 190 * (k - 0.5) * 2, c[1] - 45 + 90 * (k - 0.5) * 2); g.stroke(); }
  }
  if (st.nomor >= 0) {
    TITIK_NOMOR.forEach(([x, y, label], i) => {
      const on = st.nomor >= 4 || i === st.nomor;
      const a = on ? 1 : 0.4;
      g.fillStyle = on ? 'rgba(255,211,77,0.95)' : 'rgba(240,240,232,0.35)';
      g.beginPath(); g.arc(px(x), py(y), 24, 0, Math.PI * 2); g.fill();
      teks(String(i + 1), px(x), py(y) + 2, 30, 1, '30,40,30');
      teks(label, px(x) + (i === 0 ? 20 : 0), py(y) - 46, 24, a, on ? '255,211,77' : '240,240,232');
    });
  }
  void t;
}

export function gambarKalender(g: CanvasRenderingContext2D, tahun: number) {
  const w = 512, h = 640;
  g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c8372d'; g.fillRect(0, 0, w, 150);
  g.fillStyle = '#5a1a14'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(60 + i * 78, 26, 11, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#fff'; g.font = '800 54px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAHUN', w / 2, 95);
  g.fillStyle = '#1b1b1b'; g.font = '900 170px Inter, sans-serif'; g.fillText(String(tahun), w / 2, 290);
  g.fillStyle = '#9a9a9a';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { g.fillRect(40 + c * 64, 420 + r * 50, 40, 28); }
}

export type IsiJurnal = {kepala: string; tahun: string; penulis: string; stempel?: string};
export function gambarJurnal(g: CanvasRenderingContext2D, stempel: number, isi: IsiJurnal = {kepala: 'JURNAL PENELITIAN', tahun: '2009', penulis: 'Finn, Sawyer, Schrodt', stempel: 'HABITUASI'}) {
  const w = 600, h = 800;
  g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1d2a44'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; { let fs = 40; g.font = `800 ${fs}px Inter, sans-serif`; while (g.measureText(isi.kepala).width > w - 72 && fs > 14) { fs -= 1; g.font = `800 ${fs}px Inter, sans-serif`; } } g.fillText(isi.kepala, 36, 62);
  g.fillStyle = '#1b1b1b'; g.font = '900 130px Inter, sans-serif'; g.fillText(isi.tahun, 36, 230);
  g.font = '700 30px Inter, sans-serif'; g.fillStyle = '#555'; g.fillText(isi.penulis, 40, 320);
  g.fillStyle = '#c9c2b4'; for (let i = 0; i < 9; i++) g.fillRect(40, 380 + i * 40, 520 - (i % 3) * 70, 12);
  if (stempel > 0) {
    const k = Math.min(1, stempel);
    g.save(); g.translate(w / 2, 560); g.rotate(-0.16); g.scale(1 + (1 - k) * 1.2, 1 + (1 - k) * 1.2);
    g.globalAlpha = Math.min(1, k * 1.4);
    g.strokeStyle = '#d23b2f'; g.lineWidth = 10; g.strokeRect(-250, -62, 500, 124);
    g.fillStyle = '#d23b2f'; g.font = '900 78px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(isi.stempel || '', 0, 6);
    g.restore();
  }
}

export function gambarNaskah(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fdfbf6'; g.fillRect(0, 0, 600, 800);
  g.fillStyle = '#1b1b1b'; g.font = '900 72px Inter, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('NASKAH', 40, 80);
  g.fillStyle = '#bdb6a8'; for (let i = 0; i < 15; i++) g.fillRect(40, 160 + i * 40, 520 - (i % 4) * 60, 12);
}

export function gambarKartu(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fff6cf'; g.fillRect(0, 0, 600, 360);
  g.strokeStyle = '#f2b91d'; g.lineWidth = 14; g.strokeRect(7, 7, 586, 346);
  g.fillStyle = '#7a5a00'; g.font = '900 52px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KALIMAT PERTAMA', 300, 90);
  g.fillStyle = '#d9b85a'; g.fillRect(70, 190, 460, 22);
}

export function gambarPapanKomen(g: CanvasRenderingContext2D) {
  g.fillStyle = '#fbf7ef'; g.fillRect(0, 0, 700, 440);
  g.strokeStyle = '#1b1b1b'; g.lineWidth = 12; g.strokeRect(6, 6, 688, 428);
  g.fillStyle = '#1b1b1b'; g.font = '800 70px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KOMEN', 350, 130);
  g.fillStyle = '#f2b91d'; g.fillRect(60, 210, 580, 150);
  g.fillStyle = '#1b1b1b'; g.font = '900 104px Inter, sans-serif'; g.fillText('PERTAMA', 350, 290);
}

const useKanvas = (w: number, h: number) =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return {c, g: c.getContext('2d')!, tex};
  }, [w, h]);

const dinding = () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#efe4cc'; g.fillRect(0, 0, 512, 512);
  let sd = 11; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '120,100,70'},${0.03 + r() * 0.05})`; g.fillRect(r() * 512, r() * 330, 1 + r() * 2, 1 + r() * 2); }
  // plester halus: serat tipis horizontal, tanpa bercak besar
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(150,130,100,0.035)'; g.fillRect(0, r() * 330, 512, 1 + r() * 2); }
  g.fillStyle = '#2f6b4f'; g.fillRect(0, 340, 512, 172);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.04})`; g.fillRect(r() * 512, 340 + r() * 172, 2, 2); }
  g.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < 512; x += 128) g.fillRect(x, 350, 4, 150);
  g.fillStyle = '#f7f1e3'; g.fillRect(0, 330, 512, 14);
  g.fillStyle = '#244f3a'; g.fillRect(0, 496, 512, 16);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
  return t;
};


const kanvasTex = (w: number, h: number, gambar: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  gambar(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

const Dekor: React.FC = () => {
  const tex = useMemo(() => ({
    poster: kanvasTex(400, 560, (g) => {
      g.fillStyle = '#1d2a44'; g.fillRect(0, 0, 400, 560);
      g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(200, 210, 110, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1d2a44'; g.fillRect(170, 130, 60, 110); g.beginPath(); g.arc(200, 130, 30, 0, Math.PI * 2); g.fill(); g.fillRect(196, 240, 8, 50);
      g.fillStyle = '#fff'; g.font = '900 54px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('KELAS', 200, 400); g.fillText('PIDATO', 200, 460);
    }),
    poster2: kanvasTex(400, 560, (g) => {
      g.fillStyle = '#f2b91d'; g.fillRect(0, 0, 400, 560);
      g.fillStyle = '#1b1b1b'; g.font = '900 64px Inter, sans-serif'; g.textAlign = 'center';
      g.fillText('BERANI', 200, 200); g.fillText('BICARA', 200, 280);
      g.fillStyle = '#c8372d'; g.fillRect(80, 330, 240, 14);
    }),
    gabus: kanvasTex(560, 360, (g) => {
      g.fillStyle = '#c99a62'; g.fillRect(0, 0, 560, 360);
      let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(90,55,25,${0.15 + r() * 0.2})`; g.fillRect(r() * 560, r() * 360, 3, 3); }
      const warna = ['#fff59d', '#ffffff', '#90caf9', '#f48fb1', '#a5d6a7', '#ffffff'];
      for (let i = 0; i < 6; i++) {
        const x = 30 + (i % 3) * 175 + r() * 20, y = 30 + Math.floor(i / 3) * 165 + r() * 15;
        g.save(); g.translate(x + 70, y + 60); g.rotate((r() - 0.5) * 0.2); g.fillStyle = warna[i]; g.fillRect(-70, -60, 140, 120);
        g.fillStyle = '#9e9e9e'; for (let k = 0; k < 4; k++) g.fillRect(-55, -35 + k * 22, 110 - k * 15, 7);
        g.fillStyle = '#d23b2f'; g.beginPath(); g.arc(0, -52, 7, 0, Math.PI * 2); g.fill(); g.restore();
      }
    }),
  }), []);
  const daun = mtoon('#4f9d5a'), pot = mtoon('#c8673a');
  const tanaman = (x: number, z: number) => (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.22, 0]} castShadow material={pot}><cylinderGeometry args={[0.2, 0.15, 0.44, 20]} /></mesh>
      {[[0, 0.62, 0, 0.26], [0.16, 0.52, 0.08, 0.2], [-0.15, 0.55, -0.06, 0.21], [0.02, 0.82, -0.04, 0.18]].map(([a, b, c, r], i) => (
        <mesh key={i} position={[a, b, c]} material={daun} castShadow><sphereGeometry args={[r, 16, 12]} /></mesh>
      ))}
    </group>
  );
  const warnaBuku = ['#c8372d', '#2e5e9e', '#f2b91d', '#3c9d5d', '#7a5cc0', '#e57aa0'];
  return (
    <group>
      {/* poster dan papan gabus di dinding kanan */}
      <mesh position={[5.17, 2.15, -1.6]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.8, 1.12]} /><meshStandardMaterial map={tex.poster} /></mesh>
      <group position={[5.15, 2.05, 3.3]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0, -0.01]}><boxGeometry args={[1.5, 0.98, 0.03]} /><meshStandardMaterial color="#6b4a30" /></mesh>
        <mesh position={[0, 0, 0.01]}><planeGeometry args={[1.4, 0.9]} /><meshStandardMaterial map={tex.gabus} /></mesh>
      </group>
      {/* poster di dinding belakang */}
      <mesh position={[-1.5, 2.2, 5.47]} rotation={[0, Math.PI, 0]}><planeGeometry args={[0.8, 1.12]} /><meshStandardMaterial map={tex.poster2} /></mesh>
      {/* lampu gantung */}
      {[[-1.6, -1.2], [1.6, -1.2], [-1.6, 2.2], [1.6, 2.2]].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 3.75, z]}>
          <mesh material={mtoon('#f4f4f4')}><boxGeometry args={[1.2, 0.08, 0.22]} /></mesh>
          <mesh position={[0, -0.045, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[1.1, 0.16]} /><meshBasicMaterial color="#fff8e1" toneMapped={false} side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, 0.16, 0]} material={mtoon('#555')}><cylinderGeometry args={[0.008, 0.008, 0.25, 6]} /></mesh>
        </group>
      ))}
      {/* tanaman dan rak buku */}
      {tanaman(-4.6, 4.2)}
      {tanaman(-4.6, -4.0)}
      {tanaman(4.6, -4.0)}
      <group position={[-3.6, 0, 5.1]}>
        <mesh position={[0, 0.8, 0]} material={mtoon('#7a5235')} castShadow><boxGeometry args={[1.6, 1.6, 0.4]} /></mesh>
        {[0.35, 0.85, 1.35].map((y) => warnaBuku.map((c, i) => (
          <mesh key={`${y}${i}`} position={[-0.6 + i * 0.22, y, 0.12]} material={mtoon(c)}><boxGeometry args={[0.16, 0.36, 0.22]} /></mesh>
        )))}
      </group>
      {/* tempat sampah dekat pintu */}
      <mesh position={[4.6, 0.25, 4.6]} material={mtoon('#2e5e9e')} castShadow><cylinderGeometry args={[0.2, 0.17, 0.5, 18]} /></mesh>
    </group>
  );
};

const toonCache = new Map<string, THREE.Material>();
const mtoon = (c: string) => { let m = toonCache.get(c); if (!m) { m = new THREE.MeshStandardMaterial({color: c}); toonCache.set(c, m); } return m; };

export type StatusKelas = {
  papan: StatusPapan; tahun: number; stempel: number; tumpukan: number; kartu: number; t: number;
  kayu: THREE.Texture;
  papanKhusus?: (g: CanvasRenderingContext2D) => void; // gambar papan sendiri (menggantikan grafik EP 01)
  mejaSiswa?: boolean; // false: ruang sidang tanpa meja siswa
};

const Kotak: React.FC<{p: [number, number, number]; s: [number, number, number]; c?: string; m?: THREE.Material; r?: [number, number, number]}> = ({p, s, c, m, r}) => (
  <mesh position={p} scale={s} rotation={r} castShadow receiveShadow material={m}>
    <boxGeometry />
    {!m && <meshStandardMaterial color={c} />}
  </mesh>
);

// pemandangan di luar jendela: langit cerah, awan, gedung, pohon
function gambarLuar() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 800;
  const g = c.getContext('2d')!;
  const lg = g.createLinearGradient(0, 0, 0, 800); lg.addColorStop(0, '#4aa8ea'); lg.addColorStop(0.6, '#a9dcfb'); lg.addColorStop(1, '#e6f6ff');
  g.fillStyle = lg; g.fillRect(0, 0, 2048, 800);
  let a = 7; const r = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  g.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 9; i++) { const x = r() * 2048, y = 60 + r() * 220; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 38, y + Math.sin(k) * 10, 60 + r() * 30, 30 + r() * 12, 0, 0, Math.PI * 2); g.fill(); } }
  const warnaG = ['#f2e2c4', '#e9c9a0', '#d8e4ea', '#f6d7c0', '#cfd9c4'];
  for (let i = 0; i < 14; i++) { const w = 120 + r() * 180, h = 160 + r() * 260, x = i * 150 + r() * 40; g.fillStyle = warnaG[i % 5]; g.fillRect(x, 620 - h, w, h + 200); g.fillStyle = 'rgba(70,110,150,0.55)'; for (let yy = 640 - h; yy < 600; yy += 42) for (let xx = x + 14; xx < x + w - 24; xx += 36) g.fillRect(xx, yy, 18, 22); }
  for (let i = 0; i < 26; i++) { const x = r() * 2048, y = 560 + r() * 120, rr = 70 + r() * 70; g.fillStyle = i % 3 ? '#4f9a46' : '#3c7f37'; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(140,200,110,0.6)'; g.beginPath(); g.arc(x - rr * 0.3, y - rr * 0.35, rr * 0.45, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#d9c9a8'; g.fillRect(0, 700, 2048, 100);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export const Kelas: React.FC<StatusKelas> = (st) => {
  const luar = useMemo(() => gambarLuar(), []);
  const papan = useKanvas(1536, 768);
  const kal = useKanvas(512, 640);
  const jur = useKanvas(600, 800);
  const nas = useKanvas(600, 800);
  const kar = useKanvas(600, 360);
  const kom = useKanvas(700, 440);
  const texDinding = useMemo(() => dinding(), []);
  const lantai = useMemo(() => { const k = st.kayu.clone(); k.wrapS = k.wrapT = THREE.RepeatWrapping; k.repeat.set(5, 5); k.colorSpace = THREE.SRGBColorSpace; k.needsUpdate = true; return k; }, [st.kayu]);
  const matKayu = useMemo(() => { const k = st.kayu.clone(); k.colorSpace = THREE.SRGBColorSpace; k.needsUpdate = true; return new THREE.MeshStandardMaterial({map: k, color: '#e0b98a'}); }, [st.kayu]);
  if (st.papanKhusus) st.papanKhusus(papan.g); else gambarPapan(papan.g, st.papan, st.t);
  papan.tex.needsUpdate = true;
  gambarKalender(kal.g, st.tahun); kal.tex.needsUpdate = true;
  gambarJurnal(jur.g, st.stempel); jur.tex.needsUpdate = true;
  useMemo(() => { gambarNaskah(nas.g); nas.tex.needsUpdate = true; gambarKartu(kar.g); kar.tex.needsUpdate = true; gambarPapanKomen(kom.g); kom.tex.needsUpdate = true; }, [nas, kar, kom]);
  const matDinding = (rep: number) => { const t = texDinding.clone(); t.repeat.set(rep, 1); t.needsUpdate = true; return t; };
  // meja siswa: baris z, kolom x (lorong di x = 1.6)
  const meja: [number, number][] = [];
  for (const z of [-0.9, 0.6, 2.1]) for (const x of [-2.6, -1.0, 0.8, 2.6]) meja.push([x, z]);
  const tumpukanX = -2.45 - st.tumpukan * 1.4;
  return (
    <group>
      {/* lantai dan dinding */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[12, 12]} /><meshStandardMaterial map={lantai} color="#f0d2a8" /></mesh>
      <mesh position={[0, 2, -4.5]} receiveShadow><planeGeometry args={[12, 4]} /><meshStandardMaterial map={matDinding(6)} /></mesh>
      <mesh position={[5.2, 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow><planeGeometry args={[12, 4]} /><meshStandardMaterial map={matDinding(6)} /></mesh>
      <mesh position={[0, 2, 5.5]} rotation={[0, Math.PI, 0]}><planeGeometry args={[12, 4]} /><meshStandardMaterial map={matDinding(6)} /></mesh>
      <mesh position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[12, 12]} /><meshStandardMaterial color="#f6efe0" /></mesh>
      {/* dinding kiri berlubang jendela: matahari masuk lewat jendela, membentuk kolam cahaya di lantai */}
      {([[0.725, 1.45, -6, 6], [3.475, 1.05, -6, 6], [2.2, 1.5, -6, -3.5], [2.2, 1.5, -1.7, -0.9], [2.2, 1.5, 0.9, 1.7], [2.2, 1.5, 3.5, 6]] as number[][]).map(([y, h, z0, z1], i) => (
        <mesh key={i} position={[-5.2, y, (z0 + z1) / 2]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
          <planeGeometry args={[z1 - z0, h]} />
          <meshStandardMaterial map={matDinding((z1 - z0) / 2)} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[-9, 3, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[26, 10]} /><meshBasicMaterial map={luar} toneMapped={false} /></mesh>
      {[-2.6, 0, 2.6].map((z) => (
        <group key={z} position={[-5.17, 2.2, z]} rotation={[0, Math.PI / 2, 0]}>
          <Kotak p={[0, 0, 0.04]} s={[1.9, 0.07, 0.08]} c="#ffffff" />
          <Kotak p={[0, 0.75, 0.04]} s={[1.9, 0.08, 0.1]} c="#ffffff" />
          <Kotak p={[0, -0.75, 0.04]} s={[1.9, 0.1, 0.16]} c="#ffffff" />
          <Kotak p={[0, 0, 0.04]} s={[0.07, 1.5, 0.08]} c="#ffffff" />
          <Kotak p={[-0.92, 0, 0.04]} s={[0.08, 1.5, 0.1]} c="#ffffff" />
          <Kotak p={[0.92, 0, 0.04]} s={[0.08, 1.5, 0.1]} c="#ffffff" />
        </group>
      ))}
      {/* papan tulis */}
      <group position={[-0.6, 2.15, -4.45]}>
        <Kotak p={[0, 0, -0.02]} s={[3.9, 1.95, 0.06]} m={matKayu} />
        <mesh position={[0, 0, 0.015]}><planeGeometry args={[3.7, 1.8]} /><meshBasicMaterial map={papan.tex} toneMapped={false} /></mesh>
        <Kotak p={[0, -1.0, 0.08]} s={[3.9, 0.06, 0.16]} m={matKayu} />
      </group>
      {/* jam dinding */}
      <group position={[2.6, 3.0, -4.44]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.05, 32]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.28, 0.28, 0.02, 32]} /><meshStandardMaterial color="#fff" /></mesh>
        <Kotak p={[0, 0.08, 0.05]} s={[0.025, 0.18, 0.01]} c="#111" />
        <Kotak p={[0.07, 0, 0.05]} s={[0.15, 0.025, 0.01]} c="#111" r={[0, 0, 0.3 + st.t * 0.05]} />
      </group>
      {/* kalender di dinding kanan */}
      <group position={[5.15, 2.0, 1.0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0, 0.02]}><planeGeometry args={[0.8, 1.0]} /><meshStandardMaterial map={kal.tex} /></mesh>
        <Kotak p={[0, 0.52, 0.03]} s={[0.84, 0.05, 0.04]} c="#333" />
      </group>
      {/* podium dan mikrofon */}
      <group position={[2.0, 0, -3.0]}>
        <Kotak p={[0, 0.45, 0]} s={[0.75, 0.9, 0.5]} m={matKayu} />
        <Kotak p={[0, 0.93, 0.02]} s={[0.85, 0.06, 0.6]} m={matKayu} r={[-0.2, 0, 0]} />
        <Kotak p={[0, 0.5, 0.26]} s={[0.45, 0.25, 0.02]} c="#2f6b4f" />
        <mesh position={[0, 1.05, 0.18]} rotation={[0.5, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.3, 8]} /><meshStandardMaterial color="#222" /></mesh>
        <mesh position={[0, 1.2, 0.26]}><sphereGeometry args={[0.055, 20, 14]} /><meshStandardMaterial color="#3a3a3a" /></mesh>
      </group>
      {/* meja dosen dengan properti */}
      <group position={[-2.8, 0, -3.3]}>
        <Kotak p={[0, 0.76, 0]} s={[1.8, 0.06, 0.8]} m={matKayu} />
        {[[-0.82, -0.32], [0.82, -0.32], [-0.82, 0.32], [0.82, 0.32]].map(([x, z]) => <Kotak key={`${x}${z}`} p={[x, 0.38, z]} s={[0.06, 0.76, 0.06]} c="#5a3d26" />)}
      </group>
      {/* meja dan kursi siswa */}
      {st.mejaSiswa !== false && meja.map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <Kotak p={[0, 0.72, -0.35]} s={[0.9, 0.05, 0.5]} m={matKayu} />
          <Kotak p={[0, 0.36, -0.55]} s={[0.85, 0.7, 0.04]} c="#6b4a30" />
          <Kotak p={[0, 0.44, 0.15]} s={[0.5, 0.04, 0.45]} c="#c8372d" />
          <Kotak p={[0, 0.7, 0.38]} s={[0.5, 0.5, 0.04]} c="#c8372d" />
          {[[-0.22, -0.05], [0.22, -0.05], [-0.22, 0.35], [0.22, 0.35]].map(([a, b]) => <Kotak key={`${a}${b}`} p={[a, 0.21, b]} s={[0.03, 0.42, 0.03]} c="#333" />)}
          <Kotak p={[0.2, 0.77, -0.4]} s={[0.26, 0.05, 0.34]} c={['#2e5e9e', '#c8372d', '#3c9d5d', '#f2b91d'][Math.abs(Math.round(x * 3 + z * 2)) % 4]} r={[0, 0.3, 0]} />
          <Kotak p={[-0.2, 0.755, -0.38]} s={[0.22, 0.02, 0.3]} c="#fbf7ef" r={[0, -0.2, 0]} />
          <Kotak p={[0.27, 0.62, 0.47]} s={[0.26, 0.32, 0.14]} c={['#34507d', '#6b4a30', '#7a5cc0', '#c98a3c'][Math.abs(Math.round(x * 2 + z * 3)) % 4]} />
        </group>
      ))}
      <Dekor />
      {/* papan KOMEN PERTAMA, dipegang lewat Tokoh (diekspor terpisah) */}
      <group visible={false}><mesh><planeGeometry /><meshBasicMaterial map={kom.tex} /></mesh></group>
    </group>
  );
};


const useKanvasTex = (w: number, h: number, gambar: (g: CanvasRenderingContext2D) => void, deps: unknown[]) => {
  const k = useMemo(() => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return {c, g: c.getContext('2d')!, t}; }, [w, h]);
  useMemo(() => { gambar(k.g); k.t.needsUpdate = true; }, [k, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps
  return k.t;
};

/** jurnal 2009 yang dipegang dosen; stempel 0..1 */
export const JurnalProp: React.FC<{stempel: number; isi?: IsiJurnal}> = ({stempel, isi}) => {
  const tex = useKanvasTex(600, 800, (g) => gambarJurnal(g, stempel, isi), [Math.round(stempel * 20), isi?.penulis]);
  return (
    <group rotation={[-0.15, 0, 0]}>
      <mesh><planeGeometry args={[0.42, 0.56]} /><meshStandardMaterial map={tex} roughness={0.9} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0, -0.006]}><boxGeometry args={[0.44, 0.58, 0.01]} /><meshStandardMaterial color="#1d2a44" /></mesh>
    </group>
  );
};

/** kartu catatan polos di tangan (tanpa tulisan) */
export const CatatanProp: React.FC = () => {
  const tex = useKanvasTex(400, 260, (g) => {
    g.fillStyle = '#fffdf6'; g.fillRect(0, 0, 400, 260);
    g.fillStyle = '#e3542f'; g.fillRect(0, 0, 400, 18);
    g.fillStyle = '#c9c2b4'; for (let i = 0; i < 5; i++) g.fillRect(34, 62 + i * 38, 330 - (i % 2) * 90, 10);
  }, []);
  return (
    <group rotation={[-0.2, 0, 0]}>
      <mesh><planeGeometry args={[0.3, 0.195]} /><meshBasicMaterial map={tex} side={THREE.DoubleSide} /></mesh>
    </group>
  );
};

/** tumpukan naskah di pelukan; sebar 0..1 membuat lembaran berhamburan */
export const TumpukanNaskah: React.FC<{sebar: number}> = ({sebar}) => {
  const tex = useKanvasTex(600, 800, (g) => gambarNaskah(g), []);
  const lembar = useMemo(() => { let sd = 21; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); return Array.from({length: 10}, () => ({vx: (r() - 0.5) * 2.2, vy: 0.8 + r() * 1.4, vz: 0.4 + r() * 1.2, rx: (r() - 0.5) * 8, rz: (r() - 0.5) * 8, d: r() * 0.15})); }, []);
  const k = sebar;
  return (
    <group position={[0, 0.02, 0.05]}>
      {k < 0.05 && (
        <group>
          <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[0.34, 0.42, 0.26]} /><meshStandardMaterial color="#f6f1e6" roughness={0.9} /></mesh>
          <mesh position={[0, 0.16, 0.131]}><planeGeometry args={[0.3, 0.4]} /><meshStandardMaterial map={tex} roughness={0.9} /></mesh>
        </group>
      )}
      {k >= 0.05 && lembar.map((l, i) => {
        const tt = Math.max(0, k - l.d) * 1.1;
        return (
          <mesh key={i} position={[l.vx * tt, 0.16 + l.vy * tt - 2.2 * tt * tt, l.vz * tt]} rotation={[l.rx * tt - 0.3, 0, l.rz * tt]}>
            <planeGeometry args={[0.3, 0.4]} /><meshStandardMaterial map={tex} roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

/** kartu KALIMAT PERTAMA yang bercahaya */
export const KartuProp: React.FC<{nyala: number}> = ({nyala}) => {
  const tex = useKanvasTex(600, 360, (g) => gambarKartu(g), []);
  return (
    <group rotation={[-0.2, 0, 0]} scale={0.9 + 0.1 * nyala}>
      <mesh><planeGeometry args={[0.36, 0.22]} /><meshBasicMaterial map={tex} toneMapped={false} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0, -0.01]} scale={1 + 0.15 * nyala}><planeGeometry args={[0.4, 0.26]} /><meshBasicMaterial color="#ffd34d" transparent opacity={0.45 * nyala} toneMapped={false} /></mesh>
    </group>
  );
};

export const PapanKomen: React.FC = () => {
  const kom = useKanvas(700, 440);
  useMemo(() => { gambarPapanKomen(kom.g); kom.tex.needsUpdate = true; }, [kom]);
  return (
    <group position={[0, 0.05, 0]}>
      <mesh><planeGeometry args={[0.7, 0.44]} /><meshStandardMaterial map={kom.tex} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0, -0.01]}><planeGeometry args={[0.74, 0.48]} /><meshBasicMaterial color="#141414" /></mesh>
    </group>
  );
};

export const Telepon: React.FC<{nyala: number}> = ({nyala}) => (
  <group rotation={[-0.3, 0, 0]}>
    <mesh castShadow><boxGeometry args={[0.16, 0.3, 0.025]} /><meshStandardMaterial color="#1b1b1b" /></mesh>
    <mesh position={[0, 0, 0.014]}><planeGeometry args={[0.14, 0.27]} /><meshBasicMaterial color={nyala > 0 ? '#8fe3ff' : '#25313f'} toneMapped={false} /></mesh>
  </group>
);
