/**
 * DESIGN: Deep Current — Coach App-Inspired Assessment
 * 20+ screen quiz with interstitials, social proof, education,
 * progressive disclosure, and personalization theater.
 * Sections: Basics → Health → Mindset → Lifestyle → Results
 */
import { useState, useEffect, useRef } from "react";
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
  Brain,
  Moon,
  Zap,
  TrendingUp,
  Users,
  CheckCircle2,
  Sparkles,
  Award,
  BookOpen,
} from "lucide-react";

// ============ DATA TYPES ============
export interface AssessmentAnswers {
  ageRange: string;
  partnerStatus: string;
  primaryGoal: string;
  experienceLevel: string;
  currentIssues: string[];
  controlLevel: string;
  staminaSatisfaction: string;
  mentalDuringIntimacy: string;
  stressLevel: string;
  confidenceLevel: string;
  exerciseFrequency: string;
  screenTime: string;
  sleepQuality: string;
  lifestyleHabits: string[];
  dietQuality: string;
  commitment: string;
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

// ============ SCREEN TYPES ============
type ScreenType = "question" | "interstitial" | "loading";

interface QuestionOption {
  value: string;
  label: string;
  description?: string;
  icon?: string;
}

interface QuestionScreen {
  type: "question";
  id: keyof AssessmentAnswers;
  section: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  selectType: "single" | "multi";
  options: QuestionOption[];
}

interface InterstitialScreen {
  type: "interstitial";
  section: string;
  variant: "social-proof" | "education" | "authority" | "motivation" | "stat";
  title: string;
  body: string;
  stat?: { value: string; label: string };
  stats?: { value: string; label: string }[];
  bullets?: string[];
  footnote?: string;
}

interface LoadingScreen {
  type: "loading";
  section: string;
}

type Screen = QuestionScreen | InterstitialScreen | LoadingScreen;

// ============ ALL SCREENS ============
const screens: Screen[] = [
  // === SECTION 1: BASICS ===
  {
    type: "question",
    id: "ageRange",
    section: "Thông tin cơ bản",
    title: "Bạn bao nhiêu tuổi?",
    subtitle: "Mỗi độ tuổi cần một phương pháp tiếp cận khác nhau",
    icon: <User className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "18-25", label: "18 - 25 tuổi", icon: "⚡" },
      { value: "26-35", label: "26 - 35 tuổi", icon: "🔥" },
      { value: "36-45", label: "36 - 45 tuổi", icon: "💪" },
      { value: "46-55", label: "46 - 55 tuổi", icon: "🛡️" },
      { value: "55+", label: "Trên 55 tuổi", icon: "🏛️" },
    ],
  },
  // Interstitial: Age-specific social proof
  {
    type: "interstitial",
    section: "Thông tin cơ bản",
    variant: "social-proof",
    title: "Chương trình DEPTH TRAINING hiệu quả cho nam giới như bạn",
    body: "Dựa trên phản hồi từ người dùng đã hoàn thành chương trình trong 4 tuần.",
    stat: { value: "87%", label: "nam giới cùng độ tuổi báo cáo cải thiện rõ rệt về sức bền và kiểm soát" },
    footnote: "*Dựa trên khảo sát 2,847 người dùng BIG MANZ DEPTH TRAINING. Kết quả có thể khác nhau tùy cá nhân.",
  },
  {
    type: "question",
    id: "partnerStatus",
    section: "Thông tin cơ bản",
    title: "Bạn có bạn đời/đối tác thường xuyên?",
    subtitle: "Giúp chúng tôi cá nhân hóa nội dung phù hợp",
    icon: <Heart className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "yes", label: "Có, tôi có bạn đời" },
      { value: "not_regular", label: "Có, nhưng không thường xuyên" },
      { value: "no", label: "Hiện tại chưa có" },
      { value: "prefer_not", label: "Không muốn trả lời" },
    ],
  },
  {
    type: "question",
    id: "primaryGoal",
    section: "Mục tiêu",
    title: "Mục tiêu chính của bạn là gì?",
    subtitle: "DEPTH COACH sẽ tùy chỉnh lộ trình theo mục tiêu của bạn",
    icon: <Target className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "endurance", label: "Tăng sức bền & thời gian", description: "Cải thiện stamina tổng thể", icon: "🔥" },
      { value: "control", label: "Kiểm soát tốt hơn", description: "Chủ động trong mọi tình huống", icon: "🎯" },
      { value: "erection", label: "Cải thiện cương dương", description: "Tăng cường lưu thông máu", icon: "💪" },
      { value: "health", label: "Sức khỏe tiết niệu", description: "Phòng ngừa & cải thiện", icon: "🏥" },
      { value: "overall", label: "Sức khỏe nam giới toàn diện", description: "Thân - Tâm - Trí", icon: "⭐" },
    ],
  },

  // === SECTION 2: HEALTH ===
  // Interstitial: Education - 3 Pillars
  {
    type: "interstitial",
    section: "Sức khỏe",
    variant: "education",
    title: "3 trụ cột của sức khỏe nam giới",
    body: "Nghiên cứu cho thấy sức khỏe nam giới tối ưu đến từ sự cân bằng giữa:",
    bullets: [
      "THÂN — Cơ sàn chậu khỏe, tuần hoàn tốt, sức bền cao",
      "TÂM — Kiểm soát stress, tự tin, tập trung",
      "TRÍ — Hiểu biết về cơ thể, dinh dưỡng, lối sống",
    ],
    footnote: "Chương trình DEPTH TRAINING được thiết kế dựa trên cả 3 trụ cột này.",
  },
  {
    type: "question",
    id: "experienceLevel",
    section: "Sức khỏe",
    title: "Kinh nghiệm tập Kegel của bạn?",
    subtitle: "Giúp xác định cấp độ bắt đầu phù hợp nhất",
    icon: <Dumbbell className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "never", label: "Chưa bao giờ tập", description: "Hoàn toàn mới với Kegel" },
      { value: "tried", label: "Đã thử vài lần", description: "Biết cơ bản nhưng chưa đều đặn" },
      { value: "regular", label: "Tập thường xuyên", description: "Đã tập ít nhất 1 tháng" },
      { value: "advanced", label: "Kinh nghiệm cao", description: "Tập đều đặn trên 3 tháng" },
    ],
  },
  {
    type: "question",
    id: "currentIssues",
    section: "Sức khỏe",
    title: "Bạn đang gặp vấn đề nào?",
    subtitle: "Chọn tất cả các vấn đề. Thông tin hoàn toàn bảo mật.",
    icon: <Shield className="w-5 h-5" />,
    selectType: "multi",
    options: [
      { value: "premature", label: "Kiểm soát thời gian kém" },
      { value: "weak_erection", label: "Cương dương không đủ cứng" },
      { value: "low_libido", label: "Ham muốn thấp" },
      { value: "urinary", label: "Vấn đề tiết niệu" },
      { value: "low_confidence", label: "Thiếu tự tin khi gần gũi" },
      { value: "post_surgery", label: "Sau phẫu thuật vùng chậu" },
      { value: "none", label: "Không có vấn đề cụ thể" },
    ],
  },
  {
    type: "question",
    id: "controlLevel",
    section: "Sức khỏe",
    title: "Khả năng kiểm soát của bạn?",
    subtitle: "Đánh giá trung thực giúp chúng tôi đề xuất chính xác hơn",
    icon: <Zap className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "very_low", label: "Rất thấp", description: "Thường kết thúc sớm hơn mong muốn" },
      { value: "low", label: "Thấp", description: "Khó kiểm soát trong nhiều tình huống" },
      { value: "average", label: "Trung bình", description: "Đôi khi kiểm soát được, đôi khi không" },
      { value: "good", label: "Tốt", description: "Kiểm soát được phần lớn thời gian" },
      { value: "excellent", label: "Rất tốt", description: "Chủ động hoàn toàn" },
    ],
  },
  {
    type: "question",
    id: "staminaSatisfaction",
    section: "Sức khỏe",
    title: "Bạn hài lòng với sức bền hiện tại?",
    subtitle: "Đánh giá mức độ hài lòng từ 1-5",
    icon: <Activity className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "1", label: "Rất không hài lòng", icon: "😞" },
      { value: "2", label: "Không hài lòng", icon: "😐" },
      { value: "3", label: "Bình thường", icon: "🤔" },
      { value: "4", label: "Hài lòng", icon: "😊" },
      { value: "5", label: "Rất hài lòng", icon: "😄" },
    ],
  },
  // Interstitial: Authority proof
  {
    type: "interstitial",
    section: "Sức khỏe",
    variant: "authority",
    title: "DEPTH TRAINING tốt hơn giải pháp tạm thời",
    body: "Tại sao phương pháp của chúng tôi hiệu quả hơn:",
    bullets: [
      "Cải thiện cương dương tự nhiên, không phụ thuộc thuốc",
      "Tăng sức bền lâu dài, không chỉ tạm thời",
      "Kết quả bền vững qua rèn luyện thực sự",
      "Không tác dụng phụ — 100% tự nhiên",
      "Kết hợp F1 + C1 để tối ưu hiệu quả",
    ],
  },

  // === SECTION 3: MINDSET ===
  {
    type: "question",
    id: "mentalDuringIntimacy",
    section: "Tâm lý",
    title: "Khi gần gũi, bạn có bị phân tâm?",
    subtitle: "Tâm lý ảnh hưởng rất lớn đến hiệu suất",
    icon: <Brain className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "always", label: "Luôn luôn", description: "Không thể tập trung, lo lắng nhiều" },
      { value: "often", label: "Thường xuyên", description: "Hay bị suy nghĩ xen vào" },
      { value: "sometimes", label: "Đôi khi", description: "Tùy tình huống" },
      { value: "rarely", label: "Hiếm khi", description: "Thường tập trung tốt" },
      { value: "never", label: "Không bao giờ", description: "Luôn hoàn toàn tập trung" },
    ],
  },
  {
    type: "question",
    id: "stressLevel",
    section: "Tâm lý",
    title: "Mức độ căng thẳng hàng ngày?",
    subtitle: "Stress ảnh hưởng trực tiếp đến testosterone và sức khỏe sinh lý",
    icon: <Brain className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "low", label: "Thấp", description: "Cuộc sống khá thoải mái" },
      { value: "moderate", label: "Trung bình", description: "Có áp lực nhưng kiểm soát được" },
      { value: "high", label: "Cao", description: "Thường xuyên căng thẳng" },
      { value: "very_high", label: "Rất cao", description: "Luôn trong trạng thái stress" },
    ],
  },
  {
    type: "question",
    id: "confidenceLevel",
    section: "Tâm lý",
    title: "Mức tự tin khi gần gũi?",
    subtitle: "Tự tin là yếu tố quyết định — và có thể rèn luyện được",
    icon: <Award className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "very_low", label: "Rất thấp", description: "Thường lo lắng và né tránh" },
      { value: "low", label: "Thấp", description: "Thiếu tự tin nhưng vẫn cố gắng" },
      { value: "average", label: "Trung bình", description: "Tùy ngày, tùy tình huống" },
      { value: "high", label: "Cao", description: "Khá tự tin trong hầu hết tình huống" },
      { value: "very_high", label: "Rất cao", description: "Luôn tự tin và chủ động" },
    ],
  },
  // Interstitial: Mindset mastery
  {
    type: "interstitial",
    section: "Tâm lý",
    variant: "motivation",
    title: "Làm chủ tâm trí — Làm chủ cuộc sống",
    body: "Sức khỏe nam giới bắt đầu từ tâm trí. Sự tập trung, tự tin và kiểm soát stress quyết định mọi khía cạnh.",
    stats: [
      { value: "83%", label: "nam giới cảm thấy tự tin hơn sau 4 tuần tập luyện" },
      { value: "2x", label: "cải thiện sức bền khi kết hợp Kegel + thiền thở" },
      { value: "71%", label: "giảm lo lắng về hiệu suất sau chương trình" },
    ],
  },

  // === SECTION 4: LIFESTYLE ===
  {
    type: "question",
    id: "exerciseFrequency",
    section: "Lối sống",
    title: "Bạn tập thể dục thường xuyên?",
    subtitle: "Thể lực tổng thể ảnh hưởng đến tốc độ tiến bộ",
    icon: <Activity className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "never", label: "Không tập", description: "Ít vận động" },
      { value: "sometimes", label: "1-2 lần/tuần", description: "Tập nhẹ" },
      { value: "regular", label: "3-4 lần/tuần", description: "Tập đều đặn" },
      { value: "daily", label: "Hàng ngày", description: "Rất năng động" },
    ],
  },
  {
    type: "question",
    id: "screenTime",
    section: "Lối sống",
    title: "Thời gian sử dụng màn hình mỗi ngày?",
    subtitle: "Ngồi nhiều và ánh sáng xanh ảnh hưởng đến sức khỏe sinh lý",
    icon: <Activity className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "1-2", label: "1-2 giờ" },
      { value: "2-4", label: "2-4 giờ" },
      { value: "4-8", label: "4-8 giờ" },
      { value: "8+", label: "Trên 8 giờ" },
    ],
  },
  {
    type: "question",
    id: "sleepQuality",
    section: "Lối sống",
    title: "Chất lượng giấc ngủ?",
    subtitle: "Giấc ngủ ảnh hưởng trực tiếp đến testosterone và phục hồi cơ",
    icon: <Moon className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "good", label: "Tốt", description: "Ngủ đủ 7-8h, sâu giấc" },
      { value: "average", label: "Bình thường", description: "Đôi khi khó ngủ" },
      { value: "poor", label: "Kém", description: "Thường xuyên mất ngủ" },
      { value: "very_poor", label: "Rất kém", description: "Mất ngủ triền miên" },
    ],
  },
  {
    type: "question",
    id: "lifestyleHabits",
    section: "Lối sống",
    title: "Thói quen sinh hoạt?",
    subtitle: "Một số thói quen ảnh hưởng đến sức khỏe cơ sàn chậu",
    icon: <Shield className="w-5 h-5" />,
    selectType: "multi",
    options: [
      { value: "sitting_long", label: "Ngồi nhiều (>8h/ngày)" },
      { value: "smoking", label: "Hút thuốc" },
      { value: "alcohol", label: "Uống rượu bia thường xuyên" },
      { value: "poor_diet", label: "Ăn uống không lành mạnh" },
      { value: "stress", label: "Căng thẳng công việc cao" },
      { value: "healthy", label: "Lối sống lành mạnh" },
    ],
  },
  {
    type: "question",
    id: "dietQuality",
    section: "Lối sống",
    title: "Chế độ ăn uống của bạn?",
    subtitle: "Dinh dưỡng đóng vai trò quan trọng trong sức khỏe sinh lý",
    icon: <Heart className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "poor", label: "Kém", description: "Ăn nhanh, ít rau, nhiều đồ chế biến" },
      { value: "average", label: "Trung bình", description: "Đôi khi ăn lành mạnh" },
      { value: "good", label: "Tốt", description: "Cân bằng dinh dưỡng" },
      { value: "excellent", label: "Rất tốt", description: "Ăn sạch, đủ chất, bổ sung vitamin" },
    ],
  },
  // Interstitial: Stats
  {
    type: "interstitial",
    section: "Lối sống",
    variant: "stat",
    title: "Lối sống ảnh hưởng trực tiếp đến sức khỏe nam giới",
    body: "",
    stats: [
      { value: "40%", label: "nam giới ngồi >8h/ngày có cơ sàn chậu yếu hơn" },
      { value: "2.5x", label: "nguy cơ rối loạn cương dương ở người hút thuốc" },
      { value: "30%", label: "testosterone giảm khi ngủ dưới 5h/đêm" },
    ],
  },

  // === SECTION 5: COMMITMENT ===
  {
    type: "question",
    id: "commitment",
    section: "Cam kết",
    title: "Bạn sẵn sàng dành thời gian tập luyện?",
    subtitle: "Chỉ cần 5-10 phút mỗi ngày để thấy kết quả",
    icon: <Sparkles className="w-5 h-5" />,
    selectType: "single",
    options: [
      { value: "5min", label: "5 phút/ngày", description: "Bắt đầu nhẹ nhàng" },
      { value: "10min", label: "10 phút/ngày", description: "Tiến bộ nhanh hơn" },
      { value: "15min", label: "15+ phút/ngày", description: "Kết quả tối ưu" },
      { value: "unsure", label: "Chưa chắc chắn", description: "Muốn thử trước" },
    ],
  },

  // === LOADING / ANALYSIS SCREEN ===
  {
    type: "loading",
    section: "Phân tích",
  },
];

