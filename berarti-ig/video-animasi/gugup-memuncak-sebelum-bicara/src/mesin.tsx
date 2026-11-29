// Mesin animasi. Semua angka yang boleh diganti ada di src/Video.tsx (CONFIG di bagian atas).
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';

type V3 = [number, number, number];
export type Pose = {lihat: V3; jarak: number; yaw: number; pitch: number; fov: number};
type Gerak = {t0: number; t1: number; ke: Partial<Pose> | 'jantung'; gaya: 'halus' | 'sapu' | 'crash' | 'linear'};
type Kalimat = {file: string; start: number; trim: number; dur: number; words: {w: string; start: number; end: number}[]};

export type Config = {
  proyek: string; fps: number; w: number; h: number; durasi: number; kalimat: Kalimat[];
  tekstur: {jantung: string; mic: string; kayu: string; nebula: string};
  objek: {
    jantungUkuran: number; jantungDiam: V3; jantungDiAtasGaris: number;
    podium: {lebar: number; tinggi: number; dalam: number}; micKepala: V3; micJari: number;
    panggung: {lebar: number; dalam: number; tengahZ: number};
    penonton: {barisZ: number[]; kursiX: number[]};
    garisZ: number; garisTitik: [number, number][]; jantungTurunSampaiX: number;
  };
  kameraAwal: Pose; kamera: Gerak[];
  grafis: {
    tanyaMuncul: number; tanyaHilang: number; braketMic: number; silangMerah: number; braketSelesai: number;
    garisMulai: number; garisPuncak: number; cincinPuncak: number; jantungKePuncak: [number, number];
    partikel: [number, number]; detak: [number, number][]; cincinDenyut: [number, number];
    jantungTurun: [number, number]; panahTurun: number; garisUkur: number; garisHilang: number;
    jantungPulang: [number, number]; gelombangSuara: number[]; flash: number[];
  };
  musik: {src: string; volume: number};
  sfx: {t: number; src: string; vol: number; ket: string}[];
};

const ES = '#8fe3ff'; // biru es
const MERAH = '#ff4d5e';

// ---------------- easing ----------------
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const inOutCubic = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const inOutQuint = (k: number) => (k < 0.5 ? 16 * k ** 5 : 1 - Math.pow(-2 * k + 2, 5) / 2);
const inOutQuart = (k: number) => (k < 0.5 ? 8 * k ** 4 : 1 - Math.pow(-2 * k + 2, 4) / 2);
const inOutSine = (k: number) => -(Math.cos(Math.PI * k) - 1) / 2;
const outBack = (k: number, s = 1.9) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const EASE = {halus: inOutCubic, sapu: inOutQuint, crash: inOutQuart, linear: inOutSine};
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const fadeIn = (t: number, a: number, d = 0.25) => clamp((t - a) / d);

