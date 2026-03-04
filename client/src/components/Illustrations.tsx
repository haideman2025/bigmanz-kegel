/**
 * INLINE SVG ILLUSTRATIONS — ANATOMICAL FITNESS STYLE
 * Detailed body postures with muscle highlights and directional arrows.
 * Inspired by professional Kegel exercise guides.
 * 
 * Design: Dark background, teal/cyan body outlines, red/orange muscle highlights,
 * animated directional arrows showing force/movement direction.
 * NO external CDN dependencies.
 */

import { type CSSProperties } from "react";

interface IllustrationProps {
  className?: string;
  style?: CSSProperties;
  size?: number;
}

// ============================================================
// EXERCISE STATE ILLUSTRATIONS — ANATOMICAL STYLE
// ============================================================

/** Squeeze/Contract — Man in seated position, pelvic floor muscles highlighted with upward arrows */
export function SqueezeIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="sq-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sq-muscle-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <marker id="arrow-up-sq" viewBox="0 0 8 8" refX="4" refY="8" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 8 L4 0 L8 8Z" fill="#ef4444" />
        </marker>
        <marker id="arrow-in-sq" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L8 4 L0 8Z" fill="#14b8a6" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#sq-bg)" rx="16" />
      
      {/* === SEATED MAN — Side view === */}
      {/* Head */}
      <circle cx="120" cy="42" r="18" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="2" />
      <circle cx="126" cy="38" r="2" fill="#5eead4" /> {/* eye */}
      
      {/* Neck */}
      <path d="M120 60 L120 72" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      
      {/* Torso — upright seated */}
      <path d="M100 72 L98 80 L95 100 L92 130 L90 150 L95 152 L148 152 L150 150 L148 130 L145 100 L142 80 L140 72Z" 
        fill="#0f2b2a" stroke="#14b8a6" strokeWidth="2" strokeLinejoin="round" />
      
      {/* Spine line — straight (good posture) */}
      <path d="M120 72 L120 150" stroke="#5eead4" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
      
      {/* Arms resting on thighs */}
      <path d="M98 82 L78 95 L65 120 L60 135" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M142 82 L162 95 L175 120 L180 135" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      
      {/* Upper legs — horizontal (seated on chair) */}
      <path d="M95 150 L60 155 L50 160" stroke="#14b8a6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M145 150 L180 155 L190 160" stroke="#14b8a6" strokeWidth="3.5" strokeLinecap="round" />
      
      {/* Lower legs — vertical */}
      <path d="M50 160 L48 200 L45 215" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      <path d="M190 160 L192 200 L195 215" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      
      {/* Feet */}
      <path d="M45 215 L35 220 L30 218" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M195 215 L205 220 L210 218" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Chair outline */}
      <path d="M40 152 L200 152 M40 152 L38 220 M200 152 L202 220" stroke="#14b8a6" strokeWidth="1" opacity="0.2" />
      
      {/* ★ PELVIC FLOOR MUSCLES — Highlighted in RED */}
      <ellipse cx="120" cy="155" rx="28" ry="8" fill="url(#sq-muscle-fill)" opacity="0.7" stroke="#ef4444" strokeWidth="1.5">
        <animate attributeName="ry" values="8;5;8" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0.95;0.7" dur="1.8s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Muscle fiber lines inside pelvic area */}
      <path d="M100 155 L110 153 L120 152 L130 153 L140 155" stroke="#fca5a5" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="d" values="M100 155 L110 153 L120 152 L130 153 L140 155;M100 153 L110 151 L120 150 L130 151 L140 153;M100 155 L110 153 L120 152 L130 153 L140 155" dur="1.8s" repeatCount="indefinite" />
      </path>
      
      {/* ★ DIRECTIONAL ARROWS — Upward (squeeze direction) */}
      <line x1="120" y1="170" x2="120" y2="145" stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#arrow-up-sq)">
        <animate attributeName="opacity" values="1;0.5;1" dur="1.8s" repeatCount="indefinite" />
      </line>
      <line x1="100" y1="168" x2="105" y2="148" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-up-sq)" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.8s" repeatCount="indefinite" />
      </line>
      <line x1="140" y1="168" x2="135" y2="148" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-up-sq)" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.8s" repeatCount="indefinite" />
      </line>
      
      {/* Inward squeeze arrows */}
      <line x1="75" y1="155" x2="93" y2="155" stroke="#14b8a6" strokeWidth="1.5" markerEnd="url(#arrow-in-sq)" opacity="0.6" />
      <line x1="165" y1="155" x2="147" y2="155" stroke="#14b8a6" strokeWidth="1.5" markerEnd="url(#arrow-in-sq)" opacity="0.6" />
      
      {/* Glow pulse around pelvic area */}
      <ellipse cx="120" cy="155" rx="35" ry="14" fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.3">
        <animate attributeName="rx" values="35;45;35" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Label */}
      <text x="120" y="248" textAnchor="middle" fill="#5eead4" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">SIẾT CƠ SÀN CHẬU</text>
      <text x="120" y="265" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="system-ui" opacity="0.8">↑ Nâng lên — Siết chặt</text>
    </svg>
  );
}

/** Hold state — Man seated, muscles locked, timer indicator */
export function HoldIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="hd-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hd-lock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="240" height="280" fill="url(#hd-bg)" rx="16" />
      
      {/* Seated man — same posture as squeeze */}
      <circle cx="120" cy="42" r="18" fill="#0c2d4a" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="126" cy="38" r="2" fill="#7dd3fc" />
      <path d="M120 60 L120 72" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 72 L98 80 L95 100 L92 130 L90 150 L95 152 L148 152 L150 150 L148 130 L145 100 L142 80 L140 72Z" 
        fill="#0c2d4a" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
      <path d="M98 82 L78 95 L65 120 L60 135" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M142 82 L162 95 L175 120 L180 135" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M95 150 L60 155 L50 160" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M145 150 L180 155 L190 160" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 160 L48 200 L45 215" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      <path d="M190 160 L192 200 L195 215" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      
      {/* Pelvic floor — LOCKED (solid, not animating size) */}
      <ellipse cx="120" cy="155" rx="28" ry="5" fill="#0284c7" opacity="0.8" stroke="#38bdf8" strokeWidth="2" />
      
      {/* Lock rings — concentric circles showing "held" state */}
      <circle cx="120" cy="155" r="14" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.5" />
      <circle cx="120" cy="155" r="22" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.3" />
      <circle cx="120" cy="155" r="30" fill="none" stroke="#38bdf8" strokeWidth="0.8" opacity="0.15" />
      
      {/* Lock icon above pelvic area */}
      <rect x="112" y="130" width="16" height="12" rx="2" fill="#0c2d4a" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M115 130 L115 125 C115 120 125 120 125 125 L125 130" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="120" cy="137" r="2" fill="#38bdf8" />
      
      {/* Steady hold indicator — pulsing glow */}
      <ellipse cx="120" cy="155" rx="35" ry="12" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.2">
        <animate attributeName="opacity" values="0.2;0.5;0.2" dur="2.5s" repeatCount="indefinite" />
      </ellipse>
      
      <text x="120" y="248" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">GIỮ NGUYÊN LỰC</text>
      <text x="120" y="265" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="system-ui" opacity="0.8">🔒 Duy trì — Không thả</text>
    </svg>
  );
}

