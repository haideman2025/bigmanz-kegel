/**
 * INLINE SVG ILLUSTRATIONS
 * All exercise and knowledge illustrations are embedded directly in the app.
 * No external CDN dependencies — guaranteed to always display correctly.
 * 
 * Design: Deep Current ocean theme with teal/cyan glow aesthetic
 */

import { type CSSProperties } from "react";

interface IllustrationProps {
  className?: string;
  style?: CSSProperties;
  size?: number;
}

// ============================================================
// EXERCISE STATE ILLUSTRATIONS (used during training)
// ============================================================

/** Squeeze/Contract state — pelvic floor muscle contraction */
export function SqueezeIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      {/* Background glow */}
      <defs>
        <radialGradient id="sq-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#042f2e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sq-muscle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#sq-glow)" />
      
      {/* Body silhouette - seated position */}
      <path d="M100 30 C85 30 75 45 75 60 L75 85 C75 90 70 95 65 100 L55 110 C50 115 50 125 55 130 L70 140 C75 145 80 145 85 140 L90 135 L90 160 L80 180 C78 185 82 190 87 188 L95 185 L100 170 L105 185 L113 188 C118 190 122 185 120 180 L110 160 L110 135 L115 140 C120 145 125 145 130 140 L145 130 C150 125 150 115 145 110 L135 100 C130 95 125 90 125 85 L125 60 C125 45 115 30 100 30Z" 
        fill="#134e4a" stroke="#14b8a6" strokeWidth="1.5" />
      
      {/* Pelvic floor area - contracted/tight */}
      <ellipse cx="100" cy="135" rx="15" ry="6" fill="url(#sq-muscle)" opacity="0.9">
        <animate attributeName="ry" values="6;4;6" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;1;0.9" dur="1.5s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Contraction arrows pointing inward */}
      <path d="M70 135 L85 135" stroke="#14b8a6" strokeWidth="2" markerEnd="url(#arrow-sq)" />
      <path d="M130 135 L115 135" stroke="#14b8a6" strokeWidth="2" markerEnd="url(#arrow-sq)" />
      <path d="M100 150 L100 142" stroke="#14b8a6" strokeWidth="2" markerEnd="url(#arrow-sq)" />
      <path d="M100 120 L100 128" stroke="#14b8a6" strokeWidth="2" markerEnd="url(#arrow-sq)" />
      <defs>
        <marker id="arrow-sq" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0 L6 3 L0 6Z" fill="#14b8a6" />
        </marker>
      </defs>
      
      {/* Glow pulse effect */}
      <circle cx="100" cy="135" r="20" fill="none" stroke="#14b8a6" strokeWidth="1" opacity="0.4">
        <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
      </circle>
      
      {/* Label */}
      <text x="100" y="18" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="bold" fontFamily="system-ui">SIẾT</text>
    </svg>
  );
}

/** Hold state — maintaining contraction */
export function HoldIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="hd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hd-muscle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#hd-glow)" />
      
      {/* Body silhouette */}
      <path d="M100 30 C85 30 75 45 75 60 L75 85 C75 90 70 95 65 100 L55 110 C50 115 50 125 55 130 L70 140 C75 145 80 145 85 140 L90 135 L90 160 L80 180 C78 185 82 190 87 188 L95 185 L100 170 L105 185 L113 188 C118 190 122 185 120 180 L110 160 L110 135 L115 140 C120 145 125 145 130 140 L145 130 C150 125 150 115 145 110 L135 100 C130 95 125 90 125 85 L125 60 C125 45 115 30 100 30Z" 
        fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
      
      {/* Pelvic floor - held tight with steady glow */}
      <ellipse cx="100" cy="135" rx="14" ry="4" fill="url(#hd-muscle)" opacity="1" />
      
      {/* Lock/hold indicator - concentric rings */}
      <circle cx="100" cy="135" r="12" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.6" />
      <circle cx="100" cy="135" r="18" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.3" />
      <circle cx="100" cy="135" r="24" fill="none" stroke="#38bdf8" strokeWidth="0.5" opacity="0.15" />
      
      {/* Timer/lock icon */}
      <circle cx="100" cy="75" r="12" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M100 68 L100 75 L105 78" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Steady pulse */}
      <circle cx="100" cy="135" r="25" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.2">
        <animate attributeName="opacity" values="0.2;0.5;0.2" dur="2s" repeatCount="indefinite" />
      </circle>
      
      <text x="100" y="18" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="system-ui">GIỮ</text>
    </svg>
  );
}

