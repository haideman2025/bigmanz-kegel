/**
 * DESIGN: Deep Current — Coach App-Inspired Result Page
 * Shows personalized training recommendation with:
 * - Before/After transformation visualization
 * - Personalized DEPTH COACH message
 * - Custom training plan with metrics
 * - BIG MANZ product integration
 * - Social proof and statistics
 */
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Shield,
  Zap,
  Clock,
  Target,
  TrendingUp,
  AlertTriangle,
  ExternalLink,
  Award,
  Flame,
  Heart,
  Brain,
  CheckCircle2,
  Star,
} from "lucide-react";
import { loadAssessment, type AssessmentAnswers } from "./Assessment";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { UserPlus } from "lucide-react";

interface Recommendation {
  startLevel: number;
  startLevelName: string;
  dailyFrequency: number;
  sessionDuration: string;
  weeklyPlan: string;
  coachMessage: string;
  personalTips: string[];
  riskFactors: string[];
  expectedTimeline: string;
  intensityLabel: string;
  programId: string;
  // New fields for Coach-style result
  currentScore: number;
  goalScore: number;
  pillars: { name: string; current: number; goal: number; icon: React.ReactNode }[];
  curriculum: { week: string; focus: string; description: string }[];
  productRecommendation: { name: string; reason: string; link: string } | null;
}