/** Relax state — Man seated, muscles releasing with downward arrows */
export function RelaxIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="rx-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-down-rx" viewBox="0 0 8 8" refX="4" refY="0" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L4 8 L8 0Z" fill="#a78bfa" />
        </marker>
        <marker id="arrow-out-rx" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L8 4 L0 8Z" fill="#a78bfa" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#rx-bg)" rx="16" />
      
      {/* Seated man — slightly more relaxed posture */}
      <circle cx="120" cy="44" r="18" fill="#1e1040" stroke="#a78bfa" strokeWidth="2" />
      <circle cx="126" cy="40" r="2" fill="#c4b5fd" />
      <path d="M120 62 L120 74" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      <path d="M102 74 L100 82 L97 102 L94 132 L92 152 L97 154 L146 154 L148 152 L146 132 L143 102 L140 82 L138 74Z" 
        fill="#1e1040" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" />
      {/* Arms more relaxed/drooping */}
      <path d="M100 84 L80 100 L68 128 L62 142" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M140 84 L160 100 L172 128 L178 142" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M97 152 L62 157 L52 162" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M143 152 L178 157 L188 162" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M52 162 L50 202 L47 217" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      <path d="M188 162 L190 202 L193 217" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      
      {/* Pelvic floor — RELAXED (expanded, softer) */}
      <ellipse cx="120" cy="157" rx="30" ry="10" fill="#7c3aed" opacity="0.4" stroke="#a78bfa" strokeWidth="1.5">
        <animate attributeName="ry" values="10;13;10" dur="3s" repeatCount="indefinite" />
      </ellipse>
      
      {/* ★ DIRECTIONAL ARROWS — Downward/outward (release direction) */}
      <line x1="120" y1="140" x2="120" y2="172" stroke="#a78bfa" strokeWidth="2.5" markerEnd="url(#arrow-down-rx)">
        <animate attributeName="opacity" values="1;0.4;1" dur="3s" repeatCount="indefinite" />
      </line>
      <line x1="105" y1="142" x2="100" y2="170" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-down-rx)" opacity="0.6" />
      <line x1="135" y1="142" x2="140" y2="170" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow-down-rx)" opacity="0.6" />
      
      {/* Outward expansion arrows */}
      <line x1="92" y1="157" x2="72" y2="157" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-out-rx)" opacity="0.5" />
      <line x1="148" y1="157" x2="168" y2="157" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-out-rx)" opacity="0.5" />
      
      {/* Soft wave ripple */}
      <ellipse cx="120" cy="157" rx="40" ry="16" fill="none" stroke="#a78bfa" strokeWidth="0.8" opacity="0.2">
        <animate attributeName="rx" values="40;55;40" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0;0.2" dur="3s" repeatCount="indefinite" />
      </ellipse>
      
      <text x="120" y="248" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">THẢ LỎNG CƠ</text>
      <text x="120" y="265" textAnchor="middle" fill="#a78bfa" fontSize="10" fontFamily="system-ui" opacity="0.8">↓ Giãn ra — Thư giãn</text>
    </svg>
  );
}

/** Breathing coordination — Side view showing diaphragm + pelvic floor connection */
export function BreathingIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="br-bg" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-br-d" viewBox="0 0 8 8" refX="4" refY="0" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L4 8 L8 0Z" fill="#22d3ee" />
        </marker>
        <marker id="arrow-br-u" viewBox="0 0 8 8" refX="4" refY="8" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 8 L4 0 L8 8Z" fill="#22d3ee" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#br-bg)" rx="16" />
      
      {/* Side-view torso cross-section */}
      <path d="M80 30 C60 30 50 50 50 80 L48 120 L50 160 L55 180 L185 180 L190 160 L192 120 L190 80 C190 50 180 30 160 30Z" 
        fill="#062c3a" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
      
      {/* Head */}
      <circle cx="120" cy="25" r="16" fill="#062c3a" stroke="#22d3ee" strokeWidth="2" />
      
      {/* Lungs */}
      <path d="M85 55 C72 55 60 72 60 95 C60 115 72 125 85 125 L95 125 L95 55Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5">
        <animate attributeName="d" values="M85 55 C72 55 60 72 60 95 C60 115 72 125 85 125 L95 125 L95 55Z;M85 55 C68 55 54 72 54 95 C54 115 68 125 85 125 L95 125 L95 55Z;M85 55 C72 55 60 72 60 95 C60 115 72 125 85 125 L95 125 L95 55Z" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M155 55 C168 55 180 72 180 95 C180 115 168 125 155 125 L145 125 L145 55Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5">
        <animate attributeName="d" values="M155 55 C168 55 180 72 180 95 C180 115 168 125 155 125 L145 125 L145 55Z;M155 55 C172 55 186 72 186 95 C186 115 172 125 155 125 L145 125 L145 55Z;M155 55 C168 55 180 72 180 95 C180 115 168 125 155 125 L145 125 L145 55Z" dur="4s" repeatCount="indefinite" />
      </path>
      
      {/* Trachea */}
      <rect x="115" y="38" width="10" height="20" rx="3" fill="#083344" stroke="#22d3ee" strokeWidth="1.5" />
      
      {/* Diaphragm — animated */}
      <path d="M55 135 Q120 155 185 135" fill="none" stroke="#f59e0b" strokeWidth="2.5">
        <animate attributeName="d" values="M55 135 Q120 155 185 135;M55 135 Q120 142 185 135;M55 135 Q120 155 185 135" dur="4s" repeatCount="indefinite" />
      </path>
      <text x="195" y="138" fill="#f59e0b" fontSize="8" fontFamily="system-ui" opacity="0.8">Cơ hoành</text>
      
      {/* Pelvic floor */}
      <path d="M65 170 Q120 180 175 170" fill="none" stroke="#ef4444" strokeWidth="2.5">
        <animate attributeName="d" values="M65 170 Q120 180 175 170;M65 170 Q120 174 175 170;M65 170 Q120 180 175 170" dur="4s" repeatCount="indefinite" />
      </path>
      <text x="185" y="175" fill="#ef4444" fontSize="8" fontFamily="system-ui" opacity="0.8">Sàn chậu</text>
      
      {/* Connection arrows between diaphragm and pelvic floor */}
      <line x1="120" y1="148" x2="120" y2="168" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="4s" repeatCount="indefinite" />
      </line>
      <line x1="95" y1="150" x2="95" y2="170" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
      <line x1="145" y1="150" x2="145" y2="170" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
      
      {/* Breath flow arrow — in through nose */}
      <path d="M120 8 L120 20" stroke="#67e8f9" strokeWidth="2" markerEnd="url(#arrow-br-d)">
        <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
      </path>
      
      {/* Labels */}
      <text x="120" y="215" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">PHỐI HỢP HÔ HẤP</text>
      <text x="120" y="232" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="system-ui" opacity="0.7">Thở ra → Siết | Hít vào → Thả</text>
      
      {/* Sync indicator */}
      <path d="M70 195 L80 200 L90 192 L100 200 L110 192 L120 200 L130 192 L140 200 L150 192 L160 200 L170 195" 
        stroke="#22d3ee" strokeWidth="1" opacity="0.4" fill="none">
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="4s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