/** Relax state — releasing the contraction */
export function RelaxIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="rx-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2e1065" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#rx-glow)" />
      
      {/* Body silhouette - relaxed posture */}
      <path d="M100 30 C85 30 75 45 75 60 L75 85 C75 92 68 98 62 104 L52 114 C48 118 48 128 53 132 L68 142 C73 147 78 147 83 142 L88 137 L88 162 L78 182 C76 187 80 192 85 190 L93 187 L100 172 L107 187 L115 190 C120 192 124 187 122 182 L112 162 L112 137 L117 142 C122 147 127 147 132 142 L147 132 C152 128 152 118 148 114 L138 104 C132 98 125 92 125 85 L125 60 C125 45 115 30 100 30Z" 
        fill="#2e1065" stroke="#a78bfa" strokeWidth="1.5" opacity="0.8" />
      
      {/* Pelvic floor - relaxed/expanded */}
      <ellipse cx="100" cy="137" rx="18" ry="8" fill="#7c3aed" opacity="0.5">
        <animate attributeName="ry" values="8;10;8" dur="3s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Expansion arrows pointing outward */}
      <path d="M85 137 L72 137" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-rx)" />
      <path d="M115 137 L128 137" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-rx)" />
      <path d="M100 128 L100 118" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-rx)" />
      <path d="M100 146 L100 156" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow-rx)" />
      <defs>
        <marker id="arrow-rx" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0 L6 3 L0 6Z" fill="#a78bfa" />
        </marker>
      </defs>
      
      {/* Soft wave effect */}
      <ellipse cx="100" cy="137" rx="30" ry="12" fill="none" stroke="#a78bfa" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="rx" values="30;40;30" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
      </ellipse>
      
      <text x="100" y="18" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="bold" fontFamily="system-ui">THẢ</text>
    </svg>
  );
}

/** Breathing coordination illustration */
export function BreathingIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="br-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#083344" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#br-glow)" />
      
      {/* Lungs outline */}
      <path d="M85 55 C75 55 60 70 60 90 C60 110 70 120 85 120 L90 120 L90 55Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="M115 55 C125 55 140 70 140 90 C140 110 130 120 115 120 L110 120 L110 55Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5" />
      
      {/* Trachea */}
      <rect x="95" y="35" width="10" height="25" rx="3" fill="#083344" stroke="#22d3ee" strokeWidth="1.5" />
      
      {/* Diaphragm */}
      <path d="M55 125 Q100 140 145 125" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 2">
        <animate attributeName="d" values="M55 125 Q100 140 145 125;M55 125 Q100 130 145 125;M55 125 Q100 140 145 125" dur="4s" repeatCount="indefinite" />
      </path>
      
      {/* Pelvic floor below */}
      <ellipse cx="100" cy="160" rx="25" ry="6" fill="#0e7490" opacity="0.6">
        <animate attributeName="ry" values="6;4;6" dur="4s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Connection line diaphragm to pelvic */}
      <line x1="100" y1="135" x2="100" y2="154" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
      
      {/* Breath flow arrows */}
      <path d="M100 30 L100 38" stroke="#67e8f9" strokeWidth="2" markerEnd="url(#arrow-br)">
        <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
      </path>
      <defs>
        <marker id="arrow-br" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0 L6 3 L0 6Z" fill="#67e8f9" />
        </marker>
      </defs>
      
      {/* Lung expansion animation */}
      <ellipse cx="75" cy="87" rx="15" ry="25" fill="none" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="rx" values="15;20;15" dur="4s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="125" cy="87" rx="15" ry="25" fill="none" stroke="#22d3ee" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="rx" values="15;20;15" dur="4s" repeatCount="indefinite" />
      </ellipse>
      
      <text x="100" y="190" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="bold" fontFamily="system-ui">HÍT VÀO — THỞ RA</text>
    </svg>
  );
}

