/**
 * STREAK PAGE — Duolingo-inspired streak detail view
 * Shows streak calendar heatmap, freeze management, and streak history.
 */
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Flame, ChevronLeft, Snowflake, Calendar, TrendingUp,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState, useMemo } from "react";
import BottomNav from "@/components/BottomNav";

export default function StreakPage() {
  const [, navigate] = useLocation();
  const now = new Date();
  const [viewMonth, setViewMonth] = useState(() => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`);

  const { data: streak } = trpc.streak.get.useQuery();
  const { data: calendar } = trpc.streak.calendar.useQuery({ month: viewMonth });
  const freezeMutation = trpc.streak.useFreeze.useMutation();

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const [year, month] = viewMonth.split("-").map(Number);
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const startPad = firstDay.getDay(); // 0=Sun
    const totalDays = lastDay.getDate();

    const calMap = new Map<string, string>();
    calendar?.forEach((c: any) => {
      calMap.set(c.date, c.status);
    });

    const days: Array<{ date: string; day: number; status: string | null; isToday: boolean }> = [];

    // Padding
    for (let i = 0; i < startPad; i++) {
      days.push({ date: "", day: 0, status: null, isToday: false });
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const isToday = dateStr === new Date().toISOString().split("T")[0];
      days.push({
        date: dateStr,
        day: d,
        status: calMap.get(dateStr) || null,
        isToday,
      });
    }

    return days;
  }, [viewMonth, calendar]);

  const monthLabel = useMemo(() => {
    const [year, month] = viewMonth.split("-").map(Number);
    const months = ["", "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
      "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
    return `${months[month]} ${year}`;
  }, [viewMonth]);

  const prevMonth = () => {
    const [y, m] = viewMonth.split("-").map(Number);
    const prev = m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
    setViewMonth(prev);
  };

  const nextMonth = () => {
    const [y, m] = viewMonth.split("-").map(Number);
    const next = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
    setViewMonth(next);
  };

  const completedDays = calendar?.filter((c: any) => c.status === "completed").length || 0;
  const frozenDays = calendar?.filter((c: any) => c.status === "frozen").length || 0;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-[oklch(0.2_0.03_240)]">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate("/")} className="p-1 rounded-lg text-muted-foreground">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold font-display text-foreground">Streak</h1>
        </div>
      </div>

      {/* Streak Hero */}
      <div className="mx-4 mt-4 p-6 rounded-2xl text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.15 0.06 30), oklch(0.10 0.03 30))" }}
      >
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10 }}
        >
          <Flame className="w-16 h-16 text-orange-400 mx-auto" />
        </motion.div>
        <div className="text-4xl font-bold text-orange-300 mt-2">{streak?.currentStreak || 0}</div>
        <div className="text-sm text-muted-foreground">ngày liên tiếp</div>

        <div className="grid grid-cols-3 gap-3 mt-5">
          <div>
            <div className="text-lg font-bold text-foreground">{streak?.bestStreak || 0}</div>
            <div className="text-[10px] text-muted-foreground">Kỷ lục</div>
          </div>
          <div>
            <div className="text-lg font-bold text-foreground">{streak?.totalActiveDays || 0}</div>
            <div className="text-[10px] text-muted-foreground">Tổng ngày</div>
          </div>
          <div>
            <div className="text-lg font-bold text-blue-400">{streak?.freezesAvailable || 0}</div>
            <div className="text-[10px] text-muted-foreground">Freeze</div>
          </div>
        </div>
      </div>

      {/* Streak Freeze */}
      <div className="mx-4 mt-4 p-4 rounded-xl bg-[oklch(0.1_0.02_240)] border border-[oklch(0.2_0.03_240)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Snowflake className="w-6 h-6 text-blue-400" />
            <div>
              <p className="text-sm font-semibold text-foreground">Streak Freeze</p>
              <p className="text-[11px] text-muted-foreground">
                Bảo vệ streak khi bạn nghỉ 1 ngày
              </p>
            </div>
          </div>
          <div className="text-sm font-bold text-blue-400">
            {streak?.freezesAvailable || 0} còn lại
          </div>
        </div>
      </div>

      {/* Calendar Heatmap */}
      <div className="mx-4 mt-4 p-4 rounded-xl bg-[oklch(0.1_0.02_240)] border border-[oklch(0.2_0.03_240)]">
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-3">
          <button onClick={prevMonth} className="p-1 text-muted-foreground">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-semibold text-foreground">{monthLabel}</span>
          <button onClick={nextMonth} className="p-1 text-muted-foreground rotate-180">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((d) => (
            <div key={d} className="text-center text-[10px] text-muted-foreground font-medium py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium relative ${
                day.day === 0
                  ? ""
                  : day.status === "completed"
                  ? "bg-orange-500/20 text-orange-300"
                  : day.status === "frozen"
                  ? "bg-blue-500/20 text-blue-300"
                  : day.isToday
                  ? "bg-cyan-glow/10 text-cyan-glow ring-1 ring-cyan-glow/30"
                  : "text-muted-foreground"
              }`}
            >
              {day.day > 0 && day.day}
              {day.status === "completed" && (
                <div className="absolute bottom-0.5 w-1 h-1 rounded-full bg-orange-400" />
              )}
              {day.status === "frozen" && (
                <div className="absolute bottom-0.5 w-1 h-1 rounded-full bg-blue-400" />
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-3 justify-center text-[10px]">
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded bg-orange-500/30" />
            <span className="text-muted-foreground">Hoàn thành ({completedDays})</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2.5 h-2.5 rounded bg-blue-500/30" />
            <span className="text-muted-foreground">Freeze ({frozenDays})</span>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="mx-4 mt-4">
        <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-cyan-glow" />
          Cột mốc tiếp theo
        </h3>
        <div className="space-y-2">
          {[7, 30, 100, 365].map((milestone) => {
            const current = streak?.currentStreak || 0;
            const reached = current >= milestone;
            const progress = Math.min(100, (current / milestone) * 100);
            return (
              <div
                key={milestone}
                className={`p-3 rounded-xl border ${
                  reached
                    ? "bg-orange-500/10 border-orange-500/20"
                    : "bg-[oklch(0.08_0.01_240)] border-[oklch(0.18_0.02_240)]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm font-semibold ${reached ? "text-orange-300" : "text-foreground"}`}>
                    {milestone} ngày {reached ? "✓" : ""}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {reached ? "Đã đạt!" : `${current}/${milestone}`}
                  </span>
                </div>
                {!reached && (
                  <div className="h-1.5 bg-[oklch(0.15_0.02_240)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-orange-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
