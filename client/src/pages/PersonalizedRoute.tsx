/**
 * PersonalizedRoute: Post-Assessment Guided Flow
 * Shows a 3-step personalized journey instead of dumping user on Home
 * Step 1: First Kegel session (5 min)
 * Step 2: First Meditation/Breathing (3 min)
 * Step 3: First Academy lesson
 * Each step has clear CTA and progress indicator
 */
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, CheckCircle2, Dumbbell, Brain, BookOpen,
  Sparkles, ArrowRight, Home, Trophy, Flame, Target,
  Clock, Zap, Heart, Shield, Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { loadAssessment, type AssessmentAnswers } from "./Assessment";

const STORAGE_KEY = "bigmanz_guided_flow";

interface FlowState {
  step1Done: boolean;
  step2Done: boolean;
  step3Done: boolean;
  dismissed: boolean;
}

function loadFlowState(): FlowState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return { step1Done: false, step2Done: false, step3Done: false, dismissed: false };
}

function saveFlowState(state: FlowState) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

export function markGuidedStep(step: 1 | 2 | 3) {
  const state = loadFlowState();
  if (step === 1) state.step1Done = true;
  if (step === 2) state.step2Done = true;
  if (step === 3) state.step3Done = true;
  saveFlowState(state);
}

export function isGuidedFlowComplete(): boolean {
  const state = loadFlowState();
  return state.dismissed || (state.step1Done && state.step2Done && state.step3Done);
}

export function hasStartedGuidedFlow(): boolean {
  const state = loadFlowState();
  return state.step1Done || state.step2Done || state.step3Done;
}

interface StepConfig {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  duration: string;
  benefit: string;
  route: string;
  cta: string;
}

function getSteps(answers: AssessmentAnswers | null): StepConfig[] {
  const programId = answers?.experienceLevel === "never" ? "surface"
    : answers?.experienceLevel === "tried" ? "shallow"
    : answers?.experienceLevel === "regular" ? "twilight"
    : "midnight";

  return [
    {
      id: 1,
      title: "Bài tập Kegel đầu tiên",
      subtitle: "THÂN — Nền tảng sức khỏe",
      description: "Bắt đầu với bài tập cơ bản phù hợp với trình độ của bạn. Chỉ cần 5 phút mỗi ngày để xây dựng nền tảng vững chắc.",
      icon: <Dumbbell className="w-6 h-6" />,
      iconBg: "oklch(0.72 0.15 195)",
      duration: "5 phút",
      benefit: "Tăng cường cơ sàn chậu",
      route: `/training/${programId}`,
      cta: "Bắt đầu tập",
    },
    {
      id: 2,
      title: "Thiền thở thư giãn",
      subtitle: "TÂM — Cân bằng tinh thần",
      description: "Phiên thiền ngắn giúp bạn thư giãn, giảm stress và tăng tập trung. Âm thanh sóng biển sẽ đồng hành cùng bạn.",
      icon: <Brain className="w-6 h-6" />,
      iconBg: "oklch(0.65 0.18 280)",
      duration: "3 phút",
      benefit: "Giảm stress, tăng tập trung",
      route: "/meditation",
      cta: "Bắt đầu thiền",
    },
    {
      id: 3,
      title: "Bài học đầu tiên",
      subtitle: "TRÍ — Kiến thức nền tảng",
      description: "Hiểu rõ cơ thể mình là bước đầu tiên. Bài học ngắn gọn, dễ hiểu với hình ảnh minh họa chuyên nghiệp.",
      icon: <BookOpen className="w-6 h-6" />,
      iconBg: "oklch(0.70 0.15 60)",
      duration: "5 phút đọc",
      benefit: "Hiểu cơ thể, tập đúng cách",
      route: "/academy",
      cta: "Đọc bài học",
    },
  ];
}