/** Find/identify pelvic floor muscle */
export function FindMuscleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="fm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#fm-glow)" />
      
      {/* Pelvis bone outline */}
      <path d="M50 80 C50 60 70 50 100 50 C130 50 150 60 150 80 L145 110 C140 120 130 125 120 120 L110 115 L110 140 L90 140 L90 115 L80 120 C70 125 60 120 55 110Z" 
        fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" opacity="0.7" />
      
      {/* Pelvic floor muscles highlighted */}
      <ellipse cx="100" cy="130" rx="22" ry="8" fill="#f59e0b" opacity="0.4" stroke="#fbbf24" strokeWidth="1.5">
        <animate attributeName="opacity" values="0.4;0.7;0.4" dur="2s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Magnifying glass */}
      <circle cx="130" cy="150" r="18" fill="none" stroke="#fbbf24" strokeWidth="2" />
      <line x1="143" y1="163" x2="158" y2="178" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      
      {/* Target crosshair on muscle */}
      <circle cx="100" cy="130" r="10" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="100" y1="118" x2="100" y2="122" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="100" y1="138" x2="100" y2="142" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="88" y1="130" x2="92" y2="130" stroke="#fbbf24" strokeWidth="1.5" />
      <line x1="108" y1="130" x2="112" y2="130" stroke="#fbbf24" strokeWidth="1.5" />
      
      <text x="100" y="18" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold" fontFamily="system-ui">XÁC ĐỊNH CƠ SÀN CHẬU</text>
    </svg>
  );
}

/** Quick squeeze / rapid contraction */
export function QuickSqueezeIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="qs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#qs-glow)" />
      
      {/* Lightning bolts for speed */}
      <path d="M80 40 L70 70 L82 65 L72 95" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M120 40 L130 70 L118 65 L128 95" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      
      {/* Central muscle with rapid pulse */}
      <ellipse cx="100" cy="120" rx="30" ry="15" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
      <ellipse cx="100" cy="120" rx="18" ry="8" fill="#ef4444" opacity="0.5">
        <animate attributeName="ry" values="8;4;8" dur="0.5s" repeatCount="indefinite" />
        <animate attributeName="rx" values="18;12;18" dur="0.5s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Speed lines */}
      <line x1="60" y1="120" x2="40" y2="120" stroke="#f87171" strokeWidth="1" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0;0.5" dur="0.5s" repeatCount="indefinite" />
      </line>
      <line x1="140" y1="120" x2="160" y2="120" stroke="#f87171" strokeWidth="1" opacity="0.5">
        <animate attributeName="opacity" values="0;0.5;0" dur="0.5s" repeatCount="indefinite" />
      </line>
      
      {/* Rapid pulse rings */}
      <circle cx="100" cy="120" r="25" fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="25;40;25" dur="0.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0;0.3" dur="0.8s" repeatCount="indefinite" />
      </circle>
      
      <text x="100" y="170" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold" fontFamily="system-ui">SIẾT NHANH</text>
    </svg>
  );
}

/** Endurance hold */
export function EnduranceIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="en-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#042f2e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#en-glow)" />
      
      {/* Stopwatch */}
      <circle cx="100" cy="85" r="35" fill="#042f2e" stroke="#14b8a6" strokeWidth="2" />
      <circle cx="100" cy="85" r="30" fill="none" stroke="#14b8a6" strokeWidth="1" opacity="0.3" />
      <line x1="100" y1="85" x2="100" y2="62" stroke="#5eead4" strokeWidth="2" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 100 85" to="360 100 85" dur="10s" repeatCount="indefinite" />
      </line>
      <circle cx="100" cy="85" r="3" fill="#5eead4" />
      <rect x="97" y="45" width="6" height="8" rx="2" fill="#14b8a6" />
      
      {/* Muscle bar - strength meter */}
      <rect x="60" y="140" width="80" height="12" rx="6" fill="#042f2e" stroke="#14b8a6" strokeWidth="1" />
      <rect x="62" y="142" width="50" height="8" rx="4" fill="#14b8a6" opacity="0.7">
        <animate attributeName="width" values="50;76;50" dur="5s" repeatCount="indefinite" />
      </rect>
      
      {/* Endurance text */}
      <text x="100" y="170" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold" fontFamily="system-ui">GIỮ BỀN</text>
    </svg>
  );
}