/** Find/identify pelvic floor muscle — Anatomical pelvis view */
export function FindMuscleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="fm-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="280" fill="url(#fm-bg)" rx="16" />
      
      {/* Pelvis bone structure — front view */}
      <path d="M60 60 C55 50 70 35 120 35 C170 35 185 50 180 60 L175 90 C172 100 165 108 155 105 L140 100 L140 145 L100 145 L100 100 L85 105 C75 108 68 100 65 90Z" 
        fill="#1a0f00" stroke="#f59e0b" strokeWidth="2" opacity="0.8" />
      
      {/* Sacrum */}
      <path d="M105 40 L120 30 L135 40 L130 60 L110 60Z" fill="#1a0f00" stroke="#fbbf24" strokeWidth="1.5" opacity="0.5" />
      
      {/* ★ PELVIC FLOOR MUSCLES — Highlighted with magnifying glass */}
      <ellipse cx="120" cy="130" rx="30" ry="12" fill="#f59e0b" opacity="0.35" stroke="#fbbf24" strokeWidth="2">
        <animate attributeName="opacity" values="0.35;0.65;0.35" dur="2s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Muscle fiber detail lines */}
      <path d="M95 128 L108 125 L120 124 L132 125 L145 128" stroke="#fcd34d" strokeWidth="1" opacity="0.5" />
      <path d="M98 132 L110 130 L120 129 L130 130 L142 132" stroke="#fcd34d" strokeWidth="0.8" opacity="0.4" />
      <path d="M100 136 L112 134 L120 133 L128 134 L140 136" stroke="#fcd34d" strokeWidth="0.8" opacity="0.3" />
      
      {/* Magnifying glass */}
      <circle cx="170" cy="160" r="25" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      <line x1="188" y1="178" x2="208" y2="198" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      
      {/* Inside magnifying glass — zoomed muscle */}
      <ellipse cx="170" cy="158" rx="14" ry="6" fill="#f59e0b" opacity="0.5" />
      <path d="M160 156 L165 154 L170 153 L175 154 L180 156" stroke="#fcd34d" strokeWidth="1" />
      <path d="M162 160 L167 158 L170 157 L173 158 L178 160" stroke="#fcd34d" strokeWidth="0.8" />
      
      {/* Dotted line from muscle to magnifier */}
      <line x1="148" y1="135" x2="155" y2="148" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
      
      {/* Target crosshair */}
      <circle cx="120" cy="130" r="18" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
      
      {/* Legs outline */}
      <path d="M100 145 L90 190 L85 220" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <path d="M140 145 L150 190 L155 220" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      
      <text x="120" y="248" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">XÁC ĐỊNH CƠ SÀN CHẬU</text>
      <text x="120" y="265" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="system-ui" opacity="0.7">Thử dừng dòng nước khi đi tiểu</text>
    </svg>
  );
}

/** Quick squeeze — Rapid contraction with speed indicators */
export function QuickSqueezeIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="qs-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-qs" viewBox="0 0 8 8" refX="4" refY="8" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 8 L4 0 L8 8Z" fill="#ef4444" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#qs-bg)" rx="16" />
      
      {/* Standing man — for quick squeeze variation */}
      <circle cx="120" cy="35" r="16" fill="#2a0a0a" stroke="#ef4444" strokeWidth="2" />
      <path d="M120 51 L120 65" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <path d="M104 65 L100 75 L97 100 L95 130 L93 148 L147 148 L145 130 L143 100 L140 75 L136 65Z" 
        fill="#2a0a0a" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" />
      <path d="M100 75 L78 90 L65 105" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M140 75 L162 90 L175 105" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M97 148 L90 195 L87 225" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <path d="M143 148 L150 195 L153 225" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      
      {/* Pelvic area — rapid pulse */}
      <ellipse cx="120" cy="148" rx="25" ry="8" fill="#ef4444" opacity="0.5" stroke="#f87171" strokeWidth="1.5">
        <animate attributeName="ry" values="8;3;8" dur="0.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="0.6s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Lightning bolts — speed indicators */}
      <path d="M72 120 L65 140 L75 136 L68 155" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M168 120 L175 140 L165 136 L172 155" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      
      {/* Rapid arrows */}
      <line x1="120" y1="165" x2="120" y2="142" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-qs)">
        <animate attributeName="opacity" values="1;0.2;1" dur="0.6s" repeatCount="indefinite" />
      </line>
      
      {/* Speed lines */}
      <line x1="55" y1="148" x2="40" y2="148" stroke="#f87171" strokeWidth="1.5" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0;0.4" dur="0.4s" repeatCount="indefinite" />
      </line>
      <line x1="55" y1="142" x2="35" y2="142" stroke="#f87171" strokeWidth="1" opacity="0.3">
        <animate attributeName="opacity" values="0;0.3;0" dur="0.4s" repeatCount="indefinite" />
      </line>
      <line x1="185" y1="148" x2="200" y2="148" stroke="#f87171" strokeWidth="1.5" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0;0.4" dur="0.4s" repeatCount="indefinite" />
      </line>
      <line x1="185" y1="154" x2="205" y2="154" stroke="#f87171" strokeWidth="1" opacity="0.3">
        <animate attributeName="opacity" values="0;0.3;0" dur="0.4s" repeatCount="indefinite" />
      </line>
      
      <text x="120" y="248" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">SIẾT NHANH</text>
      <text x="120" y="265" textAnchor="middle" fill="#ef4444" fontSize="9" fontFamily="system-ui" opacity="0.7">⚡ Siết-Thả nhanh liên tục</text>
    </svg>
  );
}

