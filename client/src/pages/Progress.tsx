/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Progress page: statistics dashboard with streak calendar,
 * depth level progress, and training history.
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
} from "lucide-react";
import { useExercise } from "@/contexts/ExerciseContext";
import BottomNav from "@/components/BottomNav";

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

  const currentProgram = programs.find(
    (p) => p.level === progress.currentLevel
  );
  const maxLevel = programs.length;
  const depthPercent = (progress.currentLevel / maxLevel) * 100;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-5">
        <div className="flex items-center gap-3 mb-1">
          <BarChart3 className="w-5 h-5 text-[oklch(0.72_0.15_195)]" />
          <h1 className="text-xl font-bold text-foreground font-display">
            Tiến Trình
          </h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Theo dõi hành trình lặn sâu của bạn.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-2 gap-2.5"
        >
          <StatBox
            icon={<Flame className="w-4 h-4" />}
            iconColor="oklch(0.65 0.18 20)"
            value={progress.currentStreak}
            unit="ngày"
            label="Streak hiện tại"
          />
          <StatBox
            icon={<Trophy className="w-4 h-4" />}
            iconColor="oklch(0.80 0.12 80)"
            value={progress.longestStreak}
            unit="ngày"
            label="Streak dài nhất"
          />
          <StatBox
            icon={<Timer className="w-4 h-4" />}
            iconColor="oklch(0.72 0.15 195)"
            value={formatTime(progress.totalTime)}
            unit=""
            label="Tổng thời gian"
          />
          <StatBox
            icon={<TrendingUp className="w-4 h-4" />}
            iconColor="oklch(0.72 0.15 195)"
            value={progress.totalSessions}
            unit="phiên"
            label="Tổng phiên tập"
          />
        </motion.div>
      </div>

      {/* Depth Level Progress */}
      <div className="px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase mb-3">
            Độ Sâu Hiện Tại
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <p className="text-foreground font-bold text-lg font-display">
                {currentProgram?.nameVi || "Mặt Nước"}
              </p>
              <p
                className="text-xs font-number mt-0.5"
                style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
              >
                {currentProgram?.depthLabel}
              </p>
            </div>
            <div className="text-right">
              <p
                className="text-3xl font-bold font-number"
                style={{ color: "oklch(0.72 0.15 195)" }}
              >
                {progress.currentLevel}
              </p>
              <p className="text-muted-foreground text-xs">/ {maxLevel}</p>
            </div>
          </div>
          <div className="mt-4">
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "oklch(0.18 0.02 240)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${depthPercent}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.50 0.15 195))",
                }}
              />
            </div>
            <div className="flex justify-between mt-1.5">
              <span className="text-[10px] text-muted-foreground">
                Mặt nước
              </span>
              <span className="text-[10px] text-muted-foreground">Hadal</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Activity Calendar */}
      <div className="px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[oklch(0.72_0.15_195)]" />
              <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
                28 Ngày Gần Đây
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              <span
                className="font-medium"
                style={{ color: "oklch(0.72 0.15 195)" }}
              >
                {weeklyActive}
              </span>
              /7 tuần này
            </p>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day) => (
              <div key={day} className="text-center">
                <span className="text-[9px] text-muted-foreground/40 font-display">
                  {day}
                </span>
              </div>
            ))}
            {calendarDays.map((day) => {
              const intensity =
                day.sessions === 0
                  ? 0
                  : Math.min(day.sessions / 3, 1);
              return (
                <div
                  key={day.date}
                  className="aspect-square flex items-center justify-center"
                >
                  <div
                    className="w-full h-full rounded-[4px] transition-all"
                    style={{
                      backgroundColor: day.hasTraining
                        ? `oklch(0.72 0.15 195 / ${0.15 + intensity * 0.45})`
                        : "oklch(0.16 0.02 240)",
                      border: day.hasTraining
                        ? "1px solid oklch(0.72 0.15 195 / 0.2)"
                        : "1px solid oklch(0.20 0.02 240)",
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
              <div
                key={i}
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: `oklch(0.72 0.15 195 / ${opacity})`,
                  border: "1px solid oklch(0.72 0.15 195 / 0.15)",
                }}
              />
            ))}
            <span className="text-[9px] text-muted-foreground/50">Nhiều</span>
          </div>
        </motion.div>
      </div>

      {/* Recent History */}
      <div className="px-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase mb-2.5">
            Lịch Sử Gần Đây
          </h3>
          {progress.history.length === 0 ? (
            <div
              className="border border-dashed rounded-xl p-6 text-center"
              style={{
                background: "oklch(0.11 0.02 240 / 0.5)",
                borderColor: "oklch(0.22 0.03 240 / 0.3)",
              }}
            >
              <p className="text-muted-foreground text-sm">
                Chưa có lịch sử tập luyện.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {progress.history
                .slice(-7)
                .reverse()
                .map((record) => {
                  const date = new Date(record.date);
                  const dayName = date.toLocaleDateString("vi-VN", {
                    weekday: "short",
                    day: "numeric",
                    month: "numeric",
                  });
                  return (
                    <div
                      key={record.date}
                      className="rounded-xl p-3 flex items-center justify-between"
                      style={{
                        background: "oklch(0.13 0.025 240)",
                        border: "1px solid oklch(0.20 0.025 240 / 0.5)",
                      }}
                    >
                      <div>
                        <p className="text-foreground text-sm font-medium">
                          {dayName}
                        </p>
                        <p className="text-muted-foreground text-xs mt-0.5">
                          {record.programsCompleted.length} phiên ·{" "}
                          {formatTime(record.totalTime)}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {record.programsCompleted.slice(0, 5).map((_, i) => (
                          <div
                            key={i}
                            className="w-2 h-2 rounded-full"
                            style={{
                              background: "oklch(0.72 0.15 195 / 0.5)",
                            }}
                          />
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

function StatBox({
  icon,
  iconColor,
  value,
  unit,
  label,
}: {
  icon: React.ReactNode;
  iconColor: string;
  value: string | number;
  unit: string;
  label: string;
}) {
  return (
    <div
      className="rounded-xl p-3.5"
      style={{
        background: "oklch(0.13 0.025 240)",
        border: "1px solid oklch(0.22 0.03 240 / 0.5)",
      }}
    >
      <div className="mb-2" style={{ color: iconColor }}>
        {icon}
      </div>
      <p className="text-foreground font-bold text-xl font-number">
        {value}
        {unit && (
          <span className="text-muted-foreground text-xs font-normal ml-1">
            {unit}
          </span>
        )}
      </p>
      <p className="text-muted-foreground text-[11px] mt-0.5">{label}</p>
    </div>
  );
}