/** Staircase exercise - progressive intensity */
export function StaircaseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <linearGradient id="st-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      
      {/* Staircase steps */}
      <rect x="30" y="150" width="30" height="20" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.5" />
      <rect x="60" y="130" width="30" height="40" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.6" />
      <rect x="90" y="110" width="30" height="60" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.7" />
      <rect x="120" y="90" width="30" height="80" rx="3" fill="#0f766e" stroke="#14b8a6" strokeWidth="1" opacity="0.8" />
      <rect x="150" y="70" width="30" height="100" rx="3" fill="url(#st-grad)" stroke="#14b8a6" strokeWidth="1.5" />
      
      {/* Intensity labels */}
      <text x="45" y="145" textAnchor="middle" fill="#5eead4" fontSize="8" fontFamily="system-ui">25%</text>
      <text x="75" y="125" textAnchor="middle" fill="#5eead4" fontSize="8" fontFamily="system-ui">50%</text>
      <text x="105" y="105" textAnchor="middle" fill="#5eead4" fontSize="8" fontFamily="system-ui">75%</text>
      <text x="135" y="85" textAnchor="middle" fill="#5eead4" fontSize="8" fontFamily="system-ui">90%</text>
      <text x="165" y="65" textAnchor="middle" fill="#5eead4" fontSize="9" fontWeight="bold" fontFamily="system-ui">100%</text>
      
      {/* Arrow going up */}
      <path d="M25 165 L170 55" stroke="#5eead4" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
      <polygon points="170,50 175,60 165,58" fill="#5eead4" opacity="0.6" />
      
      <text x="100" y="190" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold" fontFamily="system-ui">BẬC THANG</text>
    </svg>
  );
}

/** Correct posture guide */
export function PostureIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      {/* Correct posture - left side */}
      <g transform="translate(50, 20)">
        {/* Head */}
        <circle cx="25" cy="15" r="12" fill="#042f2e" stroke="#14b8a6" strokeWidth="1.5" />
        {/* Spine - straight */}
        <line x1="25" y1="27" x2="25" y2="90" stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" />
        {/* Shoulders */}
        <line x1="5" y1="40" x2="45" y2="40" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
        {/* Hips */}
        <line x1="12" y1="90" x2="38" y2="90" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
        {/* Legs */}
        <line x1="15" y1="90" x2="10" y2="130" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
        <line x1="35" y1="90" x2="40" y2="130" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
        {/* Chair */}
        <path d="M0 90 L0 135 L50 135 L50 90" stroke="#14b8a6" strokeWidth="1" opacity="0.3" fill="none" />
        {/* Check mark */}
        <circle cx="25" cy="155" r="10" fill="#14b8a6" opacity="0.2" />
        <path d="M18 155 L23 160 L33 150" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Wrong posture - right side */}
      <g transform="translate(120, 20)" opacity="0.5">
        {/* Head - forward */}
        <circle cx="35" cy="20" r="12" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
        {/* Spine - curved */}
        <path d="M30 30 C28 50 20 70 25 90" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Shoulders - hunched */}
        <line x1="10" y1="45" x2="45" y2="40" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        {/* Hips */}
        <line x1="12" y1="90" x2="38" y2="90" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        {/* X mark */}
        <circle cx="25" cy="155" r="10" fill="#ef4444" opacity="0.2" />
        <path d="M19 149 L31 161 M31 149 L19 161" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
      </g>
      
      <text x="100" y="195" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold" fontFamily="system-ui">TƯ THẾ ĐÚNG</text>
    </svg>
  );
}

