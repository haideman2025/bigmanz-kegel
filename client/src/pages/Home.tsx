/**
 * DESIGN: Deep Current — Men's Health Platform
 * Home page: 3 pillars (THÂN-TÂM-TRÍ), mission statement,
 * personalized coach, BIG MANZ product integration.
 * ALL ILLUSTRATIONS ARE INLINE SVG — NO CDN DEPENDENCIES
 */
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Play,
  Flame,
  Timer,
  Trophy,
  ChevronRight,
  ClipboardCheck,
  Shield,
  Dumbbell,
  Brain,
  BookOpen,
  ExternalLink,
  Settings,
  GraduationCap,
  Zap,
  Wind,
  BookMarked,
  Target,
  Activity,
  CalendarDays,
  TrendingUp,
  Award,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useExercise } from "@/contexts/ExerciseContext";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import BubbleParticles from "@/components/BubbleParticles";
import { DailyMissions } from "@/components/Achievements";
import { hasCompletedAssessment, loadAssessment } from "./Assessment";
import {
  HeroIllustration,
  PillarBodyIcon,
  PillarMindIcon,
  PillarKnowledgeIcon,
} from "@/components/Illustrations";
import { useAssessmentSync } from "@/hooks/useAssessmentSync";
// Onboarding removed - quiz serves as first experience

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  // Auto-sync assessment data from localStorage to cloud DB on login
  useAssessmentSync(isAuthenticated);

  const [, navigate] = useLocation();
  const { progress, programs, getTodayRecord, kegelPrograms } = useExercise();
  const todayRecord = getTodayRecord();
  const assessed = hasCompletedAssessment();
  const assessmentData = loadAssessment();

  const recommendedProgram =
    kegelPrograms.find((p) => p.level === progress.currentLevel) || kegelPrograms[0];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m${secs > 0 ? ` ${secs}s` : ""}`;
  };

  const getCoachGreeting = () => {
    const hour = new Date().getHours();
    if (!assessed) return "Xây dựng nền tảng sức khỏe vững chãi";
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
      {/* Hero Section — SVG background instead of CDN image */}
      <div className="relative h-[44vh] min-h-[280px] overflow-hidden">
        <div className="absolute inset-0">
          <HeroIllustration className="w-full h-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.10_0.02_240/0.3)] via-transparent to-background" />
        <BubbleParticles count={8} intensity={0.4} />

        {/* Settings button */}
        <button
          onClick={() => navigate("/settings")}
          className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: "oklch(0.14 0.025 240 / 0.5)",
            border: "1px solid oklch(0.22 0.03 240 / 0.3)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-[10px] font-medium tracking-[0.4em] uppercase mb-2 font-display"
              style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
            >
              BIG MANZ · FOR THE BIG THINGS
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight font-display leading-none">
              <span className="text-[oklch(0.95_0.01_240)]">DEPTH</span>
              <br />
              <span
                className="text-[oklch(0.72_0.15_195)]"
                style={{
                  textShadow: "0 0 20px oklch(0.72 0.15 195 / 0.4), 0 0 50px oklch(0.72 0.15 195 / 0.15)",
                }}
              >
                TRAINING
              </span>
            </h1>
            <p className="text-[oklch(0.95_0.01_240/0.5)] text-xs mt-2 leading-relaxed max-w-[260px]">
              {getCoachGreeting()}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={handleStartTraining}
            className="mt-6 relative group active:scale-[0.97] transition-transform"
          >
            <div
              className="absolute inset-0 rounded-full blur-xl transition-all duration-500"
              style={{ background: "oklch(0.72 0.15 195 / 0.15)" }}
            />
            <div
              className="relative flex items-center gap-3 rounded-full px-7 py-3 transition-all duration-300"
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

      {/* Assessment / Coach Prompt */}
      {!assessed ? (
        <div className="relative z-10 px-4 -mt-2 mb-3">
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
                <Shield className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
              </div>
              <div>
                <p className="text-foreground text-[13px] font-semibold font-display">
                  Huấn luyện viên cá nhân
                </p>
                <p className="text-muted-foreground text-[11px] mt-1 leading-relaxed">
                  Làm bài đánh giá 2 phút để nhận lộ trình cá nhân hóa theo thể trạng và mục tiêu.
                </p>
                <button
                  onClick={() => navigate("/assessment")}
                  className="flex items-center gap-1 mt-2 text-[11px] font-medium font-display"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  Bắt đầu đánh giá <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : (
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
              style={{ background: "oklch(0.72 0.15 195 / 0.1)" }}
            >
              <Shield className="w-3.5 h-3.5" style={{ color: "oklch(0.72 0.15 195)" }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-foreground text-[12px] font-medium">
                {progress.currentStreak > 0
                  ? `Streak ${progress.currentStreak} ngày! Tiếp tục duy trì.`
                  : "Tập đều đặn mỗi ngày để xây dựng streak!"}
              </p>
              <p className="text-muted-foreground text-[10px] mt-0.5">ANH MANZ • Coach của bạn</p>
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
          className="grid grid-cols-3 gap-2"
        >
          <StatCard icon={<Flame className="w-4 h-4" />} iconColor="oklch(0.65 0.18 20)" value={progress.currentStreak} label="Streak" />
          <StatCard icon={<Timer className="w-4 h-4" />} iconColor="oklch(0.72 0.15 195)" value={formatTime(progress.totalTime)} label="Tổng thời gian" />
          <StatCard icon={<Trophy className="w-4 h-4" />} iconColor="oklch(0.80 0.12 80)" value={progress.totalSessions} label="Phiên tập" />
        </motion.div>
      </div>

      {/* === 3 PILLARS: THÂN - TÂM - TRÍ === */}
      <div className="relative z-10 px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <h2 className="text-[11px] font-medium text-muted-foreground mb-3 font-display tracking-[0.15em] uppercase">
            3 Trụ cột sức khỏe
          </h2>
          <div className="space-y-2.5">
            {/* THÂN — Physical */}
            <PillarCard
              svgIcon={<PillarBodyIcon />}
              icon={<Dumbbell className="w-4 h-4" />}
              title="THÂN"
              subtitle="Sức khỏe thể chất"
              description="Kegel, bài tập sàn chậu, nâng hông, squat — xây dựng nền tảng thể lực vững chãi"
              color="oklch(0.72 0.15 195)"
              onClick={() => navigate("/programs")}
              tag={`${kegelPrograms.length + 3} bài tập`}
            />

            {/* TÂM — Mental */}
            <PillarCard
              svgIcon={<PillarMindIcon />}
              icon={<Brain className="w-4 h-4" />}
              title="TÂM"
              subtitle="Sức khỏe tinh thần"
              description="Thiền thở, Box Breathing, Wim Hof — giảm stress, tăng testosterone tự nhiên"
              color="oklch(0.70 0.14 160)"
              onClick={() => navigate("/meditation")}
              tag="5 chương trình"
            />

            {/* TRÍ — Knowledge */}
            <PillarCard
              svgIcon={<PillarKnowledgeIcon />}
              icon={<BookOpen className="w-4 h-4" />}
              title="TRÍ"
              subtitle="Kiến thức & Dinh dưỡng"
              description="Hiểu cơ thể, dinh dưỡng sinh lý, thói quen lành mạnh — kiến thức là sức mạnh"
              color="oklch(0.75 0.12 80)"
              onClick={() => navigate("/learn")}
              tag="Bài viết chuyên sâu"
            />
          </div>
        </motion.div>
      </div>

      {/* Mission Statement */}
      <div className="relative z-10 px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="rounded-2xl p-4 text-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.14 0.03 240), oklch(0.12 0.02 200))",
            border: "1px solid oklch(0.22 0.03 240 / 0.4)",
          }}
        >
          <p className="text-[10px] font-display tracking-[0.2em] uppercase mb-2" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
            Sứ mệnh
          </p>
          <p className="text-[13px] leading-relaxed text-foreground/80 font-body">
            Giúp nam giới thời đại số xây dựng <span className="text-[oklch(0.72_0.15_195)] font-semibold">nền tảng sức khỏe vững chãi</span> để phát triển sự nghiệp và duy trì nòi giống, trước thực trạng tỉ lệ vô sinh nam đang tăng cao toàn cầu.
          </p>
        </motion.div>
      </div>

      {/* BIG MANZ Product CTA */}
      <div className="relative z-10 px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.65 }}
        >
          <button
            onClick={() => navigate("/shop")}
            className="w-full text-left active:scale-[0.99] transition-transform"
          >
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, oklch(0.16 0.04 195), oklch(0.12 0.03 220))",
                border: "1px solid oklch(0.72 0.15 195 / 0.15)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "oklch(0.72 0.15 195 / 0.1)",
                  border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                }}
              >
                <ExternalLink className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground text-[13px] font-semibold font-display">
                  Sản phẩm BIG MANZ
                </p>
                <p className="text-muted-foreground text-[11px] mt-0.5">
                  F1 Gel & C1 Spray — bổ trợ tối ưu cho lộ trình tập luyện
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* DEPTH ACADEMY CTA */}
      <div className="relative z-10 px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.67 }}
        >
          <button
            onClick={() => navigate("/learn")}
            className="w-full text-left active:scale-[0.99] transition-transform"
          >
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, oklch(0.14 0.04 280), oklch(0.12 0.03 240))",
                border: "1px solid oklch(0.55 0.15 280 / 0.2)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "oklch(0.55 0.15 280 / 0.15)",
                  border: "1px solid oklch(0.55 0.15 280 / 0.25)",
                }}
              >
                <GraduationCap className="w-5 h-5" style={{ color: "oklch(0.72 0.15 280)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-foreground text-[13px] font-semibold font-display">
                  DEPTH ACADEMY
                </p>
                <p className="text-muted-foreground text-[11px] mt-0.5">
                  15 khóa học · Tâm lý, kỹ năng & sức khỏe nam giới
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* Quick Access — New Features */}
      <div className="relative z-10 px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.68 }}
        >
          <h2 className="text-[11px] font-medium text-muted-foreground mb-3 font-display tracking-[0.15em] uppercase">
            Hành trình phát triển
          </h2>
          <div className="grid grid-cols-5 gap-2">
            <QuickAccessItem
              icon={<Wind className="w-5 h-5" />}
              label="Thiền"
              color="oklch(0.70 0.14 270)"
              onClick={() => navigate("/meditation")}
            />
            <QuickAccessItem
              icon={<BookMarked className="w-5 h-5" />}
              label="Nhật ký"
              color="oklch(0.75 0.12 80)"
              onClick={() => navigate("/journal")}
            />
            <QuickAccessItem
              icon={<Target className="w-5 h-5" />}
              label="Thử thách"
              color="oklch(0.65 0.18 20)"
              onClick={() => navigate("/challenges")}
            />
            <QuickAccessItem
              icon={<Activity className="w-5 h-5" />}
              label="Routines"
              color="oklch(0.72 0.15 195)"
              onClick={() => navigate("/routines")}
            />
            <QuickAccessItem
              icon={<CalendarDays className="w-5 h-5" />}
              label="Lịch"
              color="oklch(0.72 0.12 160)"
              onClick={() => navigate("/calendar")}
            />
          </div>
        </motion.div>
      </div>

      {/* XP Level & Growth Widget */}
      {isAuthenticated && (
        <div className="relative z-10 px-4 mt-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.68 }}
          >
            <XpWidget />
          </motion.div>
        </div>
      )}

      {/* Daily Missions */}
      {assessed && (
        <div className="relative z-10 px-4 mt-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.68 }}
          >
            <DailyMissions />
          </motion.div>
        </div>
      )}

      {/* Today's Activity */}
      <div className="relative z-10 px-4 mt-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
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
                <button
                  onClick={() => navigate(`/training/${recommendedProgram.id}`)}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium font-display"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.1)",
                    color: "oklch(0.72 0.15 195)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                  }}
                >
                  Tập thêm
                </button>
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

      <BottomNav />
    </div>
  );
}

function PillarCard({
  svgIcon,
  icon,
  title,
  subtitle,
  description,
  color,
  onClick,
  tag,
}: {
  svgIcon: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  onClick: () => void;
  tag: string;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left active:scale-[0.99] transition-transform"
    >
      <div
        className="relative overflow-hidden rounded-2xl h-[100px]"
        style={{ border: `1px solid ${color}20` }}
      >
        {/* SVG background illustration instead of CDN image */}
        <div className="absolute right-0 top-0 bottom-0 w-[120px] opacity-20 flex items-center justify-end pr-2">
          {svgIcon}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/50" />
        <div className="relative p-3.5 flex items-center gap-3 h-full">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}30`,
            }}
          >
            <div style={{ color }}>{icon}</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold font-display" style={{ color }}>
                {title}
              </h3>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full font-display" style={{ background: `${color}10`, color: `${color}90` }}>
                {tag}
              </span>
            </div>
            <p className="text-foreground text-[11px] font-medium mt-0.5">{subtitle}</p>
            <p className="text-muted-foreground text-[10px] mt-0.5 line-clamp-2">{description}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        </div>
      </div>
    </button>
  );
}