// ---------------- dunia (dihitung sekali) ----------------
type Dunia = ReturnType<typeof bangunDunia>;
function bangunDunia(cfg: Config) {
  const o = cfg.objek;
  const g = cfg.grafis;
  const kurva = new THREE.CatmullRomCurve3(o.garisTitik.map(([x, y]) => new THREE.Vector3(x, y, o.garisZ)), false, 'centripetal');
  let uPuncak = 0, yMax = -1, uAkhir = 1;
  for (let i = 0; i <= 2000; i++) {
    const p = kurva.getPoint(i / 2000);
    if (p.y > yMax) { yMax = p.y; uPuncak = i / 2000; }
  }
  for (let i = 0; i <= 2000; i++) {
    if (kurva.getPoint(i / 2000).x >= o.jantungTurunSampaiX) { uAkhir = i / 2000; break; }
  }
  const pt = (u: number): V3 => { const p = kurva.getPoint(clamp(u)); return [p.x, p.y, p.z]; };
  const atas = (u: number): V3 => { const p = pt(u); return [p[0], p[1] + o.jantungDiAtasGaris, p[2]]; };

  // fase detak: integral bpm
  const dt = 1 / (cfg.fps * 4);
  const n = Math.ceil(cfg.durasi / dt) + 8;
  const fase = new Float32Array(n);
  const bpm = (t: number) => {
    const d = g.detak;
    for (let i = 0; i < d.length - 1; i++) if (t <= d[i + 1][0]) return lerp(d[i][1], d[i + 1][1], inOutSine(prog(t, d[i][0], d[i + 1][0])));
    return d[d.length - 1][1];
  };
  for (let i = 1; i < n; i++) fase[i] = fase[i - 1] + (bpm(i * dt) / 60) * dt;
  const faseAt = (t: number) => fase[clamp(Math.round(t / dt), 0, n - 1)];
  const awalDetak: number[] = [];
  for (let i = 1; i < n; i++) if (Math.floor(fase[i]) > Math.floor(fase[i - 1])) awalDetak.push(i * dt);

  const jantungAt = (t: number): V3 => {
    const A = o.jantungDiam, B = atas(uPuncak), E = atas(uAkhir);
    const terbang = (a: V3, b: V3, k: number): V3 => {
      const e = outBack(k);
      const busur = Math.sin(Math.PI * clamp(k)) * 0.08;
      return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + busur, lerp(a[2], b[2], e)];
    };
    let p: V3;
    const [k0, k1] = g.jantungKePuncak, [r0, r1] = g.jantungTurun, [q0, q1] = g.jantungPulang;
    if (t < k0) p = A;
    else if (t < k1) p = terbang(A, B, prog(t, k0, k1));
    else if (t < r0) p = B;
    else if (t < r1) p = atas(lerp(uPuncak, uAkhir, inOutSine(prog(t, r0, r1))));
    else if (t < q0) p = E;
    else if (t < q1) p = terbang(E, A, prog(t, q0, q1));
    else p = A;
    return [p[0], p[1] + 0.012 * Math.sin((2 * Math.PI * t) / 2.7), p[2]];
  };
  const jantungU = (t: number) => lerp(uPuncak, uAkhir, inOutSine(prog(t, g.jantungTurun[0], g.jantungTurun[1])));

  // pose kamera
  const sph = (p: Pose): V3 => {
    const y = (p.yaw * Math.PI) / 180, x = (p.pitch * Math.PI) / 180;
    return [p.lihat[0] + p.jarak * Math.sin(y) * Math.cos(x), p.lihat[1] + p.jarak * Math.sin(x), p.lihat[2] + p.jarak * Math.cos(y) * Math.cos(x)];
  };
  const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({
    lihat: [lerp(a.lihat[0], b.lihat[0], k), lerp(a.lihat[1], b.lihat[1], k), lerp(a.lihat[2], b.lihat[2], k)],
    jarak: Math.exp(lerp(Math.log(a.jarak), Math.log(b.jarak), k)), // zoom logaritmik
    yaw: lerp(a.yaw, b.yaw, k), pitch: lerp(a.pitch, b.pitch, k), fov: lerp(a.fov, b.fov, k),
  });
  const poseAt = (t: number): Pose => {
    let p: Pose = {...cfg.kameraAwal};
    for (const m of cfg.kamera) {
      if (t <= m.t0) break;
      const tujuan: Pose = m.ke === 'jantung' ? {...p, lihat: jantungAt(m.t1), jarak: o.jantungUkuran * 2.3} : {...p, ...m.ke};
      p = lerpPose(p, tujuan, EASE[m.gaya](prog(t, m.t0, m.t1)));
    }
    // hanyut pelan supaya tidak ada frame yang diam total (nol di awal dan akhir, jadi loop tetap nyambung)
    const s = Math.sin((Math.PI * t) / cfg.durasi);
    return {...p, yaw: p.yaw + 1.4 * Math.sin((2 * Math.PI * t) / cfg.durasi), jarak: p.jarak * (1 - 0.015 * s * s)};
  };
  const kameraAt = (t: number) => {
    const p = poseAt(t);
    const cam = new THREE.PerspectiveCamera(p.fov, cfg.w / cfg.h, 0.02, 400);
    cam.position.set(...sph(p));
    cam.lookAt(...p.lihat);
    cam.updateMatrixWorld();
    cam.updateProjectionMatrix();
    return {cam, pose: p, pos: sph(p)};
  };
  return {kurva, uPuncak, uAkhir, pt, atas, faseAt, awalDetak, jantungAt, jantungU, poseAt, kameraAt};
}

const proyeksi = (cam: THREE.Camera, w: number, h: number) => (v: V3) => {
  const p = new THREE.Vector3(...v).project(cam);
  return {x: ((p.x + 1) / 2) * w, y: ((1 - p.y) / 2) * h, ok: p.z < 1 && p.z > -1};
};

// detak lub-dub
const denyut = (f: number) => {
  const p = f - Math.floor(f);
  return Math.exp(-(((p - 0.06) / 0.045) ** 2)) + 0.6 * Math.exp(-(((p - 0.24) / 0.045) ** 2));
};

// ---------------- 3D ----------------
const KameraRig: React.FC<{d: Dunia; t: number}> = ({d, t}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const {cam} = d.kameraAt(t);
  camera.position.copy(cam.position);
  camera.quaternion.copy(cam.quaternion);
  camera.fov = cam.fov;
  camera.aspect = cam.aspect;
  camera.near = cam.near;
  camera.far = cam.far;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return null;
};

