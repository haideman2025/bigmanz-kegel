/**
 * AudioControls: Floating audio control panel
 * Shows volume slider, ambient scene selector, voice toggle, and mute
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2, VolumeX, Music, Mic, MicOff, ChevronUp, ChevronDown,
  Waves, CloudRain, TreePine, Moon, Radio, X,
} from "lucide-react";
import { useAudioPlayer, SCENE_LABELS, type AmbientScene } from "@/hooks/useAudioPlayer";

const SCENE_ICONS: Record<AmbientScene, React.ReactNode> = {
  ocean: <Waves className="w-4 h-4" />,
  rain: <CloudRain className="w-4 h-4" />,
  forest: <TreePine className="w-4 h-4" />,
  night: <Moon className="w-4 h-4" />,
  whitenoise: <Radio className="w-4 h-4" />,
  none: <X className="w-4 h-4" />,
};

export default function AudioControls() {
  const [expanded, setExpanded] = useState(false);
  const audio = useAudioPlayer();

  return (
    <div className="fixed bottom-20 right-3 z-40">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-2 rounded-2xl p-4 w-64"
            style={{
              background: "rgba(10, 14, 20, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0, 212, 170, 0.15)",
            }}
          >
            {/* Volume */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60 uppercase tracking-wider">Âm lượng</span>
                <span className="text-xs text-teal-400 font-mono">{Math.round(audio.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(audio.volume * 100)}
                onChange={(e) => audio.setVolume(parseInt(e.target.value) / 100)}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #00d4aa ${audio.volume * 100}%, rgba(255,255,255,0.1) ${audio.volume * 100}%)`,
                }}
              />
            </div>

            {/* Ambient Scene */}
            <div className="mb-4">
              <span className="text-xs text-white/60 uppercase tracking-wider block mb-2">Âm thanh nền</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(SCENE_LABELS) as AmbientScene[]).map((scene) => (
                  <button
                    key={scene}
                    onClick={() => {
                      audio.setScene(scene);
                      if (scene !== "none" && !audio.isPlaying) {
                        audio.startAmbient(scene);
                      }
                      if (scene === "none") {
                        audio.stopAmbient();
                      }
                    }}
                    className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg text-[10px] transition-all ${
                      audio.scene === scene
                        ? "bg-teal-500/20 text-teal-400 ring-1 ring-teal-500/30"
                        : "bg-white/5 text-white/50 hover:bg-white/10"
                    }`}
                  >
                    {SCENE_ICONS[scene]}
                    <span>{SCENE_LABELS[scene]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Voice Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/60 uppercase tracking-wider">Giọng nói hướng dẫn</span>
              <button
                onClick={audio.toggleVoice}
                className={`p-1.5 rounded-lg transition-all ${
                  audio.voiceEnabled
                    ? "bg-teal-500/20 text-teal-400"
                    : "bg-white/5 text-white/40"
                }`}
              >
                {audio.voiceEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <div className="flex gap-2 justify-end">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all"
          style={{
            background: audio.musicEnabled
              ? "linear-gradient(135deg, rgba(0,212,170,0.3), rgba(0,150,120,0.3))"
              : "rgba(255,255,255,0.08)",
            border: `1px solid ${audio.musicEnabled ? "rgba(0,212,170,0.3)" : "rgba(255,255,255,0.1)"}`,
          }}
        >
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-white/80" />
          ) : (
            <Music className="w-4 h-4 text-white/80" />
          )}
        </button>
        <button
          onClick={audio.toggleMusic}
          className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all"
          style={{
            background: audio.musicEnabled
              ? "rgba(0,212,170,0.15)"
              : "rgba(255,60,60,0.15)",
            border: `1px solid ${audio.musicEnabled ? "rgba(0,212,170,0.2)" : "rgba(255,60,60,0.2)"}`,
          }}
        >
          {audio.musicEnabled ? (
            <Volume2 className="w-4 h-4 text-teal-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-red-400" />
          )}
        </button>
      </div>
    </div>
  );
}
