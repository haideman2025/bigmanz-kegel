/**
 * DESIGN: Deep Current — Men's Health Platform
 * Progress page: statistics dashboard with streak calendar,
 * category breakdown (Kegel, Meditation, Bodyweight), and training history.
 */
import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Flame,
  Timer,
  Trophy,
  TrendingUp,
  Calendar,
  Dumbbell,
  Brain,
  Wind,
} from "lucide-react";
import { useExercise, type TrainingCategory } from "@/contexts/ExerciseContext";
import BottomNav from "@/components/BottomNav";
import { AchievementsSection, DailyMissions } from "@/components/Achievements";

const categoryConfig: Record<TrainingCategory, { label: string; icon: React.ReactNode; color: string }> = {
  kegel: { label: "Kegel", icon: <Dumbbell className="w-3.5 h-3.5" />, color: "oklch(0.72 0.15 195)" },
  meditation: { label: "Thiền thở", icon: <Wind className="w-3.5 h-3.5" />, color: "oklch(0.75 0.12 280)" },
  bodyweight: { label: "Thể lực", icon: <Brain className="w-3.5 h-3.5" />, color: "oklch(0.75 0.12 80)" },
};

export default function Progress() {
  const { progress, programs } = useExercise();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    if (mins > 0) return `${mins}m`;
    return `${seconds}s`;
  };

  const calendarDays = useMemo(() => {
    const days: { date: string; hasTraining: boolean; sessions: number }[] = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const record = progress.history.find((h) => h.date === dateStr);
      days.push({
        date: dateStr,
        hasTraining: !!record,
        sessions: record?.programsCompleted.length || 0,
      });
    }
    return days;
  }, [progress.history]);

  const weeklyActive = useMemo(() => {
    return calendarDays.slice(-7).filter((d) => d.hasTraining).length;
  }, [calendarDays]);

  const kegelPrograms = programs.filter(p => p.category === "kegel");
  const currentProgram = kegelPrograms.find(
    (p) => p.level === progress.currentLevel
  );
  const maxLevel = kegelPrograms.length || 6;
  const depthPercent = (progress.currentLevel / maxLevel) * 100;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-4">
        <h1 className="text-xl font-bold text-foreground font-display">Tiến Trình</h1>
        <p className="text-muted-foreground text-xs mt-1">Theo dõi hành trình sức khỏe của bạn</p>
      </div>

      {/* Stats Grid */}
      <div className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-2 gap-2.5"
        >
          <StatBox icon={<Flame className="w-4 h-4" />} iconColor="oklch(0.65 0.18 20)" value={progress.currentStreak} unit="ngày" label="Streak hiện tại" />
          <StatBox icon={<Trophy className="w-4 h-4" />} iconColor="oklch(0.80 0.12 80)" value={progress.longestStreak} unit="ngày" label="Streak dài nhất" />
          <StatBox icon={<Timer className="w-4 h-4" />} iconColor="oklch(0.72 0.15 195)" value={formatTime(progress.totalTime)} unit="" label="Tổng thời gian" />
          <StatBox icon={<TrendingUp className="w-4 h-4" />} iconColor="oklch(0.72 0.15 195)" value={progress.totalSessions} unit="phiên" label="Tổng phiên tập" />
        </motion.div>
      </div>

      {/* Category Breakdown */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="rounded-2xl p-4"
          style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}
        >
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase mb-3">
            Phân Loại Tập Luyện
          </h3>
          <div className="space-y-3">
            {(Object.keys(categoryConfig) as TrainingCategory[]).map((cat) => {
              const config = categoryConfig[cat];
              const stats = progress.categoryStats[cat];
              const totalSessions = progress.totalSessions || 1;
              const percent = Math.round((stats.sessions / totalSessions) * 100) || 0;
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${config.color}15`, color: config.color }}>
                        {config.icon}
                      </div>
                      <span className="text-foreground text-[13px] font-medium">{config.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-foreground text-[13px] font-number font-medium">{stats.sessions}</span>
                      <span className="text-muted-foreground text-[10px] ml-1">phiên · {formatTime(stats.totalTime)}</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "oklch(0.18 0.02 240)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{ background: config.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Depth Level Progress */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="rounded-2xl p-4"
          style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}
        >
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase mb-3">
            Cấp Độ Kegel
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-foreground font-bold text-lg font-display">{currentProgram?.nameVi || "Mặt Nước"}</p>
              <p className="text-xs font-number mt-0.5" style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}>{currentProgram?.depthLabel}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>{progress.currentLevel}</p>
              <p className="text-muted-foreground text-xs">/ {maxLevel}</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "oklch(0.18 0.02 240)" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${depthPercent}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.50 0.15 195))" }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-muted-foreground">Mặt nước</span>
              <span className="text-[10px] text-muted-foreground">Hadal</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Activity Calendar */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="rounded-2xl p-4"
          style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[oklch(0.72_0.15_195)]" />
              <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
                28 Ngày Gần Đây
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="font-medium" style={{ color: "oklch(0.72 0.15 195)" }}>{weeklyActive}</span>/7 tuần này
            </p>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day) => (
              <div key={day} className="text-center">
                <span className="text-[9px] text-muted-foreground/40 font-display">{day}</span>
              </div>
            ))}
            {calendarDays.map((day) => {
              const intensity = day.sessions === 0 ? 0 : Math.min(day.sessions / 3, 1);
              return (
                <div key={day.date} className="aspect-square flex items-center justify-center">
                  <div
                    className="w-full h-full rounded-[4px] transition-all"
                    style={{
                      backgroundColor: day.hasTraining ? `oklch(0.72 0.15 195 / ${0.15 + intensity * 0.45})` : "oklch(0.16 0.02 240)",
                      border: day.hasTraining ? "1px solid oklch(0.72 0.15 195 / 0.2)" : "1px solid oklch(0.20 0.02 240)",
                    }}
                    title={`${day.date}: ${day.sessions} phiên`}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-1.5 mt-2.5">
            <span className="text-[9px] text-muted-foreground/50">Ít</span>
            {[0.15, 0.3, 0.45, 0.6].map((opacity, i) => (
              <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: `oklch(0.72 0.15 195 / ${opacity})`, border: "1px solid oklch(0.72 0.15 195 / 0.15)" }} />
            ))}
            <span className="text-[9px] text-muted-foreground/50">Nhiều</span>
          </div>
        </motion.div>
      </div>

      {/* Daily Missions */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.18 }}
        >
          <DailyMissions />
        </motion.div>
      </div>

      {/* Achievements */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.22 }}
          className="rounded-2xl p-4"
          style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}
        >
          <AchievementsSection />
        </motion.div>
      </div>

      {/* Recent History */}
      <div className="px-4 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase mb-2.5">
            Lịch Sử Gần Đây
          </h3>
          {progress.history.length === 0 ? (
            <div className="border border-dashed rounded-xl p-6 text-center" style={{ background: "oklch(0.11 0.02 240 / 0.5)", borderColor: "oklch(0.22 0.03 240 / 0.3)" }}>
              <p className="text-muted-foreground text-sm">Chưa có lịch sử tập luyện.</p>
              <p className="text-muted-foreground/60 text-xs mt-1">Bắt đầu tập để theo dõi tiến trình</p>
            </div>
          ) : (
            <div className="space-y-2">
              {progress.history.slice(-7).reverse().map((record) => {
                const date = new Date(record.date);
                const dayName = date.toLocaleDateString("vi-VN", { weekday: "short", day: "numeric", month: "numeric" });
                return (
                  <div key={record.date} className="rounded-xl p-3 flex items-center justify-between" style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.20 0.025 240 / 0.5)" }}>
                    <div>
                      <p className="text-foreground text-sm font-medium">{dayName}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {record.programsCompleted.length} phiên · {formatTime(record.totalTime)}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {(record.categories || []).map((cat, i) => {
                        const config = categoryConfig[cat];
                        return config ? (
                          <div key={i} className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: `${config.color}15`, color: config.color }}>
                            {config.icon}
                          </div>
                        ) : null;
                      })}
                      {(!record.categories || record.categories.length === 0) && record.programsCompleted.slice(0, 5).map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full" style={{ background: "oklch(0.72 0.15 195 / 0.5)" }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}

function StatBox({ icon, iconColor, value, unit, label }: { icon: React.ReactNode; iconColor: string; value: string | number; unit: string; label: string }) {
  return (
    <div className="rounded-xl p-3.5" style={{ background: "oklch(0.13 0.025 240)", border: "1px solid oklch(0.22 0.03 240 / 0.5)" }}>
      <div className="mb-2" style={{ color: iconColor }}>{icon}</div>
      <p className="text-foreground font-bold text-xl font-number">
        {value}
        {unit && <span className="text-muted-foreground text-xs font-normal ml-1">{unit}</span>}
      </p>
      <p className="text-muted-foreground text-[11px] mt-0.5">{label}</p>
    </div>
  );
}