/** Endurance hold — Seated with timer and strength meter */
export function EnduranceIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="en-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="280" fill="url(#en-bg)" rx="16" />
      
      {/* Seated man — same as squeeze */}
      <circle cx="120" cy="42" r="18" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="2" />
      <path d="M120 60 L120 72" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 72 L98 80 L95 100 L92 130 L90 150 L95 152 L148 152 L150 150 L148 130 L145 100 L142 80 L140 72Z" 
        fill="#0f2b2a" stroke="#14b8a6" strokeWidth="2" strokeLinejoin="round" />
      <path d="M98 82 L78 95 L65 120 L60 135" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M142 82 L162 95 L175 120 L180 135" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M95 150 L60 155 L50 160" stroke="#14b8a6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M145 150 L180 155 L190 160" stroke="#14b8a6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 160 L48 200 L45 215" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      <path d="M190 160 L192 200 L195 215" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
      
      {/* Pelvic floor — held steady */}
      <ellipse cx="120" cy="155" rx="28" ry="5" fill="#14b8a6" opacity="0.6" stroke="#5eead4" strokeWidth="1.5" />
      
      {/* Stopwatch icon */}
      <circle cx="200" cy="50" r="20" fill="#0f2b2a" stroke="#5eead4" strokeWidth="2" />
      <line x1="200" y1="50" x2="200" y2="36" stroke="#5eead4" strokeWidth="2" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 200 50" to="360 200 50" dur="10s" repeatCount="indefinite" />
      </line>
      <circle cx="200" cy="50" r="2.5" fill="#5eead4" />
      <rect x="197" y="26" width="6" height="6" rx="1.5" fill="#14b8a6" />
      
      {/* Strength meter bar */}
      <rect x="35" y="235" width="170" height="10" rx="5" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="1" />
      <rect x="37" y="237" width="100" height="6" rx="3" fill="#14b8a6" opacity="0.7">
        <animate attributeName="width" values="100;166;100" dur="8s" repeatCount="indefinite" />
      </rect>
      <text x="215" y="243" fill="#5eead4" fontSize="8" fontFamily="system-ui">LỰC</text>
      
      <text x="120" y="260" textAnchor="middle" fill="#5eead4" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">GIỮ BỀN</text>
      <text x="120" y="275" textAnchor="middle" fill="#14b8a6" fontSize="9" fontFamily="system-ui" opacity="0.7">Duy trì lực siết càng lâu càng tốt</text>
    </svg>
  );
}

/** Staircase — Progressive intensity steps */
export function StaircaseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <linearGradient id="st-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <marker id="arrow-st" viewBox="0 0 8 8" refX="4" refY="8" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 8 L4 0 L8 8Z" fill="#5eead4" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="#0a0a0a" rx="16" />
      
      {/* Staircase steps — representing intensity levels */}
      <rect x="25" y="180" width="35" height="25" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.4" />
      <rect x="60" y="155" width="35" height="50" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.55" />
      <rect x="95" y="130" width="35" height="75" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.7" />
      <rect x="130" y="105" width="35" height="100" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.85" />
      <rect x="165" y="80" width="35" height="125" rx="3" fill="url(#st-grad)" stroke="#14b8a6" strokeWidth="1.5" />
      
      {/* Intensity labels */}
      <text x="42" y="175" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">25%</text>
      <text x="77" y="150" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">50%</text>
      <text x="112" y="125" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">75%</text>
      <text x="147" y="100" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">90%</text>
      <text x="182" y="75" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold" fontFamily="system-ui">100%</text>
      
      {/* Man climbing stairs */}
      <circle cx="130" cy="85" r="10" fill="#0f2b2a" stroke="#5eead4" strokeWidth="1.5" />
      <line x1="130" y1="95" x2="130" y2="115" stroke="#5eead4" strokeWidth="2" />
      <line x1="120" y1="102" x2="140" y2="102" stroke="#5eead4" strokeWidth="1.5" />
      <path d="M125 115 L118 130 M135 115 L142 130" stroke="#5eead4" strokeWidth="1.5" />
      
      {/* Upward arrow trajectory */}
      <path d="M35 195 L190 68" stroke="#5eead4" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.4" />
      <line x1="185" y1="75" x2="190" y2="62" stroke="#5eead4" strokeWidth="2" markerEnd="url(#arrow-st)" opacity="0.6" />
      
      {/* Muscle intensity indicator at each level */}
      <ellipse cx="42" cy="195" rx="10" ry="3" fill="#ef4444" opacity="0.2" />
      <ellipse cx="77" cy="195" rx="10" ry="3" fill="#ef4444" opacity="0.35" />
      <ellipse cx="112" cy="195" rx="10" ry="3" fill="#ef4444" opacity="0.5" />
      <ellipse cx="147" cy="195" rx="10" ry="3" fill="#ef4444" opacity="0.7" />
      <ellipse cx="182" cy="195" rx="10" ry="3" fill="#ef4444" opacity="0.9" />
      
      <text x="120" y="230" textAnchor="middle" fill="#5eead4" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">BẬC THANG CƯỜNG ĐỘ</text>
      <text x="120" y="247" textAnchor="middle" fill="#14b8a6" fontSize="9" fontFamily="system-ui" opacity="0.7">Tăng dần lực siết theo từng bậc</text>
    </svg>
  );
}

