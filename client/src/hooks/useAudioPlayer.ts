/**
 * useAudioPlayer v2: Enhanced Audio System for BIG MANZ
 * 
 * Features:
 * - Multiple ambient sound scenes (ocean, rain, forest, night, white noise)
 * - Kegel training audio cues (squeeze beep, release tone, countdown)
 * - Meditation bell/singing bowl sounds
 * - Completion celebration chime
 * - Voice guidance via Web Speech API (Vietnamese TTS)
 * - Global volume control with mute toggle
 * - All synthesized via Web Audio API — NO CDN DEPENDENCIES
 */
import { useRef, useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "bigmanz_audio_prefs";

export type AmbientScene = "ocean" | "rain" | "forest" | "night" | "whitenoise" | "none";

interface AudioPrefs {
  enabled: boolean;
  volume: number; // 0-1
  scene: AmbientScene;
  voiceEnabled: boolean;
}

const DEFAULT_PREFS: AudioPrefs = {
  enabled: true,
  volume: 0.7,
  scene: "ocean",
  voiceEnabled: true,
};

function loadPrefs(): AudioPrefs {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...DEFAULT_PREFS, ...JSON.parse(stored) };
  } catch {}
  return DEFAULT_PREFS;
}

function savePrefs(prefs: AudioPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
}

function createAudioContext(): AudioContext | null {
  try {
    return new (window.AudioContext || (window as any).webkitAudioContext)();
  } catch {
    return null;
  }
}

// ============================================================
// AMBIENT SOUND GENERATORS (Web Audio API synthesized)
// ============================================================

/** Create filtered noise with specific character */
function createNoise(ctx: AudioContext, type: "white" | "pink" | "brown"): AudioBufferSourceNode {
  const bufferSize = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  if (type === "white") {
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  } else if (type === "pink") {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  } else { // brown
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }
  }
  
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

/** Ocean waves — brown noise with slow LFO modulation */
function startOcean(ctx: AudioContext, masterGain: GainNode): { stop: () => void } {
  const nodes: (AudioBufferSourceNode | OscillatorNode)[] = [];
  
  // Deep ocean base
  const brown = createNoise(ctx, "brown");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 300;
  const gain = ctx.createGain();
  gain.gain.value = 0.6;
  brown.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  brown.start();
  nodes.push(brown);
  
  // Wave surge LFO
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = "sine";
  lfo.frequency.value = 0.08; // ~8 second waves
  lfoGain.gain.value = 150;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();
  nodes.push(lfo);
  
  // High surf hiss
  const white = createNoise(ctx, "white");
  const highFilter = ctx.createBiquadFilter();
  highFilter.type = "bandpass";
  highFilter.frequency.value = 2000;
  highFilter.Q.value = 0.5;
  const highGain = ctx.createGain();
  highGain.gain.value = 0.08;
  white.connect(highFilter);
  highFilter.connect(highGain);
  highGain.connect(masterGain);
  white.start();
  nodes.push(white);
  
  // Modulate surf hiss with wave
  const lfo2 = ctx.createOscillator();
  const lfo2Gain = ctx.createGain();
  lfo2.type = "sine";
  lfo2.frequency.value = 0.08;
  lfo2Gain.gain.value = 0.06;
  lfo2.connect(lfo2Gain);
  lfo2Gain.connect(highGain.gain);
  lfo2.start();
  nodes.push(lfo2);
  
  // Deep sub-bass drone
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "sine";
  sub.frequency.value = 55;
  subGain.gain.value = 0.05;
  sub.connect(subGain);
  subGain.connect(masterGain);
  sub.start();
  nodes.push(sub);
  
  return {
    stop: () => {
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setTimeout(() => nodes.forEach(n => { try { n.stop(); } catch {} }), 1600);
    }
  };
}

