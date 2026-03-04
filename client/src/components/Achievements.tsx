/**
 * DESIGN: Deep Current — Gamification System
 * Achievement badges and daily missions inspired by The Coach App.
 * Tracks milestones, streaks, and training accomplishments.
 */
import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Trophy,
  Zap,
  Shield,
  Star,
  Target,
  Award,
  Heart,
  Brain,
  Dumbbell,
  Clock,
  TrendingUp,
  Lock,
} from "lucide-react";
import { useExercise } from "@/contexts/ExerciseContext";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  requirement: string;
  isUnlocked: boolean;
  progress: number; // 0-100
  category: "streak" | "sessions" | "level" | "category" | "special";
}

export function useAchievements(): Achievement[] {
  const { progress } = useExercise();

  return useMemo(() => {
    const achievements: Achievement[] = [
      // Streak achievements
      {
        id: "streak_3",
        title: "Khởi Đầu",
        description: "Tập 3 ngày liên tiếp",
        icon: <Flame className="w-5 h-5" />,
        color: "oklch(0.70 0.18 30)",
        requirement: "3 ngày streak",
        isUnlocked: progress.longestStreak >= 3,
        progress: Math.min(100, (progress.currentStreak / 3) * 100),
        category: "streak",
      },
      {
        id: "streak_7",
        title: "Chiến Binh Tuần",
        description: "Tập 7 ngày liên tiếp",
        icon: <Flame className="w-5 h-5" />,
        color: "oklch(0.65 0.20 25)",
        requirement: "7 ngày streak",
        isUnlocked: progress.longestStreak >= 7,
        progress: Math.min(100, (progress.currentStreak / 7) * 100),
        category: "streak",
      },
      {
        id: "streak_14",
        title: "Bền Bỉ",
        description: "Tập 14 ngày liên tiếp",
        icon: <Flame className="w-5 h-5" />,
        color: "oklch(0.60 0.22 20)",
        requirement: "14 ngày streak",
        isUnlocked: progress.longestStreak >= 14,
        progress: Math.min(100, (progress.longestStreak / 14) * 100),
        category: "streak",
      },
      {
        id: "streak_30",
        title: "Không Gì Cản Nổi",
        description: "Tập 30 ngày liên tiếp",
        icon: <Trophy className="w-5 h-5" />,
        color: "oklch(0.80 0.12 80)",
        requirement: "30 ngày streak",
        isUnlocked: progress.longestStreak >= 30,
        progress: Math.min(100, (progress.longestStreak / 30) * 100),
        category: "streak",
      },

      // Session achievements
      {
        id: "sessions_1",
        title: "Bước Đầu Tiên",
        description: "Hoàn thành phiên tập đầu tiên",
        icon: <Star className="w-5 h-5" />,
        color: "oklch(0.72 0.15 195)",
        requirement: "1 phiên tập",
        isUnlocked: progress.totalSessions >= 1,
        progress: Math.min(100, progress.totalSessions >= 1 ? 100 : 0),
        category: "sessions",
      },
      {
        id: "sessions_10",
        title: "Tập Trung",
        description: "Hoàn thành 10 phiên tập",
        icon: <Zap className="w-5 h-5" />,
        color: "oklch(0.72 0.15 195)",
        requirement: "10 phiên tập",
        isUnlocked: progress.totalSessions >= 10,
        progress: Math.min(100, (progress.totalSessions / 10) * 100),
        category: "sessions",
      },
      {
        id: "sessions_50",
        title: "Chiến Binh Depth",
        description: "Hoàn thành 50 phiên tập",
        icon: <Shield className="w-5 h-5" />,
        color: "oklch(0.55 0.15 195)",
        requirement: "50 phiên tập",
        isUnlocked: progress.totalSessions >= 50,
        progress: Math.min(100, (progress.totalSessions / 50) * 100),
        category: "sessions",
      },
      {
        id: "sessions_100",
        title: "Bậc Thầy",
        description: "Hoàn thành 100 phiên tập",
        icon: <Award className="w-5 h-5" />,
        color: "oklch(0.80 0.12 80)",
        requirement: "100 phiên tập",
        isUnlocked: progress.totalSessions >= 100,
        progress: Math.min(100, (progress.totalSessions / 100) * 100),
        category: "sessions",
      },

      // Level achievements
      {
        id: "level_2",
        title: "Vùng Nông",
        description: "Mở khóa Level 2",
        icon: <Target className="w-5 h-5" />,
        color: "oklch(0.72 0.15 195)",
        requirement: "Level 2",
        isUnlocked: progress.unlockedLevels.includes(2),
        progress: progress.unlockedLevels.includes(2) ? 100 : Math.min(90, (progress.totalSessions / 3) * 100),
        category: "level",
      },
      {
        id: "level_4",
        title: "Vùng Nửa Đêm",
        description: "Mở khóa Level 4",
        icon: <Target className="w-5 h-5" />,
        color: "oklch(0.55 0.15 220)",
        requirement: "Level 4",
        isUnlocked: progress.unlockedLevels.includes(4),
        progress: progress.unlockedLevels.includes(4) ? 100 : Math.min(90, (progress.currentLevel / 4) * 100),
        category: "level",
      },
      {
        id: "level_6",
        title: "Hadal Master",
        description: "Mở khóa Level 6 — Hadal",
        icon: <Trophy className="w-5 h-5" />,
        color: "oklch(0.80 0.12 80)",
        requirement: "Level 6",
        isUnlocked: progress.unlockedLevels.includes(6),
        progress: progress.unlockedLevels.includes(6) ? 100 : Math.min(90, (progress.currentLevel / 6) * 100),
        category: "level",
      },

      // Category achievements
      {
        id: "cat_kegel_10",
        title: "Kegel Pro",
        description: "10 phiên Kegel",
        icon: <Dumbbell className="w-5 h-5" />,
        color: "oklch(0.72 0.15 195)",
        requirement: "10 phiên Kegel",
        isUnlocked: (progress.categoryStats.kegel?.sessions || 0) >= 10,
        progress: Math.min(100, ((progress.categoryStats.kegel?.sessions || 0) / 10) * 100),
        category: "category",
      },
      {
        id: "cat_meditation_10",
        title: "Thiền Sư",
        description: "10 phiên thiền thở",
        icon: <Brain className="w-5 h-5" />,
        color: "oklch(0.75 0.12 280)",
        requirement: "10 phiên thiền",
        isUnlocked: (progress.categoryStats.meditation?.sessions || 0) >= 10,
        progress: Math.min(100, ((progress.categoryStats.meditation?.sessions || 0) / 10) * 100),
        category: "category",
      },
      {
        id: "cat_bodyweight_10",
        title: "Thể Lực Vượt Trội",
        description: "10 phiên bodyweight",
        icon: <Heart className="w-5 h-5" />,
        color: "oklch(0.75 0.12 80)",
        requirement: "10 phiên bodyweight",
        isUnlocked: (progress.categoryStats.bodyweight?.sessions || 0) >= 10,
        progress: Math.min(100, ((progress.categoryStats.bodyweight?.sessions || 0) / 10) * 100),
        category: "category",
      },

      // Special achievements
      {
        id: "time_60",
        title: "1 Giờ Tập Luyện",
        description: "Tổng thời gian tập đạt 1 giờ",
        icon: <Clock className="w-5 h-5" />,
        color: "oklch(0.72 0.15 195)",
        requirement: "60 phút tổng",
        isUnlocked: progress.totalTime >= 3600,
        progress: Math.min(100, (progress.totalTime / 3600) * 100),
        category: "special",
      },
      {
        id: "all_categories",
        title: "Toàn Diện",
        description: "Tập cả 3 loại: Kegel, Thiền, Bodyweight",
        icon: <TrendingUp className="w-5 h-5" />,
        color: "oklch(0.80 0.12 80)",
        requirement: "3 loại bài tập",
        isUnlocked:
          (progress.categoryStats.kegel?.sessions || 0) > 0 &&
          (progress.categoryStats.meditation?.sessions || 0) > 0 &&
          (progress.categoryStats.bodyweight?.sessions || 0) > 0,
        progress: Math.min(100, (
          ((progress.categoryStats.kegel?.sessions || 0) > 0 ? 33 : 0) +
          ((progress.categoryStats.meditation?.sessions || 0) > 0 ? 33 : 0) +
          ((progress.categoryStats.bodyweight?.sessions || 0) > 0 ? 34 : 0)
        )),
        category: "special",
      },
    ];

    return achievements;
  }, [progress]);
}