/** Correct posture guide — Side-by-side correct vs incorrect */
export function PostureIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <rect width="240" height="280" fill="#0a0a0a" rx="16" />
      
      {/* Divider line */}
      <line x1="120" y1="20" x2="120" y2="220" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
      
      {/* ✓ CORRECT — Left side */}
      <g transform="translate(10, 15)">
        <text x="55" y="12" textAnchor="middle" fill="#14b8a6" fontSize="10" fontWeight="bold" fontFamily="system-ui">ĐÚNG ✓</text>
        {/* Head */}
        <circle cx="55" cy="38" r="14" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="2" />
        {/* Spine — STRAIGHT */}
        <line x1="55" y1="52" x2="55" y2="140" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" />
        {/* Alignment line */}
        <line x1="55" y1="25" x2="55" y2="160" stroke="#5eead4" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
        {/* Shoulders — level */}
        <line x1="30" y1="65" x2="80" y2="65" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        {/* Arms */}
        <path d="M35 65 L25 90 L20 110" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M75 65 L85 90 L90 110" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Hips */}
        <line x1="40" y1="140" x2="70" y2="140" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        {/* Legs — seated */}
        <path d="M42 140 L30 170 L28 195" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M68 140 L80 170 L82 195" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        {/* Chair */}
        <path d="M20 140 L90 140 M20 140 L18 200 M90 140 L92 200" stroke="#14b8a6" strokeWidth="1" opacity="0.15" />
        {/* Pelvic floor — green highlight */}
        <ellipse cx="55" cy="145" rx="16" ry="5" fill="#14b8a6" opacity="0.3" stroke="#5eead4" strokeWidth="1" />
        {/* Check circle */}
        <circle cx="55" cy="210" r="10" fill="#14b8a6" opacity="0.15" stroke="#14b8a6" strokeWidth="1.5" />
        <path d="M49 210 L53 214 L62 205" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* ✗ WRONG — Right side */}
      <g transform="translate(125, 15)">
        <text x="55" y="12" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold" fontFamily="system-ui">SAI ✗</text>
        {/* Head — forward */}
        <circle cx="68" cy="42" r="14" fill="#2a0a0a" stroke="#ef4444" strokeWidth="2" />
        {/* Spine — CURVED (bad posture) */}
        <path d="M62 54 C60 70 50 90 48 110 C46 125 50 135 55 145" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Shoulders — uneven/hunched */}
        <line x1="32" y1="70" x2="78" y2="62" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
        {/* Arms */}
        <path d="M35 70 L28 95 L25 115" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M75 64 L82 88 L85 108" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Hips */}
        <line x1="40" y1="145" x2="70" y2="145" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
        {/* Legs */}
        <path d="M42 145 L30 175 L28 200" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M68 145 L80 175 L82 200" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
        {/* Red X on spine curve */}
        <circle cx="50" cy="95" r="8" fill="#ef4444" opacity="0.15" />
        <path d="M46 91 L54 99 M54 91 L46 99" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
        {/* X circle */}
        <circle cx="55" cy="210" r="10" fill="#ef4444" opacity="0.15" stroke="#ef4444" strokeWidth="1.5" />
        <path d="M50 205 L60 215 M60 205 L50 215" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
      </g>
      
      <text x="120" y="248" textAnchor="middle" fill="#5eead4" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">TƯ THẾ KHI TẬP</text>
      <text x="120" y="265" textAnchor="middle" fill="#14b8a6" fontSize="9" fontFamily="system-ui" opacity="0.7">Lưng thẳng, vai thả lỏng, thở đều</text>
    </svg>
  );
}

/** Training positions — Sitting, Standing, Lying, Bridge */
export function PositionsIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <rect width="240" height="280" fill="#0a0a0a" rx="16" />
      
      {/* Position 1: SITTING — top left */}
      <g transform="translate(15, 15)">
        <circle cx="50" cy="15" r="10" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="1.5" />
        <line x1="50" y1="25" x2="50" y2="60" stroke="#14b8a6" strokeWidth="2" />
        <line x1="35" y1="35" x2="65" y2="35" stroke="#14b8a6" strokeWidth="1.5" />
        <path d="M43 60 L30 85 L28 90" stroke="#14b8a6" strokeWidth="2" />
        <path d="M57 60 L70 85 L72 90" stroke="#14b8a6" strokeWidth="2" />
        <rect x="25" y="58" width="50" height="3" rx="1" fill="#14b8a6" opacity="0.2" />
        <ellipse cx="50" cy="62" rx="10" ry="3" fill="#ef4444" opacity="0.4" />
        <text x="50" y="108" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">Ngồi</text>
      </g>
      
      {/* Position 2: STANDING — top right */}
      <g transform="translate(130, 15)">
        <circle cx="50" cy="12" r="10" fill="#062c3a" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="50" y1="22" x2="50" y2="60" stroke="#22d3ee" strokeWidth="2" />
        <line x1="35" y1="32" x2="65" y2="32" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="45" y1="60" x2="38" y2="92" stroke="#22d3ee" strokeWidth="2" />
        <line x1="55" y1="60" x2="62" y2="92" stroke="#22d3ee" strokeWidth="2" />
        <ellipse cx="50" cy="62" rx="10" ry="3" fill="#ef4444" opacity="0.4" />
        <text x="50" y="108" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="bold" fontFamily="system-ui">Đứng</text>
      </g>
      
      {/* Position 3: LYING — bottom left */}
      <g transform="translate(10, 140)">
        <circle cx="20" cy="30" r="10" fill="#1e1040" stroke="#a78bfa" strokeWidth="1.5" />
        <line x1="30" y1="30" x2="80" y2="30" stroke="#a78bfa" strokeWidth="2" />
        <line x1="42" y1="20" x2="42" y2="40" stroke="#a78bfa" strokeWidth="1.5" />
        <path d="M75 30 L90 20 M75 30 L90 40" stroke="#a78bfa" strokeWidth="1.5" />
        <line x1="0" y1="42" x2="100" y2="42" stroke="#a78bfa" strokeWidth="1" opacity="0.2" />
        <ellipse cx="60" cy="32" rx="8" ry="3" fill="#ef4444" opacity="0.4" />
        <text x="50" y="62" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="bold" fontFamily="system-ui">Nằm ngửa</text>
      </g>
      
      {/* Position 4: BRIDGE — bottom right */}
      <g transform="translate(125, 140)">
        <path d="M15 50 L25 20 L70 20 L80 50" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <circle cx="25" cy="14" r="8" fill="#1a0f00" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="15" y1="50" x2="15" y2="55" stroke="#f59e0b" strokeWidth="2" />
        <line x1="80" y1="50" x2="80" y2="55" stroke="#f59e0b" strokeWidth="2" />
        <line x1="5" y1="55" x2="90" y2="55" stroke="#f59e0b" strokeWidth="1" opacity="0.2" />
        <ellipse cx="48" cy="25" rx="10" ry="4" fill="#ef4444" opacity="0.5" />
        {/* Upward arrow on bridge */}
        <line x1="48" y1="35" x2="48" y2="18" stroke="#ef4444" strokeWidth="1.5" opacity="0.6" />
        <polygon points="44,20 48,12 52,20" fill="#ef4444" opacity="0.6" />
        <text x="48" y="72" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="bold" fontFamily="system-ui">Cầu mông</text>
      </g>
      
      <text x="120" y="248" textAnchor="middle" fill="#5eead4" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">CÁC TƯ THẾ TẬP</text>
      <text x="120" y="265" textAnchor="middle" fill="#14b8a6" fontSize="9" fontFamily="system-ui" opacity="0.7">Chọn tư thế phù hợp nhất với bạn</text>
    </svg>
  );
}