const Langit: React.FC<{nebula: THREE.Texture; t: number}> = ({nebula, t}) => {
  const bintang = useMemo(() => {
    let s = 12345;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const pos: number[] = [], col: number[] = [];
    for (let i = 0; i < 1800; i++) {
      const u = r() * 2 - 1, a = r() * Math.PI * 2, R = 70 + r() * 40;
      const q = Math.sqrt(1 - u * u);
      pos.push(R * q * Math.cos(a), R * u, R * q * Math.sin(a));
      const b = 0.35 + r() * 0.65, biru = r() < 0.3;
      col.push(b * (biru ? 0.8 : 1), b * (biru ? 0.9 : 1), b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return geo;
  }, []);
  return (
    <group>
      <mesh rotation={[0.08, 1.2 + t * 0.006, 0]}>
        <sphereGeometry args={[150, 48, 32]} />
        <meshBasicMaterial map={nebula} color={new THREE.Color(2.6, 2.6, 2.6)} side={THREE.BackSide} depthWrite={false} toneMapped={false} />
      </mesh>
      <points geometry={bintang}>
        <pointsMaterial size={2.2} sizeAttenuation={false} vertexColors transparent opacity={0.8} depthWrite={false} />
      </points>
    </group>
  );
};

function geoJantung() {
  // ventrikel: bola yang meruncing ke bawah
  const v = new THREE.SphereGeometry(0.38, 96, 64);
  const a = v.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < a.count; i++) {
    let x = a.getX(i), y = a.getY(i), z = a.getZ(i);
    const yn = y / 0.38;
    if (yn < 0) { const k = 1 + yn * 0.62; x *= k; z *= k; }
    y *= yn < 0 ? 1.35 : 0.95;
    x += 0.05 * yn * yn;
    z *= 0.85;
    a.setXYZ(i, x, y, z);
  }
  v.computeVertexNormals();
  return v;
}

const Jantung: React.FC<{d: Dunia; cfg: Config; t: number; map: THREE.Texture}> = ({d, cfg, t, map}) => {
  const geo = useMemo(() => {
    const vent = geoJantung();
    const tube = (pts: V3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 48, r, 20, false);
    return {
      vent,
      aorta: tube([[0.02, 0.18, 0.0], [0.04, 0.46, 0.02], [-0.08, 0.62, 0.0], [-0.27, 0.56, -0.03], [-0.33, 0.4, -0.06]], 0.075),
      pulmo: tube([[0.13, 0.16, 0.08], [0.17, 0.42, 0.1], [0.3, 0.5, 0.04]], 0.062),
      vena: tube([[-0.22, 0.3, -0.12], [-0.3, 0.52, -0.14]], 0.05),
    };
  }, []);
  const p = d.jantungAt(t);
  const f = d.faseAt(t);
  const den = denyut(f);
  const s = cfg.objek.jantungUkuran * (1 + 0.055 * den);
  const g = cfg.grafis;
  // cahaya singkat saat jantung mendarat (gelombang cahaya)
  const tiba = [g.jantungKePuncak[1], g.jantungPulang[1]].map((x) => clamp(1 - Math.abs(t - x) / 0.35)).reduce((a, b) => Math.max(a, b), 0);
  const em = 0.05 + 0.1 * den + 0.35 * tiba;
  const rotY = -0.35 + 0.25 * Math.sin(t * 0.45);
  return (
    <group position={p} scale={s} rotation={[0.1, rotY, -0.32]}>
      <mesh geometry={geo.vent} position={[0, -0.12, 0]}>
        <meshStandardMaterial map={map} roughness={0.42} metalness={0.05} emissive={'#ff2a3a'} emissiveIntensity={em} />
      </mesh>
      <mesh position={[-0.2, 0.2, -0.06]} scale={[1, 0.8, 0.9]}>
        <sphereGeometry args={[0.19, 48, 32]} />
        <meshStandardMaterial map={map} roughness={0.45} color={'#d9a0a0'} emissive={'#ff2a3a'} emissiveIntensity={em * 0.7} />
      </mesh>
      <mesh position={[0.21, 0.17, -0.09]} scale={[1, 0.8, 0.9]}>
        <sphereGeometry args={[0.17, 48, 32]} />
        <meshStandardMaterial map={map} roughness={0.45} color={'#d9a0a0'} emissive={'#ff2a3a'} emissiveIntensity={em * 0.7} />
      </mesh>
      <mesh geometry={geo.aorta}>
        <meshStandardMaterial map={map} roughness={0.5} color={'#e8b3a8'} emissive={'#ff2a3a'} emissiveIntensity={em * 0.5} />
      </mesh>
      <mesh geometry={geo.pulmo}>
        <meshStandardMaterial map={map} roughness={0.5} color={'#b9a3c9'} emissive={'#5a6bff'} emissiveIntensity={em * 0.4} />
      </mesh>
      <mesh geometry={geo.vena}>
        <meshStandardMaterial map={map} roughness={0.5} color={'#9aa4d6'} />
      </mesh>
    </group>
  );
};

const Panggung: React.FC<{cfg: Config; kayu: THREE.Texture; kayuLantai: THREE.Texture; mic: THREE.Texture}> = ({cfg, kayu, kayuLantai, mic}) => {
  const o = cfg.objek;
  const pg = o.panggung, pd = o.podium;
  const lantai = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(pg.lebar, 0.14, pg.dalam)), [pg]);
  const podiumTepi = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(pd.lebar, pd.tinggi, pd.dalam)), [pd]);
  const leher = useMemo(() => {
    const m = o.micKepala;
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, pd.tinggi + 0.03, 0.06), new THREE.Vector3(0, m[1] - 0.12, m[2] - 0.12), new THREE.Vector3(m[0], m[1] - 0.025, m[2] - 0.03),
    ]);
    return new THREE.TubeGeometry(c, 32, 0.007, 12, false);
  }, [o.micKepala, pd]);
  const gelap = '#0a0d13';
  return (
    <group>
      <mesh position={[0, -0.07, pg.tengahZ]}>
        <boxGeometry args={[pg.lebar, 0.14, pg.dalam]} />
        <meshStandardMaterial map={kayuLantai} roughness={0.75} />
      </mesh>
      <lineSegments geometry={lantai} position={[0, -0.07, pg.tengahZ]}>
        <lineBasicMaterial color={ES} transparent opacity={0.75} />
      </lineSegments>
      {/* podium */}
      <mesh position={[0, pd.tinggi / 2, 0]}>
        <boxGeometry args={[pd.lebar, pd.tinggi, pd.dalam]} />
        <meshStandardMaterial map={kayu} roughness={0.6} />
      </mesh>
      <lineSegments geometry={podiumTepi} position={[0, pd.tinggi / 2, 0]}>
        <lineBasicMaterial color={ES} transparent opacity={0.4} />
      </lineSegments>
      <mesh position={[0, pd.tinggi + 0.03, 0.02]} rotation={[0.22, 0, 0]}>
        <boxGeometry args={[pd.lebar + 0.1, 0.035, pd.dalam + 0.1]} />
        <meshStandardMaterial map={kayu} roughness={0.55} />
      </mesh>
      {/* mikrofon */}
      <mesh geometry={leher}>
        <meshStandardMaterial color={'#1b1f26'} metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={o.micKepala} rotation={[0.9, 0, 0]} scale={[1, 1.35, 1]}>
        <sphereGeometry args={[o.micJari, 32, 24]} />
        <meshStandardMaterial map={mic} metalness={0.75} roughness={0.35} />
      </mesh>
      {/* penonton: siluet gelap menghadap podium */}
      {o.penonton.barisZ.map((z, bi) =>
        o.penonton.kursiX.map((x, ki) => (
          <group key={`${bi}-${ki}`} position={[x, 0, z]} rotation={[0, ((bi * 7 + ki * 3) % 5 - 2) * 0.04, 0]}>
            <mesh position={[0, 0.44, 0]}>
              <boxGeometry args={[0.46, 0.05, 0.44]} />
              <meshStandardMaterial color={gelap} roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.72, 0.21]}>
              <boxGeometry args={[0.46, 0.56, 0.04]} />
              <meshStandardMaterial color={gelap} roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.8, 0.02]}>
              <capsuleGeometry args={[0.17, 0.34, 8, 16]} />
              <meshStandardMaterial color={'#07090d'} roughness={0.85} />
            </mesh>
            <mesh position={[0, 1.2 + ((bi + ki) % 3) * 0.02, 0.0]}>
              <sphereGeometry args={[0.105, 24, 16]} />
              <meshStandardMaterial color={'#07090d'} roughness={0.85} />
            </mesh>
          </group>
        )),
      )}
    </group>
  );
};

