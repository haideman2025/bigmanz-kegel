/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * AssessmentResult page: Shows personalized training recommendation
 * based on the user's quiz answers. Acts as a professional Kegel coach.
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
} from "lucide-react";
import { loadAssessment, type AssessmentAnswers } from "./Assessment";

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
    case "never":
      startLevel = 1;
      programId = "surface";
      break;
    case "tried":
      startLevel = 2;
      programId = "shallow";
      break;
    case "regular":
      startLevel = 3;
      programId = "twilight";
      break;
    case "advanced":
      startLevel = 4;
      programId = "midnight";
      break;
  }

  // Age adjustments
  switch (answers.ageRange) {
    case "18-25":
      personalTips.push(
        "Ở tuổi này, cơ sàn chậu phục hồi nhanh — bạn có thể tăng cường độ sớm hơn"
      );
      break;
    case "26-35":
      personalTips.push(
        "Đây là giai đoạn vàng để xây dựng nền tảng sức khỏe sàn chậu lâu dài"
      );
      break;
    case "36-45":
      personalTips.push(
        "Tập đều đặn đặc biệt quan trọng ở giai đoạn này để duy trì chức năng"
      );
      dailyFrequency = 3;
      break;
    case "46-55":
      personalTips.push(
        "Bắt đầu nhẹ nhàng và tăng dần. Cơ thể cần thời gian thích nghi nhiều hơn"
      );
      if (startLevel > 2) startLevel = 2;
      dailyFrequency = 2;
      break;
    case "55+":
      personalTips.push(
        "Tập Kegel đều đặn giúp phòng ngừa nhiều vấn đề sức khỏe liên quan đến tuổi tác"
      );
      startLevel = 1;
      programId = "surface";
      dailyFrequency = 2;
      break;
  }

  // Goal-based adjustments
  switch (answers.primaryGoal) {
    case "endurance":
      personalTips.push(
        "Tập trung vào bài tập Giữ Bền (Hold) — tăng dần thời gian giữ mỗi tuần"
      );
      intensityLabel = "Tập trung sức bền";
      break;
    case "control":
      personalTips.push(
        "Kết hợp Siết Nhanh và Giữ Bền để cải thiện cả phản xạ lẫn sức bền"
      );
      intensityLabel = "Cân bằng";
      dailyFrequency = 3;
      break;
    case "health":
      personalTips.push(
        "Tập đều đặn 3 lần/ngày, mỗi lần 5 phút là đủ để cải thiện sức khỏe tiết niệu"
      );
      dailyFrequency = 3;
      intensityLabel = "Nhẹ nhàng, đều đặn";
      break;
    case "recovery":
      personalTips.push(
        "Bắt đầu rất nhẹ nhàng. Nếu có đau, dừng ngay và tham khảo bác sĩ"
      );
      startLevel = 1;
      programId = "surface";
      intensityLabel = "Phục hồi";
      dailyFrequency = 2;
      riskFactors.push("Cần theo dõi sát trong 2 tuần đầu");
      break;
    case "overall":
      personalTips.push(
        "Kết hợp Kegel với MANZ Protocol™ (F1 + C1) để đạt kết quả toàn diện nhất"
      );
      intensityLabel = "Toàn diện";
      break;
  }

  // Issue-based tips
  if (answers.currentIssues.includes("premature")) {
    personalTips.push(
      "Bài tập Siết-Giữ dài (10-15 giây) đặc biệt hiệu quả cho vấn đề kiểm soát thời gian"
    );
    riskFactors.push(
      "Kết hợp F1 Depth Foundation Gel để tăng hiệu quả gấp đôi"
    );
  }
  if (answers.currentIssues.includes("urinary")) {
    personalTips.push(
      "Tập 3 lần/ngày, mỗi lần 10 rep — nghiên cứu cho thấy cải thiện sau 4-6 tuần"
    );
    dailyFrequency = 3;
  }
  if (answers.currentIssues.includes("weak_erection")) {
    personalTips.push(
      "Cơ sàn chậu khỏe giúp tăng cường lưu thông máu — kiên trì tập sẽ thấy kết quả"
    );
  }
  if (answers.currentIssues.includes("low_confidence")) {
    personalTips.push(
      "Mỗi phiên tập hoàn thành là một bước tiến. Theo dõi streak để duy trì động lực"
    );
  }

  // Lifestyle risk factors
  if (answers.lifestyleHabits.includes("sitting_long")) {
    riskFactors.push("Ngồi nhiều làm yếu cơ sàn chậu — nên tập Kegel mỗi 2-3 giờ");
  }
  if (answers.lifestyleHabits.includes("smoking")) {
    riskFactors.push(
      "Hút thuốc ảnh hưởng đến tuần hoàn máu — cân nhắc giảm dần"
    );
  }
  if (answers.lifestyleHabits.includes("alcohol")) {
    riskFactors.push("Rượu bia làm giảm hiệu quả tập luyện — hạn chế khi có thể");
  }

  // Stress & sleep adjustments
  if (answers.stressLevel === "high" || answers.stressLevel === "very_high") {
    personalTips.push(
      "Stress cao ảnh hưởng đến cơ sàn chậu — tập Kegel kết hợp hít thở sâu để giảm stress"
    );
  }
  if (answers.sleepQuality === "poor" || answers.sleepQuality === "very_poor") {
    personalTips.push(
      "Tập Kegel trước khi ngủ giúp thư giãn cơ thể và cải thiện giấc ngủ"
    );
  }

  // Exercise frequency adjustment
  if (answers.exerciseFrequency === "daily" || answers.exerciseFrequency === "regular") {
    personalTips.push(
      "Thể lực tốt giúp bạn tiến bộ nhanh hơn — có thể tăng cường độ sớm"
    );
    if (startLevel < 2 && answers.experienceLevel !== "never") {
      startLevel = 2;
      programId = "shallow";
    }
  }

  // Determine level name
  const levelNames: Record<number, string> = {
    1: "Mặt Nước",
    2: "Vùng Nông",
    3: "Vùng Chạng Vạng",
    4: "Vùng Nửa Đêm",
    5: "Vực Thẳm",
    6: "Hadal",
  };

  // Expected timeline
  let expectedTimeline = "4-6 tuần để thấy cải thiện đầu tiên";
  if (answers.experienceLevel === "advanced") {
    expectedTimeline = "2-3 tuần để nâng cấp kỹ thuật";
  } else if (answers.ageRange === "55+" || answers.primaryGoal === "recovery") {
    expectedTimeline = "6-8 tuần để thấy cải thiện rõ rệt";
  }

  // Coach message
  const coachMessages: Record<string, string> = {
    endurance: `Với mục tiêu tăng sức bền, em sẽ thiết kế lộ trình tập trung vào bài tập Giữ Bền — bắt đầu từ Level ${startLevel} (${levelNames[startLevel]}). Kiên trì ${dailyFrequency} lần/ngày, anh sẽ thấy sự khác biệt rõ rệt.`,
    control: `Kiểm soát là kỹ năng có thể rèn luyện. Em đề xuất bắt đầu từ Level ${startLevel} với ${dailyFrequency} phiên/ngày. Kết hợp Siết Nhanh + Giữ Bền sẽ cho kết quả tốt nhất.`,
    health: `Sức khỏe tiết niệu cải thiện rất tốt với Kegel đều đặn. Bắt đầu nhẹ nhàng từ Level ${startLevel}, ${dailyFrequency} lần/ngày. Nghiên cứu cho thấy 82.5% cải thiện sau 12 tuần.`,
    recovery: `Phục hồi cần sự kiên nhẫn. Em sẽ bắt đầu từ Level 1 với cường độ nhẹ nhất. Nếu có bất kỳ đau nào, hãy dừng ngay và tham khảo bác sĩ.`,
    overall: `Để nâng cao sức khỏe tổng thể, em đề xuất lộ trình toàn diện từ Level ${startLevel}. Kết hợp với MANZ Protocol™ để đạt hiệu quả tối ưu.`,
  };

  return {
    startLevel,
    startLevelName: levelNames[startLevel] || "Mặt Nước",
    dailyFrequency,
    sessionDuration: "5 phút",
    weeklyPlan: `${dailyFrequency} phiên/ngày × 7 ngày/tuần`,
    coachMessage:
      coachMessages[answers.primaryGoal] ||
      coachMessages.overall,
    personalTips: personalTips.slice(0, 5),
    riskFactors: riskFactors.slice(0, 3),
    expectedTimeline,
    intensityLabel,
    programId,
  };
}