/** Meditation — Cross-legged figure with aura */
export function MeditationIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="med-bg" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="280" fill="url(#med-bg)" rx="16" />
      
      {/* Cross-legged meditation figure */}
      <circle cx="120" cy="55" r="18" fill="#1e1040" stroke="#a78bfa" strokeWidth="2" />
      {/* Closed eyes */}
      <path d="M112 53 C114 55 116 55 118 53" stroke="#c4b5fd" strokeWidth="1.2" fill="none" />
      <path d="M122 53 C124 55 126 55 128 53" stroke="#c4b5fd" strokeWidth="1.2" fill="none" />
      
      {/* Body */}
      <line x1="120" y1="73" x2="120" y2="130" stroke="#a78bfa" strokeWidth="2.5" />
      {/* Arms — hands on knees */}
      <path d="M105 90 L80 105 L72 120" stroke="#a78bfa" strokeWidth="2" fill="none" />
      <path d="M135 90 L160 105 L168 120" stroke="#a78bfa" strokeWidth="2" fill="none" />
      {/* Cross-legged */}
      <path d="M100 130 C90 135 75 140 70 150 C65 158 80 160 95 155 C105 152 115 155 120 155 C125 155 135 152 145 155 C160 160 175 158 170 150 C165 140 150 135 140 130" 
        stroke="#a78bfa" strokeWidth="2" fill="none" />
      
      {/* Aura rings */}
      <ellipse cx="120" cy="110" rx="50" ry="65" fill="none" stroke="#8b5cf6" strokeWidth="0.8" opacity="0.2">
        <animate attributeName="rx" values="50;55;50" dur="5s" repeatCount="indefinite" />
        <animate attributeName="ry" values="65;70;65" dur="5s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="120" cy="110" rx="65" ry="80" fill="none" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.1">
        <animate attributeName="rx" values="65;72;65" dur="5s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Breath particles floating up */}
      <circle cx="110" cy="42" r="2.5" fill="#c4b5fd" opacity="0.4">
        <animate attributeName="cy" values="42;20;42" dur="5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="130" cy="45" r="2" fill="#c4b5fd" opacity="0.3">
        <animate attributeName="cy" values="45;23;45" dur="5s" repeatCount="indefinite" begin="1.5s" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="5s" repeatCount="indefinite" begin="1.5s" />
      </circle>
      <circle cx="120" cy="38" r="1.5" fill="#c4b5fd" opacity="0.35">
        <animate attributeName="cy" values="38;15;38" dur="5s" repeatCount="indefinite" begin="3s" />
        <animate attributeName="opacity" values="0.35;0;0.35" dur="5s" repeatCount="indefinite" begin="3s" />
      </circle>
      
      {/* Chakra dots */}
      <circle cx="120" cy="80" r="3" fill="#8b5cf6" opacity="0.4" />
      <circle cx="120" cy="100" r="3" fill="#a78bfa" opacity="0.3" />
      <circle cx="120" cy="120" r="3" fill="#c4b5fd" opacity="0.2" />
      
      <text x="120" y="210" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">THIỀN ĐỊNH</text>
      <text x="120" y="227" textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="system-ui" opacity="0.7">Tĩnh tâm — Tập trung — Thư giãn</text>
    </svg>
  );
}

/** Inhale state — Chest expanding with downward air arrow */
export function InhaleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="in-bg" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-in-d" viewBox="0 0 8 8" refX="4" refY="0" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L4 8 L8 0Z" fill="#22d3ee" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#in-bg)" rx="16" />
      
      {/* Seated figure — chest expanding */}
      <circle cx="120" cy="42" r="18" fill="#062c3a" stroke="#22d3ee" strokeWidth="2" />
      <path d="M120 60 L120 72" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
      
      {/* Torso — wider (expanding) */}
      <path d="M96 72 L93 82 L88 102 L86 130 L84 152 L92 154 L148 154 L156 152 L154 130 L152 102 L147 82 L144 72Z" 
        fill="#062c3a" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round">
        <animate attributeName="d" values="M96 72 L93 82 L88 102 L86 130 L84 152 L92 154 L148 154 L156 152 L154 130 L152 102 L147 82 L144 72Z;M93 72 L89 82 L83 102 L80 130 L78 152 L88 154 L152 154 L162 152 L160 130 L157 102 L151 82 L147 72Z;M96 72 L93 82 L88 102 L86 130 L84 152 L92 154 L148 154 L156 152 L154 130 L152 102 L147 82 L144 72Z" dur="4s" repeatCount="indefinite" />
      </path>
      
      {/* Expansion arrows on chest */}
      <line x1="85" y1="100" x2="72" y2="100" stroke="#22d3ee" strokeWidth="1.5" opacity="0.5">
        <animate attributeName="x2" values="72;65;72" dur="4s" repeatCount="indefinite" />
      </line>
      <line x1="155" y1="100" x2="168" y2="100" stroke="#22d3ee" strokeWidth="1.5" opacity="0.5">
        <animate attributeName="x2" values="168;175;168" dur="4s" repeatCount="indefinite" />
      </line>
      
      {/* Big downward arrow — air coming in */}
      <line x1="120" y1="10" x2="120" y2="32" stroke="#67e8f9" strokeWidth="3" markerEnd="url(#arrow-in-d)">
        <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
      </line>
      
      {/* Arms and legs */}
      <path d="M96 82 L76 97 L63 122 L58 137" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M144 82 L164 97 L177 122 L182 137" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M92 152 L58 157 L48 162" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M148 152 L182 157 L192 162" stroke="#22d3ee" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M48 162 L46 200 L43 215" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
      <path d="M192 162 L194 200 L197 215" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
      
      <text x="120" y="240" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">HÍT VÀO SÂU</text>
      <text x="120" y="257" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="system-ui" opacity="0.7">Phình bụng — Phổi mở rộng</text>
    </svg>
  );
}