/** Rain — pink noise with random droplet pings */
function startRain(ctx: AudioContext, masterGain: GainNode): { stop: () => void } {
  const nodes: AudioBufferSourceNode[] = [];
  let stopped = false;
  
  // Steady rain base
  const pink = createNoise(ctx, "pink");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 4000;
  const gain = ctx.createGain();
  gain.gain.value = 0.35;
  pink.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  pink.start();
  nodes.push(pink);
  
  // Heavier rain layer
  const brown = createNoise(ctx, "brown");
  const brownFilter = ctx.createBiquadFilter();
  brownFilter.type = "lowpass";
  brownFilter.frequency.value = 800;
  const brownGain = ctx.createGain();
  brownGain.gain.value = 0.2;
  brown.connect(brownFilter);
  brownFilter.connect(brownGain);
  brownGain.connect(masterGain);
  brown.start();
  nodes.push(brown);
  
  // Random droplet sounds
  const dropletInterval = setInterval(() => {
    if (stopped) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 2000 + Math.random() * 3000;
    g.gain.setValueAtTime(0.02 + Math.random() * 0.03, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  }, 80 + Math.random() * 120);
  
  return {
    stop: () => {
      stopped = true;
      clearInterval(dropletInterval);
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setTimeout(() => nodes.forEach(n => { try { n.stop(); } catch {} }), 1600);
    }
  };
}

/** Forest — layered with bird-like chirps and wind */
function startForest(ctx: AudioContext, masterGain: GainNode): { stop: () => void } {
  const nodes: (AudioBufferSourceNode | OscillatorNode)[] = [];
  let stopped = false;
  
  // Wind base
  const pink = createNoise(ctx, "pink");
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = "bandpass";
  windFilter.frequency.value = 400;
  windFilter.Q.value = 0.3;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.15;
  pink.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(masterGain);
  pink.start();
  nodes.push(pink);
  
  // Wind modulation
  const windLfo = ctx.createOscillator();
  const windLfoGain = ctx.createGain();
  windLfo.type = "sine";
  windLfo.frequency.value = 0.15;
  windLfoGain.gain.value = 200;
  windLfo.connect(windLfoGain);
  windLfoGain.connect(windFilter.frequency);
  windLfo.start();
  nodes.push(windLfo);
  
  // Gentle leaf rustle
  const white = createNoise(ctx, "white");
  const leafFilter = ctx.createBiquadFilter();
  leafFilter.type = "highpass";
  leafFilter.frequency.value = 3000;
  const leafGain = ctx.createGain();
  leafGain.gain.value = 0.03;
  white.connect(leafFilter);
  leafFilter.connect(leafGain);
  leafGain.connect(masterGain);
  white.start();
  nodes.push(white);
  
  // Random bird chirps
  const birdInterval = setInterval(() => {
    if (stopped) return;
    if (Math.random() > 0.3) return; // Only sometimes
    const baseFreq = 2000 + Math.random() * 2000;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.3, ctx.currentTime + 0.05);
    osc.frequency.linearRampToValueAtTime(baseFreq * 0.9, ctx.currentTime + 0.1);
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.1, ctx.currentTime + 0.15);
    g.gain.setValueAtTime(0.03, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  }, 800 + Math.random() * 2000);
  
  return {
    stop: () => {
      stopped = true;
      clearInterval(birdInterval);
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setTimeout(() => nodes.forEach(n => { try { n.stop(); } catch {} }), 1600);
    }
  };
}

/** Night crickets — rhythmic chirping with deep ambient */
function startNight(ctx: AudioContext, masterGain: GainNode): { stop: () => void } {
  const nodes: (AudioBufferSourceNode | OscillatorNode)[] = [];
  let stopped = false;
  
  // Deep night ambient
  const brown = createNoise(ctx, "brown");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 200;
  const gain = ctx.createGain();
  gain.gain.value = 0.15;
  brown.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  brown.start();
  nodes.push(brown);
  
  // Sub bass drone
  const drone = ctx.createOscillator();
  const droneGain = ctx.createGain();
  drone.type = "sine";
  drone.frequency.value = 65;
  droneGain.gain.value = 0.04;
  drone.connect(droneGain);
  droneGain.connect(masterGain);
  drone.start();
  nodes.push(drone);
  
  // Cricket chirps
  const cricketInterval = setInterval(() => {
    if (stopped) return;
    const chirpCount = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < chirpCount; i++) {
      setTimeout(() => {
        if (stopped) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 4000 + Math.random() * 1000;
        g.gain.setValueAtTime(0.015, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      }, i * 60);
    }
  }, 400 + Math.random() * 600);
  
  return {
    stop: () => {
      stopped = true;
      clearInterval(cricketInterval);
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      setTimeout(() => nodes.forEach(n => { try { n.stop(); } catch {} }), 1600);
    }
  };
}