function QuickAccessItem({
  icon,
  label,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 p-3 rounded-xl active:scale-[0.97] transition-transform"
      style={{
        background: `${color}08`,
        border: `1px solid ${color}20`,
      }}
    >
      <div style={{ color }}>{icon}</div>
      <span className="text-[10px] font-medium text-foreground/80">{label}</span>
    </button>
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
      className="bg-card/40 backdrop-blur-sm rounded-xl p-2.5 text-center"
      style={{ border: `1px solid oklch(0.22 0.03 240 / 0.6)` }}
    >
      <div className="flex justify-center mb-1" style={{ color: iconColor }}>
        {icon}
      </div>
      <p className="text-foreground font-bold text-sm font-number">{value}</p>
      <p className="text-muted-foreground text-[9px] mt-0.5">{label}</p>
    </div>
  );
}


function XpWidget() {
  const { data: xpData } = trpc.gamification.xpLevel.useQuery();
  const [, navigate] = useLocation();

  if (!xpData) return null;

  const PILLARS = [
    { key: "bodyXp" as const, label: "Thân", color: "oklch(0.72 0.18 160)" },
    { key: "mindXp" as const, label: "Tâm", color: "oklch(0.70 0.14 270)" },
    { key: "knowledgeXp" as const, label: "Trí", color: "oklch(0.72 0.15 230)" },
    { key: "disciplineXp" as const, label: "Kỷ luật", color: "oklch(0.75 0.15 60)" },
  ];

  const maxXp = Math.max(xpData.bodyXp, xpData.mindXp, xpData.knowledgeXp, xpData.disciplineXp, 1);

  return (
    <button onClick={() => navigate("/calendar")} className="w-full text-left active:scale-[0.99] transition-transform">
      <div className="bg-card/50 backdrop-blur-sm border border-border/40 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm"
              style={{ background: "oklch(0.72 0.15 195 / 0.15)", color: "oklch(0.72 0.15 195)" }}>
              {xpData.level}
            </div>
            <div>
              <p className="text-xs font-bold font-display">Level {xpData.level}</p>
              <p className="text-[9px] text-muted-foreground">{xpData.totalXp} XP tổng</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" style={{ color: "oklch(0.70 0.18 30)" }} />
              <span className="text-xs font-bold" style={{ color: "oklch(0.70 0.18 30)" }}>
                {xpData.currentStreak}
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* XP Progress bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[9px] text-muted-foreground">Tiến trình</span>
            <span className="text-[9px] text-muted-foreground">{xpData.xpProgress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.65 0.20 170))" }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(2, xpData.xpProgress)}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Pillar radar mini */}
        <div className="grid grid-cols-4 gap-2">
          {PILLARS.map(p => {
            const xp = xpData[p.key] as number;
            return (
              <div key={p.key} className="text-center">
                <div className="h-1 rounded-full bg-muted overflow-hidden mb-1">
                  <div className="h-full rounded-full" style={{
                    width: `${Math.max(5, (xp / maxXp) * 100)}%`,
                    background: p.color,
                    opacity: 0.7,
                  }} />
                </div>
                <span className="text-[9px] font-medium" style={{ color: p.color }}>{p.label}</span>
                <span className="text-[8px] text-muted-foreground block">{xp}</span>
              </div>
            );
          })}
        </div>
      </div>
    </button>
  );
}
