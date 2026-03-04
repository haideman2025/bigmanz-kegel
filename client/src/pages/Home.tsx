/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Home page: immersive deep ocean hero with BIG MANZ branding.
 * Integrates assessment flow: new users see "Đánh giá" CTA,
 * returning users see personalized greeting + recommended program.
 * Coach persona throughout.
 */
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Play,
  Flame,
  Timer,
  Trophy,
  ChevronRight,
  Zap,
  ClipboardCheck,
  Shield,
} from "lucide-react";
import { useExercise } from "@/contexts/ExerciseContext";
import BottomNav from "@/components/BottomNav";
import BubbleParticles from "@/components/BubbleParticles";
import { hasCompletedAssessment, loadAssessment } from "./Assessment";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/hero-deep-ocean-9qhAjfXSax7M7r5wfTrYTS.webp";
const DEPTH_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/depth-pattern-2FrnXwb6HbpHG3EMbbEjiq.webp";

export default function Home() {
  const [, navigate] = useLocation();
  const { progress, programs, getTodayRecord, isLevelUnlocked } = useExercise();
  const todayRecord = getTodayRecord();
  const assessed = hasCompletedAssessment();
  const assessmentData = loadAssessment();

  const recommendedProgram =
    programs.find((p) => p.level === progress.currentLevel) || programs[0];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m${secs > 0 ? ` ${secs}s` : ""}`;
  };

  // Coach greeting based on time of day and user state
  const getCoachGreeting = () => {
    const hour = new Date().getHours();
    if (!assessed) return "Bắt đầu hành trình của bạn";
    if (progress.totalSessions === 0) return "Sẵn sàng cho phiên tập đầu tiên?";
    if (todayRecord && todayRecord.programsCompleted.length >= 2)
      return "Tuyệt vời! Hôm nay bạn đã tập rất tốt";
    if (todayRecord) return "Tiếp tục phát huy nhé!";
    if (hour < 12) return "Buổi sáng tốt lành! Tập ngay nào";
    if (hour < 18) return "Đến giờ tập rồi!";
    return "Tập trước khi ngủ giúp thư giãn";
  };

  const handleStartTraining = () => {
    if (!assessed) {
      navigate("/assessment");
    } else {
      navigate(`/training/${recommendedProgram.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative h-[48vh] min-h-[300px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.10_0.02_240/0.2)] via-transparent to-background" />
        <BubbleParticles count={12} intensity={0.5} />

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-xs font-medium tracking-[0.35em] uppercase mb-3 font-display"
              style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
            >
              BIG MANZ
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight font-display leading-none">
              <span className="text-[oklch(0.95_0.01_240)]">DEPTH</span>
              <br />
              <span
                className="text-[oklch(0.72_0.15_195)]"
                style={{
                  textShadow:
                    "0 0 20px oklch(0.72 0.15 195 / 0.4), 0 0 50px oklch(0.72 0.15 195 / 0.15)",
                }}
              >
                TRAINING
              </span>
            </h1>
            <p className="text-[oklch(0.95_0.01_240/0.5)] text-sm mt-3 leading-relaxed">
              {getCoachGreeting()}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={handleStartTraining}
            className="mt-8 relative group active:scale-[0.97] transition-transform"
          >
            <div
              className="absolute inset-0 rounded-full blur-xl transition-all duration-500"
              style={{ background: "oklch(0.72 0.15 195 / 0.15)" }}
            />
            <div
              className="relative flex items-center gap-3 rounded-full px-8 py-3.5 transition-all duration-300"
              style={{
                background: "oklch(0.72 0.15 195 / 0.12)",
                border: "1px solid oklch(0.72 0.15 195 / 0.3)",
              }}
            >
              {assessed ? (
                <Play className="w-4 h-4 fill-[oklch(0.72_0.15_195)] text-[oklch(0.72_0.15_195)]" />
              ) : (
                <ClipboardCheck className="w-4 h-4 text-[oklch(0.72_0.15_195)]" />
              )}
              <span className="text-[oklch(0.72_0.15_195)] font-semibold font-display tracking-wider text-sm">
                {assessed ? "BẮT ĐẦU TẬP" : "ĐÁNH GIÁ THỂ TRẠNG"}
              </span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Assessment prompt for new users */}
      {!assessed && (
        <div className="relative z-10 px-4 -mt-2 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-2xl p-4"
            style={{
              background: "oklch(0.72 0.15 195 / 0.05)",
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
                <p className="text-foreground text-[13px] font-semibold font-display">
                  Huấn luyện viên cá nhân
                </p>
                <p className="text-muted-foreground text-[11px] mt-1 leading-relaxed">
                  Làm bài đánh giá 2 phút để nhận lộ trình tập luyện được cá nhân
                  hóa theo thể trạng và mục tiêu của bạn.
                </p>
                <button
                  onClick={() => navigate("/assessment")}
                  className="flex items-center gap-1 mt-2 text-[11px] font-medium font-display"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  Bắt đầu đánh giá
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Coach tip for assessed users */}
      {assessed && assessmentData && (
        <div className="relative z-10 px-4 -mt-2 mb-2">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-xl p-3 flex items-center gap-3"
            style={{
              background: "oklch(0.13 0.025 240)",
              border: "1px solid oklch(0.22 0.03 240 / 0.4)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
              }}
            >
              <Shield
                className="w-3.5 h-3.5"
                style={{ color: "oklch(0.72 0.15 195)" }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-foreground text-[12px] font-medium">
                {progress.currentStreak > 0
                  ? `Streak ${progress.currentStreak} ngày! Tiếp tục duy trì.`
                  : "Tập đều đặn mỗi ngày để xây dựng streak!"}
              </p>
              <p className="text-muted-foreground text-[10px] mt-0.5">
                DEPTH COACH™
              </p>
            </div>
            <button
              onClick={() => navigate("/assessment/result")}
              className="text-[10px] font-display flex-shrink-0 px-2 py-1 rounded-md"
              style={{
                color: "oklch(0.72 0.15 195 / 0.7)",
                background: "oklch(0.72 0.15 195 / 0.06)",
              }}
            >
              Xem lộ trình
            </button>
          </motion.div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="relative z-10 px-4 mt-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="grid grid-cols-3 gap-2.5"
        >
          <StatCard
            icon={<Flame className="w-4 h-4" />}
            iconColor="oklch(0.65 0.18 20)"
            value={progress.currentStreak}
            label="Streak"
          />
          <StatCard
            icon={<Timer className="w-4 h-4" />}
            iconColor="oklch(0.72 0.15 195)"
            value={formatTime(progress.totalTime)}
            label="Tổng thời gian"
          />
          <StatCard
            icon={<Trophy className="w-4 h-4" />}
            iconColor="oklch(0.80 0.12 80)"
            value={progress.totalSessions}
            label="Phiên tập"
          />
        </motion.div>
      </div>

      {/* Today's Activity */}
      <div className="relative z-10 px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <h2 className="text-[11px] font-medium text-muted-foreground mb-2.5 font-display tracking-[0.15em] uppercase">
            Hôm nay
          </h2>
          {todayRecord ? (
            <div className="bg-card/50 backdrop-blur-sm border border-border/40 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground font-semibold font-display text-sm">
                    {todayRecord.programsCompleted.length} phiên hoàn thành
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    {formatTime(todayRecord.totalTime)} tập luyện
                  </p>
                </div>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.1)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                  }}
                >
                  <Zap className="w-4 h-4 text-[oklch(0.72_0.15_195)]" />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card/20 border border-dashed border-border/30 rounded-2xl p-4">
              <p className="text-muted-foreground text-sm text-center">
                Chưa tập hôm nay. Bắt đầu ngay!
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Recommended Program */}
      <div className="relative z-10 px-4 mt-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <h2 className="text-[11px] font-medium text-muted-foreground mb-2.5 font-display tracking-[0.15em] uppercase">
            {assessed ? "Chương trình đề xuất cho bạn" : "Chương trình"}
          </h2>
          <button
            onClick={() => navigate(`/training/${recommendedProgram.id}`)}
            className="w-full text-left active:scale-[0.99] transition-transform"
          >
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
              }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: `url(${DEPTH_BG})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
              <div className="relative p-4 flex items-center justify-between">
                <div>
                  <p
                    className="text-[10px] font-medium tracking-wider uppercase font-display"
                    style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
                  >
                    Level {recommendedProgram.level} —{" "}
                    {recommendedProgram.depthLabel}
                  </p>
                  <h3 className="text-lg font-bold text-foreground mt-1 font-display">
                    {recommendedProgram.nameVi}
                  </h3>
                  <p className="text-muted-foreground text-xs mt-1">
                    {formatTime(recommendedProgram.totalDuration)} ·{" "}
                    {recommendedProgram.reps} lần lặp
                  </p>
                </div>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.08)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.25)",
                  }}
                >
                  <ChevronRight className="w-5 h-5 text-[oklch(0.72_0.15_195)]" />
                </div>
              </div>
            </div>
          </button>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="mt-3 space-y-2"
        >
          {programs
            .filter((p) => p.id !== recommendedProgram.id)
            .slice(0, 2)
            .map((program) => {
              const unlocked = isLevelUnlocked(program.level);
              return (
                <button
                  key={program.id}
                  onClick={() =>
                    unlocked && navigate(`/training/${program.id}`)
                  }
                  disabled={!unlocked}
                  className="w-full text-left active:scale-[0.99] transition-transform"
                >
                  <div
                    className={`rounded-xl border p-3.5 flex items-center justify-between transition-all duration-300 ${
                      unlocked
                        ? "bg-card/30 border-border/25 hover:border-border/40"
                        : "bg-card/10 border-border/10 opacity-40"
                    }`}
                  >
                    <div>
                      <p className="text-foreground text-sm font-medium font-display">
                        {program.nameVi}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        Level {program.level} ·{" "}
                        {formatTime(program.totalDuration)}
                      </p>
                    </div>
                    {unlocked ? (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <span className="text-xs text-muted-foreground/40 font-display">
                        Khóa
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}

function StatCard({
  icon,
  iconColor,
  value,
  label,
}: {
  icon: React.ReactNode;
  iconColor: string;
  value: string | number;
  label: string;
}) {
  return (
    <div
      className="bg-card/40 backdrop-blur-sm rounded-xl p-3 text-center"
      style={{ border: `1px solid oklch(0.22 0.03 240 / 0.6)` }}
    >
      <div className="flex justify-center mb-1.5" style={{ color: iconColor }}>
        {icon}
      </div>
      <p className="text-foreground font-bold text-base font-number">{value}</p>
      <p className="text-muted-foreground text-[10px] mt-0.5">{label}</p>
    </div>
  );
}
