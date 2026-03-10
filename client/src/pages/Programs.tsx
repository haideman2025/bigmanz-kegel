/**
 * DESIGN: Deep Current — Men's Health Platform
 * Programs page: 4 category tabs (Kegel, Thiền thở, Thể lực, Giãn cơ)
 * Now with ProgramDetailSheet for detailed visual guides before training.
 * Tap a program → opens guide sheet → "BẮT ĐẦU TẬP" navigates to training.
 * Giãn cơ tab fetches stretch programs from server and navigates to /stretch.
 */
import { useLocation, useSearch } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronRight, Dumbbell, Brain, Waves, ExternalLink, BookOpen, StretchHorizontal, Calendar, Play } from "lucide-react";
import { useExercise, type TrainingCategory } from "@/contexts/ExerciseContext";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { PROGRAM_IMAGES } from "@/components/ProgramGuide";
import { ProgramDetailSheet } from "@/components/ProgramGuide";

type ExtendedTab = TrainingCategory | "stretch";

const TABS: { id: ExtendedTab; label: string; icon: React.ReactNode; color: string }[] = [
  { id: "kegel", label: "Kegel", icon: <Waves className="w-3.5 h-3.5" />, color: "oklch(0.72 0.15 195)" },
  { id: "meditation", label: "Thiền thở", icon: <Brain className="w-3.5 h-3.5" />, color: "oklch(0.70 0.14 160)" },
  { id: "bodyweight", label: "Thể lực", icon: <Dumbbell className="w-3.5 h-3.5" />, color: "oklch(0.75 0.12 80)" },
  { id: "stretch", label: "Giãn cơ", icon: <StretchHorizontal className="w-3.5 h-3.5" />, color: "oklch(0.70 0.16 330)" },
];

const DIFFICULTY_MAP: Record<string, { label: string; color: string }> = {
  beginner: { label: "Cơ bản", color: "oklch(0.70 0.16 145)" },
  intermediate: { label: "Trung bình", color: "oklch(0.75 0.12 80)" },
  advanced: { label: "Nâng cao", color: "oklch(0.65 0.18 20)" },
};

