/**
 * BIG MANZ — Stretch Assessment Quiz
 * 14 questions personalized for Vietnamese men
 * Insight: Cơ thể linh hoạt → Làm chủ cơn đau → Làm chủ tâm trí
 */
import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Activity, Target, Flame, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

// Quiz question types
type QuestionType = "single" | "multi" | "number" | "info";

interface QuizQuestion {
  id: string;
  type: QuestionType;
  category: string;
  icon: React.ReactNode;
  question: string;
  subtitle?: string;
  options?: { value: string; label: string; emoji?: string }[];
  numberConfig?: { min: number; max: number; unit: string; placeholder: string };
  infoContent?: { title: string; body: string; stat?: string };
}

const questions: QuizQuestion[] = [
  {
    id: "goal",
    type: "single",
    category: "MỤC TIÊU",
    icon: <Target className="w-5 h-5" />,
    question: "Bạn muốn đạt được điều gì nhất?",
    subtitle: "Chọn mục tiêu chính của bạn",
    options: [
      { value: "flexibility", label: "Tăng độ linh hoạt", emoji: "🧘" },
      { value: "pain_relief", label: "Giảm đau nhức", emoji: "💪" },
      { value: "posture", label: "Cải thiện tư thế", emoji: "🏋️" },
      { value: "fitness", label: "Giữ dáng & sức bền", emoji: "🔥" },
      { value: "recovery", label: "Phục hồi sau tập", emoji: "♻️" },
      { value: "not_sure", label: "Chưa chắc chắn", emoji: "🤔" },
    ],
  },
  {
    id: "flexibility_level",
    type: "single",
    category: "ĐÁNH GIÁ",
    icon: <Activity className="w-5 h-5" />,
    question: "Bạn có thể chạm ngón chân khi cúi người không?",
    subtitle: "Đánh giá độ linh hoạt hiện tại",
    options: [
      { value: "easy", label: "Dễ dàng, chạm được", emoji: "✅" },
      { value: "almost", label: "Gần chạm được", emoji: "👌" },
      { value: "hard", label: "Khá khó khăn", emoji: "😅" },
      { value: "impossible", label: "Hoàn toàn không thể", emoji: "❌" },
    ],
  },
  {
    id: "info_flexibility",
    type: "info",
    category: "THÔNG TIN",
    icon: <Brain className="w-5 h-5" />,
    question: "",
    infoContent: {
      title: "Tại sao độ linh hoạt quan trọng?",
      body: "Nghiên cứu từ Harvard Medical School cho thấy: đàn ông mất trung bình 50% độ linh hoạt từ 25-65 tuổi. Điều này dẫn đến đau lưng, cứng khớp, và giảm hiệu suất thể chất.",
      stat: "87% đàn ông trên 30 tuổi có vấn đề về linh hoạt cơ thể",
    },
  },
  {
    id: "pain_areas",
    type: "multi",
    category: "CƠ THỂ",
    icon: <Activity className="w-5 h-5" />,
    question: "Bạn thường đau ở vùng nào?",
    subtitle: "Chọn tất cả vùng bị ảnh hưởng",
    options: [
      { value: "neck", label: "Cổ & vai", emoji: "🦴" },
      { value: "upper_back", label: "Lưng trên", emoji: "🔙" },
      { value: "lower_back", label: "Lưng dưới", emoji: "⬇️" },
      { value: "hip", label: "Hông & háng", emoji: "🦵" },
      { value: "legs", label: "Chân & đầu gối", emoji: "🦶" },
      { value: "none", label: "Không đau", emoji: "💯" },
    ],
  },
  {
    id: "body_focus",
    type: "multi",
    category: "TẬP TRUNG",
    icon: <Target className="w-5 h-5" />,
    question: "Bạn muốn tập trung vào vùng nào?",
    subtitle: "Chọn tối đa 3 vùng",
    options: [
      { value: "neck_shoulders", label: "Cổ & vai", emoji: "💆" },
      { value: "chest_arms", label: "Ngực & tay", emoji: "💪" },
      { value: "back", label: "Lưng", emoji: "🔙" },
      { value: "hip_core", label: "Hông & core", emoji: "🎯" },
      { value: "legs_feet", label: "Chân & bàn chân", emoji: "🦵" },
      { value: "full_body", label: "Toàn thân", emoji: "🏃" },
    ],
  },
  {
    id: "info_mastery",
    type: "info",
    category: "INSIGHT",
    icon: <Brain className="w-5 h-5" />,
    question: "",
    infoContent: {
      title: "Làm chủ cơ thể → Làm chủ tâm trí",
      body: "Bản chất của sự bền vững trong tâm trí đến từ nền tảng thể chất khỏe mạnh. Một cơ thể linh hoạt và bền bỉ từ việc luyện tập mỗi ngày giúp bạn xây dựng cơ thể → làm chủ các cơn đau → làm chủ tâm trí.",
      stat: "Chỉ 10 phút stretching mỗi ngày thay đổi hoàn toàn cuộc sống",
    },
  },
  {
    id: "last_stretch",
    type: "single",
    category: "THÓI QUEN",
    icon: <Activity className="w-5 h-5" />,
    question: "Lần cuối bạn tập stretching là khi nào?",
    options: [
      { value: "this_week", label: "Tuần này", emoji: "📅" },
      { value: "this_month", label: "Tháng này", emoji: "🗓️" },
      { value: "months_ago", label: "Vài tháng trước", emoji: "⏰" },
      { value: "years_ago", label: "Hơn 1 năm trước", emoji: "📆" },
      { value: "never", label: "Chưa bao giờ", emoji: "🆕" },
    ],
  },
  {
    id: "activity_level",
    type: "single",
    category: "HOẠT ĐỘNG",
    icon: <Flame className="w-5 h-5" />,
    question: "Mức độ hoạt động hàng ngày của bạn?",
    options: [
      { value: "sedentary", label: "Ngồi nhiều (văn phòng)", emoji: "🪑" },
      { value: "light", label: "Nhẹ nhàng (đi bộ)", emoji: "🚶" },
      { value: "moderate", label: "Trung bình (tập 2-3 lần/tuần)", emoji: "🏃" },
      { value: "active", label: "Năng động (tập hàng ngày)", emoji: "💪" },
    ],
  },
  {
    id: "sleep_quality",
    type: "single",
    category: "SỨC KHỎE",
    icon: <Brain className="w-5 h-5" />,
    question: "Chất lượng giấc ngủ của bạn?",
    options: [
      { value: "great", label: "Rất tốt, ngủ sâu", emoji: "😴" },
      { value: "okay", label: "Tạm ổn, thỉnh thoảng thức giấc", emoji: "😐" },
      { value: "poor", label: "Kém, khó ngủ hoặc hay thức", emoji: "😩" },
      { value: "terrible", label: "Rất tệ, mất ngủ thường xuyên", emoji: "😵" },
    ],
  },
  {
    id: "info_sleep",
    type: "info",
    category: "KHOA HỌC",
    icon: <Brain className="w-5 h-5" />,
    question: "",
    infoContent: {
      title: "Stretching cải thiện giấc ngủ",
      body: "Nghiên cứu từ Journal of Physiotherapy cho thấy stretching trước khi ngủ giúp giảm 32% thời gian cần để chìm vào giấc ngủ và cải thiện chất lượng giấc ngủ tổng thể.",
      stat: "32% cải thiện thời gian chìm vào giấc ngủ",
    },
  },
  {
    id: "height",
    type: "number",
    category: "CƠ THỂ",
    icon: <Activity className="w-5 h-5" />,
    question: "Chiều cao của bạn?",
    numberConfig: { min: 140, max: 210, unit: "cm", placeholder: "170" },
  },
  {
    id: "weight",
    type: "number",
    category: "CƠ THỂ",
    icon: <Activity className="w-5 h-5" />,
    question: "Cân nặng hiện tại?",
    numberConfig: { min: 40, max: 150, unit: "kg", placeholder: "70" },
  },
  {
    id: "age",
    type: "number",
    category: "CÁ NHÂN",
    icon: <Activity className="w-5 h-5" />,
    question: "Tuổi của bạn?",
    numberConfig: { min: 18, max: 70, unit: "tuổi", placeholder: "30" },
  },
  {
    id: "commitment",
    type: "single",
    category: "CAM KẾT",
    icon: <Flame className="w-5 h-5" />,
    question: "Bạn sẵn sàng dành bao nhiêu thời gian mỗi ngày?",
    subtitle: "Chỉ cần 10 phút để thay đổi",
    options: [
      { value: "5min", label: "5 phút", emoji: "⚡" },
      { value: "10min", label: "10 phút", emoji: "🎯" },
      { value: "15min", label: "15 phút", emoji: "💪" },
      { value: "20min", label: "20+ phút", emoji: "🔥" },
    ],
  },
];