// ============ MAIN COMPONENT ============
export default function Assessment() {
  const [, navigate] = useLocation();
  const [currentScreen, setCurrentScreen] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({});
  const [direction, setDirection] = useState(1);

  const screen = screens[currentScreen];
  const totalScreens = screens.length;

  // Count only question screens for progress
  const questionScreens = screens.filter((s) => s.type === "question");
  const currentQuestionIndex = screens.slice(0, currentScreen + 1).filter((s) => s.type === "question").length;
  const progressPercent = ((currentScreen + 1) / totalScreens) * 100;

  // Get current section
  const currentSection = screen.section;

  const canProceed = () => {
    if (screen.type !== "question") return true;
    const q = screen as QuestionScreen;
    const answer = answers[q.id];
    if (q.selectType === "multi") {
      return Array.isArray(answer) && answer.length > 0;
    }
    return !!answer;
  };

  const handleSingleSelect = (id: keyof AssessmentAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleMultiSelect = (id: keyof AssessmentAnswers, value: string) => {
    setAnswers((prev) => {
      const current = (prev[id] as string[]) || [];
      if (value === "none" || value === "healthy") {
        return { ...prev, [id]: [value] };
      }
      const filtered = current.filter((v) => v !== "none" && v !== "healthy");
      if (filtered.includes(value)) {
        return { ...prev, [id]: filtered.filter((v) => v !== value) };
      }
      return { ...prev, [id]: [...filtered, value] };
    });
  };

  const goNext = () => {
    if (!canProceed()) return;
    if (currentScreen < totalScreens - 1) {
      setDirection(1);
      setCurrentScreen((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentScreen > 0) {
      setDirection(-1);
      setCurrentScreen((prev) => prev - 1);
    } else {
      navigate("/");
    }
  };

  // Auto-advance for single-select questions
  const handleOptionClick = (q: QuestionScreen, value: string) => {
    if (q.selectType === "single") {
      handleSingleSelect(q.id, value);
      // Auto-advance after short delay for single select
      setTimeout(() => {
        if (currentScreen < totalScreens - 1) {
          setDirection(1);
          setCurrentScreen((prev) => prev + 1);
        }
      }, 300);
    } else {
      handleMultiSelect(q.id, value);
    }
  };

  // Set page title for SEO
  useEffect(() => {
    document.title = 'BIG MANZ - Tập Kegel & Sức Khỏe Nam Giới';
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* SEO: Visually hidden H1 for search engines */}
      <h1 className="sr-only">BIG MANZ DEPTH TRAINING - Đánh Giá Sức Khỏe Sinh Lý Nam Giới</h1>

      {/* Header */}
      <div className="px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
        <div className="flex items-center justify-between mb-2">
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
          <div className="text-center">
            <p className="text-[9px] font-medium tracking-[0.2em] uppercase font-display"
              style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
              {currentSection}
            </p>
          </div>
          <p className="text-muted-foreground text-[11px] font-number w-9 text-right">
            {currentScreen + 1}/{totalScreens}
          </p>
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "oklch(0.18 0.02 240)" }}>
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              background: "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.65 0.18 180))",
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-3 pb-24 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3 }}
          >
            {screen.type === "question" && (
              <QuestionView
                screen={screen}
                answers={answers}
                onOptionClick={handleOptionClick}
              />
            )}
            {screen.type === "interstitial" && (
              <InterstitialView screen={screen} />
            )}
            {screen.type === "loading" && (
              <LoadingView answers={answers as AssessmentAnswers} onComplete={() => {
                saveAssessment(answers as AssessmentAnswers);
                navigate("/assessment/result");
              }} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      {screen.type !== "loading" && (
        <div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3"
          style={{
            background: "linear-gradient(to top, oklch(0.10 0.02 240) 60%, oklch(0.10 0.02 240 / 0) 100%)",
          }}
        >
          {/* Show continue button for interstitials and multi-select */}
          {(screen.type === "interstitial" || (screen.type === "question" && screen.selectType === "multi")) && (
            <button
              onClick={goNext}
              disabled={!canProceed()}
              className="w-full py-3.5 rounded-xl font-medium font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
              style={{
                background: canProceed()
                  ? "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.2), oklch(0.60 0.15 195 / 0.15))"
                  : "oklch(0.14 0.025 240)",
                border: canProceed()
                  ? "1.5px solid oklch(0.72 0.15 195 / 0.4)"
                  : "1.5px solid oklch(0.22 0.03 240 / 0.3)",
                color: canProceed()
                  ? "oklch(0.90 0.08 195)"
                  : "oklch(0.40 0.02 240)",
                boxShadow: canProceed()
                  ? "0 0 25px oklch(0.72 0.15 195 / 0.15)"
                  : "none",
              }}
            >
              {screen.type === "interstitial" ? "TIẾP TỤC" : "Tiếp tục"}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============ QUESTION VIEW ============
function QuestionView({
  screen,
  answers,
  onOptionClick,
}: {
  screen: QuestionScreen;
  answers: Partial<AssessmentAnswers>;
  onOptionClick: (q: QuestionScreen, value: string) => void;
}) {
  const currentAnswer = answers[screen.id];
  const isSelected = (value: string) => {
    if (screen.selectType === "multi") {
      return ((currentAnswer as string[]) || []).includes(value);
    }
    return currentAnswer === value;
  };

  return (
    <div>
      {/* Question header */}
      <div className="mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{
            background: "oklch(0.72 0.15 195 / 0.1)",
            border: "1px solid oklch(0.72 0.15 195 / 0.2)",
            color: "oklch(0.72 0.15 195)",
          }}
        >
          {screen.icon}
        </div>
        <h2 className="text-xl font-bold text-foreground font-display leading-tight">
          {screen.title}
        </h2>
        <p className="text-muted-foreground text-[13px] mt-1.5 leading-relaxed">
          {screen.subtitle}
        </p>
        {screen.selectType === "multi" && (
          <p className="text-[11px] mt-2 font-medium font-display" style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
            Có thể chọn nhiều đáp án
          </p>
        )}
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {screen.options.map((option, index) => {
          const selected = isSelected(option.value);
          return (
            <motion.button
              key={option.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              onClick={() => onOptionClick(screen, option.value)}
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
                {/* Radio/Checkbox */}
                <div
                  className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center transition-all"
                  style={{
                    border: selected ? "2px solid oklch(0.72 0.15 195)" : "2px solid oklch(0.30 0.02 240)",
                    background: selected ? "oklch(0.72 0.15 195 / 0.2)" : "transparent",
                    borderRadius: screen.selectType === "multi" ? "6px" : "50%",
                  }}
                >
                  {selected && (
                    screen.selectType === "multi" ? (
                      <CheckCircle2 className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
                    ) : (
                      <div className="w-2 h-2 rounded-full" style={{ background: "oklch(0.72 0.15 195)" }} />
                    )
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {option.icon && <span className="text-base">{option.icon}</span>}
                    <p className="text-[14px] font-medium font-display"
                      style={{ color: selected ? "oklch(0.85 0.08 195)" : "oklch(0.85 0.005 65)" }}>
                      {option.label}
                    </p>
                  </div>
                  {option.description && (
                    <p className="text-[11px] mt-0.5 leading-relaxed"
                      style={{ color: selected ? "oklch(0.65 0.06 195)" : "oklch(0.50 0.02 240)" }}>
                      {option.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ============ INTERSTITIAL VIEW ============
function InterstitialView({ screen }: { screen: InterstitialScreen }) {
  const getIcon = () => {
    switch (screen.variant) {
      case "social-proof": return <Users className="w-6 h-6" />;
      case "education": return <BookOpen className="w-6 h-6" />;
      case "authority": return <Shield className="w-6 h-6" />;
      case "motivation": return <Sparkles className="w-6 h-6" />;
      case "stat": return <TrendingUp className="w-6 h-6" />;
    }
  };

  const getAccentColor = () => {
    switch (screen.variant) {
      case "social-proof": return "oklch(0.72 0.15 195)";
      case "education": return "oklch(0.75 0.12 160)";
      case "authority": return "oklch(0.80 0.10 80)";
      case "motivation": return "oklch(0.72 0.15 195)";
      case "stat": return "oklch(0.70 0.15 30)";
    }
  };

  const accent = getAccentColor();

  return (
    <div className="pt-4">
      {/* Icon */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: `color-mix(in oklch, ${accent} 10%, transparent)`,
          border: `1.5px solid color-mix(in oklch, ${accent} 25%, transparent)`,
          color: accent,
        }}
      >
        {getIcon()}
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xl font-bold text-foreground font-display leading-tight mb-3"
      >
        {screen.title}
      </motion.h2>

      {/* Body */}
      {screen.body && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground text-[13px] leading-relaxed mb-4"
        >
          {screen.body}
        </motion.p>
      )}

      {/* Single stat (donut style) */}
      {screen.stat && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 mb-4 text-center"
          style={{
            background: `color-mix(in oklch, ${accent} 5%, oklch(0.13 0.025 240))`,
            border: `1px solid color-mix(in oklch, ${accent} 15%, transparent)`,
          }}
        >
          <div className="relative w-28 h-28 mx-auto mb-3">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="oklch(0.18 0.02 240)" strokeWidth="8" />
              <motion.circle
                cx="50" cy="50" r="42" fill="none"
                stroke={accent}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${parseInt(screen.stat.value) * 2.64} 264`}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold font-number" style={{ color: accent }}>
                {screen.stat.value}
              </span>
            </div>
          </div>
          <p className="text-foreground text-[13px] leading-relaxed">
            {screen.stat.label}
          </p>
        </motion.div>
      )}

      {/* Multiple stats */}
      {screen.stats && (
        <div className="space-y-3 mb-4">
          {screen.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="rounded-xl p-4 flex items-center gap-4"
              style={{
                background: "oklch(0.13 0.025 240)",
                border: "1px solid oklch(0.22 0.03 240 / 0.4)",
              }}
            >
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold font-number" style={{ color: accent }}>
                  {stat.value}
                </span>
              </div>
              <p className="text-foreground text-[12px] leading-relaxed flex-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Bullets */}
      {screen.bullets && (
        <div className="space-y-2.5 mb-4">
          {screen.bullets.map((bullet, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="flex gap-3 items-start"
            >
              <CheckCircle2
                className="w-4 h-4 flex-shrink-0 mt-0.5"
                style={{ color: accent }}
              />
              <p className="text-foreground text-[13px] leading-relaxed">
                {bullet}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Footnote */}
      {screen.footnote && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] leading-relaxed mt-4"
          style={{ color: "oklch(0.45 0.02 240)" }}
        >
          {screen.footnote}
        </motion.p>
      )}
    </div>
  );
}

// ============ LOADING / ANALYSIS VIEW ============
function LoadingView({
  answers,
  onComplete,
}: {
  answers: AssessmentAnswers;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const hasCompleted = useRef(false);

  const steps = [
    "Phân tích thông tin cá nhân...",
    "Đánh giá sức khỏe cơ sàn chậu...",
    "Xác định mức độ stress & tâm lý...",
    "Phân tích lối sống & thói quen...",
    "Tạo lộ trình cá nhân hóa...",
    "Hoàn tất! Đang chuẩn bị kết quả...",
  ];

  useEffect(() => {
    const totalDuration = 4000; // 4 seconds
    const stepDuration = totalDuration / steps.length;
    const progressInterval = 50;
    const progressIncrement = 100 / (totalDuration / progressInterval);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + progressIncrement;
        if (next >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return next;
      });
    }, progressInterval);

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepTimer);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    const completeTimer = setTimeout(() => {
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        onComplete();
      }
    }, totalDuration + 500);

    return () => {
      clearInterval(progressTimer);
      clearInterval(stepTimer);
      clearTimeout(completeTimer);
    };
  }, []);

  return (
    <div className="pt-8 text-center">
      {/* Animated circle */}
      <div className="relative w-36 h-36 mx-auto mb-8">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="oklch(0.18 0.02 240)" strokeWidth="4" />
          <motion.circle
            cx="50" cy="50" r="42" fill="none"
            stroke="oklch(0.72 0.15 195)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="264"
            animate={{ strokeDashoffset: 264 - (progress / 100) * 264 }}
            transition={{ duration: 0.1 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>
            {Math.round(progress)}%
          </span>
        </div>
        {/* Glow effect */}
        <div
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            background: "radial-gradient(circle, oklch(0.72 0.15 195 / 0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold text-foreground font-display mb-2">
        DEPTH COACH™ đang phân tích...
      </h2>
      <p className="text-muted-foreground text-[13px] mb-8">
        Đang tạo lộ trình tập luyện riêng cho bạn
      </p>

      {/* Steps */}
      <div className="space-y-3 text-left max-w-[280px] mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.3 }}
            animate={{
              opacity: i <= currentStep ? 1 : 0.3,
            }}
            className="flex items-center gap-3"
          >
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: i <= currentStep ? "oklch(0.72 0.15 195 / 0.15)" : "oklch(0.18 0.02 240)",
                border: i <= currentStep ? "1.5px solid oklch(0.72 0.15 195 / 0.4)" : "1.5px solid oklch(0.22 0.03 240 / 0.3)",
              }}
            >
              {i < currentStep ? (
                <CheckCircle2 className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
              ) : i === currentStep ? (
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "oklch(0.72 0.15 195)" }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              ) : (
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "oklch(0.30 0.02 240)" }} />
              )}
            </div>
            <p
              className="text-[12px] font-display"
              style={{
                color: i <= currentStep ? "oklch(0.85 0.02 240)" : "oklch(0.40 0.02 240)",
              }}
            >
              {step}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
