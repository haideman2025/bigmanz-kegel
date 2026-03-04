/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Assessment page: Professional onboarding quiz that acts as a personal Kegel coach.
 * Multi-step form collecting: age, goals, experience, lifestyle, health status.
 * Results feed into a personalized training recommendation.
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  User,
  Target,
  Activity,
  Heart,
  Dumbbell,
  Shield,
} from "lucide-react";

// Assessment data types
export interface AssessmentAnswers {
  ageRange: string;
  primaryGoal: string;
  experienceLevel: string;
  currentIssues: string[];
  exerciseFrequency: string;
  lifestyleHabits: string[];
  stressLevel: string;
  sleepQuality: string;
}

const STORAGE_KEY = "bigmanz_kegel_assessment";

export function saveAssessment(answers: AssessmentAnswers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

export function loadAssessment(): AssessmentAnswers | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function hasCompletedAssessment(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}

// Question definitions
interface QuestionOption {
  value: string;
  label: string;
  description?: string;
  icon?: string;
}

interface Question {
  id: keyof AssessmentAnswers;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  type: "single" | "multi";
  options: QuestionOption[];
}

const questions: Question[] = [
  {
    id: "ageRange",
    title: "Bạn bao nhiêu tuổi?",
    subtitle: "Tuổi tác ảnh hưởng đến cường độ và lộ trình tập luyện phù hợp.",
    icon: <User className="w-5 h-5" />,
    type: "single",
    options: [
      { value: "18-25", label: "18 - 25 tuổi", description: "Trẻ, năng động" },
      { value: "26-35", label: "26 - 35 tuổi", description: "Phát triển sự nghiệp" },
      { value: "36-45", label: "36 - 45 tuổi", description: "Trưởng thành, ổn định" },
      { value: "46-55", label: "46 - 55 tuổi", description: "Cần duy trì sức khỏe" },
      { value: "55+", label: "Trên 55 tuổi", description: "Phòng ngừa & phục hồi" },
    ],
  },
  {
    id: "primaryGoal",
    title: "Mục tiêu chính của bạn?",
    subtitle: "Huấn luyện viên sẽ tùy chỉnh lộ trình theo mục tiêu của bạn.",
    icon: <Target className="w-5 h-5" />,
    type: "single",
    options: [
      {
        value: "endurance",
        label: "Tăng sức bền",
        description: "Cải thiện khả năng kiểm soát và sức bền tổng thể",
        icon: "💪",
      },
      {
        value: "control",
        label: "Cải thiện kiểm soát",
        description: "Kiểm soát tốt hơn trong mọi tình huống",
        icon: "🎯",
      },
      {
        value: "health",
        label: "Sức khỏe tiết niệu",
        description: "Phòng ngừa và cải thiện vấn đề tiết niệu",
        icon: "🏥",
      },
      {
        value: "recovery",
        label: "Phục hồi sau phẫu thuật",
        description: "Phục hồi chức năng cơ sàn chậu",
        icon: "🔄",
      },
      {
        value: "overall",
        label: "Sức khỏe tổng thể",
        description: "Nâng cao chất lượng cuộc sống toàn diện",
        icon: "⭐",
      },
    ],
  },
  {
    id: "experienceLevel",
    title: "Kinh nghiệm tập Kegel?",
    subtitle: "Giúp xác định cấp độ bắt đầu phù hợp nhất cho bạn.",
    icon: <Dumbbell className="w-5 h-5" />,
    type: "single",
    options: [
      {
        value: "never",
        label: "Chưa bao giờ tập",
        description: "Hoàn toàn mới, chưa biết gì về Kegel",
      },
      {
        value: "tried",
        label: "Đã thử vài lần",
        description: "Biết cơ bản nhưng chưa tập đều đặn",
      },
      {
        value: "regular",
        label: "Tập thường xuyên",
        description: "Đã tập Kegel ít nhất 1 tháng",
      },
      {
        value: "advanced",
        label: "Kinh nghiệm cao",
        description: "Tập Kegel đều đặn trên 3 tháng",
      },
    ],
  },
  {
    id: "currentIssues",
    title: "Bạn gặp vấn đề nào?",
    subtitle: "Chọn tất cả các vấn đề bạn đang gặp phải. Thông tin hoàn toàn bảo mật.",
    icon: <Heart className="w-5 h-5" />,
    type: "multi",
    options: [
      { value: "premature", label: "Kiểm soát thời gian kém" },
      { value: "urinary", label: "Tiểu không kiểm soát" },
      { value: "weak_erection", label: "Cương dương yếu" },
      { value: "low_confidence", label: "Thiếu tự tin" },
      { value: "post_surgery", label: "Sau phẫu thuật vùng chậu" },
      { value: "none", label: "Không có vấn đề cụ thể" },
    ],
  },
  {
    id: "exerciseFrequency",
    title: "Bạn tập thể dục thường xuyên?",
    subtitle: "Thể lực tổng thể ảnh hưởng đến tốc độ tiến bộ.",
    icon: <Activity className="w-5 h-5" />,
    type: "single",
    options: [
      { value: "never", label: "Không tập", description: "Ít vận động" },
      { value: "sometimes", label: "1-2 lần/tuần", description: "Tập nhẹ" },
      { value: "regular", label: "3-4 lần/tuần", description: "Tập đều đặn" },
      { value: "daily", label: "Hàng ngày", description: "Rất năng động" },
    ],
  },
  {
    id: "lifestyleHabits",
    title: "Thói quen sinh hoạt?",
    subtitle: "Một số thói quen ảnh hưởng đến sức khỏe cơ sàn chậu.",
    icon: <Shield className="w-5 h-5" />,
    type: "multi",
    options: [
      { value: "sitting_long", label: "Ngồi nhiều (>8h/ngày)" },
      { value: "smoking", label: "Hút thuốc" },
      { value: "alcohol", label: "Uống rượu bia thường xuyên" },
      { value: "stress", label: "Căng thẳng công việc cao" },
      { value: "poor_sleep", label: "Ngủ ít (<6h/đêm)" },
      { value: "healthy", label: "Lối sống lành mạnh" },
    ],
  },
  {
    id: "stressLevel",
    title: "Mức độ căng thẳng?",
    subtitle: "Stress ảnh hưởng trực tiếp đến cơ sàn chậu và hiệu quả tập luyện.",
    icon: <Activity className="w-5 h-5" />,
    type: "single",
    options: [
      { value: "low", label: "Thấp", description: "Cuộc sống khá thoải mái" },
      { value: "moderate", label: "Trung bình", description: "Có áp lực nhưng kiểm soát được" },
      { value: "high", label: "Cao", description: "Thường xuyên căng thẳng" },
      { value: "very_high", label: "Rất cao", description: "Luôn trong trạng thái stress" },
    ],
  },
  {
    id: "sleepQuality",
    title: "Chất lượng giấc ngủ?",
    subtitle: "Giấc ngủ ảnh hưởng đến khả năng phục hồi cơ bắp.",
    icon: <Heart className="w-5 h-5" />,
    type: "single",
    options: [
      { value: "good", label: "Tốt", description: "Ngủ đủ 7-8h, sâu giấc" },
      { value: "average", label: "Bình thường", description: "Đôi khi khó ngủ" },
      { value: "poor", label: "Kém", description: "Thường xuyên mất ngủ" },
      { value: "very_poor", label: "Rất kém", description: "Mất ngủ triền miên" },
    ],
  },
];

export default function Assessment() {
  const [, navigate] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({});
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const question = questions[currentQuestion];
  const totalQuestions = questions.length;
  const progressPercent = ((currentQuestion + 1) / totalQuestions) * 100;

  const currentAnswer = answers[question.id];
  const hasAnswer = question.type === "multi"
    ? Array.isArray(currentAnswer) && currentAnswer.length > 0
    : !!currentAnswer;

  const handleSingleSelect = (value: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  };

  const handleMultiSelect = (value: string) => {
    setAnswers((prev) => {
      const current = (prev[question.id] as string[]) || [];
      // If selecting "none", clear others
      if (value === "none" || value === "healthy") {
        return { ...prev, [question.id]: [value] };
      }
      // If selecting something else, remove "none"/"healthy"
      const filtered = current.filter((v) => v !== "none" && v !== "healthy");
      if (filtered.includes(value)) {
        return {
          ...prev,
          [question.id]: filtered.filter((v) => v !== value),
        };
      }
      return { ...prev, [question.id]: [...filtered, value] };
    });
  };

  const goNext = () => {
    if (!hasAnswer) return;
    if (currentQuestion < totalQuestions - 1) {
      setDirection(1);
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Complete assessment
      const finalAnswers = answers as AssessmentAnswers;
      saveAssessment(finalAnswers);
      navigate("/assessment/result");
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setDirection(-1);
      setCurrentQuestion((prev) => prev - 1);
    } else {
      navigate("/");
    }
  };

  const isSelected = (value: string) => {
    if (question.type === "multi") {
      return ((currentAnswer as string[]) || []).includes(value);
    }
    return currentAnswer === value;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={goBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0.14 0.025 240 / 0.5)",
              border: "1px solid oklch(0.22 0.03 240 / 0.3)",
            }}
          >
            <ChevronLeft className="w-4 h-4 text-foreground" />
          </button>
          <p className="text-muted-foreground text-[11px] font-number">
            {currentQuestion + 1} / {totalQuestions}
          </p>
          <div className="w-9" />
        </div>

        {/* Progress bar */}
        <div
          className="h-1 rounded-full overflow-hidden"
          style={{ background: "oklch(0.18 0.02 240)" }}
        >
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ background: "oklch(0.72 0.15 195)" }}
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 px-4 pt-4 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: direction * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -30 }}
            transition={{ duration: 0.3 }}
          >
            {/* Question header */}
            <div className="mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{
                  background: "oklch(0.72 0.15 195 / 0.1)",
                  border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                  color: "oklch(0.72 0.15 195)",
                }}
              >
                {question.icon}
              </div>
              <h2 className="text-xl font-bold text-foreground font-display leading-tight">
                {question.title}
              </h2>
              <p className="text-muted-foreground text-[13px] mt-1.5 leading-relaxed">
                {question.subtitle}
              </p>
              {question.type === "multi" && (
                <p
                  className="text-[11px] mt-2 font-medium font-display"
                  style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
                >
                  Có thể chọn nhiều đáp án
                </p>
              )}
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {question.options.map((option, index) => {
                const selected = isSelected(option.value);
                return (
                  <motion.button
                    key={option.value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    onClick={() =>
                      question.type === "multi"
                        ? handleMultiSelect(option.value)
                        : handleSingleSelect(option.value)
                    }
                    className="w-full text-left rounded-xl p-4 transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: selected
                        ? "oklch(0.72 0.15 195 / 0.08)"
                        : "oklch(0.13 0.025 240)",
                      border: selected
                        ? "1.5px solid oklch(0.72 0.15 195 / 0.35)"
                        : "1.5px solid oklch(0.22 0.03 240 / 0.4)",
                      boxShadow: selected
                        ? "0 0 15px oklch(0.72 0.15 195 / 0.1)"
                        : "none",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {/* Checkbox/Radio indicator */}
                      <div
                        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center transition-all"
                        style={{
                          border: selected
                            ? "2px solid oklch(0.72 0.15 195)"
                            : "2px solid oklch(0.30 0.02 240)",
                          background: selected
                            ? "oklch(0.72 0.15 195 / 0.2)"
                            : "transparent",
                        }}
                      >
                        {selected && (
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: "oklch(0.72 0.15 195)" }}
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          {option.icon && (
                            <span className="text-base">{option.icon}</span>
                          )}
                          <p
                            className="text-[14px] font-medium font-display"
                            style={{
                              color: selected
                                ? "oklch(0.85 0.08 195)"
                                : "oklch(0.85 0.005 65)",
                            }}
                          >
                            {option.label}
                          </p>
                        </div>
                        {option.description && (
                          <p
                            className="text-[11px] mt-0.5 leading-relaxed"
                            style={{
                              color: selected
                                ? "oklch(0.65 0.06 195)"
                                : "oklch(0.50 0.02 240)",
                            }}
                          >
                            {option.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3"
        style={{
          background:
            "linear-gradient(to top, oklch(0.10 0.02 240) 60%, oklch(0.10 0.02 240 / 0) 100%)",
        }}
      >
        <button
          onClick={goNext}
          disabled={!hasAnswer}
          className="w-full py-3.5 rounded-xl font-medium font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
          style={{
            background: hasAnswer
              ? "oklch(0.72 0.15 195 / 0.15)"
              : "oklch(0.14 0.025 240)",
            border: hasAnswer
              ? "1.5px solid oklch(0.72 0.15 195 / 0.35)"
              : "1.5px solid oklch(0.22 0.03 240 / 0.3)",
            color: hasAnswer
              ? "oklch(0.85 0.10 195)"
              : "oklch(0.40 0.02 240)",
            boxShadow: hasAnswer
              ? "0 0 20px oklch(0.72 0.15 195 / 0.15)"
              : "none",
          }}
        >
          {currentQuestion === totalQuestions - 1 ? "Xem kết quả" : "Tiếp tục"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