// Calculate recommended program based on answers
function getRecommendation(answers: Record<string, any>): { programId: string; flexibilityIndex: number } {
  let flexScore = 50; // base

  // Flexibility level
  if (answers.flexibility_level === "easy") flexScore += 30;
  else if (answers.flexibility_level === "almost") flexScore += 15;
  else if (answers.flexibility_level === "hard") flexScore -= 10;
  else if (answers.flexibility_level === "impossible") flexScore -= 25;

  // Activity level
  if (answers.activity_level === "active") flexScore += 15;
  else if (answers.activity_level === "moderate") flexScore += 5;
  else if (answers.activity_level === "sedentary") flexScore -= 15;

  // Last stretch
  if (answers.last_stretch === "this_week") flexScore += 10;
  else if (answers.last_stretch === "never" || answers.last_stretch === "years_ago") flexScore -= 15;

  // Age factor
  const age = parseInt(answers.age) || 30;
  if (age > 40) flexScore -= 10;
  if (age > 50) flexScore -= 10;

  flexScore = Math.max(10, Math.min(100, flexScore));

  // Map goal to program
  let programId = "flexibility"; // default
  const goal = answers.goal;
  if (goal === "pain_relief") programId = "pain-relief";
  else if (goal === "posture") programId = "posture";
  else if (goal === "fitness") programId = "keep-fit";
  else if (goal === "recovery") programId = "recovery";
  else if (goal === "flexibility") programId = "flexibility";

  return { programId, flexibilityIndex: flexScore };
}