// ============ ACHIEVEMENT BADGE COMPONENT ============
export function AchievementBadge({ achievement, size = "md" }: { achievement: Achievement; size?: "sm" | "md" }) {
  const sizeClasses = size === "sm" ? "w-12 h-12" : "w-16 h-16";
  const iconSize = size === "sm" ? "scale-75" : "";

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`${sizeClasses} rounded-2xl flex items-center justify-center relative transition-all`}
        style={{
          background: achievement.isUnlocked
            ? `color-mix(in oklch, ${achievement.color} 12%, oklch(0.13 0.025 240))`
            : "oklch(0.13 0.025 240)",
          border: achievement.isUnlocked
            ? `1.5px solid color-mix(in oklch, ${achievement.color} 30%, transparent)`
            : "1.5px solid oklch(0.22 0.03 240 / 0.3)",
          boxShadow: achievement.isUnlocked
            ? `0 0 15px color-mix(in oklch, ${achievement.color} 15%, transparent)`
            : "none",
          color: achievement.isUnlocked ? achievement.color : "oklch(0.35 0.02 240)",
        }}
      >
        <div className={iconSize}>
          {achievement.isUnlocked ? achievement.icon : <Lock className="w-4 h-4" />}
        </div>
        {/* Progress ring for locked */}
        {!achievement.isUnlocked && achievement.progress > 0 && (
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="oklch(0.18 0.02 240)" strokeWidth="2" />
            <circle
              cx="32" cy="32" r="28" fill="none"
              stroke={achievement.color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${(achievement.progress / 100) * 176} 176`}
              opacity={0.4}
            />
          </svg>
        )}
      </div>
      <div className="text-center max-w-[72px]">
        <p
          className="text-[10px] font-medium font-display leading-tight"
          style={{ color: achievement.isUnlocked ? "oklch(0.85 0.02 240)" : "oklch(0.45 0.02 240)" }}
        >
          {achievement.title}
        </p>
      </div>
    </div>
  );
}

// ============ ACHIEVEMENTS SECTION (for Progress page) ============
export function AchievementsSection() {
  const achievements = useAchievements();
  const unlockedCount = achievements.filter((a) => a.isUnlocked).length;

  const categories = [
    { key: "streak", label: "Streak" },
    { key: "sessions", label: "Phiên tập" },
    { key: "level", label: "Cấp độ" },
    { key: "category", label: "Chuyên môn" },
    { key: "special", label: "Đặc biệt" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4" style={{ color: "oklch(0.80 0.12 80)" }} />
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
            Thành Tích
          </h3>
        </div>
        <p className="text-xs font-number" style={{ color: "oklch(0.72 0.15 195)" }}>
          {unlockedCount}/{achievements.length}
        </p>
      </div>

      {/* Achievement grid by category */}
      {categories.map((cat) => {
        const catAchievements = achievements.filter((a) => a.category === cat.key);
        if (catAchievements.length === 0) return null;

        return (
          <div key={cat.key} className="mb-4">
            <p className="text-[10px] text-muted-foreground/60 font-display uppercase tracking-wider mb-2">
              {cat.label}
            </p>
            <div className="flex flex-wrap gap-4">
              {catAchievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <AchievementBadge achievement={achievement} size="md" />
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============ DAILY MISSIONS ============
export function DailyMissions() {
  const { progress, getTodayRecord } = useExercise();
  const todayRecord = getTodayRecord();

  const missions = useMemo(() => {
    const todaySessions = todayRecord?.programsCompleted.length || 0;
    const todayCategories = todayRecord?.categories || [];

    return [
      {
        id: "daily_kegel",
        title: "Tập Kegel hôm nay",
        description: "Hoàn thành 1 phiên Kegel",
        icon: <Dumbbell className="w-4 h-4" />,
        color: "oklch(0.72 0.15 195)",
        completed: todayCategories.includes("kegel"),
        xp: 10,
      },
      {
        id: "daily_meditation",
        title: "Thiền thở hôm nay",
        description: "Hoàn thành 1 phiên thiền",
        icon: <Brain className="w-4 h-4" />,
        color: "oklch(0.75 0.12 280)",
        completed: todayCategories.includes("meditation"),
        xp: 10,
      },
      {
        id: "daily_2sessions",
        title: "Tập 2 phiên",
        description: "Hoàn thành 2 phiên tập bất kỳ",
        icon: <Target className="w-4 h-4" />,
        color: "oklch(0.75 0.12 80)",
        completed: todaySessions >= 2,
        xp: 15,
      },
    ];
  }, [todayRecord]);

  const completedCount = missions.filter((m) => m.completed).length;

  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: "oklch(0.13 0.025 240)",
        border: "1px solid oklch(0.22 0.03 240 / 0.5)",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4" style={{ color: "oklch(0.80 0.12 80)" }} />
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
            Nhiệm Vụ Hôm Nay
          </h3>
        </div>
        <p className="text-xs font-number" style={{ color: "oklch(0.72 0.15 195)" }}>
          {completedCount}/{missions.length}
        </p>
      </div>

      <div className="space-y-2">
        {missions.map((mission) => (
          <div
            key={mission.id}
            className="flex items-center gap-3 rounded-xl p-3"
            style={{
              background: mission.completed ? "oklch(0.72 0.15 195 / 0.05)" : "oklch(0.10 0.02 240 / 0.5)",
              border: mission.completed
                ? "1px solid oklch(0.72 0.15 195 / 0.15)"
                : "1px solid oklch(0.20 0.025 240 / 0.4)",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: mission.completed
                  ? `color-mix(in oklch, ${mission.color} 15%, transparent)`
                  : "oklch(0.16 0.02 240)",
                color: mission.completed ? mission.color : "oklch(0.40 0.02 240)",
              }}
            >
              {mission.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-[12px] font-medium font-display"
                style={{
                  color: mission.completed ? "oklch(0.85 0.02 240)" : "oklch(0.70 0.02 240)",
                  textDecoration: mission.completed ? "line-through" : "none",
                  textDecorationColor: "oklch(0.72 0.15 195 / 0.3)",
                }}
              >
                {mission.title}
              </p>
              <p className="text-[10px] text-muted-foreground">{mission.description}</p>
            </div>
            <div className="flex-shrink-0">
              {mission.completed ? (
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.72 0.15 195 / 0.15)" }}
                >
                  <Star className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
                </div>
              ) : (
                <span className="text-[10px] font-number" style={{ color: "oklch(0.50 0.02 240)" }}>
                  +{mission.xp}xp
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