/** White noise — clean, simple */
function startWhiteNoise(ctx: AudioContext, masterGain: GainNode): { stop: () => void } {
  const white = createNoise(ctx, "white");
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 8000;
  const gain = ctx.createGain();
  gain.gain.value = 0.15;
  white.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  white.start();
  
  return {
    stop: () => {
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => { try { white.stop(); } catch {} }, 1100);
    }
  };
}

// ============================================================
// TRAINING SOUND EFFECTS
// ============================================================

/** Kegel squeeze cue — firm, deep tone */
function playSqueezeCue(ctx: AudioContext, masterGain: GainNode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(330, ctx.currentTime + 0.1);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.05);
  gain.gain.setValueAtTime(0.25, ctx.currentTime + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.45);
}

/** Kegel release cue — soft, descending tone */
function playReleaseCue(ctx: AudioContext, masterGain: GainNode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(330, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(220, ctx.currentTime + 0.15);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.55);
}

/** Meditation singing bowl — rich harmonic bell */
function playSingingBowl(ctx: AudioContext, masterGain: GainNode) {
  const fundamentals = [261.63, 523.25, 784.88, 1046.5]; // C4, C5, G5, C6
  fundamentals.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const vol = 0.12 / (i + 1);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 3.5);
  });
}

/** Breathing inhale cue — gentle rising tone */
function playInhaleCue(ctx: AudioContext, masterGain: GainNode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(200, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + 0.3);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.55);
}

/** Breathing exhale cue — gentle falling tone */
function playExhaleCue(ctx: AudioContext, masterGain: GainNode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(200, ctx.currentTime + 0.3);
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.55);
}

/** Countdown beep — short, clear */
function playCountdownBeep(ctx: AudioContext, masterGain: GainNode, isLast: boolean) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = isLast ? 880 : 660;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(isLast ? 0.2 : 0.12, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (isLast ? 0.3 : 0.15));
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + (isLast ? 0.35 : 0.2));
}

/** Completion celebration chime — ascending arpeggio */
function playCompletionChime(ctx: AudioContext, masterGain: GainNode) {
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.12);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.12 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.6);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(ctx.currentTime + i * 0.12);
    osc.stop(ctx.currentTime + i * 0.12 + 0.65);
  });
}

/** Subtle tick */
function playTickSound(ctx: AudioContext, masterGain: GainNode) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 800;
  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

// ============================================================
// VOICE GUIDANCE (Web Speech API)
// ============================================================

let speechSynth: SpeechSynthesis | null = null;
let viVoice: SpeechSynthesisVoice | null = null;

function initSpeech() {
  if (typeof window === "undefined") return;
  speechSynth = window.speechSynthesis;
  
  const findVietnameseVoice = () => {
    const voices = speechSynth?.getVoices() || [];
    viVoice = voices.find(v => v.lang.startsWith("vi")) || 
              voices.find(v => v.lang.startsWith("en") && v.name.includes("Male")) ||
              voices[0] || null;
  };
  
  findVietnameseVoice();
  speechSynth?.addEventListener("voiceschanged", findVietnameseVoice);
}

function speak(text: string, rate: number = 0.9) {
  if (!speechSynth) initSpeech();
  if (!speechSynth) return;
  
  speechSynth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "vi-VN";
  utterance.rate = rate;
  utterance.pitch = 0.9;
  utterance.volume = 0.8;
  if (viVoice) utterance.voice = viVoice;
  speechSynth.speak(utterance);
}

// ============================================================
// MAIN HOOK
// ============================================================

const SCENE_STARTERS: Record<AmbientScene, ((ctx: AudioContext, gain: GainNode) => { stop: () => void }) | null> = {
  ocean: startOcean,
  rain: startRain,
  forest: startForest,
  night: startNight,
  whitenoise: startWhiteNoise,
  none: null,
};

export const SCENE_LABELS: Record<AmbientScene, string> = {
  ocean: "Sóng biển",
  rain: "Mưa rơi",
  forest: "Rừng xanh",
  night: "Đêm tĩnh",
  whitenoise: "White Noise",
  none: "Tắt",
};