export default function StretchAssessment() {
  const [, navigate] = useLocation();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [multiSelect, setMultiSelect] = useState<string[]>([]);
  const [numberValue, setNumberValue] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const { isAuthenticated } = useAuth();

  const saveAssessment = trpc.stretch.saveAssessment.useMutation();

  const q = questions[currentQ];
  const totalQuestions = questions.length;
  const progress = ((currentQ + 1) / totalQuestions) * 100;

  const handleSingleSelect = useCallback((value: string) => {
    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);
    // Auto advance after short delay
    setTimeout(() => {
      if (currentQ < totalQuestions - 1) {
        setCurrentQ(currentQ + 1);
        setMultiSelect([]);
        setNumberValue("");
      } else {
        finishQuiz(newAnswers);
      }
    }, 300);
  }, [answers, currentQ, q]);

  const handleMultiToggle = (value: string) => {
    setMultiSelect((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleNext = () => {
    let newAnswers = { ...answers };
    if (q.type === "multi") {
      newAnswers[q.id] = multiSelect;
    } else if (q.type === "number") {
      newAnswers[q.id] = numberValue;
    }
    setAnswers(newAnswers);

    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
      setMultiSelect([]);
      setNumberValue("");
    } else {
      finishQuiz(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
      setMultiSelect([]);
      setNumberValue("");
    } else {
      navigate("/");
    }
  };

  const finishQuiz = async (finalAnswers: Record<string, any>) => {
    const { programId, flexibilityIndex } = getRecommendation(finalAnswers);
    setIsComplete(true);

    // Save to localStorage for non-auth users
    localStorage.setItem("stretch_assessment", JSON.stringify({
      answers: finalAnswers,
      recommendedProgramId: programId,
      flexibilityIndex,
      completedAt: Date.now(),
    }));

    // Save to server if authenticated
    if (isAuthenticated) {
      try {
        await saveAssessment.mutateAsync({
          answers: finalAnswers,
          recommendedProgramId: programId,
          flexibilityIndex,
        });
      } catch (e) {
        console.error("Failed to save assessment:", e);
      }
    }

    // Navigate to stretch dashboard with recommendation
    setTimeout(() => {
      navigate(`/stretch?program=${programId}`);
    }, 2000);
  };

  const canProceed =
    q.type === "info" ||
    q.type === "single" ||
    (q.type === "multi" && multiSelect.length > 0) ||
    (q.type === "number" && numberValue.trim() !== "");

  if (isComplete) {
    const { flexibilityIndex } = getRecommendation(answers);
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center mb-6"
        >
          <span className="text-4xl font-bold text-white">{flexibilityIndex}</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl font-bold text-foreground mb-2"
        >
          Chỉ số linh hoạt của bạn
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground text-center text-sm"
        >
          Đang tạo chương trình cá nhân hóa...
        </motion.p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 0.7, duration: 1.5 }}
          className="h-1 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full mt-6 max-w-[200px]"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <button onClick={handleBack} className="p-2 rounded-full hover:bg-muted/20">
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            {q.category}
          </span>
        </div>
        <span className="text-sm text-muted-foreground font-mono">
          {currentQ + 1}/{totalQuestions}
        </span>
      </div>

      {/* Progress bar */}
      <div className="px-4 mb-6">
        <div className="h-1 bg-muted/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question content */}
      <div className="flex-1 px-5 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            {/* Info type */}
            {q.type === "info" && q.infoContent && (
              <div className="flex flex-col items-center text-center pt-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-cyan-400" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-4 leading-tight">
                  {q.infoContent.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {q.infoContent.body}
                </p>
                {q.infoContent.stat && (
                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl px-5 py-4 w-full">
                    <p className="text-cyan-400 font-semibold text-sm">
                      {q.infoContent.stat}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Question types with question text */}
            {q.type !== "info" && (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    {q.icon}
                  </div>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-1 leading-tight">
                  {q.question}
                </h2>
                {q.subtitle && (
                  <p className="text-sm text-muted-foreground mb-5">{q.subtitle}</p>
                )}
              </>
            )}

            {/* Single select options */}
            {q.type === "single" && q.options && (
              <div className="space-y-2.5 mt-4">
                {q.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSingleSelect(opt.value)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-200 text-left ${
                      answers[q.id] === opt.value
                        ? "border-cyan-500 bg-cyan-500/10 text-foreground"
                        : "border-muted/30 bg-muted/5 text-foreground hover:border-muted/50"
                    }`}
                  >
                    <span className="text-lg">{opt.emoji}</span>
                    <span className="text-sm font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Multi select options */}
            {q.type === "multi" && q.options && (
              <div className="space-y-2.5 mt-4">
                {q.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleMultiToggle(opt.value)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-200 text-left ${
                      multiSelect.includes(opt.value)
                        ? "border-cyan-500 bg-cyan-500/10 text-foreground"
                        : "border-muted/30 bg-muted/5 text-foreground hover:border-muted/50"
                    }`}
                  >
                    <span className="text-lg">{opt.emoji}</span>
                    <span className="text-sm font-medium flex-1">{opt.label}</span>
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        multiSelect.includes(opt.value)
                          ? "border-cyan-500 bg-cyan-500"
                          : "border-muted/40"
                      }`}
                    >
                      {multiSelect.includes(opt.value) && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Number input */}
            {q.type === "number" && q.numberConfig && (
              <div className="mt-6 flex flex-col items-center">
                <div className="flex items-end gap-3">
                  <input
                    type="number"
                    value={numberValue}
                    onChange={(e) => setNumberValue(e.target.value)}
                    placeholder={q.numberConfig.placeholder}
                    min={q.numberConfig.min}
                    max={q.numberConfig.max}
                    className="w-32 text-center text-4xl font-bold bg-transparent border-b-2 border-cyan-500/50 focus:border-cyan-500 outline-none text-foreground pb-2 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <span className="text-lg text-muted-foreground pb-3">
                    {q.numberConfig.unit}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom button for multi, number, and info types */}
      {q.type !== "single" && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-4 pb-6 bg-gradient-to-t from-background via-background to-transparent">
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="w-full py-6 text-base font-semibold bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white rounded-xl disabled:opacity-40"
          >
            TIẾP TỤC
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}

export function hasCompletedStretchAssessment(): boolean {
  const data = localStorage.getItem("stretch_assessment");
  return !!data;
}

export function loadStretchAssessment() {
  const data = localStorage.getItem("stretch_assessment");
  return data ? JSON.parse(data) : null;
}