function generateRecommendation(answers: AssessmentAnswers): Recommendation {
  let startLevel = 1;
  let dailyFrequency = 2;
  let intensityLabel = "Nhẹ nhàng";
  let programId = "surface";
  const personalTips: string[] = [];
  const riskFactors: string[] = [];

  // Experience-based starting level
  switch (answers.experienceLevel) {
    case "never": startLevel = 1; programId = "surface"; break;
    case "tried": startLevel = 2; programId = "shallow"; break;
    case "regular": startLevel = 3; programId = "twilight"; break;
    case "advanced": startLevel = 4; programId = "midnight"; break;
  }

  // Age adjustments
  switch (answers.ageRange) {
    case "18-25":
      personalTips.push("Ở tuổi này, cơ sàn chậu phục hồi nhanh — bạn có thể tăng cường độ sớm hơn");
      break;
    case "26-35":
      personalTips.push("Đây là giai đoạn vàng để xây dựng nền tảng sức khỏe sàn chậu lâu dài");
      break;
    case "36-45":
      personalTips.push("Tập đều đặn đặc biệt quan trọng ở giai đoạn này để duy trì chức năng");
      dailyFrequency = 3;
      break;
    case "46-55":
      personalTips.push("Bắt đầu nhẹ nhàng và tăng dần. Cơ thể cần thời gian thích nghi nhiều hơn");
      if (startLevel > 2) startLevel = 2;
      dailyFrequency = 2;
      break;
    case "55+":
      personalTips.push("Tập Kegel đều đặn giúp phòng ngừa nhiều vấn đề sức khỏe liên quan đến tuổi tác");
      startLevel = 1; programId = "surface"; dailyFrequency = 2;
      break;
  }

  // Goal-based adjustments
  switch (answers.primaryGoal) {
    case "endurance":
      personalTips.push("Tập trung vào bài tập Giữ Bền (Hold) — tăng dần thời gian giữ mỗi tuần");
      intensityLabel = "Tập trung sức bền";
      break;
    case "control":
      personalTips.push("Kết hợp Siết Nhanh và Giữ Bền để cải thiện cả phản xạ lẫn sức bền");
      intensityLabel = "Cân bằng";
      dailyFrequency = 3;
      break;
    case "erection":
      personalTips.push("Kegel tăng cường lưu thông máu vùng chậu — kết hợp F1 Gel để tối ưu");
      intensityLabel = "Tăng cường";
      dailyFrequency = 3;
      break;
    case "health":
      personalTips.push("Tập đều đặn 3 lần/ngày, mỗi lần 5 phút là đủ để cải thiện sức khỏe tiết niệu");
      dailyFrequency = 3;
      intensityLabel = "Nhẹ nhàng, đều đặn";
      break;
    case "overall":
      personalTips.push("Kết hợp Kegel + Thiền thở + Bodyweight để đạt kết quả toàn diện nhất");
      intensityLabel = "Toàn diện";
      break;
  }

  // Issue-based tips
  const issues = answers.currentIssues || [];
  if (issues.includes("premature")) {
    personalTips.push("Bài tập Siết-Giữ dài (10-15 giây) đặc biệt hiệu quả cho vấn đề kiểm soát thời gian");
    riskFactors.push("Kết hợp F1 DEPTH FOUNDATION Gel để tăng hiệu quả kiểm soát");
  }
  if (issues.includes("weak_erection")) {
    personalTips.push("Cơ sàn chậu khỏe giúp tăng cường lưu thông máu — kiên trì tập sẽ thấy kết quả");
  }
  if (issues.includes("low_libido")) {
    personalTips.push("Tập Kegel + thiền thở giúp cân bằng hormone và tăng ham muốn tự nhiên");
  }
  if (issues.includes("urinary")) {
    personalTips.push("Tập 3 lần/ngày, mỗi lần 10 rep — nghiên cứu cho thấy cải thiện sau 4-6 tuần");
    dailyFrequency = 3;
  }
  if (issues.includes("low_confidence")) {
    personalTips.push("Mỗi phiên tập hoàn thành là một bước tiến. Theo dõi streak để duy trì động lực");
  }

  // Lifestyle risk factors
  const habits = answers.lifestyleHabits || [];
  if (habits.includes("sitting_long")) {
    riskFactors.push("Ngồi nhiều làm yếu cơ sàn chậu — nên tập Kegel mỗi 2-3 giờ");
  }
  if (habits.includes("smoking")) {
    riskFactors.push("Hút thuốc ảnh hưởng đến tuần hoàn máu — cân nhắc giảm dần");
  }
  if (habits.includes("alcohol")) {
    riskFactors.push("Rượu bia làm giảm hiệu quả tập luyện — hạn chế khi có thể");
  }

  // Stress & sleep
  if (answers.stressLevel === "high" || answers.stressLevel === "very_high") {
    personalTips.push("Stress cao ảnh hưởng đến cơ sàn chậu — tập Kegel kết hợp hít thở sâu để giảm stress");
  }
  if (answers.sleepQuality === "poor" || answers.sleepQuality === "very_poor") {
    personalTips.push("Tập Kegel trước khi ngủ giúp thư giãn cơ thể và cải thiện giấc ngủ");
  }

  // Exercise frequency
  if (answers.exerciseFrequency === "daily" || answers.exerciseFrequency === "regular") {
    personalTips.push("Thể lực tốt giúp bạn tiến bộ nhanh hơn — có thể tăng cường độ sớm");
    if (startLevel < 2 && answers.experienceLevel !== "never") {
      startLevel = 2; programId = "shallow";
    }
  }

  // Level names
  const levelNames: Record<number, string> = {
    1: "Mặt Nước", 2: "Vùng Nông", 3: "Vùng Chạng Vạng",
    4: "Vùng Nửa Đêm", 5: "Vực Thẳm", 6: "Hadal",
  };

  // Expected timeline
  let expectedTimeline = "4-6 tuần để thấy cải thiện đầu tiên";
  if (answers.experienceLevel === "advanced") expectedTimeline = "2-3 tuần để nâng cấp kỹ thuật";
  else if (answers.ageRange === "55+") expectedTimeline = "6-8 tuần để thấy cải thiện rõ rệt";

  // Coach message
  const coachMessages: Record<string, string> = {
    endurance: `Với mục tiêu tăng sức bền, DEPTH COACH thiết kế lộ trình tập trung vào bài tập Giữ Bền — bắt đầu từ Level ${startLevel} (${levelNames[startLevel]}). Kiên trì ${dailyFrequency} lần/ngày, bạn sẽ thấy sự khác biệt rõ rệt trong ${expectedTimeline}.`,
    control: `Kiểm soát là kỹ năng có thể rèn luyện. Bắt đầu từ Level ${startLevel} với ${dailyFrequency} phiên/ngày. Kết hợp Siết Nhanh + Giữ Bền sẽ cho kết quả tốt nhất.`,
    erection: `Cơ sàn chậu khỏe = lưu thông máu tốt hơn. Bắt đầu từ Level ${startLevel}, kết hợp F1 DEPTH FOUNDATION để tối ưu kết quả. ${dailyFrequency} phiên/ngày là lý tưởng.`,
    health: `Sức khỏe tiết niệu cải thiện rất tốt với Kegel đều đặn. Bắt đầu nhẹ nhàng từ Level ${startLevel}, ${dailyFrequency} lần/ngày. Nghiên cứu cho thấy 82.5% cải thiện sau 12 tuần.`,
    overall: `Để nâng cao sức khỏe tổng thể, DEPTH COACH đề xuất lộ trình toàn diện THÂN-TÂM-TRÍ từ Level ${startLevel}. Kết hợp với MANZ Protocol™ để đạt hiệu quả tối ưu.`,
  };

  // Calculate scores for Before/After
  let currentScore = 35;
  if (answers.controlLevel === "good" || answers.controlLevel === "excellent") currentScore += 15;
  if (answers.staminaSatisfaction === "4" || answers.staminaSatisfaction === "5") currentScore += 10;
  if (answers.exerciseFrequency === "regular" || answers.exerciseFrequency === "daily") currentScore += 10;
  if (answers.confidenceLevel === "high" || answers.confidenceLevel === "very_high") currentScore += 10;
  if (answers.sleepQuality === "good") currentScore += 5;
  const goalScore = Math.min(95, currentScore + 40);

  // Pillars
  const pillars = [
    {
      name: "Sức bền",
      current: answers.staminaSatisfaction ? parseInt(answers.staminaSatisfaction) * 20 : 30,
      goal: 90,
      icon: <Flame className="w-3.5 h-3.5" />,
    },
    {
      name: "Kiểm soát",
      current: answers.controlLevel === "excellent" ? 80 : answers.controlLevel === "good" ? 60 : answers.controlLevel === "average" ? 40 : 25,
      goal: 85,
      icon: <Target className="w-3.5 h-3.5" />,
    },
    {
      name: "Tự tin",
      current: answers.confidenceLevel === "very_high" ? 85 : answers.confidenceLevel === "high" ? 65 : answers.confidenceLevel === "average" ? 45 : 25,
      goal: 90,
      icon: <Star className="w-3.5 h-3.5" />,
    },
    {
      name: "Sức khỏe",
      current: answers.exerciseFrequency === "daily" ? 70 : answers.exerciseFrequency === "regular" ? 55 : 35,
      goal: 85,
      icon: <Heart className="w-3.5 h-3.5" />,
    },
  ];

  // Curriculum
  const curriculum = [
    { week: "Tuần 1-2", focus: "Nền tảng", description: "Làm quen cơ sàn chậu, kỹ thuật cơ bản, thiền thở" },
    { week: "Tuần 3-4", focus: "Xây dựng", description: "Tăng cường độ, thêm bodyweight, xây dựng thói quen" },
    { week: "Tuần 5-8", focus: "Nâng cao", description: "Bài tập phức hợp, tăng sức bền, kiểm soát nâng cao" },
    { week: "Tuần 9-12", focus: "Làm chủ", description: "Kỹ thuật master, duy trì kết quả, tối ưu lối sống" },
  ];

  // Product recommendation
  let productRecommendation = null;
  if (issues.includes("premature") || answers.primaryGoal === "control") {
    productRecommendation = {
      name: "C1 DEPTH CONTROL Spray",
      reason: "Tăng cường kiểm soát thời gian — kết hợp với Kegel để đạt kết quả tối ưu",
      link: "https://bigmanz.vn",
    };
  } else {
    productRecommendation = {
      name: "F1 DEPTH FOUNDATION Gel",
      reason: "Tăng cường lưu thông máu vùng sàn chậu — hỗ trợ tối đa cho quá trình tập luyện",
      link: "https://bigmanz.vn",
    };
  }

  return {
    startLevel,
    startLevelName: levelNames[startLevel] || "Mặt Nước",
    dailyFrequency,
    sessionDuration: answers.commitment === "15min" ? "15 phút" : answers.commitment === "10min" ? "10 phút" : "5 phút",
    weeklyPlan: `${dailyFrequency} phiên/ngày × 7 ngày/tuần`,
    coachMessage: coachMessages[answers.primaryGoal] || coachMessages.overall,
    personalTips: personalTips.slice(0, 5),
    riskFactors: riskFactors.slice(0, 3),
    expectedTimeline,
    intensityLabel,
    programId,
    currentScore,
    goalScore,
    pillars,
    curriculum,
    productRecommendation,
  };
}