export default function Programs() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const { kegelPrograms, meditationPrograms, bodyweightPrograms, isLevelUnlocked, progress } = useExercise();
  const { isAuthenticated } = useAuth();

  const params = new URLSearchParams(searchString);
  const initialTab = (params.get("tab") as ExtendedTab) || "kegel";
  const [activeTab, setActiveTab] = useState<ExtendedTab>(initialTab);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  // Fetch stretch programs from server
  const { data: stretchPrograms, isLoading: stretchLoading } = trpc.stretch.programs.useQuery(undefined, {
    enabled: activeTab === "stretch",
  });

  useEffect(() => {
    const p = new URLSearchParams(searchString);
    const tab = p.get("tab") as ExtendedTab;
    if (tab && ["kegel", "meditation", "bodyweight", "stretch"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchString]);

  const getPrograms = () => {
    switch (activeTab) {
      case "kegel": return kegelPrograms;
      case "meditation": return meditationPrograms;
      case "bodyweight": return bodyweightPrograms;
      default: return [];
    }
  };

  const currentTab = TABS.find(t => t.id === activeTab)!;
  const programs = getPrograms();
  const allPrograms = [...kegelPrograms, ...meditationPrograms, ...bodyweightPrograms];
  const selectedProgram = selectedProgramId ? allPrograms.find(p => p.id === selectedProgramId) : null;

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
        <div className="flex gap-1.5 p-1 rounded-xl" style={{ background: "oklch(0.12 0.02 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-[10px] font-medium font-display transition-all duration-300"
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
        {activeTab !== "stretch" ? (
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
                  const programImage = PROGRAM_IMAGES[program.id];

                  return (
                    <motion.div
                      key={program.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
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
                          className={`flex-1 rounded-xl overflow-hidden transition-all duration-300 ${!unlocked ? "opacity-35" : ""}`}
                          style={{
                            backgroundColor: bgColor,
                            border: isCurrent ? `1px solid ${currentTab.color}30` : "1px solid oklch(0.22 0.03 240 / 0.5)",
                          }}
                        >
                          {/* Program hero image thumbnail */}
                          {unlocked && programImage && (
                            <button
                              onClick={() => setSelectedProgramId(program.id)}
                              className="w-full relative overflow-hidden active:opacity-90 transition-opacity"
                              style={{ maxHeight: "120px" }}
                            >
                              <img
                                src={programImage}
                                alt={program.nameVi}
                                className="w-full h-[120px] object-cover"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.02_240)] via-transparent to-transparent" />
                              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-lg backdrop-blur-md" style={{ background: "oklch(0.10 0.02 240 / 0.7)", border: `1px solid ${currentTab.color}30` }}>
                                <BookOpen className="w-3 h-3" style={{ color: currentTab.color }} />
                                <span className="text-[9px] font-medium font-display" style={{ color: currentTab.color }}>Xem hướng dẫn</span>
                              </div>
                            </button>
                          )}

                          <div className="p-3.5">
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

                              <div className="flex-shrink-0 ml-3 flex items-center">
                                {unlocked ? (
                                  <button
                                    onClick={() => navigate(`/training/${program.id}`)}
                                    className="w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-transform"
                                    style={{
                                      background: `${currentTab.color}12`,
                                      border: `1px solid ${currentTab.color}25`,
                                    }}
                                  >
                                    <ChevronRight className="w-5 h-5" style={{ color: currentTab.color }} />
                                  </button>
                                ) : (
                                  <Lock className="w-4 h-4 text-muted-foreground/40" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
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
        ) : (
          /* STRETCH TAB */
          <motion.div
            key="stretch"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className="px-4"
          >
            {stretchLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-28 rounded-xl animate-pulse" style={{ background: "oklch(0.14 0.025 240)" }} />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {/* Intro banner */}
                <div className="rounded-xl p-4" style={{ background: "linear-gradient(135deg, oklch(0.15 0.04 330), oklch(0.12 0.02 240))", border: "1px solid oklch(0.70 0.16 330 / 0.2)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <StretchHorizontal className="w-4 h-4" style={{ color: "oklch(0.70 0.16 330)" }} />
                    <span className="text-xs font-semibold font-display" style={{ color: "oklch(0.70 0.16 330)" }}>
                      Giãn Cơ & Linh Hoạt
                    </span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Chương trình 28 ngày với 50+ bài tập giãn cơ chuyên sâu. Làm bài đánh giá để nhận chương trình phù hợp.
                  </p>
                  <button
                    onClick={() => navigate("/stretch/assessment")}
                    className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium font-display transition-all active:scale-95"
                    style={{
                      background: "oklch(0.70 0.16 330 / 0.15)",
                      border: "1px solid oklch(0.70 0.16 330 / 0.3)",
                      color: "oklch(0.70 0.16 330)",
                    }}
                  >
                    <Play className="w-3 h-3" />
                    Làm bài đánh giá
                  </button>
                </div>

                {/* Stretch programs list */}
                {stretchPrograms?.map((program, index) => {
                  const diff = DIFFICULTY_MAP[program.difficulty] ?? DIFFICULTY_MAP.beginner;
                  const focusAreas = (program.focusAreas as string[] | null) ?? [];

                  return (
                    <motion.div
                      key={program.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.06 }}
                    >
                      <div
                        className="rounded-xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
                        style={{
                          backgroundColor: "oklch(0.14 0.025 240)",
                          border: "1px solid oklch(0.22 0.03 240 / 0.5)",
                        }}
                        onClick={() => navigate(`/stretch?program=${program.id}`)}
                      >
                        <div className="p-3.5">
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-medium tracking-wider uppercase font-display" style={{ color: diff.color }}>
                                  {diff.label}
                                </span>
                                <span className="text-[10px] text-muted-foreground/50 flex items-center gap-0.5">
                                  <Calendar className="w-3 h-3" />
                                  {program.durationDays} ngày
                                </span>
                              </div>
                              <h3 className="text-foreground font-semibold mt-1 font-display text-[14px]">
                                {program.nameVi}
                              </h3>
                              <p className="text-muted-foreground text-[11px] mt-0.5 line-clamp-2">
                                {program.description}
                              </p>

                              {/* Focus areas */}
                              {focusAreas.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {focusAreas.map(area => (
                                    <span
                                      key={area}
                                      className="text-[9px] px-1.5 py-0.5 rounded-full"
                                      style={{
                                        background: "oklch(0.70 0.16 330 / 0.08)",
                                        color: "oklch(0.70 0.16 330 / 0.7)",
                                        border: "1px solid oklch(0.70 0.16 330 / 0.15)",
                                      }}
                                    >
                                      {area === "full_body" ? "Toàn thân" :
                                       area === "hips" ? "Hông" :
                                       area === "legs" ? "Chân" :
                                       area === "back" ? "Lưng" :
                                       area === "shoulders" ? "Vai" :
                                       area === "neck" ? "Cổ" : area}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="flex-shrink-0 ml-3">
                              <button
                                className="w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-transform"
                                style={{
                                  background: "oklch(0.70 0.16 330 / 0.12)",
                                  border: "1px solid oklch(0.70 0.16 330 / 0.25)",
                                }}
                              >
                                <ChevronRight className="w-5 h-5" style={{ color: "oklch(0.70 0.16 330)" }} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Bottom hint */}
                <div className="mt-2">
                  <div className="rounded-xl p-3" style={{ background: "oklch(0.12 0.02 240 / 0.5)", border: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
                    <p className="text-muted-foreground text-[11px] text-center leading-relaxed">
                      Mỗi chương trình gồm <span className="font-medium" style={{ color: "oklch(0.70 0.16 330)" }}>28 ngày</span> với bài tập tăng dần độ khó. 7 ngày đầu miễn phí.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Program Detail Sheet */}
      <AnimatePresence>
        {selectedProgram && (
          <ProgramDetailSheet
            programId={selectedProgram.id}
            programName={selectedProgram.name}
            programNameVi={selectedProgram.nameVi}
            programDescription={selectedProgram.description}
            totalDuration={selectedProgram.totalDuration}
            reps={selectedProgram.reps}
            stepsCount={selectedProgram.steps.length}
            category={selectedProgram.category}
            onClose={() => setSelectedProgramId(null)}
            onStart={() => {
              setSelectedProgramId(null);
              navigate(`/training/${selectedProgram.id}`);
            }}
          />
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
