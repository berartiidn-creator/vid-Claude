// Sampul Reels EP 01 GUGUP: satu frame dunia 3D + teks sampul (label, judul, pil paradoks, logo).
// Aman untuk potongan grid 3:4 (y 240 sampai 1680) dan area UI Reels.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Dunia, W, H} from './Video';

const KUNING = '#ffd34d', OREN = '#F55000', GELAP = '#171A18';

const Mic: React.FC = () => (
  <g>
    <rect x={-22} y={70} width={44} height={250} rx={18} fill="#2b2b2b" stroke={GELAP} strokeWidth={10} />
    <rect x={-40} y={40} width={80} height={60} rx={14} fill="#3a3a3a" stroke={GELAP} strokeWidth={10} />
    <ellipse cx={0} cy={-30} rx={92} ry={110} fill="#4a4a4a" stroke={GELAP} strokeWidth={12} />
    {[-60, -30, 0, 30, 60].map((y) => <line key={y} x1={-80} y1={y - 30} x2={80} y2={y - 30} stroke="#6d6d6d" strokeWidth={6} />)}
    {[-50, -17, 17, 50].map((x) => <line key={x} x1={x} y1={-128} x2={x} y2={68} stroke="#6d6d6d" strokeWidth={6} />)}
    <ellipse cx={-34} cy={-70} rx={22} ry={34} fill="#ffffff" opacity={0.35} />
    <rect x={-66} y={58} width={132} height={22} rx={11} fill={KUNING} stroke={GELAP} strokeWidth={8} />
  </g>
);

export const SampulV2: React.FC<{t: number; label: string; judul: string; pil1: string; tag: string}> = ({t, label, judul, pil1, tag}) => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <ThreeCanvas width={W} height={H} shadows gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: 40, near: 0.05, far: 60}} onCreated={({gl}) => { gl.toneMappingExposure = 1.12; }}>
      <Dunia t={t} />
    </ThreeCanvas>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id="pudar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F3822" stopOpacity={0} />
          <stop offset="1" stopColor="#0F3822" stopOpacity={1} />
        </linearGradient>
      </defs>
      <rect x={0} y={1080} width={W} height={100} fill="url(#pudar)" />
      <rect x={0} y={1180} width={W} height={H - 1180} fill="#0F3822" />
      <g transform="translate(70 300)">
        <rect x={0} y={0} width={330} height={64} rx={32} fill="rgba(23,26,24,0.78)" />
        <g transform="translate(36 32)">
          <rect x={-9} y={-20} width={18} height={28} rx={9} fill={KUNING} />
          <path d="M-15,0 A15,15 0 0,0 15,0" fill="none" stroke={KUNING} strokeWidth={4} />
          <rect x={-2} y={14} width={4} height={10} fill={KUNING} />
        </g>
        <text x={66} y={43} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={32} fill="#fff" letterSpacing={1}>DI BALIK MIC</text>
      </g>
      <g transform="translate(70 380)">
        <rect x={0} y={0} width={330} height={60} rx={30} fill="#fffaf0" stroke={GELAP} strokeWidth={4} />
        <text x={165} y={41} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={30} fill={GELAP} letterSpacing={1}>{tag}</text>
      </g>
      <g transform="translate(955 1090) rotate(20) scale(0.78)"><Mic /></g>
      <g transform={`translate(${W / 2 - 75} 1240)`}>
        <rect x={-(56 + label.length * 31) / 2} y={-46} width={56 + label.length * 31} height={88} rx={44} fill={GELAP} stroke="#fff" strokeWidth={5} />
        <text x={0} y={16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44} fill="#fff" letterSpacing={1}>{label}</text>
      </g>
      <g transform={`translate(${W / 2} 1450) rotate(-3)`}>
        <text x={0} y={0} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={205} fill={KUNING} stroke={GELAP} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round"
          style={{filter: 'drop-shadow(0 12px 0 rgba(0,0,0,0.45))'}}>{judul}</text>
      </g>
      <g transform={`translate(${W / 2} 1580)`}>
        <rect x={-380} y={-56} width={760} height={104} rx={52} fill={OREN} stroke="#fff" strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={56} fill="#fff">{pil1}</text>
      </g>
    </svg>
  </AbsoluteFill>
);

export const Sampul: React.FC<{t: number; label: string; judul: string; pil1: string; pil2: string}> = ({t, label, judul, pil1, pil2}) => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <ThreeCanvas width={W} height={H} shadows gl={{antialias: true, preserveDrawingBuffer: true}} camera={{fov: 40, near: 0.05, far: 60}} onCreated={({gl}) => { gl.toneMappingExposure = 1.12; }}>
      <Dunia t={t} />
    </ThreeCanvas>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 48%, rgba(10,14,12,0.55) 64%, rgba(10,14,12,0.8) 100%)'}} />
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
      {/* logo kecil */}
      <g transform="translate(70 300)">
        <rect x={0} y={0} width={330} height={64} rx={32} fill="rgba(23,26,24,0.78)" />
        <g transform="translate(36 32)">
          <rect x={-9} y={-20} width={18} height={28} rx={9} fill={KUNING} />
          <path d="M-15,0 A15,15 0 0,0 15,0" fill="none" stroke={KUNING} strokeWidth={4} />
          <rect x={-2} y={14} width={4} height={10} fill={KUNING} />
        </g>
        <text x={66} y={43} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={32} fill="#fff" letterSpacing={1}>DI BALIK MIC</text>
      </g>
      {/* label konteks */}
      <g transform={`translate(${W / 2} 1110)`}>
        <rect x={-260} y={-44} width={520} height={84} rx={42} fill={GELAP} stroke="#fff" strokeWidth={5} />
        <text x={0} y={16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44} fill="#fff" letterSpacing={2}>{label}</text>
      </g>
      {/* judul besar */}
      <g transform={`translate(${W / 2} 1395) rotate(-3)`}>
        <text x={0} y={0} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={250} fill={KUNING} stroke={GELAP} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round"
          style={{filter: 'drop-shadow(0 14px 0 rgba(0,0,0,0.45))'}}>{judul}</text>
      </g>
      {/* pil paradoks */}
      <g transform={`translate(${W / 2} 1545)`}>
        <rect x={-430} y={-74} width={860} height={168} rx={46} fill={OREN} stroke="#fff" strokeWidth={6} />
        <text x={0} y={-8} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={58} fill="#fff">{pil1}</text>
        <text x={0} y={66} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={58} fill="#fff">{pil2}</text>
      </g>
    </svg>
  </AbsoluteFill>
);
