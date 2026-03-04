/**
 * useAudioPlayer: Manages background music and sound effects for training.
 * Handles ambient music looping, completion chime, and tick sounds.
 * Respects user mute preference stored in localStorage.
 */
import { useRef, useState, useCallback, useEffect } from "react";

const AUDIO_URLS = {
  ambient:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ambient-meditation_b18c9387.mp3",
  completion:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/completion-chime_431c5c32.mp3",
  tick:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/tick-sound_740a53bd.mp3",
};

const STORAGE_KEY = "bigmanz_kegel_music_enabled";

export function useAudioPlayer() {
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const completionRef = useRef<HTMLAudioElement | null>(null);
  const tickRef = useRef<HTMLAudioElement | null>(null);
  const [musicEnabled, setMusicEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored !== "false"; // default to true
    } catch {
      return true;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize audio elements
  useEffect(() => {
    ambientRef.current = new Audio(AUDIO_URLS.ambient);
    ambientRef.current.loop = true;
    ambientRef.current.volume = 0.3;
    ambientRef.current.preload = "auto";

    completionRef.current = new Audio(AUDIO_URLS.completion);
    completionRef.current.volume = 0.6;
    completionRef.current.preload = "auto";

    tickRef.current = new Audio(AUDIO_URLS.tick);
    tickRef.current.volume = 0.4;
    tickRef.current.preload = "auto";

    return () => {
      ambientRef.current?.pause();
      ambientRef.current = null;
      completionRef.current = null;
      tickRef.current = null;
    };
  }, []);

  // Save preference
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(musicEnabled));
    } catch {}
  }, [musicEnabled]);

  const startAmbient = useCallback(() => {
    if (!musicEnabled || !ambientRef.current) return;
    ambientRef.current.currentTime = 0;
    ambientRef.current.play().catch(() => {
      // Autoplay may be blocked, that's ok
    });
    setIsPlaying(true);
  }, [musicEnabled]);

  const stopAmbient = useCallback(() => {
    if (!ambientRef.current) return;
    // Fade out
    const audio = ambientRef.current;
    const fadeOut = setInterval(() => {
      if (audio.volume > 0.05) {
        audio.volume = Math.max(0, audio.volume - 0.05);
      } else {
        clearInterval(fadeOut);
        audio.pause();
        audio.volume = 0.3;
        audio.currentTime = 0;
      }
    }, 50);
    setIsPlaying(false);
  }, []);

  const pauseAmbient = useCallback(() => {
    ambientRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const resumeAmbient = useCallback(() => {
    if (!musicEnabled || !ambientRef.current) return;
    ambientRef.current.play().catch(() => {});
    setIsPlaying(true);
  }, [musicEnabled]);

  const playCompletion = useCallback(() => {
    if (!musicEnabled || !completionRef.current) return;
    completionRef.current.currentTime = 0;
    completionRef.current.play().catch(() => {});
  }, [musicEnabled]);

  const playTick = useCallback(() => {
    if (!musicEnabled || !tickRef.current) return;
    tickRef.current.currentTime = 0;
    tickRef.current.play().catch(() => {});
  }, [musicEnabled]);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (!next) {
        ambientRef.current?.pause();
        setIsPlaying(false);
      } else if (ambientRef.current && isPlaying) {
        ambientRef.current.play().catch(() => {});
      }
      return next;
    });
  }, [isPlaying]);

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