const GelombangSuara: React.FC<{cfg: Config; t: number}> = ({cfg, t}) => {
  const m = cfg.objek.micKepala;
  return (
    <group>
      {cfg.grafis.gelombangSuara.map((t0, i) => {
        const k = (t - t0) / 1.6;
        if (k < 0 || k > 1) return null;
        const r = 0.07 + k * 1.0;
        return (
          <mesh key={i} position={[m[0], m[1] - k * 0.35, m[2] + 0.08 + k * 2.6]}>
            <torusGeometry args={[r, 0.006 + k * 0.006, 8, 96]} />
            <meshBasicMaterial color={ES} transparent opacity={Math.pow(1 - k, 1.3) * 0.9 * clamp(k / 0.08)} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
};

const Dunia3D: React.FC<{d: Dunia; cfg: Config; t: number}> = ({d, cfg, t}) => {
  const [jt, mc, ky, nb] = useLoader(THREE.TextureLoader, [cfg.tekstur.jantung, cfg.tekstur.mic, cfg.tekstur.kayu, cfg.tekstur.nebula]);
  const kayuLantai = useMemo(() => {
    for (const x of [jt, mc, ky, nb]) { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; }
    const k = ky.clone();
    k.wrapS = k.wrapT = THREE.RepeatWrapping;
    k.repeat.set(3, 2.5);
    k.needsUpdate = true;
    return k;
  }, [jt, mc, ky, nb]);
  return (
    <>
      <color attach="background" args={['#02040a']} />
      <KameraRig d={d} t={t} />
      <ambientLight intensity={0.95} color={'#9db4d8'} />
      {/* satu "matahari" dari kiri atas, sedikit kebiruan */}
      <directionalLight position={[-6, 5, 3]} intensity={4.8} color={'#eaf3ff'} />
      <Langit nebula={nb} t={t} />
      <Panggung cfg={cfg} kayu={ky} kayuLantai={kayuLantai} mic={mc} />
      <Jantung d={d} cfg={cfg} t={t} map={jt} />
      <GelombangSuara cfg={cfg} t={t} />
    </>
  );
};

// ---------------- 2D (diproyeksikan dari posisi 3D) ----------------
const Overlay: React.FC<{d: Dunia; cfg: Config; t: number}> = ({d, cfg, t}) => {
  const {w: W, h: H, fps} = cfg;
  const g = cfg.grafis;
  const o = cfg.objek;
  const {cam} = d.kameraAt(t);
  const P = proyeksi(cam, W, H);
  const kanan = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
  const radiusLayar = (c: V3, r: number) => {
    const a = P(c), b = P([c[0] + kanan.x * r, c[1] + kanan.y * r, c[2] + kanan.z * r]);
    return Math.hypot(b.x - a.x, b.y - a.y);
  };
  const el: React.ReactNode[] = [];
  const hp = d.jantungAt(t);
  const hs = P(hp);
  const hr = radiusLayar(hp, o.jantungUkuran * 0.42);

  // garis waktu V
  const hilang = 1 - prog(t, g.garisHilang, g.garisHilang + 0.7);
  let uUjung = 0;
  if (t >= g.garisMulai) { const k = prog(t, g.garisMulai, g.garisPuncak); uUjung = lerp(0, d.uPuncak, 0.5 * k + 0.5 * inOutSine(k)); }
  if (t >= g.jantungTurun[0]) uUjung = Math.max(d.uPuncak, d.jantungU(t) + 0.035);
  if (uUjung > 0.002 && hilang > 0) {
    const N = Math.max(2, Math.ceil(uUjung * 160));
    const pts = Array.from({length: N + 1}, (_, i) => P(d.pt((uUjung * i) / N)));
    const dasar = Array.from({length: N + 1}, (_, i) => { const q = d.pt((uUjung * (N - i)) / N); return P([q[0], 0.01, q[2]]); });
    const path = pts.map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join('');
    const area = path + dasar.map((q) => `L${q.x.toFixed(1)},${q.y.toFixed(1)}`).join('') + 'Z';
    const base = `M${dasar[N].x},${dasar[N].y}L${dasar[0].x},${dasar[0].y}`;
    const pod0 = P([0, 0.01, o.garisZ]), pod1 = P([0, 1.75, o.garisZ]);
    el.push(
      <g key="garis" opacity={hilang}>
        <path d={area} fill="url(#isiGaris)" opacity={0.55} />
        <path d={base} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={3} strokeDasharray="10 12" fill="none" />
        <path d={`M${pod0.x},${pod0.y}L${pod1.x},${pod1.y}`} stroke="#ffffff" strokeOpacity={0.3 * fadeIn(t, g.garisMulai, 0.5)} strokeWidth={3} strokeDasharray="8 10" />
        <path d={path} stroke={ES} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
      </g>,
    );
    // panah di ujung garis (shot 4)
    if (t >= g.panahTurun) {
      const a = P(d.pt(uUjung - 0.02)), b = pts[N];
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const s = 30 * outBack(prog(t, g.panahTurun, g.panahTurun + 0.35), 1.6);
      const tip = `M${b.x + Math.cos(ang) * s},${b.y + Math.sin(ang) * s}L${b.x + Math.cos(ang + 2.5) * s},${b.y + Math.sin(ang + 2.5) * s}L${b.x + Math.cos(ang - 2.5) * s},${b.y + Math.sin(ang - 2.5) * s}Z`;
      el.push(<path key="panah" d={tip} fill={ES} opacity={hilang} filter="url(#glow)" />);
    }
  }

  // cincin putus-putus di puncak (disembunyikan saat close-up shot 3)
  if (t >= g.cincinPuncak) {
    const pk = P(d.pt(d.uPuncak));
    const tutup = clamp(1 - prog(t, g.flash[2], g.flash[2] + 0.15)) + prog(t, g.jantungTurun[0] - 0.6, g.jantungTurun[0]);
    const k = outBack(prog(t, g.cincinPuncak, g.cincinPuncak + 0.4), 1.7);
    const r = 46 * k * (1 + 0.08 * Math.sin((t - g.cincinPuncak) * 2 * Math.PI * 1.2));
    const op = clamp(tutup) * hilang;
    if (op > 0) el.push(
      <g key="cincin" opacity={op} transform={`rotate(${(t - g.cincinPuncak) * 40} ${pk.x} ${pk.y})`}>
        <circle cx={pk.x} cy={pk.y} r={r} stroke={ES} strokeWidth={4} strokeDasharray="12 10" fill="none" filter="url(#glow)" />
        <circle cx={pk.x} cy={pk.y} r={7} fill="#ffffff" />
      </g>,
    );
  }

  // garis ukur putus-putus dengan ujung tegak
  if (t >= g.garisUkur && hilang > 0) {
    const xa = o.jantungTurunSampaiX + 0.32;
    const yPuncak = d.pt(d.uPuncak)[1], ySekarang = d.pt(d.uAkhir)[1];
    const atas = P([xa, yPuncak, o.garisZ]), bawah = P([xa, ySekarang, o.garisZ]), pk = P(d.pt(d.uPuncak));
    const k = inOutCubic(prog(t, g.garisUkur, g.garisUkur + 0.6));
    const yb = lerp(atas.y, bawah.y, k), xb = lerp(atas.x, bawah.x, k);
    const tick = (x: number, y: number, op: number) => <path d={`M${x - 22},${y}L${x + 22},${y}`} stroke="#ffffff" strokeWidth={5} opacity={op} />;
    el.push(
      <g key="ukur" opacity={hilang}>
        <path d={`M${pk.x},${pk.y}L${atas.x},${atas.y}`} stroke="#ffffff" strokeOpacity={0.35 * fadeIn(t, g.garisUkur, 0.3)} strokeWidth={3} strokeDasharray="6 10" />
        <path d={`M${atas.x},${atas.y}L${xb},${yb}`} stroke="#ffffff" strokeWidth={5} strokeDasharray="14 10" filter="url(#glow)" />
        {tick(atas.x, atas.y, 1)}
        {tick(bawah.x, bawah.y, clamp((k - 0.9) * 10))}
      </g>,
    );
  }

  // braket HUD berkedip di mikrofon + silang merah
  const mk = P(o.micKepala);
  const braketOp = t < g.braketMic ? 0 : t < g.braketSelesai ? 1 : 1 - prog(t, g.braketSelesai, g.braketSelesai + 0.2);
  if (braketOp > 0) {
    const dt = t - g.braketMic;
    const kedip = dt < 0.5 ? (Math.floor(dt * 12) % 2 === 0 ? 1 : 0.15) : (dt % 1.2) < 0.08 ? 0.25 : 1;
    const r = Math.max(radiusLayar(o.micKepala, o.micJari) * 2.6, 58) * lerp(1.45, 1, inOutCubic(prog(dt, 0, 0.25)));
    const L = r * 0.42;
    const sudut = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
      <path key={i} d={`M${mk.x + sx * r},${mk.y + sy * r - sy * L}L${mk.x + sx * r},${mk.y + sy * r}L${mk.x + sx * r - sx * L},${mk.y + sy * r}`} stroke={ES} strokeWidth={5} fill="none" />
    ));
    el.push(<g key="braket" opacity={braketOp * kedip} filter="url(#glow)">{sudut}</g>);
    if (t >= g.silangMerah) {
      const s = r * 0.85;
      const k1 = inOutCubic(prog(t, g.silangMerah, g.silangMerah + 0.14)), k2 = inOutCubic(prog(t, g.silangMerah + 0.14, g.silangMerah + 0.28));
      el.push(
        <g key="silang" opacity={braketOp} filter="url(#glowMerah)">
          <path d={`M${mk.x - s},${mk.y - s}L${mk.x - s + 2 * s * k1},${mk.y - s + 2 * s * k1}`} stroke={MERAH} strokeWidth={12} strokeLinecap="round" />
          {k2 > 0 && <path d={`M${mk.x + s},${mk.y - s}L${mk.x + s - 2 * s * k2},${mk.y - s + 2 * s * k2}`} stroke={MERAH} strokeWidth={12} strokeLinecap="round" />}
        </g>,
      );
    }
  }

  // tanda tanya ditulis pelan, hilang saat jawaban datang
  if (t >= g.tanyaMuncul && t < g.tanyaHilang + 0.3) {
    const pos = P([hp[0] + o.jantungUkuran * 0.62, hp[1] + o.jantungUkuran * 0.5, hp[2]]);
    const k = prog(t, g.tanyaMuncul, g.tanyaMuncul + 1.1);
    const kh = prog(t, g.tanyaHilang, g.tanyaHilang + 6 / fps);
    const sc = 1.25 * (1 + 0.35 * kh);
    const len = 330;
    el.push(
      <g key="tanya" opacity={1 - kh} transform={`translate(${pos.x},${pos.y}) scale(${sc}) translate(-50,-80)`} filter="url(#glow)">
        <path d="M22,48 C22,14 82,6 84,42 C86,68 52,70 52,98 L52,112" stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - inOutSine(clamp(k / 0.85)))} />
        <circle cx={52} cy={140} r={8 * clamp((k - 0.88) / 0.12)} fill="#ffffff" />
      </g>,
    );
  }

  // partikel adrenalin mengalir ke jantung
  const [p0, p1] = g.partikel;
  if (t > p0 && t < p1 + 0.4) {
    const fade = fadeIn(t, p0, 0.35) * (1 - prog(t, p1, p1 + 0.4));
    let s = 777;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 44; i++) {
      const th = r() * Math.PI * 2, ph = (r() - 0.5) * 1.6, R = o.jantungUkuran * (1.3 + r() * 1.4), off = r(), per = 0.9 + r() * 0.5;
      const dir: V3 = [Math.cos(th) * Math.cos(ph), Math.sin(ph), Math.sin(th) * Math.cos(ph)];
      const sg = (t - p0) / per + off;
      const u = sg - Math.floor(sg);
      if (t - p0 < off * per) continue; // masuk bertahap
      const at = (uu: number): V3 => {
        const rr = R * Math.pow(1 - uu, 1.25), sw = R * 0.22 * Math.sin(Math.PI * uu);
        return [hp[0] + dir[0] * rr - dir[2] * sw, hp[1] + dir[1] * rr + sw * 0.3, hp[2] + dir[2] * rr + dir[0] * sw];
      };
      const a = P(at(u)), b = P(at(Math.max(0, u - 0.08)));
      const op = fade * clamp(u / 0.15) * clamp((0.92 - u) / 0.15);
      if (op <= 0 || !a.ok) continue;
      const rad = 7 + 4 * (i % 3);
      el.push(
        <g key={`pt${i}`} opacity={op}>
          <path d={`M${b.x},${b.y}L${a.x},${a.y}`} stroke={ES} strokeWidth={rad * 0.9} strokeLinecap="round" strokeOpacity={0.45} />
          <circle cx={a.x} cy={a.y} r={rad} fill="#dff7ff" />
        </g>,
      );
    }
  }

  // cincin denyut setiap detak (shot 3)
  const [c0, c1] = g.cincinDenyut;
  for (const tb of d.awalDetak) {
    if (tb < c0 || tb > c1) continue;
    const k = (t - tb) / 0.75;
    if (k < 0 || k > 1) continue;
    el.push(<circle key={`dn${tb}`} cx={hs.x} cy={hs.y} r={hr * (1.05 + 0.9 * inOutSine(k))} stroke={ES} strokeWidth={6 * (1 - k) + 1} fill="none" opacity={Math.pow(1 - k, 1.4) * 0.8} filter="url(#glow)" />);
  }

  // gelombang cahaya saat jantung mendarat
  for (const tb of [g.jantungKePuncak[1], g.jantungPulang[1]]) {
    const k = (t - tb + 0.05) / 0.55;
    if (k < 0 || k > 1) continue;
    el.push(<circle key={`lw${tb}`} cx={hs.x} cy={hs.y} r={hr * (1 + 2.6 * Math.sqrt(k))} stroke="#ffffff" strokeWidth={10 * (1 - k) + 1} fill="none" opacity={(1 - k) * 0.85} filter="url(#glow)" />);
  }

  // garis kecepatan (sapuan) dan garis radial (crash zoom)
  for (const m of cfg.kamera) {
    if (m.gaya !== 'sapu' && m.gaya !== 'crash') continue;
    const k = prog(t, m.t0, m.t1);
    if (k <= 0 || k >= 1) continue;
    const I = Math.sin(Math.PI * k);
    let s = 99;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const garis: React.ReactNode[] = [];
    if (m.gaya === 'sapu') {
      for (let i = 0; i < 30; i++) {
        const y = 150 + r() * (H - 500), len = 240 + r() * 520, x = (r() * W * 1.6 + k * 2400) % (W + len) - len;
        garis.push(<path key={i} d={`M${x},${y}L${x + len},${y}`} stroke="#e6f8ff" strokeWidth={2 + r() * 4} strokeLinecap="round" opacity={0.25 + r() * 0.5} />);
      }
    } else {
      const cx = W / 2, cy = H / 2;
      for (let i = 0; i < 44; i++) {
        const a = r() * Math.PI * 2, r0 = 260 + r() * 260 + (1 - k) * 300, r1 = r0 + 300 + r() * 600;
        garis.push(<path key={i} d={`M${cx + Math.cos(a) * r0},${cy + Math.sin(a) * r0}L${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1}`} stroke="#e6f8ff" strokeWidth={2 + r() * 5} strokeLinecap="round" opacity={0.3 + r() * 0.5} />);
      }
    }
    el.push(<g key={`spd${m.t0}`} opacity={I * 0.8}>{garis}</g>);
  }

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glowMerah" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="isiGaris" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ES} stopOpacity={0.35} />
          <stop offset="1" stopColor={ES} stopOpacity={0} />
        </linearGradient>
      </defs>
      {el}
    </svg>
  );
};