/** Exhale state — Chest contracting with upward air arrow */
export function ExhaleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="ex-bg" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-ex-u" viewBox="0 0 8 8" refX="4" refY="8" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 8 L4 0 L8 8Z" fill="#c4b5fd" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#ex-bg)" rx="16" />
      
      {/* Seated figure — chest contracting */}
      <circle cx="120" cy="42" r="18" fill="#1e1040" stroke="#a78bfa" strokeWidth="2" />
      <path d="M120 60 L120 72" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      
      {/* Torso — narrower (contracting) */}
      <path d="M102 72 L100 82 L98 102 L96 130 L94 152 L98 154 L142 154 L146 152 L144 130 L142 102 L140 82 L138 72Z" 
        fill="#1e1040" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" />
      
      {/* Contraction arrows on chest */}
      <line x1="80" y1="100" x2="92" y2="100" stroke="#a78bfa" strokeWidth="1.5" opacity="0.5" />
      <line x1="160" y1="100" x2="148" y2="100" stroke="#a78bfa" strokeWidth="1.5" opacity="0.5" />
      
      {/* Big upward arrow — air going out */}
      <line x1="120" y1="35" x2="120" y2="12" stroke="#c4b5fd" strokeWidth="3" markerEnd="url(#arrow-ex-u)">
        <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
      </line>
      
      {/* Exhale particles */}
      <circle cx="112" cy="8" r="3" fill="#c4b5fd" opacity="0.3">
        <animate attributeName="cy" values="8;-10;8" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="128" cy="5" r="2" fill="#c4b5fd" opacity="0.25">
        <animate attributeName="cy" values="5;-12;5" dur="3s" repeatCount="indefinite" begin="0.8s" />
        <animate attributeName="opacity" values="0.25;0;0.25" dur="3s" repeatCount="indefinite" begin="0.8s" />
      </circle>
      
      {/* Arms and legs */}
      <path d="M102 82 L82 97 L69 122 L64 137" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M138 82 L158 97 L171 122 L176 137" stroke="#a78bfa" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M98 152 L64 157 L54 162" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M142 152 L176 157 L186 162" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M54 162 L52 200 L49 215" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      <path d="M186 162 L188 200 L191 215" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
      
      <text x="120" y="240" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">THỞ RA TỪ TỪ</text>
      <text x="120" y="257" textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="system-ui" opacity="0.7">Xẹp bụng — Đẩy hết khí ra</text>
    </svg>
  );
}

/** Active exercise (bodyweight) — Squat/Bridge position */
export function ActiveExerciseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="ac-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
        <marker id="arrow-ac" viewBox="0 0 8 8" refX="4" refY="0" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L4 8 L8 0Z" fill="#f59e0b" />
        </marker>
      </defs>
      <rect width="240" height="280" fill="url(#ac-bg)" rx="16" />
      
      {/* Bridge pose figure */}
      <circle cx="55" cy="95" r="14" fill="#1a0f00" stroke="#f59e0b" strokeWidth="2" />
      {/* Body — bridge arch */}
      <path d="M65 100 L90 85 L140 75 L170 85 L185 110" stroke="#f59e0b" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Arms — supporting */}
      <path d="M70 100 L60 125 L55 140" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      {/* Legs — bent supporting */}
      <path d="M170 85 L180 110 L185 140 L182 145" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M185 110 L195 130 L200 145" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      {/* Ground line */}
      <line x1="30" y1="148" x2="210" y2="148" stroke="#f59e0b" strokeWidth="1" opacity="0.2" />
      
      {/* ★ Pelvic area highlighted */}
      <ellipse cx="130" cy="80" rx="20" ry="8" fill="#ef4444" opacity="0.4" stroke="#f87171" strokeWidth="1.5">
        <animate attributeName="opacity" values="0.4;0.7;0.4" dur="2s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Upward arrow from pelvis */}
      <line x1="130" y1="90" x2="130" y2="60" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-ac)" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="2s" repeatCount="indefinite" />
      </line>
      
      {/* Glute muscles highlighted */}
      <path d="M115 82 C120 90 140 90 145 82" stroke="#f87171" strokeWidth="1.5" fill="#ef4444" opacity="0.2" />
      
      {/* Motion lines */}
      <line x1="130" y1="55" x2="130" y2="45" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
      <line x1="122" y1="58" x2="118" y2="48" stroke="#fbbf24" strokeWidth="1" opacity="0.3" />
      <line x1="138" y1="58" x2="142" y2="48" stroke="#fbbf24" strokeWidth="1" opacity="0.3" />
      
      {/* Second figure — Deep squat */}
      <g transform="translate(20, 155)">
        <circle cx="100" cy="15" r="12" fill="#1a0f00" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="100" y1="27" x2="100" y2="55" stroke="#f59e0b" strokeWidth="2.5" />
        <line x1="82" y1="38" x2="118" y2="38" stroke="#f59e0b" strokeWidth="2" />
        <path d="M93 55 L78 80 L75 88" stroke="#f59e0b" strokeWidth="2.5" />
        <path d="M107 55 L122 80 L125 88" stroke="#f59e0b" strokeWidth="2.5" />
        <ellipse cx="100" cy="58" rx="12" ry="4" fill="#ef4444" opacity="0.3" />
        <line x1="100" y1="68" x2="100" y2="52" stroke="#ef4444" strokeWidth="1.5" opacity="0.5" />
        <text x="100" y="105" textAnchor="middle" fill="#fcd34d" fontSize="8" fontFamily="system-ui">Deep Squat</text>
      </g>
      
      <text x="120" y="270" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">BÀI TẬP THỂ LỰC</text>
    </svg>
  );
}

/** Pause/rest state */
export function PauseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 240 280" width={size} height={size * 280 / 240} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="pa-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#6b7280" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="280" fill="url(#pa-bg)" rx="16" />
      
      {/* Relaxed seated figure */}
      <circle cx="120" cy="55" r="16" fill="#111827" stroke="#6b7280" strokeWidth="2" />
      <path d="M120 71 L120 83" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 83 L104 92 L102 110 L100 135 L98 150 L142 150 L140 135 L138 110 L136 92 L134 83Z" 
        fill="#111827" stroke="#6b7280" strokeWidth="2" strokeLinejoin="round" />
      {/* Arms drooping */}
      <path d="M106 92 L88 108 L78 130 L75 148" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M134 92 L152 108 L162 130 L165 148" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M100 150 L70 155 L60 160" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <path d="M140 150 L170 155 L180 160" stroke="#6b7280" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 160 L58 195 L55 210" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M180 160 L182 195 L185 210" stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Zzz sleep/rest indicator */}
      <text x="155" y="45" fill="#9ca3af" fontSize="14" fontWeight="bold" fontFamily="system-ui" opacity="0.5">Z</text>
      <text x="165" y="35" fill="#9ca3af" fontSize="11" fontWeight="bold" fontFamily="system-ui" opacity="0.35">z</text>
      <text x="172" y="28" fill="#9ca3af" fontSize="8" fontWeight="bold" fontFamily="system-ui" opacity="0.2">z</text>
      
      {/* Soft pulse */}
      <circle cx="120" cy="120" r="50" fill="none" stroke="#6b7280" strokeWidth="0.8" opacity="0.15">
        <animate attributeName="r" values="50;58;50" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.15;0.05;0.15" dur="4s" repeatCount="indefinite" />
      </circle>
      
      <text x="120" y="240" textAnchor="middle" fill="#9ca3af" fontSize="12" fontWeight="bold" fontFamily="'Outfit', system-ui" letterSpacing="0.1em">NGHỈ NGƠI</text>
      <text x="120" y="257" textAnchor="middle" fill="#6b7280" fontSize="9" fontFamily="system-ui" opacity="0.7">Hít thở sâu — Phục hồi</text>
    </svg>
  );
}