/** Training positions guide */
export function PositionsIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      {/* Position 1: Sitting */}
      <g transform="translate(20, 20)">
        <circle cx="25" cy="10" r="8" fill="#042f2e" stroke="#14b8a6" strokeWidth="1" />
        <line x1="25" y1="18" x2="25" y2="45" stroke="#14b8a6" strokeWidth="1.5" />
        <line x1="10" y1="28" x2="40" y2="28" stroke="#14b8a6" strokeWidth="1.5" />
        <path d="M15 45 L10 65 M35 45 L40 65" stroke="#14b8a6" strokeWidth="1.5" />
        <text x="25" y="80" textAnchor="middle" fill="#5eead4" fontSize="7" fontFamily="system-ui">Ngồi</text>
      </g>
      
      {/* Position 2: Standing */}
      <g transform="translate(80, 20)">
        <circle cx="25" cy="10" r="8" fill="#042f2e" stroke="#22d3ee" strokeWidth="1" />
        <line x1="25" y1="18" x2="25" y2="50" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="10" y1="28" x2="40" y2="28" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="20" y1="50" x2="15" y2="75" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="30" y1="50" x2="35" y2="75" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="25" y="88" textAnchor="middle" fill="#67e8f9" fontSize="7" fontFamily="system-ui">Đứng</text>
      </g>
      
      {/* Position 3: Lying */}
      <g transform="translate(20, 110)">
        <circle cx="15" cy="25" r="8" fill="#042f2e" stroke="#a78bfa" strokeWidth="1" />
        <line x1="23" y1="25" x2="60" y2="25" stroke="#a78bfa" strokeWidth="1.5" />
        <line x1="30" y1="15" x2="30" y2="35" stroke="#a78bfa" strokeWidth="1.5" />
        <path d="M55 25 L65 15 M55 25 L65 35" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="40" y="55" textAnchor="middle" fill="#c4b5fd" fontSize="7" fontFamily="system-ui">Nằm</text>
      </g>
      
      {/* Position 4: Bridge */}
      <g transform="translate(100, 110)">
        <path d="M10 45 L20 20 L50 20 L60 45" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="15" r="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1" />
        <line x1="10" y1="45" x2="10" y2="50" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="60" y1="45" x2="60" y2="50" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="35" y="65" textAnchor="middle" fill="#fcd34d" fontSize="7" fontFamily="system-ui">Cầu mông</text>
      </g>
      
      <text x="100" y="195" textAnchor="middle" fill="#5eead4" fontSize="10" fontWeight="bold" fontFamily="system-ui">CÁC TƯ THẾ TẬP</text>
    </svg>
  );
}

/** Meditation/breathing illustration */
export function MeditationIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="med-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#med-glow)" />
      
      {/* Meditation figure - cross-legged */}
      <circle cx="100" cy="55" r="14" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1.5" />
      <path d="M100 69 L100 110" stroke="#a78bfa" strokeWidth="2" />
      <path d="M80 85 L100 80 L120 85" stroke="#a78bfa" strokeWidth="2" fill="none" />
      <path d="M75 120 C85 110 95 115 100 110 C105 115 115 110 125 120" stroke="#a78bfa" strokeWidth="2" fill="none" />
      
      {/* Aura rings */}
      <ellipse cx="100" cy="90" rx="40" ry="50" fill="none" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="rx" values="40;45;40" dur="4s" repeatCount="indefinite" />
        <animate attributeName="ry" values="50;55;50" dur="4s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="100" cy="90" rx="55" ry="65" fill="none" stroke="#8b5cf6" strokeWidth="0.5" opacity="0.15">
        <animate attributeName="rx" values="55;60;55" dur="4s" repeatCount="indefinite" />
      </ellipse>
      
      {/* Breath particles */}
      <circle cx="85" cy="45" r="2" fill="#c4b5fd" opacity="0.5">
        <animate attributeName="cy" values="45;30;45" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="115" cy="48" r="1.5" fill="#c4b5fd" opacity="0.4">
        <animate attributeName="cy" values="48;33;48" dur="4s" repeatCount="indefinite" begin="1s" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="4s" repeatCount="indefinite" begin="1s" />
      </circle>
      
      <text x="100" y="185" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="bold" fontFamily="system-ui">THIỀN ĐỊNH</text>
    </svg>
  );
}

/** Inhale state */
export function InhaleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="in-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#083344" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#in-glow)" />
      
      {/* Expanding chest/lungs */}
      <path d="M80 50 C65 50 50 70 50 95 C50 115 65 125 80 125 L90 125 L90 50Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5">
        <animate attributeName="d" values="M80 50 C65 50 50 70 50 95 C50 115 65 125 80 125 L90 125 L90 50Z;M80 50 C60 50 42 70 42 95 C42 115 60 125 80 125 L90 125 L90 50Z;M80 50 C65 50 50 70 50 95 C50 115 65 125 80 125 L90 125 L90 50Z" dur="4s" repeatCount="indefinite" />
      </path>
      <path d="M120 50 C135 50 150 70 150 95 C150 115 135 125 120 125 L110 125 L110 50Z" fill="#083344" stroke="#22d3ee" strokeWidth="1.5">
        <animate attributeName="d" values="M120 50 C135 50 150 70 150 95 C150 115 135 125 120 125 L110 125 L110 50Z;M120 50 C140 50 158 70 158 95 C158 115 140 125 120 125 L110 125 L110 50Z;M120 50 C135 50 150 70 150 95 C150 115 135 125 120 125 L110 125 L110 50Z" dur="4s" repeatCount="indefinite" />
      </path>
      
      {/* Downward arrow - air coming in */}
      <path d="M100 25 L100 45" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="92,42 100,52 108,42" fill="#67e8f9" />
      
      <text x="100" y="160" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="bold" fontFamily="system-ui">HÍT VÀO</text>
    </svg>
  );
}

