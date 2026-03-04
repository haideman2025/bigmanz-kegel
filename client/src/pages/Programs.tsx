/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Programs page: vertical depth visualization showing all exercise levels.
 * Each level is a "depth zone" — gets progressively darker as you go deeper.
 */
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Lock, ChevronRight, Waves } from "lucide-react";
import { useExercise } from "@/contexts/ExerciseContext";
import BottomNav from "@/components/BottomNav";

// Program thumbnail images
const PROGRAM_THUMBS: Record<string, string> = {
  surface:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step1-find-muscle-d3Vu5oqzVWpxjbXFgpxVrQ.webp",
  shallow:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step2-squeeze-5EWVmAqnHqkKCBPDDJsNfQ.webp",
  mid:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-endurance-hold-5W7vXtjLve5guy9n87agBj.webp",
  deep:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-staircase-HmhcDU5xMCjfJfdWmoUYNF.webp",
  abyss:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-quick-squeeze-nrdc45tRGVSqgRNBNNHqJc.webp",
  hadal:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-posture-correct-cEgxA5jAf3iRvs4Lm4TE9L.webp",
};

export default function Programs() {
  const [, navigate] = useLocation();
  const { programs, isLevelUnlocked, progress } = useExercise();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m${secs > 0 ? ` ${secs}s` : ""}`;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-5">
        <div className="flex items-center gap-3 mb-1">
          <Waves className="w-5 h-5 text-[oklch(0.72_0.15_195)]" />
          <h1 className="text-xl font-bold text-foreground font-display">
            Chương Trình
          </h1>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Lặn sâu hơn. Mỗi cấp độ mở ra một vùng đại dương mới.
        </p>
      </div>

      {/* Depth visualization */}
      <div className="relative px-4">
        {/* Vertical depth line */}
        <div
          className="absolute left-[2.1rem] top-0 bottom-0 w-px"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.72 0.15 195 / 0.4), oklch(0.72 0.15 195 / 0.05))",
          }}
        />

        <div className="space-y-3">
          {programs.map((program, index) => {
            const unlocked = isLevelUnlocked(program.level);
            const isCurrent = program.level === progress.currentLevel;
            // Progressively darker backgrounds
            const darkness = 0.14 - index * 0.012;
            const bgColor = `oklch(${Math.max(darkness, 0.06)} 0.025 240)`;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
              >
                <button
                  onClick={() =>
                    unlocked && navigate(`/training/${program.id}`)
                  }
                  disabled={!unlocked}
                  className="w-full text-left active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-start gap-3">
                    {/* Depth dot */}
                    <div className="relative flex-shrink-0 mt-5">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center transition-all"
                        style={{
                          border: isCurrent
                            ? "2px solid oklch(0.72 0.15 195)"
                            : unlocked
                            ? "2px solid oklch(0.72 0.15 195 / 0.35)"
                            : "2px solid oklch(0.30 0.02 240)",
                          background: isCurrent
                            ? "oklch(0.72 0.15 195 / 0.2)"
                            : "transparent",
                          boxShadow: isCurrent
                            ? "0 0 10px oklch(0.72 0.15 195 / 0.4)"
                            : "none",
                        }}
                      >
                        {isCurrent && (
                          <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.72_0.15_195)]" />
                        )}
                      </div>
                    </div>

                    {/* Card */}
                    <div
                      className={`flex-1 rounded-xl p-4 transition-all duration-300 ${
                        !unlocked ? "opacity-35" : ""
                      }`}
                      style={{
                        backgroundColor: bgColor,
                        border: isCurrent
                          ? "1px solid oklch(0.72 0.15 195 / 0.3)"
                          : "1px solid oklch(0.22 0.03 240 / 0.5)",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-[10px] font-medium tracking-wider uppercase font-display"
                              style={{
                                color: unlocked
                                  ? "oklch(0.72 0.15 195 / 0.7)"
                                  : "oklch(0.40 0.03 240)",
                              }}
                            >
                              Level {program.level}
                            </span>
                            {isCurrent && (
                              <span
                                className="text-[9px] px-2 py-0.5 rounded-full font-medium font-display"
                                style={{
                                  background: "oklch(0.72 0.15 195 / 0.15)",
                                  color: "oklch(0.72 0.15 195)",
                                }}
                              >
                                HIỆN TẠI
                              </span>
                            )}
                          </div>
                          <h3 className="text-foreground font-semibold mt-1 font-display text-[15px]">
                            {program.nameVi}
                          </h3>
                          <p className="text-muted-foreground text-[11px] mt-0.5">
                            {program.depthLabel}
                          </p>
                          <div className="flex items-center gap-3 mt-2.5">
                            <span className="text-muted-foreground text-[11px]">
                              {formatTime(program.totalDuration)}
                            </span>
                            <span className="text-muted-foreground/30">·</span>
                            <span className="text-muted-foreground text-[11px]">
                              {program.reps} lần lặp
                            </span>
                            <span className="text-muted-foreground/30">·</span>
                            <span className="text-muted-foreground text-[11px]">
                              {program.steps.length} bước
                            </span>
                          </div>

                          {/* Step preview bars */}
                          {unlocked && (
                            <div className="flex items-center gap-1 mt-3">
                              {program.steps.map((step, i) => (
                                <div
                                  key={i}
                                  className="h-1 rounded-full"
                                  style={{
                                    width: `${Math.max(
                                      (step.duration /
                                        program.steps.reduce(
                                          (s, st) => s + st.duration,
                                          0
                                        )) *
                                        100,
                                      8
                                    )}%`,
                                    backgroundColor:
                                      step.type === "squeeze" ||
                                      step.type === "hold"
                                        ? "oklch(0.72 0.15 195 / 0.45)"
                                        : "oklch(0.30 0.02 240)",
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex-shrink-0 ml-3 flex items-center gap-2">
                          {/* Program thumbnail */}
                          {unlocked && PROGRAM_THUMBS[program.id] && (
                            <div
                              className="w-14 h-14 rounded-lg overflow-hidden"
                              style={{
                                border: "1px solid oklch(0.22 0.03 240 / 0.3)",
                              }}
                            >
                              <img
                                src={PROGRAM_THUMBS[program.id]}
                                alt={program.nameVi}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          )}
                          {unlocked ? (
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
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

      {/* Unlock hint */}
      <div className="px-4 mt-6">
        <div
          className="rounded-xl p-4"
          style={{
            background: "oklch(0.12 0.02 240 / 0.5)",
            border: "1px solid oklch(0.22 0.03 240 / 0.3)",
          }}
        >
          <p className="text-muted-foreground text-xs text-center leading-relaxed">
            Hoàn thành{" "}
            <span
              className="font-medium"
              style={{ color: "oklch(0.72 0.15 195)" }}
            >
              3 phiên tập
            </span>{" "}
            ở mỗi cấp độ để mở khóa cấp tiếp theo.
            <br />
            <span className="text-muted-foreground/60 italic">
              Sức mạnh đến từ chiều sâu.
            </span>
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