// ============================================================
// HERO & PILLAR ILLUSTRATIONS
// ============================================================

export function HeroIllustration({ className, style }: Omit<IllustrationProps, "size">) {
  return (
    <svg viewBox="0 0 400 300" className={className} style={{ width: "100%", height: "100%", ...style }} fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="hero-center" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#0d9488" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#042f2e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#0a0a0a" />
      <rect width="400" height="300" fill="url(#hero-center)" />
      
      {/* Abstract body silhouette */}
      <path d="M200 40 C175 40 160 65 160 90 L158 130 C155 140 145 150 135 155 L115 165 C105 170 100 180 105 190 L120 210 C125 215 135 218 140 215 L155 205 L160 230 L145 270 C142 278 148 285 155 282 L170 275 L200 250 L230 275 L245 282 C252 285 258 278 255 270 L240 230 L245 205 L260 215 C265 218 275 215 280 210 L295 190 C300 180 295 170 285 165 L265 155 C255 150 245 140 242 130 L240 90 C240 65 225 40 200 40Z" 
        fill="#042f2e" stroke="#14b8a6" strokeWidth="1" opacity="0.3" />
      
      {/* Energy lines */}
      <circle cx="200" cy="160" r="30" fill="none" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="r" values="30;50;30" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="160" r="15" fill="#14b8a6" opacity="0.1">
        <animate attributeName="r" values="15;20;15" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function PillarBodyIcon({ className, style }: Omit<IllustrationProps, "size">) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} className={className} style={style} fill="none">
      <circle cx="24" cy="10" r="6" fill="#0f2b2a" stroke="#14b8a6" strokeWidth="1.5" />
      <line x1="24" y1="16" x2="24" y2="32" stroke="#14b8a6" strokeWidth="2" />
      <line x1="14" y1="22" x2="34" y2="22" stroke="#14b8a6" strokeWidth="1.5" />
      <path d="M20 32 L16 44" stroke="#14b8a6" strokeWidth="2" />
      <path d="M28 32 L32 44" stroke="#14b8a6" strokeWidth="2" />
      <ellipse cx="24" cy="34" rx="6" ry="2" fill="#ef4444" opacity="0.4" />
    </svg>
  );
}

export function PillarMindIcon({ className, style }: Omit<IllustrationProps, "size">) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} className={className} style={style} fill="none">
      <circle cx="24" cy="20" r="14" fill="#1e1040" stroke="#a78bfa" strokeWidth="1.5" />
      <path d="M16 18 C18 10 30 10 32 18" stroke="#c4b5fd" strokeWidth="1" fill="none" />
      <path d="M18 22 C20 16 28 16 30 22" stroke="#c4b5fd" strokeWidth="1" fill="none" />
      <circle cx="24" cy="20" r="3" fill="#8b5cf6" opacity="0.5">
        <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite" />
      </circle>
      <path d="M24 34 L24 44" stroke="#a78bfa" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
    </svg>
  );
}

export function PillarKnowledgeIcon({ className, style }: Omit<IllustrationProps, "size">) {
  return (
    <svg viewBox="0 0 48 48" width={48} height={48} className={className} style={style} fill="none">
      <rect x="10" y="8" width="28" height="32" rx="3" fill="#062c3a" stroke="#22d3ee" strokeWidth="1.5" />
      <line x1="16" y1="16" x2="32" y2="16" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />
      <line x1="16" y1="22" x2="28" y2="22" stroke="#22d3ee" strokeWidth="1" opacity="0.4" />
      <line x1="16" y1="28" x2="30" y2="28" stroke="#22d3ee" strokeWidth="1" opacity="0.3" />
      <circle cx="24" cy="12" r="2" fill="#22d3ee" opacity="0.6" />
    </svg>
  );
}

// ============================================================
// UTILITY: Map step type to illustration component
// ============================================================

export function getExerciseIllustration(
  stepType: string,
  size: number = 200
): React.ReactNode {
  const props = { size };
  switch (stepType) {
    case "squeeze":
      return <SqueezeIllustration {...props} />;
    case "hold":
      return <HoldIllustration {...props} />;
    case "relax":
    case "rest":
      return <RelaxIllustration {...props} />;
    case "breathe":
    case "breathing":
      return <BreathingIllustration {...props} />;
    case "inhale":
      return <InhaleIllustration {...props} />;
    case "exhale":
      return <ExhaleIllustration {...props} />;
    case "active":
      return <ActiveExerciseIllustration {...props} />;
    case "pause":
      return <PauseIllustration {...props} />;
    case "find_muscle":
      return <FindMuscleIllustration {...props} />;
    case "quick_squeeze":
      return <QuickSqueezeIllustration {...props} />;
    case "endurance":
      return <EnduranceIllustration {...props} />;
    case "staircase":
      return <StaircaseIllustration {...props} />;
    case "posture":
      return <PostureIllustration {...props} />;
    case "positions":
      return <PositionsIllustration {...props} />;
    case "meditation":
      return <MeditationIllustration {...props} />;
    default:
      return <SqueezeIllustration {...props} />;
  }
}

/** Map program ID to a representative illustration */
export function getProgramIllustration(
  programId: string,
  size: number = 60
): React.ReactNode {
  if (programId.includes("meditation") || programId.includes("breath") || programId.includes("calm") || programId.includes("focus") || programId.includes("sleep")) {
    return <MeditationIllustration size={size} />;
  }
  if (programId.includes("squat") || programId.includes("bridge") || programId.includes("plank") || programId.includes("bodyweight")) {
    return <ActiveExerciseIllustration size={size} />;
  }
  const kegelMap: Record<string, React.ReactNode> = {
    surface: <FindMuscleIllustration size={size} />,
    shallow: <EnduranceIllustration size={size} />,
    twilight: <HoldIllustration size={size} />,
    midnight: <StaircaseIllustration size={size} />,
    abyssal: <QuickSqueezeIllustration size={size} />,
    hadal: <PostureIllustration size={size} />,
    "calm-breath": <MeditationIllustration size={size} />,
    "box-breathing": <BreathingIllustration size={size} />,
    "power-breath": <InhaleIllustration size={size} />,
    "pelvic-bridge": <ActiveExerciseIllustration size={size} />,
    "deep-squat": <PositionsIllustration size={size} />,
    "plank-kegel": <StaircaseIllustration size={size} />,
  };
  return kegelMap[programId] || <SqueezeIllustration size={size} />;
}
