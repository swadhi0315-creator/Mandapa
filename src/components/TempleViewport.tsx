import React, { useRef, useState, useEffect } from 'react';
import { RotateCw, RotateCcw, Bell as BellIcon } from 'lucide-react';
import { TempleLevel, Mirror, BeamSegment, BeamColor, ChamberBackdrop } from '../types/game';
import { templeAudio } from '../audio/templeAudio';

import ch1Img from '../assets/images/temple_sanctum_sunlit_v2_1797124279571.jpg';
import ch2Img from '../assets/images/temple_ruins_sanctum_bg_1793494505337.jpg';
import ch3Img from '../assets/images/temple_vault_emerald_v2_1797124279495.jpg';
import ch4Img from '../assets/images/temple_ch4_agni_shrine_1797125340166.jpg';
import ch5Img from '../assets/images/temple_ch5_water_teertha_1797125340491.jpg';
import ch6Img from '../assets/images/temple_ch6_bell_corridor_1797125341553.jpg';
import ch7Img from '../assets/images/temple_ch7_banyan_canopy_1797125341246.jpg';
import ch8Img from '../assets/images/temple_ch8_kalachakra_observatory_1797125341527.jpg';
import ch9Img from '../assets/images/temple_ch9_shesha_cavern_1797125342208.jpg';
import ch10Img from '../assets/images/temple_inner_garbhagriha_1793494506011.jpg';

interface TempleViewportProps {
  level: TempleLevel;
  segments: BeamSegment[];
  energizedReceptors: Set<string>;
  rungBells: Set<string>;
  onMirrorRotate: (mirrorId: string, newAngle: number) => void;
  onToggleObstacleMove?: (obstacleId: string) => void;
  isSanctumCleared: boolean;
  children?: React.ReactNode;
}

const COLOR_MAP: Record<BeamColor, { stroke: string; glow: string; fill: string; hex: string }> = {
  gold: {
    stroke: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.72)',
    fill: '#fef3c7',
    hex: '#f59e0b',
  },
  crimson: {
    stroke: '#fb7185',
    glow: 'rgba(244, 63, 94, 0.72)',
    fill: '#ffe4e6',
    hex: '#e11d48',
  },
  sapphire: {
    stroke: '#38bdf8',
    glow: 'rgba(14, 165, 233, 0.72)',
    fill: '#e0f2fe',
    hex: '#0284c7',
  },
  emerald: {
    stroke: '#34d399',
    glow: 'rgba(16, 185, 129, 0.75)',
    fill: '#d1fae5',
    hex: '#059669',
  },
  white: {
    stroke: '#fef9c3',
    glow: 'rgba(254, 249, 195, 0.85)',
    fill: '#ffffff',
    hex: '#fef08a',
  },
};

interface ChamberVisualConfig {
  image: string;
  overlayGradient: string;
  rayColor: string;
  particleColor: string;
  particleGlow: string;
  floorGridColor: string;
}