// ---------------- komposisi ----------------
export const Mesin: React.FC<{cfg: Config}> = ({cfg}) => {
  const frame = useCurrentFrame();
  const t = frame / cfg.fps;
  const d = useMemo(() => bangunDunia(cfg), [cfg.durasi]); // eslint-disable-line react-hooks/exhaustive-deps

  // blur dari kecepatan kamera
  const a = d.kameraAt(t), b = d.kameraAt(Math.max(0, t - 1 / cfg.fps));
  const da = new THREE.Vector3(0, 0, -1).applyQuaternion(a.cam.quaternion).angleTo(new THREE.Vector3(0, 0, -1).applyQuaternion(b.cam.quaternion)) * (180 / Math.PI);
  const dz = Math.abs(Math.log(a.pose.jarak / b.pose.jarak));
  const blur = clamp((da - 0.9) * 1.4 + (dz - 0.03) * 45, 0, 9);

  const flash = cfg.grafis.flash.map((tf) => {
    const f = (t - tf) * cfg.fps;
    if (f < 0 || f >= 6) return 0;
    return f < 1 ? 0.9 : 0.9 * Math.pow(1 - (f - 1) / 5, 1.5);
  }).reduce((x, y) => Math.max(x, y), 0);
  const hitam = 1 - clamp(frame / 5);

  return (
    <AbsoluteFill style={{backgroundColor: '#02040a'}}>
      <AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined}}>
        <ThreeCanvas width={cfg.w} height={cfg.h} gl={{antialias: true}} camera={{fov: 34, near: 0.02, far: 400}}>
          <Dunia3D d={d} cfg={cfg} t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill style={{filter: blur > 0.2 ? `blur(${(blur * 0.5).toFixed(2)}px)` : undefined}}>
        <Overlay d={d} cfg={cfg} t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: '#ffffff', opacity: flash}} />
      <AbsoluteFill style={{backgroundColor: '#000000', opacity: hitam}} />

      {cfg.kalimat.map((k) => (
        <Sequence key={k.file} from={Math.max(0, Math.round((k.start - k.trim) * cfg.fps))} layout="none">
          <Audio src={staticFile(`${cfg.proyek}/vo/${k.file}`)} />
        </Sequence>
      ))}
      <Audio src={cfg.musik.src} volume={cfg.musik.volume} />
      {cfg.sfx.map((s, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s.t * cfg.fps))} layout="none">
          <Audio src={s.src} volume={s.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