/** Exhale state */
export function ExhaleIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="ex-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#2e1065" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#ex-glow)" />
      
      {/* Contracting chest */}
      <path d="M80 50 C68 50 55 70 55 95 C55 115 68 125 80 125 L90 125 L90 50Z" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.5" />
      <path d="M120 50 C132 50 145 70 145 95 C145 115 132 125 120 125 L110 125 L110 50Z" fill="#2e1065" stroke="#a78bfa" strokeWidth="1.5" />
      
      {/* Upward arrow - air going out */}
      <path d="M100 50 L100 30" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="92,33 100,23 108,33" fill="#c4b5fd" />
      
      {/* Exhale particles */}
      <circle cx="95" cy="20" r="2" fill="#c4b5fd" opacity="0.4">
        <animate attributeName="cy" values="20;5;20" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="105" cy="18" r="1.5" fill="#c4b5fd" opacity="0.3">
        <animate attributeName="cy" values="18;3;18" dur="3s" repeatCount="indefinite" begin="0.5s" />
      </circle>
      
      <text x="100" y="160" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="bold" fontFamily="system-ui">THỞ RA</text>
    </svg>
  );
}

/** Active exercise (bodyweight) */
export function ActiveExerciseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="ac-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#451a03" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#ac-glow)" />
      
      {/* Squat figure */}
      <circle cx="100" cy="45" r="12" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="100" y1="57" x2="100" y2="95" stroke="#f59e0b" strokeWidth="2.5" />
      <line x1="75" y1="75" x2="125" y2="75" stroke="#f59e0b" strokeWidth="2" />
      <path d="M90 95 L75 130 L70 135" stroke="#f59e0b" strokeWidth="2" fill="none" />
      <path d="M110 95 L125 130 L130 135" stroke="#f59e0b" strokeWidth="2" fill="none" />
      
      {/* Motion lines */}
      <line x1="60" y1="80" x2="50" y2="80" stroke="#fbbf24" strokeWidth="1" opacity="0.5" />
      <line x1="60" y1="90" x2="45" y2="90" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
      <line x1="140" y1="80" x2="150" y2="80" stroke="#fbbf24" strokeWidth="1" opacity="0.5" />
      <line x1="140" y1="90" x2="155" y2="90" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
      
      {/* Down arrow */}
      <path d="M100 140 L100 160" stroke="#fbbf24" strokeWidth="2" />
      <polygon points="93,157 100,167 107,157" fill="#fbbf24" />
      
      <text x="100" y="185" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold" fontFamily="system-ui">BÀI TẬP THỂ LỰC</text>
    </svg>
  );
}

/** Pause/rest state */
export function PauseIllustration({ className, style, size = 200 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={style} fill="none">
      <defs>
        <radialGradient id="pa-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b7280" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#111827" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#pa-glow)" />
      
      {/* Pause icon */}
      <rect x="80" y="70" width="12" height="60" rx="4" fill="#4b5563" stroke="#9ca3af" strokeWidth="1.5" />
      <rect x="108" y="70" width="12" height="60" rx="4" fill="#4b5563" stroke="#9ca3af" strokeWidth="1.5" />
      
      {/* Soft pulse */}
      <circle cx="100" cy="100" r="50" fill="none" stroke="#6b7280" strokeWidth="1" opacity="0.2">
        <animate attributeName="r" values="50;55;50" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0.1;0.2" dur="3s" repeatCount="indefinite" />
      </circle>
      
      <text x="100" y="160" textAnchor="middle" fill="#9ca3af" fontSize="11" fontWeight="bold" fontFamily="system-ui">NGHỈ</text>
    </svg>
  );
}

