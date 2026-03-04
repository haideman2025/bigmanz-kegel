/**
 * Onboarding Welcome Flow - shown after first registration
 * 3-step intro: Welcome → 3 Pillars → Get Started
 * Inspired by The Coach App's progressive disclosure
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Brain, BookOpen, ChevronRight, Sparkles } from "lucide-react";

interface OnboardingProps {
  userName?: string;
  onComplete: () => void;
}

const STEPS = [
  {
    id: "welcome",
    title: "Chào mừng đến với",
    highlight: "DEPTH TRAINING",
    subtitle: "Hành trình xây dựng nền tảng sức khỏe nam giới bắt đầu từ đây",
    icon: null,
  },
  {
    id: "pillars",
    title: "3 Trụ cột sức khỏe",
    highlight: "THÂN · TÂM · TRÍ",
    subtitle: "Phương pháp toàn diện kết hợp tập luyện thể chất, thiền thở, và kiến thức khoa học",
    icon: null,
    pillars: [
      {
        icon: <Dumbbell className="w-5 h-5" />,
        name: "THÂN",
        desc: "Kegel & thể lực sàn chậu",
        color: "oklch(0.72 0.15 195)",
      },
      {
        icon: <Brain className="w-5 h-5" />,
        name: "TÂM",
        desc: "Thiền thở & kiểm soát tâm trí",
        color: "oklch(0.70 0.14 160)",
      },
      {
        icon: <BookOpen className="w-5 h-5" />,
        name: "TRÍ",
        desc: "Kiến thức & dinh dưỡng",
        color: "oklch(0.75 0.12 80)",
      },
    ],
  },
  {
    id: "start",
    title: "Lộ trình cá nhân hóa",
    highlight: "Dành riêng cho bạn",
    subtitle: "Dựa trên kết quả đánh giá, chúng tôi đã chuẩn bị chương trình 12 tuần phù hợp với thể trạng của bạn",
    icon: <Sparkles className="w-8 h-8" />,
  },
];

export default function Onboarding({ userName, onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const currentStep = STEPS[step];

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("bigmanz_onboarded", "1");
      onComplete();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ background: "oklch(0.08 0.02 240)" }}
    >
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-2 pt-[max(1.5rem,env(safe-area-inset-top))] pb-4">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="h-1 rounded-full transition-all duration-500"
            style={{
              width: i === step ? "24px" : "8px",
              background:
                i === step
                  ? "oklch(0.72 0.15 195)"
                  : i < step
                  ? "oklch(0.72 0.15 195 / 0.4)"
                  : "oklch(0.25 0.03 240)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="text-center w-full"
          >
            {/* Step 0: Welcome */}
            {currentStep.id === "welcome" && (
              <>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mb-8"
                >
                  <div
                    className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-6"
                    style={{
                      background: "oklch(0.72 0.15 195 / 0.1)",
                      border: "1px solid oklch(0.72 0.15 195 / 0.25)",
                      boxShadow: "0 0 40px oklch(0.72 0.15 195 / 0.15)",
                    }}
                  >
                    <span className="text-3xl font-black font-display" style={{ color: "oklch(0.72 0.15 195)" }}>
                      D
                    </span>
                  </div>
                </motion.div>

                <p className="text-muted-foreground text-sm mb-1">
                  {userName ? `Xin chào ${userName},` : "Xin chào,"}
                </p>
                <h1 className="text-lg text-foreground/80 font-display mb-1">
                  {currentStep.title}
                </h1>
                <h2
                  className="text-3xl font-black font-display tracking-tight"
                  style={{
                    color: "oklch(0.72 0.15 195)",
                    textShadow: "0 0 30px oklch(0.72 0.15 195 / 0.3)",
                  }}
                >
                  {currentStep.highlight}
                </h2>
                <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-[280px] mx-auto">
                  {currentStep.subtitle}
                </p>

                <p
                  className="text-[10px] font-display tracking-[0.3em] uppercase mt-8"
                  style={{ color: "oklch(0.72 0.15 195 / 0.4)" }}
                >
                  BIG MANZ · FOR THE BIG THINGS
                </p>
              </>
            )}

            {/* Step 1: 3 Pillars */}
            {currentStep.id === "pillars" && currentStep.pillars && (
              <>
                <h2 className="text-xl font-bold font-display text-foreground mb-2">
                  {currentStep.title}
                </h2>
                <p
                  className="text-lg font-black font-display tracking-wider mb-2"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  {currentStep.highlight}
                </p>
                <p className="text-muted-foreground text-xs mb-8 max-w-[280px] mx-auto leading-relaxed">
                  {currentStep.subtitle}
                </p>

                <div className="space-y-3 max-w-[320px] mx-auto">
                  {currentStep.pillars.map((pillar, i) => (
                    <motion.div
                      key={pillar.name}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.15 }}
                      className="flex items-center gap-4 rounded-xl p-3.5 text-left"
                      style={{
                        background: `${pillar.color}08`,
                        border: `1px solid ${pillar.color}20`,
                      }}
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${pillar.color}15`,
                          border: `1px solid ${pillar.color}30`,
                        }}
                      >
                        <div style={{ color: pillar.color }}>{pillar.icon}</div>
                      </div>
                      <div>
                        <p className="text-sm font-bold font-display" style={{ color: pillar.color }}>
                          {pillar.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">{pillar.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* Step 2: Get Started */}
            {currentStep.id === "start" && (
              <>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-6"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.1)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.25)",
                    boxShadow: "0 0 40px oklch(0.72 0.15 195 / 0.2)",
                  }}
                >
                  <div style={{ color: "oklch(0.72 0.15 195)" }}>{currentStep.icon}</div>
                </motion.div>

                <h2 className="text-xl font-bold font-display text-foreground mb-1">
                  {currentStep.title}
                </h2>
                <p
                  className="text-lg font-black font-display"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  {currentStep.highlight}
                </p>
                <p className="text-muted-foreground text-xs mt-4 leading-relaxed max-w-[280px] mx-auto">
                  {currentStep.subtitle}
                </p>

                {/* Features list */}
                <div className="mt-6 space-y-2 max-w-[280px] mx-auto text-left">
                  {[
                    "11 chương trình tập luyện đa dạng",
                    "Hướng dẫn trực quan từng động tác",
                    "Theo dõi tiến trình & thành tích",
                    "Gợi ý sản phẩm phù hợp thể trạng",
                  ].map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: "oklch(0.72 0.15 195)" }}
                      />
                      <p className="text-[12px] text-foreground/70">{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div className="px-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-semibold font-display text-sm flex items-center justify-center gap-2 transition-all"
          style={{
            background: "oklch(0.72 0.15 195 / 0.15)",
            border: "1px solid oklch(0.72 0.15 195 / 0.3)",
            color: "oklch(0.72 0.15 195)",
          }}
        >
          {step < STEPS.length - 1 ? (
            <>
              Tiếp tục <ChevronRight className="w-4 h-4" />
            </>
          ) : (
            "BẮT ĐẦU HÀNH TRÌNH"
          )}
        </motion.button>

        {step === 0 && (
          <button
            onClick={() => {
              localStorage.setItem("bigmanz_onboarded", "1");
              onComplete();
            }}
            className="w-full mt-3 py-2 text-muted-foreground/50 text-[11px] font-display"
          >
            Bỏ qua
          </button>
        )}
      </div>
    </div>
  );
}

export function useOnboarding() {
  const isOnboarded = localStorage.getItem("bigmanz_onboarded") === "1";
  return { isOnboarded };
}
