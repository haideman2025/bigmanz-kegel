/**
 * DESIGN: Deep Current — Men's Health Platform
 * Programs page: 3 category tabs (Kegel, Thiền thở, Thể lực)
 * Each category shows its programs with depth visualization.
 */
import { useLocation, useSearch } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronRight, Dumbbell, Brain, Waves, ExternalLink } from "lucide-react";
import { useExercise, type TrainingCategory } from "@/contexts/ExerciseContext";
import BottomNav from "@/components/BottomNav";

const CDN = {
  findMuscle: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step1-find-muscle-gvUxFYCLjWKPtEE5pVEbSn.png",
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step2-squeeze-2rjZJnhqPRFdFkPrjqTvPT.png",
  endurance: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-endurance-hold-bBhXLN2XFCqFnCcqN2JMQH.png",
  staircase: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-staircase-dxkfJqGkGXJjZXDqJJcXVP.png",
  quickSqueeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-quick-squeeze-4aCVbLMRKuT2xGBwGjfCjp.png",
  posture: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-posture-correct-5JHxwNKDdKSJJBfqmqwHKi.png",
  meditation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/meditation-guide-AaWGbPxF5C9qWJNrHXAvQU.webp",
  breathing: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step5-breathing-kZjCuAjTpXp3pJALVjJVmh.png",
  positions: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-positions-guide-2ypyaLRQzSCNJcVpKBRzuX.png",
};

const PROGRAM_THUMBS: Record<string, string> = {
  surface: CDN.findMuscle,
  shallow: CDN.squeeze,
  twilight: CDN.endurance,
  midnight: CDN.staircase,
  abyssal: CDN.quickSqueeze,
  hadal: CDN.posture,
  "calm-breath": CDN.breathing,
  "box-breathing": CDN.meditation,
  "power-breath": CDN.breathing,
  "pelvic-bridge": CDN.posture,
  "deep-squat": CDN.positions,
  "plank-kegel": CDN.staircase,
};

const TABS: { id: TrainingCategory; label: string; icon: React.ReactNode; color: string }[] = [
  { id: "kegel", label: "Kegel", icon: <Waves className="w-3.5 h-3.5" />, color: "oklch(0.72 0.15 195)" },
  { id: "meditation", label: "Thiền thở", icon: <Brain className="w-3.5 h-3.5" />, color: "oklch(0.70 0.14 160)" },
  { id: "bodyweight", label: "Thể lực", icon: <Dumbbell className="w-3.5 h-3.5" />, color: "oklch(0.75 0.12 80)" },
];

