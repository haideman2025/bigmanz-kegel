/**
 * useAudioPlayer: Manages background music and sound effects for training.
 * Uses Web Audio API to synthesize all sounds — NO CDN DEPENDENCIES.
 * Ambient: gentle ocean-like drone with harmonic overtones
 * Completion: pleasant ascending chime
 * Tick: subtle click
 */
import { useRef, useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "bigmanz_kegel_music_enabled";

function createAudioContext(): AudioContext | null {
  try {
    return new (window.AudioContext || (window as any).webkitAudioContext)();
  } catch {
    return null;
  }
}

/** Generate a soft ambient drone using oscillators */
function startAmbientDrone(ctx: AudioContext): { stop: () => void } {
  const master = ctx.createGain();
  master.gain.value = 0.08;
  master.connect(ctx.destination);

  // Base frequencies for a deep ocean feel
  const freqs = [65.41, 98.0, 130.81, 196.0]; // C2, G2, C3, G3
  const oscs: OscillatorNode[] = [];
  const gains: GainNode[] = [];

  freqs.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i < 2 ? "sine" : "triangle";
    osc.frequency.value = freq;
    gain.gain.value = i < 2 ? 0.4 : 0.15;
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    oscs.push(osc);
    gains.push(gain);

    // Slow LFO modulation for movement
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.05 + i * 0.02;
    lfoGain.gain.value = freq * 0.005;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start();
    oscs.push(lfo);
  });

  // Gentle noise layer for texture
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.02;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "lowpass";
  noiseFilter.frequency.value = 200;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.3;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  return {
    stop: () => {
      // Fade out
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => {
        oscs.forEach(o => { try { o.stop(); } catch {} });
        try { noise.stop(); } catch {}
      }, 1100);
    }
  };
}

/** Play a pleasant ascending chime */
function playChime(ctx: AudioContext) {
  const master = ctx.createGain();
  master.gain.value = 0.15;
  master.connect(ctx.destination);

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.15);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + i * 0.15 + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.8);
    osc.connect(gain);
    gain.connect(master);
    osc.start(ctx.currentTime + i * 0.15);
    osc.stop(ctx.currentTime + i * 0.15 + 0.8);
  });
}

/** Play a subtle tick sound */
function playTickSound(ctx: AudioContext) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 800;
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

export function useAudioPlayer() {
  const ctxRef = useRef<AudioContext | null>(null);
  const droneRef = useRef<{ stop: () => void } | null>(null);
  const [musicEnabled, setMusicEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored !== "false";
    } catch {
      return true;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);

  // Lazy init audio context
  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = createAudioContext();
    }
    if (ctxRef.current?.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  // Save preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(musicEnabled));
    } catch {}
  }, [musicEnabled]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      droneRef.current?.stop();
      ctxRef.current?.close();
    };
  }, []);

  const startAmbient = useCallback(() => {
    if (!musicEnabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    droneRef.current?.stop();
    droneRef.current = startAmbientDrone(ctx);
    setIsPlaying(true);
  }, [musicEnabled, getCtx]);

  const stopAmbient = useCallback(() => {
    droneRef.current?.stop();
    droneRef.current = null;
    setIsPlaying(false);
  }, []);

  const pauseAmbient = useCallback(() => {
    if (ctxRef.current?.state === "running") {
      ctxRef.current.suspend();
    }
    setIsPlaying(false);
  }, []);

  const resumeAmbient = useCallback(() => {
    if (!musicEnabled) return;
    if (ctxRef.current?.state === "suspended") {
      ctxRef.current.resume();
    }
    setIsPlaying(true);
  }, [musicEnabled]);

  const playCompletion = useCallback(() => {
    if (!musicEnabled) return;
    const ctx = getCtx();
    if (ctx) playChime(ctx);
  }, [musicEnabled, getCtx]);

  const playTick = useCallback(() => {
    if (!musicEnabled) return;
    const ctx = getCtx();
    if (ctx) playTickSound(ctx);
  }, [musicEnabled, getCtx]);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (!next) {
        droneRef.current?.stop();
        droneRef.current = null;
        setIsPlaying(false);
      }
      return next;
    });
  }, []);

  return {
    musicEnabled,
    isPlaying,
    toggleMusic,
    startAmbient,
    stopAmbient,
    pauseAmbient,
    resumeAmbient,
    playCompletion,
    playTick,
  };
}