// ============================================================
// HERO & PILLAR ILLUSTRATIONS (used on Home page)
// ============================================================

/** Hero background - abstract body energy */
export function HeroIllustration({ className, style }: Omit<IllustrationProps, "size">) {
  return (
    <svg viewBox="0 0 400 300" className={className} style={{ width: "100%", height: "100%", ...style }} fill="none" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="hero-center" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#0d9488" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#042f2e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0a0a" stopOpacity="0" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
      
      <rect width="400" height="300" fill="#0a0a0a" />
      <rect width="400" height="300" fill="url(#hero-center)" />
      
      {/* Abstract body silhouette */}
      <path d="M200 40 C175 40 160 65 160 90 L158 130 C155 140 145 150 140 160 L200 160 L260 160 C255 150 245 140 242 130 L240 90 C240 65 225 40 200 40Z" 
        fill="#14b8a6" opacity="0.08" stroke="#14b8a6" strokeWidth="0.5" />
      
      {/* Energy lines */}
      <path d="M150 100 C170 95 180 80 200 80 C220 80 230 95 250 100" stroke="#14b8a6" strokeWidth="0.5" opacity="0.2" fill="none" />
      <path d="M140 120 C165 115 180 105 200 105 C220 105 235 115 260 120" stroke="#0d9488" strokeWidth="0.5" opacity="0.15" fill="none" />
      <path d="M130 140 C160 135 180 125 200 125 C220 125 240 135 270 140" stroke="#0d9488" strokeWidth="0.5" opacity="0.1" fill="none" />
      
      {/* Particle dots */}
      {[
        { cx: 180, cy: 70, r: 1.5, delay: "0s" },
        { cx: 220, cy: 75, r: 1, delay: "1s" },
        { cx: 165, cy: 110, r: 1.2, delay: "0.5s" },
        { cx: 235, cy: 105, r: 1, delay: "1.5s" },
        { cx: 200, cy: 60, r: 2, delay: "0.3s" },
        { cx: 190, cy: 130, r: 1, delay: "2s" },
        { cx: 210, cy: 125, r: 1.3, delay: "0.8s" },
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#5eead4" opacity="0.4">
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" begin={p.delay} repeatCount="indefinite" />
        </circle>
      ))}
      
      {/* Fade edges */}
      <rect x="0" y="0" width="400" height="60" fill="url(#hero-top)" />
      <rect x="0" y="220" width="400" height="80" fill="url(#hero-bottom)" />
    </svg>
  );
}

/** Pillar icon - Body/Physical */
export function PillarBodyIcon({ className, style, size = 48 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} fill="none">
      <circle cx="24" cy="24" r="22" fill="#042f2e" stroke="#14b8a6" strokeWidth="1.5" />
      <circle cx="24" cy="14" r="5" fill="#0d9488" />
      <path d="M24 19 L24 32 M16 24 L32 24 M20 32 L16 40 M28 32 L32 40" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Pillar icon - Mind/Mental */
export function PillarMindIcon({ className, style, size = 48 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} fill="none">
      <circle cx="24" cy="24" r="22" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="1.5" />
      <path d="M16 28 C16 20 20 14 24 14 C28 14 32 20 32 28" stroke="#a78bfa" strokeWidth="2" fill="none" />
      <path d="M18 28 C18 22 21 17 24 17 C27 17 30 22 30 28" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
      <circle cx="24" cy="28" r="3" fill="#8b5cf6" opacity="0.5" />
      <path d="M20 32 L24 36 L28 32" stroke="#a78bfa" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/** Pillar icon - Knowledge */
export function PillarKnowledgeIcon({ className, style, size = 48 }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} style={style} fill="none">
      <circle cx="24" cy="24" r="22" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />
      <path d="M14 16 L24 12 L34 16 L34 32 L24 36 L14 32Z" stroke="#f59e0b" strokeWidth="1.5" fill="#451a03" />
      <line x1="24" y1="12" x2="24" y2="36" stroke="#f59e0b" strokeWidth="1" />
      <path d="M16 18 L22 20 M16 22 L22 24 M16 26 L22 28" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
      <path d="M26 20 L32 18 M26 24 L32 22 M26 28 L32 26" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />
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
  // Default: Kegel programs mapped by depth level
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