export default function AssessmentResult() {
  const [, navigate] = useLocation();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [showAfter, setShowAfter] = useState(false);

  useEffect(() => {
    const answers = loadAssessment();
    if (!answers) {
      navigate("/assessment");
      return;
    }
    setRecommendation(generateRecommendation(answers));
    // Trigger before/after animation
    const timer = setTimeout(() => setShowAfter(true), 800);
    return () => clearTimeout(timer);
  }, [navigate]);

  if (!recommendation) return null;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Hero header */}
      <div
        className="relative px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-5"
        style={{
          background: "linear-gradient(to bottom, oklch(0.72 0.15 195 / 0.06), transparent)",
        }}
      >
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-[10px] font-medium tracking-[0.25em] uppercase font-display mb-2"
            style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
            DEPTH COACH™ — KẾT QUẢ ĐÁNH GIÁ
          </p>
          <h1 className="text-2xl font-bold text-foreground font-display leading-tight">
            Lộ trình cá nhân hóa
            <br />
            <span style={{ color: "oklch(0.72 0.15 195)" }}>dành riêng cho bạn</span>
          </h1>
        </motion.div>
      </div>

      {/* Before/After Score Comparison */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.4)",
          }}
        >
          <div className="flex items-center justify-center gap-6 mb-4">
            {/* Now */}
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider font-display mb-2" style={{ color: "oklch(0.50 0.02 240)" }}>
                Hiện tại
              </p>
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="oklch(0.18 0.02 240)" strokeWidth="6" />
                  <motion.circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke="oklch(0.50 0.08 240)"
                    strokeWidth="6" strokeLinecap="round"
                    strokeDasharray="251"
                    initial={{ strokeDashoffset: 251 }}
                    animate={{ strokeDashoffset: 251 - (recommendation.currentScore / 100) * 251 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold font-number" style={{ color: "oklch(0.60 0.03 240)" }}>
                    {recommendation.currentScore}
                  </span>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-1">
                <div className="w-8 h-0.5" style={{ background: "linear-gradient(90deg, oklch(0.50 0.08 240), oklch(0.72 0.15 195))" }} />
                <ChevronRight className="w-5 h-5" style={{ color: "oklch(0.72 0.15 195)" }} />
              </div>
            </motion.div>

            {/* Goal */}
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider font-display mb-2" style={{ color: "oklch(0.72 0.15 195)" }}>
                Mục tiêu
              </p>
              <div className="relative w-20 h-20">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="oklch(0.18 0.02 240)" strokeWidth="6" />
                  <motion.circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke="oklch(0.72 0.15 195)"
                    strokeWidth="6" strokeLinecap="round"
                    strokeDasharray="251"
                    initial={{ strokeDashoffset: 251 }}
                    animate={{ strokeDashoffset: showAfter ? 251 - (recommendation.goalScore / 100) * 251 : 251 }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>
                    {recommendation.goalScore}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar bars */}
          <div className="space-y-2.5">
            {recommendation.pillars.map((pillar, i) => (
              <motion.div
                key={pillar.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5" style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
                    {pillar.icon}
                    <span className="text-[11px] font-display">{pillar.name}</span>
                  </div>
                  <span className="text-[10px] font-number" style={{ color: "oklch(0.50 0.02 240)" }}>
                    {pillar.current} → {pillar.goal}
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "oklch(0.18 0.02 240)" }}>
                  <div className="h-full flex">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "oklch(0.50 0.08 240)" }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pillar.current}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                    />
                    <motion.div
                      className="h-full rounded-r-full"
                      style={{ background: "oklch(0.72 0.15 195 / 0.4)" }}
                      initial={{ width: 0 }}
                      animate={{ width: showAfter ? `${pillar.goal - pillar.current}%` : "0%" }}
                      transition={{ duration: 0.8, delay: 1 + i * 0.1 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Coach Message */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.72 0.15 195 / 0.04)",
            border: "1px solid oklch(0.72 0.15 195 / 0.15)",
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
              }}
            >
              <Shield className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
            </div>
            <div>
              <p className="text-[10px] font-bold font-display tracking-wider uppercase mb-1"
                style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
                DEPTH COACH™ nhận xét
              </p>
              <p className="text-foreground text-[13px] leading-relaxed">
                {recommendation.coachMessage}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Training Plan Card */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1.5px solid oklch(0.72 0.15 195 / 0.25)",
            background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.06), oklch(0.10 0.02 240))",
          }}
        >
          <div className="p-4">
            <p className="text-[10px] font-bold font-display tracking-[0.2em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.15 195)" }}>
              LỘ TRÌNH ĐỀ XUẤT
            </p>

            <div className="grid grid-cols-2 gap-3">
              <PlanStat icon={<Target className="w-3.5 h-3.5" />} label="Cấp độ" value={`Level ${recommendation.startLevel}`} sub={recommendation.startLevelName} />
              <PlanStat icon={<Zap className="w-3.5 h-3.5" />} label="Cường độ" value={recommendation.intensityLabel} sub={recommendation.weeklyPlan} />
              <PlanStat icon={<Clock className="w-3.5 h-3.5" />} label="Mỗi phiên" value={recommendation.sessionDuration} sub={`${recommendation.dailyFrequency} lần/ngày`} />
              <PlanStat icon={<TrendingUp className="w-3.5 h-3.5" />} label="Kết quả" value={recommendation.expectedTimeline} sub="" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* 12-Week Curriculum */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.4)",
          }}
        >
          <p className="text-[10px] font-bold font-display tracking-[0.15em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
            LỘ TRÌNH 12 TUẦN
          </p>
          <div className="space-y-3">
            {recommendation.curriculum.map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold font-number"
                    style={{
                      background: i === 0 ? "oklch(0.72 0.15 195 / 0.15)" : "oklch(0.18 0.02 240)",
                      border: i === 0 ? "1px solid oklch(0.72 0.15 195 / 0.3)" : "1px solid oklch(0.22 0.03 240 / 0.3)",
                      color: i === 0 ? "oklch(0.72 0.15 195)" : "oklch(0.50 0.02 240)",
                    }}
                  >
                    {i + 1}
                  </div>
                  {i < recommendation.curriculum.length - 1 && (
                    <div className="w-0.5 flex-1 mt-1" style={{ background: "oklch(0.22 0.03 240 / 0.3)" }} />
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[12px] font-semibold font-display text-foreground">{item.week}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md font-display"
                      style={{
                        background: "oklch(0.72 0.15 195 / 0.08)",
                        color: "oklch(0.72 0.15 195 / 0.8)",
                      }}>
                      {item.focus}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Personal Tips */}
      {recommendation.personalTips.length > 0 && (
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-2xl p-4"
            style={{
              background: "oklch(0.13 0.025 240)",
              border: "1px solid oklch(0.22 0.03 240 / 0.4)",
            }}
          >
            <p className="text-[10px] font-bold font-display tracking-[0.15em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>
              LỜI KHUYÊN CÁ NHÂN
            </p>
            <div className="space-y-2.5">
              {recommendation.personalTips.map((tip, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }} />
                  <p className="text-foreground text-[12px] leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Risk Factors */}
      {recommendation.riskFactors.length > 0 && (
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="rounded-2xl p-4"
            style={{
              background: "oklch(0.65 0.18 20 / 0.05)",
              border: "1px solid oklch(0.65 0.18 20 / 0.15)",
            }}
          >
            <div className="flex items-center gap-2 mb-2.5">
              <AlertTriangle className="w-3.5 h-3.5" style={{ color: "oklch(0.75 0.15 55)" }} />
              <p className="text-[10px] font-bold font-display tracking-[0.15em] uppercase"
                style={{ color: "oklch(0.75 0.15 55)" }}>
                LƯU Ý QUAN TRỌNG
              </p>
            </div>
            <div className="space-y-2">
              {recommendation.riskFactors.map((factor, i) => (
                <p key={i} className="text-[12px] leading-relaxed" style={{ color: "oklch(0.75 0.10 55)" }}>
                  {factor}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* BIG MANZ Product Recommendation */}
      {recommendation.productRecommendation && (
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="rounded-2xl p-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.04), oklch(0.12 0.02 240))",
              border: "1px solid oklch(0.72 0.15 195 / 0.12)",
            }}
          >
            <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase font-display mb-2">
              MANZ PROTOCOL™ — ĐỀ XUẤT SẢN PHẨM
            </p>
            <p className="text-foreground text-[14px] font-semibold font-display mb-1">
              {recommendation.productRecommendation.name}
            </p>
            <p className="text-muted-foreground text-[12px] leading-relaxed mb-3">
              {recommendation.productRecommendation.reason}
            </p>
            <a
              href={recommendation.productRecommendation.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium font-display px-3 py-2 rounded-lg"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                color: "oklch(0.72 0.15 195)",
              }}
            >
              Tìm hiểu tại bigmanz.vn
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>
        </div>
      )}

      {/* Social Proof */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55 }}
          className="rounded-2xl p-4 text-center"
          style={{
            background: "oklch(0.12 0.02 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.3)",
          }}
        >
          <div className="flex items-center justify-center gap-6">
            <div>
              <p className="text-lg font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>2,847+</p>
              <p className="text-[10px] text-muted-foreground">người dùng</p>
            </div>
            <div className="w-px h-8" style={{ background: "oklch(0.22 0.03 240)" }} />
            <div>
              <p className="text-lg font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>87%</p>
              <p className="text-[10px] text-muted-foreground">cải thiện</p>
            </div>
            <div className="w-px h-8" style={{ background: "oklch(0.22 0.03 240)" }} />
            <div>
              <p className="text-lg font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>4.8★</p>
              <p className="text-[10px] text-muted-foreground">đánh giá</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Start Training CTA */}
      <div className="px-4 mt-6">
        {isAuthenticated ? (
          <>
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              onClick={() => navigate(`/training/${recommendation.programId}`)}
              className="w-full py-4 rounded-xl font-semibold font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.2), oklch(0.60 0.15 195 / 0.15))",
                border: "1.5px solid oklch(0.72 0.15 195 / 0.4)",
                color: "oklch(0.90 0.08 195)",
                boxShadow: "0 0 30px oklch(0.72 0.15 195 / 0.15), 0 0 60px oklch(0.72 0.15 195 / 0.05)",
              }}
            >
              Bắt đầu tập — Level {recommendation.startLevel} ({recommendation.startLevelName})
              <ChevronRight className="w-4 h-4" />
            </motion.button>
            <button
              onClick={() => navigate("/")}
              className="w-full mt-3 py-3 text-muted-foreground text-[12px] font-display text-center"
            >
              Về trang chủ
            </button>
          </>
        ) : (
          <>
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              onClick={() => { window.location.href = getLoginUrl(); }}
              className="w-full py-4 rounded-xl font-semibold font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.60 0.15 195))",
                color: "oklch(0.98 0.01 240)",
                boxShadow: "0 4px 20px oklch(0.72 0.15 195 / 0.3), 0 0 60px oklch(0.72 0.15 195 / 0.1)",
              }}
            >
              <UserPlus className="w-4 h-4" />
              Đăng ký miễn phí — Nhận lộ trình tập luyện
              <ChevronRight className="w-4 h-4" />
            </motion.button>

            {/* Benefits reminder */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-4 space-y-2"
            >
              {[
                "Mở khóa lộ trình 12 tuần cá nhân hóa",
                "Theo dõi tiến trình & thành tích hàng ngày",
                "Hướng dẫn trực quan từng bài tập",
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-2 justify-center">
                  <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }} />
                  <p className="text-[11px] text-foreground/50">{text}</p>
                </div>
              ))}
            </motion.div>

            <p className="text-center text-muted-foreground/40 text-[10px] mt-4">
              Hoàn toàn miễn phí · Không yêu cầu thẻ tín dụng
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function PlanStat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl p-3" style={{ background: "oklch(0.10 0.02 240 / 0.5)", border: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
      <div className="flex items-center gap-1.5 mb-1.5" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
        {icon}
        <p className="text-[9px] font-display tracking-wider uppercase">{label}</p>
      </div>
      <p className="text-foreground text-[13px] font-semibold font-display leading-tight">{value}</p>
      {sub && <p className="text-muted-foreground text-[10px] mt-0.5">{sub}</p>}
    </div>
  );
}