export default function AssessmentResult() {
  const [, navigate] = useLocation();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(
    null
  );

  useEffect(() => {
    const answers = loadAssessment();
    if (!answers) {
      navigate("/assessment");
      return;
    }
    setRecommendation(generateRecommendation(answers));
  }, [navigate]);

  if (!recommendation) return null;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Hero header */}
      <div
        className="relative px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-6"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.72 0.15 195 / 0.06), transparent)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-[10px] font-medium tracking-[0.25em] uppercase font-display mb-2"
            style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
          >
            DEPTH COACH™ — KẾT QUẢ ĐÁNH GIÁ
          </p>
          <h1 className="text-2xl font-bold text-foreground font-display leading-tight">
            Lộ trình cá nhân hóa
            <br />
            <span style={{ color: "oklch(0.72 0.15 195)" }}>dành riêng cho bạn</span>
          </h1>
        </motion.div>
      </div>

      {/* Coach Message */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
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
              <Shield
                className="w-4 h-4"
                style={{ color: "oklch(0.72 0.15 195)" }}
              />
            </div>
            <div>
              <p
                className="text-[10px] font-bold font-display tracking-wider uppercase mb-1"
                style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
              >
                Huấn luyện viên nhận xét
              </p>
              <p className="text-foreground text-[13px] leading-relaxed">
                {recommendation.coachMessage}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recommended Plan Card */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1.5px solid oklch(0.72 0.15 195 / 0.25)",
            background:
              "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.06), oklch(0.10 0.02 240))",
          }}
        >
          <div className="p-4">
            <p
              className="text-[10px] font-bold font-display tracking-[0.2em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.15 195)" }}
            >
              LỘ TRÌNH ĐỀ XUẤT
            </p>

            <div className="grid grid-cols-2 gap-3">
              <PlanStat
                icon={<Target className="w-3.5 h-3.5" />}
                label="Cấp độ bắt đầu"
                value={`Level ${recommendation.startLevel}`}
                sub={recommendation.startLevelName}
              />
              <PlanStat
                icon={<Zap className="w-3.5 h-3.5" />}
                label="Cường độ"
                value={recommendation.intensityLabel}
                sub={recommendation.weeklyPlan}
              />
              <PlanStat
                icon={<Clock className="w-3.5 h-3.5" />}
                label="Mỗi phiên"
                value={recommendation.sessionDuration}
                sub={`${recommendation.dailyFrequency} lần/ngày`}
              />
              <PlanStat
                icon={<TrendingUp className="w-3.5 h-3.5" />}
                label="Kết quả dự kiến"
                value={recommendation.expectedTimeline}
                sub=""
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Personal Tips */}
      {recommendation.personalTips.length > 0 && (
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-2xl p-4"
            style={{
              background: "oklch(0.13 0.025 240)",
              border: "1px solid oklch(0.22 0.03 240 / 0.4)",
            }}
          >
            <p
              className="text-[10px] font-bold font-display tracking-[0.15em] uppercase mb-3"
              style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
            >
              LỜI KHUYÊN CÁ NHÂN
            </p>
            <div className="space-y-2.5">
              {recommendation.personalTips.map((tip, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "oklch(0.72 0.15 195 / 0.12)" }}
                  >
                    <span
                      className="text-[9px] font-bold font-number"
                      style={{ color: "oklch(0.72 0.15 195)" }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <p className="text-foreground text-[12px] leading-relaxed">
                    {tip}
                  </p>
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
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-2xl p-4"
            style={{
              background: "oklch(0.65 0.18 20 / 0.05)",
              border: "1px solid oklch(0.65 0.18 20 / 0.15)",
            }}
          >
            <div className="flex items-center gap-2 mb-2.5">
              <AlertTriangle
                className="w-3.5 h-3.5"
                style={{ color: "oklch(0.75 0.15 55)" }}
              />
              <p
                className="text-[10px] font-bold font-display tracking-[0.15em] uppercase"
                style={{ color: "oklch(0.75 0.15 55)" }}
              >
                LƯU Ý QUAN TRỌNG
              </p>
            </div>
            <div className="space-y-2">
              {recommendation.riskFactors.map((factor, i) => (
                <p
                  key={i}
                  className="text-[12px] leading-relaxed"
                  style={{ color: "oklch(0.75 0.10 55)" }}
                >
                  ⚠ {factor}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* MANZ Protocol CTA */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="rounded-2xl p-4 text-center"
          style={{
            background: "oklch(0.12 0.02 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.3)",
          }}
        >
          <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase font-display mb-1.5">
            MANZ PROTOCOL™
          </p>
          <p className="text-foreground text-[13px] font-medium leading-relaxed">
            Kết hợp Kegel Training với
            <br />
            <span style={{ color: "oklch(0.72 0.15 195)" }}>
              F1 Gel + C1 Spray
            </span>{" "}
            để tối ưu kết quả
          </p>
          <a
            href="https://bigmanz.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-medium font-display"
            style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
          >
            Tìm hiểu thêm tại bigmanz.vn
            <ExternalLink className="w-3 h-3" />
          </a>
        </motion.div>
      </div>

      {/* Start Training CTA */}
      <div className="px-4 mt-6">
        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          onClick={() => navigate(`/training/${recommendation.programId}`)}
          className="w-full py-4 rounded-xl font-semibold font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
          style={{
            background: "oklch(0.72 0.15 195 / 0.15)",
            border: "1.5px solid oklch(0.72 0.15 195 / 0.35)",
            color: "oklch(0.85 0.10 195)",
            boxShadow:
              "0 0 30px oklch(0.72 0.15 195 / 0.15), 0 0 60px oklch(0.72 0.15 195 / 0.05)",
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
      </div>
    </div>
  );
}

function PlanStat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div
      className="rounded-xl p-3"
      style={{
        background: "oklch(0.10 0.02 240 / 0.5)",
        border: "1px solid oklch(0.22 0.03 240 / 0.3)",
      }}
    >
      <div
        className="flex items-center gap-1.5 mb-1.5"
        style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}
      >
        {icon}
        <p className="text-[9px] font-display tracking-wider uppercase">
          {label}
        </p>
      </div>
      <p className="text-foreground text-[13px] font-semibold font-display leading-tight">
        {value}
      </p>
      {sub && (
        <p className="text-muted-foreground text-[10px] mt-0.5">{sub}</p>
      )}
    </div>
  );
}