const CHAMBER_VISUALS: Record<ChamberBackdrop, ChamberVisualConfig> = {
  ch1_sunlit_courtyard: {
    image: ch1Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 35%, rgba(251,191,36,0.18) 0%, rgba(41,37,36,0.28) 65%, rgba(12,10,9,0.65) 100%)',
    rayColor: 'rgba(253,224,71,0.24)',
    particleColor: '#fde047',
    particleGlow: '0 0 8px rgba(251,191,36,0.85)',
    floorGridColor: 'rgba(217,119,6,0.24)',
  },
  ch2_ruined_pillars: {
    image: ch2Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 30%, rgba(245,158,11,0.16) 0%, rgba(28,25,23,0.34) 65%, rgba(12,10,9,0.7) 100%)',
    rayColor: 'rgba(251,191,36,0.2)',
    particleColor: '#fcd34d',
    particleGlow: '0 0 8px rgba(245,158,11,0.8)',
    floorGridColor: 'rgba(217,119,6,0.2)',
  },
  ch3_emerald_vault: {
    image: ch3Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 48%, rgba(16,185,129,0.16) 0%, rgba(28,25,23,0.36) 65%, rgba(12,10,9,0.72) 100%)',
    rayColor: 'rgba(110,231,183,0.16)',
    particleColor: '#6ee7b7',
    particleGlow: '0 0 9px rgba(52,211,153,0.9)',
    floorGridColor: 'rgba(16,185,129,0.25)',
  },
  ch4_agni_shrine: {
    image: ch4Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 45%, rgba(249,115,22,0.18) 0%, rgba(41,24,18,0.34) 65%, rgba(12,10,9,0.72) 100%)',
    rayColor: 'rgba(251,146,60,0.22)',
    particleColor: '#fb923c',
    particleGlow: '0 0 10px rgba(249,115,22,0.9)',
    floorGridColor: 'rgba(234,88,12,0.24)',
  },
  ch5_water_teertha: {
    image: ch5Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.14) 0%, rgba(15,23,42,0.32) 65%, rgba(10,12,16,0.7) 100%)',
    rayColor: 'rgba(125,211,252,0.18)',
    particleColor: '#7dd3fc',
    particleGlow: '0 0 9px rgba(56,189,248,0.85)',
    floorGridColor: 'rgba(14,165,233,0.22)',
  },
  ch6_bell_corridor: {
    image: ch6Img,
    overlayGradient:
      'radial-gradient(ellipse at 52% 40%, rgba(251,191,36,0.2) 0%, rgba(41,32,20,0.28) 65%, rgba(12,10,9,0.68) 100%)',
    rayColor: 'rgba(253,224,71,0.24)',
    particleColor: '#fde68a',
    particleGlow: '0 0 8px rgba(251,191,36,0.85)',
    floorGridColor: 'rgba(217,119,6,0.26)',
  },
  ch7_banyan_canopy: {
    image: ch7Img,
    overlayGradient:
      'radial-gradient(ellipse at 48% 35%, rgba(163,230,53,0.12) 0%, rgba(28,32,22,0.32) 65%, rgba(10,12,9,0.68) 100%)',
    rayColor: 'rgba(254,240,138,0.2)',
    particleColor: '#bef264',
    particleGlow: '0 0 8px rgba(132,204,22,0.8)',
    floorGridColor: 'rgba(163,230,53,0.18)',
  },
  ch8_kalachakra_observatory: {
    image: ch8Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 42%, rgba(99,102,241,0.15) 0%, rgba(24,22,38,0.36) 65%, rgba(9,9,14,0.74) 100%)',
    rayColor: 'rgba(199,210,254,0.16)',
    particleColor: '#fde047',
    particleGlow: '0 0 9px rgba(250,204,21,0.9)',
    floorGridColor: 'rgba(245,158,11,0.24)',
  },
  ch9_shesha_cavern: {
    image: ch9Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 50%, rgba(14,165,233,0.15) 0%, rgba(17,24,39,0.38) 65%, rgba(8,10,15,0.76) 100%)',
    rayColor: 'rgba(56,189,248,0.16)',
    particleColor: '#38bdf8',
    particleGlow: '0 0 10px rgba(14,165,233,0.9)',
    floorGridColor: 'rgba(56,189,248,0.22)',
  },
  ch10_inner_garbhagriha: {
    image: ch10Img,
    overlayGradient:
      'radial-gradient(ellipse at 50% 45%, rgba(251,191,36,0.18) 0%, rgba(17,24,39,0.34) 65%, rgba(9,9,12,0.72) 100%)',
    rayColor: 'rgba(253,224,71,0.2)',
    particleColor: '#fef08a',
    particleGlow: '0 0 10px rgba(251,191,36,0.95)',
    floorGridColor: 'rgba(251,191,36,0.25)',
  },
};