export default function PersonalizedRoute() {
  const [, navigate] = useLocation();
  const [flowState, setFlowState] = useState(loadFlowState);
  const [activeStep, setActiveStep] = useState(0);
  const answers = loadAssessment();
  const steps = getSteps(answers);

  useEffect(() => {
    // Find first incomplete step
    if (flowState.step1Done && !flowState.step2Done) setActiveStep(1);
    else if (flowState.step1Done && flowState.step2Done && !flowState.step3Done) setActiveStep(2);
    else setActiveStep(0);
  }, [flowState]);

  const completedCount = [flowState.step1Done, flowState.step2Done, flowState.step3Done].filter(Boolean).length;
  const allDone = completedCount === 3;

  const handleStepClick = (step: StepConfig) => {
    navigate(step.route);
  };

  const handleSkip = () => {
    const newState = { ...flowState, dismissed: true };
    saveFlowState(newState);
    navigate("/");
  };

  const handleGoHome = () => {
    const newState = { ...flowState, dismissed: true };
    saveFlowState(newState);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.15 195 / 0.06) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, oklch(0.65 0.18 280 / 0.04) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 px-5 pt-12 pb-8 max-w-md mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
            style={{ background: "oklch(0.72 0.15 195 / 0.1)", border: "1px solid oklch(0.72 0.15 195 / 0.2)" }}>
            <Sparkles className="w-3.5 h-3.5" style={{ color: "oklch(0.72 0.15 195)" }} />
            <span className="text-[11px] font-medium" style={{ color: "oklch(0.72 0.15 195)" }}>
              Lộ trình cá nhân hóa
            </span>
          </div>
          <h1 className="text-xl font-bold text-foreground font-display mb-2">
            3 bước khởi đầu
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Hoàn thành 3 bước đơn giản để bắt đầu hành trình phát triển bản thân
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Tiến trình</span>
            <span className="text-xs font-medium" style={{ color: "oklch(0.72 0.15 195)" }}>
              {completedCount}/3 hoàn thành
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "oklch(0.15 0.02 240)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.65 0.18 280))" }}
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Steps */}
        <div className="space-y-4 mb-8">
          {steps.map((step, index) => {
            const isDone = index === 0 ? flowState.step1Done
              : index === 1 ? flowState.step2Done
              : flowState.step3Done;
            const isActive = index === activeStep && !isDone;
            const isLocked = index > activeStep && !isDone;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.15 }}
              >
                <div
                  className={`relative rounded-2xl p-4 transition-all ${
                    isDone ? "opacity-70" : isActive ? "ring-1" : "opacity-50"
                  }`}
                  style={{
                    background: isDone
                      ? "oklch(0.15 0.02 195 / 0.3)"
                      : isActive
                      ? "oklch(0.12 0.02 240 / 0.8)"
                      : "oklch(0.10 0.01 240 / 0.5)",
                    border: `1px solid ${isDone ? "oklch(0.72 0.15 195 / 0.2)" : isActive ? "oklch(0.72 0.15 195 / 0.3)" : "oklch(0.20 0.02 240 / 0.3)"}`,
                    ...(isActive ? { boxShadow: "0 0 30px oklch(0.72 0.15 195 / 0.08)" } : {}),
                    ...(isActive ? { ringColor: "oklch(0.72 0.15 195 / 0.3)" } : {}),
                  }}
                >
                  {/* Step number + status */}
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isDone
                          ? "oklch(0.72 0.15 195 / 0.2)"
                          : `${step.iconBg}20`,
                        color: isDone ? "oklch(0.72 0.15 195)" : step.iconBg,
                      }}
                    >
                      {isDone ? <CheckCircle2 className="w-5 h-5" /> : step.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] uppercase tracking-wider font-medium"
                          style={{ color: isDone ? "oklch(0.72 0.15 195 / 0.6)" : `${step.iconBg}99` }}>
                          {step.subtitle}
                        </span>
                        {isDone && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full"
                            style={{ background: "oklch(0.72 0.15 195 / 0.15)", color: "oklch(0.72 0.15 195)" }}>
                            Hoàn thành
                          </span>
                        )}
                      </div>
                      <h3 className={`text-sm font-semibold font-display ${isDone ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {step.title}
                      </h3>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-2"
                        >
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                            {step.description}
                          </p>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-muted-foreground" />
                              <span className="text-[11px] text-muted-foreground">{step.duration}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="w-3 h-3" style={{ color: step.iconBg }} />
                              <span className="text-[11px]" style={{ color: `${step.iconBg}cc` }}>{step.benefit}</span>
                            </div>
                          </div>
                          <Button
                            onClick={() => handleStepClick(step)}
                            className="w-full py-3 rounded-xl text-sm font-semibold"
                            style={{
                              background: `linear-gradient(135deg, ${step.iconBg}, ${step.iconBg}cc)`,
                              color: "oklch(0.98 0.01 240)",
                              boxShadow: `0 4px 15px ${step.iconBg}33`,
                            }}
                          >
                            {step.cta}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </motion.div>
                      )}
                      {!isActive && !isDone && (
                        <p className="text-[11px] text-muted-foreground/50 mt-1">
                          Hoàn thành bước trước để mở khóa
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* All done celebration */}
        {allDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-6 p-6 rounded-2xl"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.1), oklch(0.65 0.18 280 / 0.1))",
              border: "1px solid oklch(0.72 0.15 195 / 0.2)",
            }}
          >
            <Trophy className="w-10 h-10 mx-auto mb-3" style={{ color: "oklch(0.80 0.15 80)" }} />
            <h2 className="text-lg font-bold text-foreground font-display mb-1">
              Xuất sắc!
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Bạn đã hoàn thành 3 bước khởi đầu. Hành trình phát triển bản thân bắt đầu từ đây!
            </p>
            <Button
              onClick={handleGoHome}
              className="w-full py-3 rounded-xl text-sm font-semibold"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.60 0.15 195))",
                color: "oklch(0.98 0.01 240)",
              }}
            >
              <Home className="w-4 h-4 mr-2" />
              Khám phá trang chủ
            </Button>
          </motion.div>
        )}

        {/* Skip option */}
        {!allDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center"
          >
            <button
              onClick={handleSkip}
              className="text-muted-foreground/40 text-[11px] hover:text-muted-foreground/60 transition-colors"
            >
              Bỏ qua, về trang chủ →
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