export default function Programs() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const { kegelPrograms, meditationPrograms, bodyweightPrograms, isLevelUnlocked, progress } = useExercise();

  // Parse tab from URL query
  const params = new URLSearchParams(searchString);
  const initialTab = (params.get("tab") as TrainingCategory) || "kegel";
  const [activeTab, setActiveTab] = useState<TrainingCategory>(initialTab);

  useEffect(() => {
    const p = new URLSearchParams(searchString);
    const tab = p.get("tab") as TrainingCategory;
    if (tab && ["kegel", "meditation", "bodyweight"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchString]);

  const getPrograms = () => {
    switch (activeTab) {
      case "kegel": return kegelPrograms;
      case "meditation": return meditationPrograms;
      case "bodyweight": return bodyweightPrograms;
    }
  };

  const currentTab = TABS.find(t => t.id === activeTab)!;
  const programs = getPrograms();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m${secs > 0 ? ` ${secs}s` : ""}`;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-3">
        <h1 className="text-xl font-bold text-foreground font-display">Chương Trình</h1>
        <p className="text-muted-foreground text-xs mt-1">
          Chọn danh mục và bắt đầu hành trình của bạn
        </p>
      </div>

      {/* Category Tabs */}
      <div className="px-4 mb-4">
        <div className="flex gap-2 p-1 rounded-xl" style={{ background: "oklch(0.12 0.02 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium font-display transition-all duration-300"
              style={{
                background: activeTab === tab.id ? `${tab.color}15` : "transparent",
                color: activeTab === tab.id ? tab.color : "oklch(0.55 0.03 240)",
                border: activeTab === tab.id ? `1px solid ${tab.color}30` : "1px solid transparent",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Programs List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.25 }}
          className="px-4"
        >
          {/* Depth line for kegel */}
          <div className="relative">
            {activeTab === "kegel" && (
              <div
                className="absolute left-[1.1rem] top-0 bottom-0 w-px"
                style={{
                  background: "linear-gradient(to bottom, oklch(0.72 0.15 195 / 0.4), oklch(0.72 0.15 195 / 0.05))",
                }}
              />
            )}

            <div className="space-y-2.5">
              {programs.map((program, index) => {
                const unlocked = activeTab === "kegel" ? isLevelUnlocked(program.level) : true;
                const isCurrent = activeTab === "kegel" && program.level === progress.currentLevel;
                const darkness = activeTab === "kegel" ? 0.14 - index * 0.012 : 0.14;
                const bgColor = `oklch(${Math.max(darkness, 0.06)} 0.025 240)`;

                return (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => unlocked && navigate(`/training/${program.id}`)}
                      disabled={!unlocked}
                      className="w-full text-left active:scale-[0.99] transition-transform"
                    >
                      <div className={`flex items-start gap-3 ${activeTab !== "kegel" ? "pl-0" : ""}`}>
                        {/* Depth dot for kegel */}
                        {activeTab === "kegel" && (
                          <div className="relative flex-shrink-0 mt-5">
                            <div
                              className="w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all"
                              style={{
                                border: isCurrent ? `2px solid ${currentTab.color}` : unlocked ? `2px solid ${currentTab.color}50` : "2px solid oklch(0.30 0.02 240)",
                                background: isCurrent ? `${currentTab.color}20` : "transparent",
                                boxShadow: isCurrent ? `0 0 10px ${currentTab.color}40` : "none",
                              }}
                            >
                              {isCurrent && <div className="w-1 h-1 rounded-full" style={{ background: currentTab.color }} />}
                            </div>
                          </div>
                        )}

                        {/* Card */}
                        <div
                          className={`flex-1 rounded-xl p-3.5 transition-all duration-300 ${!unlocked ? "opacity-35" : ""}`}
                          style={{
                            backgroundColor: bgColor,
                            border: isCurrent ? `1px solid ${currentTab.color}30` : "1px solid oklch(0.22 0.03 240 / 0.5)",
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-medium tracking-wider uppercase font-display" style={{ color: unlocked ? `${currentTab.color}90` : "oklch(0.40 0.03 240)" }}>
                                  {activeTab === "kegel" ? `Level ${program.level}` : program.depthLabel}
                                </span>
                                {isCurrent && (
                                  <span className="text-[9px] px-2 py-0.5 rounded-full font-medium font-display" style={{ background: `${currentTab.color}15`, color: currentTab.color }}>
                                    HIỆN TẠI
                                  </span>
                                )}
                              </div>
                              <h3 className="text-foreground font-semibold mt-1 font-display text-[14px]">
                                {program.nameVi}
                              </h3>
                              <p className="text-muted-foreground text-[11px] mt-0.5 line-clamp-2">
                                {program.description}
                              </p>
                              <div className="flex items-center gap-3 mt-2">
                                <span className="text-muted-foreground text-[10px]">{formatTime(program.totalDuration)}</span>
                                <span className="text-muted-foreground/30">·</span>
                                <span className="text-muted-foreground text-[10px]">{program.reps} lần lặp</span>
                                <span className="text-muted-foreground/30">·</span>
                                <span className="text-muted-foreground text-[10px]">{program.steps.length} bước</span>
                              </div>

                              {/* Product tip */}
                              {program.productTip && unlocked && (
                                <div className="mt-2 flex items-start gap-1.5 px-2 py-1.5 rounded-lg" style={{ background: "oklch(0.72 0.15 195 / 0.05)", border: "1px solid oklch(0.72 0.15 195 / 0.1)" }}>
                                  <ExternalLink className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.15 195 / 0.5)" }} />
                                  <p className="text-[9px] leading-relaxed" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
                                    {program.productTip}
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className="flex-shrink-0 ml-3 flex items-center gap-2">
                              {unlocked && PROGRAM_THUMBS[program.id] && (
                                <div className="w-12 h-12 rounded-lg overflow-hidden" style={{ border: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
                                  <img src={PROGRAM_THUMBS[program.id]} alt={program.nameVi} className="w-full h-full object-cover" loading="lazy" />
                                </div>
                              )}
                              {unlocked ? (
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                              ) : (
                                <Lock className="w-4 h-4 text-muted-foreground/40" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Unlock hint for kegel */}
          {activeTab === "kegel" && (
            <div className="mt-4">
              <div className="rounded-xl p-3" style={{ background: "oklch(0.12 0.02 240 / 0.5)", border: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
                <p className="text-muted-foreground text-[11px] text-center leading-relaxed">
                  Hoàn thành <span className="font-medium" style={{ color: currentTab.color }}>3 phiên tập</span> ở mỗi cấp độ để mở khóa cấp tiếp theo.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