export const TempleViewport: React.FC<TempleViewportProps> = ({
  level,
  segments,
  energizedReceptors,
  rungBells,
  onMirrorRotate,
  onToggleObstacleMove,
  isSanctumCleared,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [activeDraggingMirror, setActiveDraggingMirror] = useState<string | null>(null);
  const [hoveredMirror, setHoveredMirror] = useState<string | null>(null);
  const [selectedMirrorId, setSelectedMirrorId] = useState<string | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [chamberTransition, setChamberTransition] = useState(false);

  // Trigger cinematic camera push & Sanskrit reveal when entering a chamber
  useEffect(() => {
    setChamberTransition(true);
    setSelectedMirrorId(level.mirrors[0]?.id ?? null);
    const t = setTimeout(() => setChamberTransition(false), 1150);
    return () => clearTimeout(t);
  }, [level.id]);

  const visual = CHAMBER_VISUALS[level.backgroundTheme];

  const handleScenePointerMove = (e: React.PointerEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    }

    if (!activeDraggingMirror || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 1000 / rect.width;
    const scaleY = 560 / rect.height;

    const mouseX = (e.clientX - rect.left) * scaleX;
    const mouseY = (e.clientY - rect.top) * scaleY;

    const mirror = level.mirrors.find((m) => m.id === activeDraggingMirror);
    if (!mirror) return;

    const dx = mouseX - mirror.x;
    const dy = mouseY - mirror.y;
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (angle < 0) angle += 360;

    const snappedAngle = Math.round(angle / 5) * 5;
    if (snappedAngle !== mirror.angle) {
      templeAudio.playMirrorRotate();
      onMirrorRotate(mirror.id, snappedAngle % 360);
    }
  };

  const handlePointerDown = (mirror: Mirror, e: React.PointerEvent) => {
    e.stopPropagation();
    setSelectedMirrorId(mirror.id);
    setActiveDraggingMirror(mirror.id);
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = () => {
    setActiveDraggingMirror(null);
  };

  const stepMirrorAngle = (mirrorId: string, delta: number) => {
    const mirror = level.mirrors.find((m) => m.id === mirrorId);
    if (!mirror) return;
    templeAudio.playMirrorRotate();
    const newAngle = (mirror.angle + delta + 360) % 360;
    onMirrorRotate(mirror.id, newAngle);
  };

  const gearTeeth = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-stone-950 select-none"
      onPointerMove={handleScenePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* 1. Deep 2.5D Parallax Temple Backdrop Layer */}
      <div
        className="absolute inset-[-4%] z-0 transition-transform duration-700 ease-out will-change-transform"
        style={{
          transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -9}px, 0) scale(${
            chamberTransition ? 1.11 : isSanctumCleared ? 1.04 : 1.02
          })`,
        }}
      >
        <img
          key={visual.image}
          src={visual.image}
          alt={`${level.title} (${level.sanskritName})`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.9] contrast-[1.07] transition-opacity duration-700"
        />

        {/* Per-Chamber Atmospheric Lighting Grade */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-1000"
          style={{ background: visual.overlayGradient }}
        />

        {/* Volumetric Diagonal God-Rays */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen transition-all duration-1000"
          style={{
            background: `linear-gradient(125deg, transparent 20%, ${visual.rayColor} 34%, transparent 46%, ${visual.rayColor} 58%, transparent 74%)`,
          }}
        />
      </div>

      {/* 2. Perspective Carved Temple Stone Floor Plane */}
      <div
        className="absolute inset-x-[-10%] bottom-[-6%] h-[58%] z-[1] pointer-events-none opacity-35"
        style={{
          perspective: '700px',
          transform: `translate3d(${parallax.x * -6}px, 0, 0)`,
        }}
      >
        <div
          className="w-full h-full"
          style={{
            transform: 'rotateX(58deg)',
            transformOrigin: 'bottom center',
            backgroundImage: `linear-gradient(to right, ${visual.floorGridColor} 1px, transparent 1px), linear-gradient(to bottom, ${visual.floorGridColor} 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 10%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 10%, transparent 90%)',
          }}
        />
      </div>

      {/* 3. Ambient Chamber-Specific Particles (Embers, Mist, Canopy Motes, Starlight) */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(22)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float-slow will-change-transform"
            style={{
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              backgroundColor: visual.particleColor,
              boxShadow: visual.particleGlow,
              left: `${(i * 13 + 7) % 94}%`,
              top: `${(i * 19 + 5) % 88}%`,
              animationDelay: `${i * 0.32}s`,
              animationDuration: `${4.2 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* 3B. Rewarding Level Completion Golden Mandala Surge */}
      {isSanctumCleared && (
        <div className="absolute inset-0 z-[3] pointer-events-none flex items-center justify-center">
          <div className="w-[520px] h-[520px] rounded-full bg-amber-400/12 blur-3xl animate-pulse" />
          <svg
            viewBox="0 0 400 400"
            className="w-[460px] h-[460px] opacity-25 animate-slow-spin"
          >
            <circle cx="200" cy="200" r="185" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="10 6" />
            <circle cx="200" cy="200" r="145" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 6" />
            <polygon
              points="200,25 351,288 49,288"
              fill="none"
              stroke="#fde68a"
              strokeWidth="0.9"
            />
            <polygon
              points="200,375 351,112 49,112"
              fill="none"
              stroke="#fde68a"
              strokeWidth="0.9"
            />
          </svg>
        </div>
      )}

      {/* 4. Interactive 2.5D Physical Mechanisms & Light Ray Canvas */}
      <div
        className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallax.x * -4}px, ${parallax.y * -3}px, 0) scale(${
            chamberTransition ? 1.04 : 1
          })`,
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 1000 560"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full max-w-[1440px] max-h-full drop-shadow-2xl"
        >
          <defs>
            <linearGradient id="sandstoneFront" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9a7b56" />
              <stop offset="50%" stopColor="#6c5238" />
              <stop offset="100%" stopColor="#423121" />
            </linearGradient>

            <linearGradient id="sandstoneTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cbb08a" />
              <stop offset="100%" stopColor="#856847" />
            </linearGradient>

            <linearGradient id="sandstoneSide" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4c3825" />
              <stop offset="100%" stopColor="#261c12" />
            </linearGradient>

            <linearGradient id="bronzeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="35%" stopColor="#d97706" />
              <stop offset="75%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>

            <linearGradient id="mirrorGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>

            <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#090706" stopOpacity="0.78" />
              <stop offset="65%" stopColor="#090706" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#090706" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="emeraldCrackGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.75" />
              <stop offset="55%" stopColor="#059669" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0" />
            </radialGradient>

            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 4A. 2.5D Extruded Stone Pillars, Carved Stelae, & Banyan Roots */}
          {level.obstacles?.map((obs) => {
            const isSunken = obs.movable && obs.isMoved;
            const x0 = obs.x - obs.width / 2;
            const y0 = obs.y - obs.height / 2;
            const depthX = 14;
            const depthY = -12;

            return (
              <g
                key={obs.id}
                className="transition-all duration-700 ease-out"
                style={{
                  transform: isSunken ? 'translateY(80px) scaleY(0.18)' : 'translateY(0px) scaleY(1)',
                  transformOrigin: `${obs.x}px ${obs.y + obs.height / 2}px`,
                  opacity: isSunken ? 0.35 : 1,
                }}
              >
                <ellipse
                  cx={obs.x + 12}
                  cy={obs.y + obs.height / 2 + 8}
                  rx={obs.width * 0.72}
                  ry={16}
                  fill="url(#floorShadow)"
                />

                {obs.movable && (
                  <ellipse
                    cx={obs.x}
                    cy={obs.y + obs.height / 2 + 6}
                    rx={obs.width * 0.65}
                    ry={12}
                    fill="none"
                    stroke={isSunken ? '#34d399' : '#f59e0b'}
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    opacity={0.75}
                  />
                )}

                <g transform={`translate(${x0}, ${y0})`}>
                  <polygon
                    points={`${obs.width},0 ${obs.width + depthX},${depthY} ${obs.width + depthX},${
                      obs.height + depthY
                    } ${obs.width},${obs.height}`}
                    fill="url(#sandstoneSide)"
                    stroke="#292018"
                    strokeWidth={1.2}
                  />

                  <polygon
                    points={`0,0 ${depthX},${depthY} ${obs.width + depthX},${depthY} ${obs.width},0`}
                    fill="url(#sandstoneTop)"
                    stroke="#57432e"
                    strokeWidth={1.2}
                  />

                  <rect
                    x={0}
                    y={0}
                    width={obs.width}
                    height={obs.height}
                    rx={3}
                    fill="url(#sandstoneFront)"
                    stroke="#a8865c"
                    strokeWidth={1.6}
                  />

                  <rect
                    x={-4}
                    y={0}
                    width={obs.width + 8}
                    height={16}
                    rx={2}
                    fill="url(#sandstoneTop)"
                    stroke="#57432e"
                    strokeWidth={1.2}
                  />
                  <rect
                    x={-5}
                    y={obs.height - 18}
                    width={obs.width + 10}
                    height={18}
                    rx={2}
                    fill="url(#sandstoneSide)"
                    stroke="#856847"
                    strokeWidth={1.2}
                  />

                  <rect
                    x={10}
                    y={24}
                    width={obs.width - 20}
                    height={obs.height - 50}
                    rx={3}
                    fill="none"
                    stroke="#c29b6c"
                    strokeWidth={1.2}
                    opacity={0.45}
                  />
                  <circle
                    cx={obs.width / 2}
                    cy={obs.height / 2}
                    r={Math.min(18, obs.width * 0.25)}
                    fill="#3a2a1d"
                    stroke="#d4af7a"
                    strokeWidth={1.5}
                    opacity={0.7}
                  />
                  <circle
                    cx={obs.width / 2}
                    cy={obs.height / 2}
                    r={Math.min(8, obs.width * 0.12)}
                    fill={obs.movable ? (isSunken ? '#34d399' : '#f59e0b') : '#a8865c'}
                    opacity={0.75}
                  />

                  {obs.type === 'banyan_roots' && (
                    <g opacity={0.85}>
                      <path
                        d={`M ${obs.width * 0.15} -4 Q ${obs.width * 0.55} ${obs.height * 0.35} ${
                          obs.width * 0.25
                        } ${obs.height + 4}`}
                        stroke="#3f2e1f"
                        strokeWidth={6}
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M ${obs.width * 0.8} -4 Q ${obs.width * 0.35} ${obs.height * 0.6} ${
                          obs.width * 0.78
                        } ${obs.height + 4}`}
                        stroke="#57412b"
                        strokeWidth={5}
                        fill="none"
                        strokeLinecap="round"
                      />
                    </g>
                  )}

                  <g transform={`translate(${obs.width / 2}, ${28})`}>
                    <circle cx={0} cy={0} r={18} fill="url(#diyaGlow)" opacity={0.55} />
                    <circle cx={0} cy={0} r={3.5} fill="#fef08a" className="animate-flame-flicker" />
                  </g>
                </g>
              </g>
            );
          })}

          {/* 4B. Resonant Bronze Temple Bells (Ghanta) */}
          {level.bells?.map((bell) => {
            const isRung = rungBells.has(bell.id);
            return (
              <g key={bell.id} transform={`translate(${bell.x}, ${bell.y})`}>
                <rect x={-32} y={-bell.y} width={64} height={14} fill="url(#sandstoneFront)" stroke="#856847" />
                <line x1={0} y1={-bell.y + 14} x2={0} y2={-20} stroke="#d97706" strokeWidth={3.5} strokeDasharray="5 3" />

                {isRung && (
                  <>
                    <circle
                      cx={0}
                      cy={0}
                      r={44}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth={2.5}
                      className="animate-ping"
                      opacity={0.75}
                    />
                    <circle cx={0} cy={0} r={58} fill="none" stroke="#fde68a" strokeWidth={1.2} opacity={0.45} />
                  </>
                )}

                <path
                  d="M -20 12 C -17 -16, 17 -16, 20 12 C 25 20, -25 20, -20 12 Z"
                  fill="url(#bronzeMetal)"
                  stroke="#fef08a"
                  strokeWidth={1.6}
                />
                <circle cx={0} cy={-16} r={5} fill="#d97706" stroke="#fde68a" strokeWidth={1.5} />
                <circle cx={0} cy={20} r={5} fill="#fef08a" />

                <text
                  x={0}
                  y={38}
                  textAnchor="middle"
                  className="text-[10px] fill-amber-200 font-temple tracking-wider"
                >
                  Ghanta Bell
                </text>
              </g>
            );
          })}

          {/* 4C. Light Sources (Surya Jyoti Pedestal) */}
          {level.sources.map((src) => {
            const colorInfo = COLOR_MAP[src.color];
            return (
              <g key={src.id} transform={`translate(${src.x}, ${src.y})`}>
                <ellipse cx={0} cy={26} rx={32} ry={12} fill="url(#floorShadow)" />
                <ellipse cx={0} cy={22} rx={26} ry={9} fill={colorInfo.glow} opacity={0.35} />

                <polygon points="-18,22 18,22 13,6 -13,6" fill="url(#sandstoneFront)" stroke="#a8865c" strokeWidth={1.2} />
                <ellipse cx={0} cy={6} rx={14} ry={5} fill="url(#bronzeMetal)" />

                <circle
                  cx={0}
                  cy={0}
                  r={24}
                  fill="none"
                  stroke={colorInfo.stroke}
                  strokeWidth={1.8}
                  strokeDasharray="6 4"
                  opacity={0.75}
                />
                <circle cx={0} cy={0} r={30} fill="url(#diyaGlow)" opacity={0.7} />

                <circle cx={0} cy={0} r={12} fill={colorInfo.stroke} className="animate-pulse" filter="url(#softGlow)" />
                <circle cx={0} cy={0} r={6} fill="#ffffff" />

                <g transform={`rotate(${src.angle})`}>
                  <polygon points="8,-7 24,0 8,7" fill="url(#bronzeMetal)" stroke="#fef08a" strokeWidth={1} />
                </g>
              </g>
            );
          })}

          {/* 4D. Elemental Color Gem Lenses (Filters) */}
          {level.filters?.map((filt) => {
            const colorInfo = COLOR_MAP[filt.color];
            return (
              <g key={filt.id} transform={`translate(${filt.x}, ${filt.y})`}>
                <ellipse cx={0} cy={34} rx={28} ry={10} fill="url(#floorShadow)" />
                <ellipse cx={0} cy={32} rx={22} ry={8} fill={colorInfo.glow} opacity={0.4} />

                <rect x={-4} y={filt.size / 2 + 2} width={8} height={14} fill="url(#bronzeMetal)" />
                <ellipse cx={0} cy={filt.size / 2 + 16} rx={16} ry={6} fill="url(#sandstoneFront)" stroke="#a8865c" />

                <circle cx={0} cy={0} r={filt.size / 2 + 6} fill="none" stroke="url(#bronzeMetal)" strokeWidth={4} />
                <circle
                  cx={0}
                  cy={0}
                  r={filt.size / 2 + 11}
                  fill="none"
                  stroke={colorInfo.stroke}
                  strokeWidth={1.2}
                  strokeDasharray="4 4"
                  opacity={0.7}
                />

                <circle
                  cx={0}
                  cy={0}
                  r={filt.size / 2}
                  fill={colorInfo.hex}
                  fillOpacity={0.5}
                  stroke={colorInfo.stroke}
                  strokeWidth={2}
                />
                <polygon
                  points={`0,${-filt.size * 0.35} ${filt.size * 0.35},0 0,${filt.size * 0.35} ${-filt.size * 0.35},0`}
                  fill={colorInfo.fill}
                  fillOpacity={0.45}
                />

                <text
                  x={0}
                  y={-filt.size / 2 - 14}
                  textAnchor="middle"
                  className="text-[9px] fill-amber-200/90 font-temple uppercase tracking-wider"
                >
                  {filt.color} Lens
                </text>
              </g>
            );
          })}

          {/* 4E. Sphatika Prisms */}
          {level.prisms?.map((prism) => {
            return (
              <g key={prism.id} transform={`translate(${prism.x}, ${prism.y})`}>
                <ellipse cx={0} cy={26} rx={42} ry={16} fill="url(#emeraldCrackGlow)" />
                <ellipse cx={0} cy={24} rx={26} ry={10} fill="url(#floorShadow)" />

                <polygon points="-22,22 22,22 16,12 -16,12" fill="url(#sandstoneFront)" stroke="#a8865c" strokeWidth={1.2} />
                <ellipse cx={0} cy={12} rx={16} ry={5} fill="url(#bronzeMetal)" />

                <g className="animate-spirit-hover">
                  <polygon
                    points="0,-30 24,0 0,26 -24,0"
                    fill="rgba(186, 230, 253, 0.25)"
                    stroke="#7dd3fc"
                    strokeWidth={2}
                    filter="url(#softGlow)"
                  />
                  <polygon points="0,-28 -22,0 0,24" fill="rgba(224, 242, 254, 0.55)" />
                  <polygon points="0,-28 22,0 0,24" fill="rgba(56, 189, 248, 0.38)" />
                  <line x1={0} y1={-28} x2={0} y2={24} stroke="#ffffff" strokeWidth={1.5} opacity={0.9} />
                  <line x1={-22} y1={0} x2={22} y2={0} stroke="#e0f2fe" strokeWidth={1} opacity={0.7} />
                </g>

                <text
                  x={0}
                  y={42}
                  textAnchor="middle"
                  className="text-[9px] fill-sky-200 font-temple tracking-wider"
                >
                  Sphatika Crystal
                </text>
              </g>
            );
          })}

          {/* 4F. Volumetric Animated Sacred Light Beams */}
          {segments.map((seg, idx) => {
            const colorInfo = COLOR_MAP[seg.color];
            return (
              <g key={idx}>
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke={colorInfo.stroke}
                  strokeWidth={14}
                  strokeOpacity={0.22}
                  strokeLinecap="round"
                />
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke={colorInfo.stroke}
                  strokeWidth={5}
                  strokeOpacity={0.85}
                  strokeLinecap="round"
                  filter="url(#softGlow)"
                />
                <line
                  x1={seg.x1}
                  y1={seg.y1}
                  x2={seg.x2}
                  y2={seg.y2}
                  stroke="#ffffff"
                  strokeWidth={2.2}
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  className="animate-beam-flow"
                  opacity={0.95}
                />
                <circle cx={seg.x2} cy={seg.y2} r={9} fill={colorInfo.glow} opacity={0.65} />
                <circle cx={seg.x2} cy={seg.y2} r={3.5} fill="#ffffff" />
              </g>
            );
          })}

          {/* 4G. Target Receptors (Lotus Chalices) */}
          {level.receptors.map((rec) => {
            const isEnergized = energizedReceptors.has(rec.id);
            const colorInfo = COLOR_MAP[rec.requiredColor];

            return (
              <g key={rec.id} transform={`translate(${rec.x}, ${rec.y})`}>
                <ellipse cx={0} cy={18} rx={42} ry={16} fill="url(#floorShadow)" />
                <ellipse
                  cx={0}
                  cy={14}
                  rx={38}
                  ry={14}
                  fill="none"
                  stroke={isEnergized ? colorInfo.stroke : '#78716c'}
                  strokeWidth={isEnergized ? 2 : 1}
                  strokeDasharray="5 3"
                  opacity={isEnergized ? 0.9 : 0.45}
                />

                {isEnergized && (
                  <g>
                    <circle cx={0} cy={0} r={44} fill={colorInfo.glow} opacity={0.35} className="animate-pulse" />
                    <ellipse
                      cx={0}
                      cy={-26}
                      rx={26}
                      ry={9}
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth={2.2}
                      strokeDasharray="6 3"
                      filter="url(#softGlow)"
                    />
                    <ellipse
                      cx={0}
                      cy={-42}
                      rx={18}
                      ry={6}
                      fill="none"
                      stroke={colorInfo.stroke}
                      strokeWidth={1.8}
                      strokeDasharray="4 3"
                    />
                    <path
                      d="M -10 0 Q -14 -20 0 -46 Q 14 -20 10 0 Z"
                      fill={colorInfo.stroke}
                      opacity={0.55}
                      className="animate-flame-flicker"
                    />
                  </g>
                )}

                <polygon points="-24,18 24,18 18,4 -18,4" fill="url(#sandstoneFront)" stroke="#a8865c" strokeWidth={1.4} />
                <ellipse cx={0} cy={4} rx={22} ry={8} fill="url(#bronzeMetal)" stroke="#fde68a" strokeWidth={1} />

                {[-120, -60, 0, 60, 120, 180].map((angle, i) => (
                  <path
                    key={i}
                    d="M 0 2 C -9 -14, 9 -14, 0 -24 C -9 -14, 9 -14, 0 2"
                    transform={`rotate(${angle}) scale(0.95)`}
                    fill={isEnergized ? colorInfo.stroke : '#57432e'}
                    stroke={isEnergized ? '#fef9c3' : '#a8865c'}
                    strokeWidth={1.2}
                    className="transition-colors duration-500"
                  />
                ))}

                <circle
                  cx={0}
                  cy={0}
                  r={11}
                  fill={isEnergized ? '#ffffff' : colorInfo.hex}
                  stroke={colorInfo.stroke}
                  strokeWidth={2.2}
                  filter={isEnergized ? 'url(#softGlow)' : undefined}
                />

                <text
                  x={0}
                  y={36}
                  textAnchor="middle"
                  className={`text-[10px] font-temple tracking-wide ${
                    isEnergized ? 'fill-amber-200 font-bold' : 'fill-stone-300'
                  }`}
                >
                  {rec.name}
                </text>
              </g>
            );
          })}

          {/* 4H. Grand Amrita Kalasha Altar in Level 10 */}
          {level.id === 10 && (
            <g transform="translate(500, 315)">
              <ellipse cx={0} cy={36} rx={68} ry={22} fill="url(#floorShadow)" />
              <ellipse
                cx={0}
                cy={32}
                rx={64}
                ry={20}
                fill="none"
                stroke="#fbbf24"
                strokeWidth={2}
                strokeDasharray="8 4"
                opacity={0.8}
              />

              <circle
                cx={0}
                cy={-16}
                r={56}
                fill="none"
                stroke="#fbbf24"
                strokeWidth={2}
                strokeDasharray="6 4"
                className="animate-slow-spin"
                style={{ transformOrigin: '0 -16px' }}
                opacity={isSanctumCleared ? 1 : 0.55}
              />
              {isSanctumCleared && (
                <circle cx={0} cy={-16} r={88} fill="rgba(251, 191, 36, 0.28)" className="animate-ping" />
              )}

              <polygon points="-32,30 32,30 24,14 -24,14" fill="url(#sandstoneFront)" stroke="#fde68a" strokeWidth={1.4} />

              <g className="animate-spirit-hover">
                <path d="M 0 -38 C -14 -52, 0 -66, 0 -66 C 0 -66, 14 -52, 0 -38" fill="#16a34a" stroke="#86efac" strokeWidth={1.5} />
                <path d="M -8 -34 C -28 -44, -22 -58, -22 -58 C -22 -58, -6 -42, -8 -34" fill="#15803d" stroke="#86efac" strokeWidth={1.2} />
                <path d="M 8 -34 C 28 -44, 22 -58, 22 -58 C 22 -58, 6 -42, 8 -34" fill="#15803d" stroke="#86efac" strokeWidth={1.2} />

                <circle cx={0} cy={-16} r={24} fill="url(#bronzeMetal)" stroke="#fef08a" strokeWidth={2.5} filter="url(#softGlow)" />
                <ellipse cx={0} cy={-38} rx={12} ry={4} fill="#fde68a" stroke="#92400e" strokeWidth={1.5} />

                <line x1={-23} y1={-16} x2={23} y2={-16} stroke="#dc2626" strokeWidth={3.5} />
                <line x1={-21} y1={-20} x2={21} y2={-20} stroke="#facc15" strokeWidth={2} />
              </g>

              <text
                x={0}
                y={48}
                textAnchor="middle"
                className="text-[11px] fill-amber-200 font-temple font-bold uppercase tracking-widest"
              >
                Amrita Kalasha
              </text>
            </g>
          )}

          {/* 4I. Interactive 3D Mechanical Brass-and-Stone Mirrors */}
          {level.mirrors.map((mirror, idx) => {
            const isDragging = activeDraggingMirror === mirror.id;
            const isHovered = hoveredMirror === mirror.id;
            const isSelected = selectedMirrorId === mirror.id;
            const rad = (mirror.angle * Math.PI) / 180;
            const halfSize = mirror.size / 2;
            const x1 = -Math.cos(rad) * halfSize;
            const y1 = -Math.sin(rad) * halfSize;
            const x2 = Math.cos(rad) * halfSize;
            const y2 = Math.sin(rad) * halfSize;

            return (
              <g
                key={mirror.id}
                transform={`translate(${mirror.x}, ${mirror.y})`}
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => handlePointerDown(mirror, e)}
                onMouseEnter={() => setHoveredMirror(mirror.id)}
                onMouseLeave={() => setHoveredMirror(null)}
              >
                <ellipse cx={4} cy={18} rx={36} ry={14} fill="url(#floorShadow)" />
                <circle cx={0} cy={0} r={mirror.size * 0.72} fill="transparent" />

                <circle
                  cx={0}
                  cy={0}
                  r={mirror.size * 0.54}
                  fill="none"
                  stroke={isDragging || isHovered ? '#fde047' : '#d97706'}
                  strokeWidth={isDragging ? 2.5 : isHovered ? 2 : 1}
                  strokeDasharray="6 4"
                  opacity={isDragging || isHovered || isSelected ? 0.9 : 0.35}
                />

                <ellipse cx={0} cy={12} rx={24} ry={9} fill="url(#sandstoneFront)" stroke="#a8865c" strokeWidth={1.2} />

                <g transform={`rotate(${mirror.angle})`}>
                  <circle cx={0} cy={0} r={19} fill="url(#bronzeMetal)" stroke="#451a03" strokeWidth={1.5} />
                  {gearTeeth.map((deg) => (
                    <rect
                      key={deg}
                      x={-2.5}
                      y={-23}
                      width={5}
                      height={6}
                      rx={1}
                      fill="#d97706"
                      stroke="#78350f"
                      strokeWidth={0.8}
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx={0} cy={0} r={12} fill="#291d12" stroke="#fde68a" strokeWidth={1} />
                </g>

                <circle cx={0} cy={0} r={6} fill="#e0f2fe" stroke="#fbbf24" strokeWidth={1.5} />

                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#78350f" strokeWidth={11} strokeLinecap="round" />
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#bronzeMetal)" strokeWidth={8} strokeLinecap="round" />
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="url(#mirrorGlass)" strokeWidth={4.5} strokeLinecap="round" />
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth={1.5} strokeLinecap="round" />

                <text
                  x={0}
                  y={32}
                  textAnchor="middle"
                  className="text-[9px] fill-amber-300/90 font-temple font-bold"
                >
                  M{idx + 1} · {mirror.angle}°
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 5. In-World Spirit Guide Layer */}
      {children}

      {/* 6. Foreground Depth Framing */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 8}px, 0)`,
        }}
      >
        <div
          className="hidden lg:block absolute left-0 top-0 bottom-0 w-16 opacity-80"
          style={{
            background:
              'linear-gradient(to right, rgba(28,20,14,0.96) 0%, rgba(56,41,28,0.65) 65%, transparent 100%)',
            borderRight: '1px solid rgba(217,119,6,0.18)',
          }}
        />
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-16 opacity-80"
          style={{
            background:
              'linear-gradient(to left, rgba(28,20,14,0.96) 0%, rgba(56,41,28,0.65) 65%, transparent 100%)',
            borderLeft: '1px solid rgba(217,119,6,0.18)',
          }}
        />

        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{
            background: 'linear-gradient(to bottom, rgba(12,10,9,0.72) 0%, transparent 100%)',
          }}
        />

        <div className="absolute bottom-3 left-5 hidden sm:flex items-center justify-center w-12 h-12">
          <div className="w-10 h-10 rounded-full bg-amber-400/25 blur-md animate-pulse" />
          <div className="absolute w-2.5 h-4 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white animate-flame-flicker shadow-[0_0_12px_#fbbf24]" />
        </div>
        <div className="absolute bottom-3 right-5 hidden lg:flex items-center justify-center w-12 h-12">
          <div className="w-10 h-10 rounded-full bg-amber-400/25 blur-md animate-pulse" />
          <div className="absolute w-2.5 h-4 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white animate-flame-flicker shadow-[0_0_12px_#fbbf24]" />
        </div>
      </div>

      {/* 6B. Cinematic Chamber Entrance Reveal Veil */}
      <div
        className={`absolute inset-0 z-40 pointer-events-none flex items-center justify-center transition-opacity duration-700 ${
          chamberTransition ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(251,191,36,0.22) 0%, rgba(12,10,9,0.72) 70%, rgba(12,10,9,0.92) 100%)',
        }}
      >
        <div
          className={`text-center px-6 py-4 rounded-2xl bg-stone-950/65 backdrop-blur-md border border-amber-400/35 shadow-2xl transition-transform duration-700 ${
            chamberTransition ? 'scale-100' : 'scale-95'
          }`}
        >
          <span className="text-xs uppercase tracking-[0.22em] text-amber-300 font-temple block mb-1">
            Chamber {level.id} · {level.sanskritName}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-amber-100 font-temple">
            {level.title}
          </h2>
        </div>
      </div>

      {/* 7. Subtle Modern Floating Mirror Fine-Tune Controls (Bottom-Right) */}
      <div className="absolute bottom-4 right-4 z-30 flex flex-wrap items-center gap-1.5 bg-stone-950/65 backdrop-blur-md px-3 py-2 rounded-xl border border-amber-500/25 shadow-2xl">
        {level.mirrors.map((m, idx) => {
          const isSel = selectedMirrorId === m.id;
          return (
            <div
              key={m.id}
              onClick={() => setSelectedMirrorId(m.id)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                isSel
                  ? 'bg-amber-950/70 border-amber-400/60'
                  : 'bg-stone-900/70 border-stone-700/60 hover:border-amber-500/40'
              }`}
            >
              <span className="text-amber-300 font-temple font-semibold text-[11px]">M{idx + 1}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMirrorId(m.id);
                  stepMirrorAngle(m.id, -15);
                }}
                title={`Rotate Mirror ${idx + 1} Counter-Clockwise`}
                className="p-0.5 text-stone-300 hover:text-amber-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono tabular-nums text-[10px] text-stone-100 min-w-[28px] text-center">
                {m.angle}°
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMirrorId(m.id);
                  stepMirrorAngle(m.id, 15);
                }}
                title={`Rotate Mirror ${idx + 1} Clockwise`}
                className="p-0.5 text-stone-300 hover:text-amber-200 transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}

        {level.obstacles?.some((o) => o.movable) && (
          <button
            onClick={() => {
              const movable = level.obstacles?.find((o) => o.movable);
              if (movable && onToggleObstacleMove) {
                templeAudio.playTempleBell(1.2);
                onToggleObstacleMove(movable.id);
              }
            }}
            className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-amber-200 bg-amber-900/60 hover:bg-amber-800/70 border border-amber-400/40 rounded-lg transition-colors whitespace-nowrap"
          >
            <BellIcon className="w-3 h-3" />
            <span>Toggle Gate</span>
          </button>
        )}
      </div>
    </div>
  );
};