export function useAudioPlayer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientRef = useRef<{ stop: () => void } | null>(null);
  
  const [prefs, setPrefs] = useState<AudioPrefs>(loadPrefs);
  const [isPlaying, setIsPlaying] = useState(false);

  // Save prefs on change
  useEffect(() => { savePrefs(prefs); }, [prefs]);

  // Init speech
  useEffect(() => { initSpeech(); }, []);

  // Lazy init audio context + master gain
  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = createAudioContext();
      if (ctxRef.current) {
        masterGainRef.current = ctxRef.current.createGain();
        masterGainRef.current.gain.value = prefs.volume;
        masterGainRef.current.connect(ctxRef.current.destination);
      }
    }
    if (ctxRef.current?.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  // Update master volume when prefs change
  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = prefs.volume;
    }
  }, [prefs.volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      ambientRef.current?.stop();
      ctxRef.current?.close();
    };
  }, []);

  // ---- AMBIENT ----
  const startAmbient = useCallback((scene?: AmbientScene) => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (!ctx || !masterGainRef.current) return;
    
    ambientRef.current?.stop();
    const targetScene = scene || prefs.scene;
    const starter = SCENE_STARTERS[targetScene];
    if (starter) {
      ambientRef.current = starter(ctx, masterGainRef.current);
      setIsPlaying(true);
    }
  }, [prefs.enabled, prefs.scene, getCtx]);

  const stopAmbient = useCallback(() => {
    ambientRef.current?.stop();
    ambientRef.current = null;
    setIsPlaying(false);
  }, []);

  const pauseAmbient = useCallback(() => {
    if (ctxRef.current?.state === "running") ctxRef.current.suspend();
    setIsPlaying(false);
  }, []);

  const resumeAmbient = useCallback(() => {
    if (!prefs.enabled) return;
    if (ctxRef.current?.state === "suspended") ctxRef.current.resume();
    setIsPlaying(true);
  }, [prefs.enabled]);

  // ---- SOUND EFFECTS ----
  const playCompletion = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playCompletionChime(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playTick = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playTickSound(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playSqueeze = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playSqueezeCue(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playRelease = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playReleaseCue(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playBowl = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playSingingBowl(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playInhale = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playInhaleCue(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playExhale = useCallback(() => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playExhaleCue(ctx, masterGainRef.current);
  }, [prefs.enabled, getCtx]);

  const playCountdown = useCallback((isLast: boolean = false) => {
    if (!prefs.enabled) return;
    const ctx = getCtx();
    if (ctx && masterGainRef.current) playCountdownBeep(ctx, masterGainRef.current, isLast);
  }, [prefs.enabled, getCtx]);

  // ---- VOICE GUIDANCE ----
  const speakText = useCallback((text: string, rate?: number) => {
    if (!prefs.enabled || !prefs.voiceEnabled) return;
    speak(text, rate);
  }, [prefs.enabled, prefs.voiceEnabled]);

  const stopSpeaking = useCallback(() => {
    speechSynth?.cancel();
  }, []);

  // ---- CONTROLS ----
  const toggleMusic = useCallback(() => {
    setPrefs(prev => {
      const next = !prev.enabled;
      if (!next) {
        ambientRef.current?.stop();
        ambientRef.current = null;
        setIsPlaying(false);
        speechSynth?.cancel();
      }
      return { ...prev, enabled: next };
    });
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setPrefs(prev => ({ ...prev, volume: clamped }));
  }, []);

  const setScene = useCallback((scene: AmbientScene) => {
    setPrefs(prev => ({ ...prev, scene }));
    // If currently playing, switch scene
    if (isPlaying) {
      ambientRef.current?.stop();
      const ctx = ctxRef.current;
      if (ctx && masterGainRef.current) {
        const starter = SCENE_STARTERS[scene];
        if (starter) {
          ambientRef.current = starter(ctx, masterGainRef.current);
        } else {
          ambientRef.current = null;
          setIsPlaying(false);
        }
      }
    }
  }, [isPlaying]);

  const toggleVoice = useCallback(() => {
    setPrefs(prev => ({ ...prev, voiceEnabled: !prev.voiceEnabled }));
  }, []);

  return {
    // State
    musicEnabled: prefs.enabled,
    isPlaying,
    volume: prefs.volume,
    scene: prefs.scene,
    voiceEnabled: prefs.voiceEnabled,
    
    // Ambient controls
    startAmbient,
    stopAmbient,
    pauseAmbient,
    resumeAmbient,
    
    // Sound effects
    playCompletion,
    playTick,
    playSqueeze,
    playRelease,
    playBowl,
    playInhale,
    playExhale,
    playCountdown,
    
    // Voice
    speakText,
    stopSpeaking,
    
    // Settings
    toggleMusic,
    setVolume,
    setScene,
    toggleVoice,
  };
}
