/**
 * BIG MANZ — Gamification Command Center
 * Unified calendar + growth tracking dashboard.
 * Shows all habits, challenges, routines, training, XP, levels, growth loops.
 * The central hub for the Learn → Practice → Develop → Repeat cycle.
 */
import { useState, useMemo, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Plus, Check, Trash2,
  Calendar, Flame, Brain, BookOpen, Dumbbell, Sparkles,
  Sun, Moon, Clock, Repeat, X, Trophy, Zap, TrendingUp,
  Target, Star, Shield, Award, Activity, BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

const DAYS_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const MONTHS_VI = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
  "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];

const TYPE_ICONS: Record<string, typeof Flame> = {
  challenge: Flame, routine: Repeat, meditation: Brain,
  journal: BookOpen, custom: Sparkles, kegel_session: Dumbbell,
  stretch_session: Activity, lesson_complete: BookOpen,
};

const TYPE_COLORS: Record<string, string> = {
  challenge: "bg-red-500", routine: "bg-cyan-500", meditation: "bg-purple-500",
  journal: "bg-amber-500", custom: "bg-green-500",
};

const PILLAR_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  body: { bg: "bg-emerald-500/20", text: "text-emerald-400", label: "Thân" },
  mind: { bg: "bg-purple-500/20", text: "text-purple-400", label: "Tâm" },
  knowledge: { bg: "bg-blue-500/20", text: "text-blue-400", label: "Trí" },
  discipline: { bg: "bg-amber-500/20", text: "text-amber-400", label: "Kỷ luật" },
};

const RARITY_COLORS: Record<string, string> = {
  common: "border-gray-500", rare: "border-blue-500",
  epic: "border-purple-500", legendary: "border-yellow-500",
};

const TIME_SLOT_LABELS: Record<string, { label: string; icon: typeof Sun }> = {
  morning: { label: "Sáng", icon: Sun },
  midday: { label: "Trưa", icon: Clock },
  evening: { label: "Tối", icon: Moon },
  anytime: { label: "Bất kỳ", icon: Clock },
};

type ViewTab = "calendar" | "growth" | "badges";

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const days: Array<{ date: Date; isCurrentMonth: boolean }> = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({ date: new Date(year, month - 1, prevMonthDays - i), isCurrentMonth: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ date: new Date(year, month, i), isCurrentMonth: true });
  }
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
  }
  return days;
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// ============================================================
// XP Level Bar Component
// ============================================================
function XpLevelBar({ xpData }: { xpData: { totalXp: number; level: number; currentStreak: number; xpProgress: number; nextLevelXp: number; bodyXp: number; mindXp: number; knowledgeXp: number; disciplineXp: number } }) {
  return (
    <div className="px-4 pt-3 pb-2">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
          style={{ background: "oklch(0.72 0.15 195 / 0.15)", color: "oklch(0.72 0.15 195)" }}>
          {xpData.level}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">Level {xpData.level}</span>
            <span className="text-xs text-muted-foreground">{xpData.totalXp} / {xpData.nextLevelXp} XP</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.65 0.20 170))" }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(2, xpData.xpProgress)}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: "oklch(0.70 0.18 30 / 0.1)" }}>
          <Flame className="w-3.5 h-3.5" style={{ color: "oklch(0.70 0.18 30)" }} />
          <span className="text-xs font-bold" style={{ color: "oklch(0.70 0.18 30)" }}>{xpData.currentStreak}</span>
        </div>
      </div>
      {/* Pillar XP mini bars */}
      <div className="grid grid-cols-4 gap-1.5">
        {(["body", "mind", "knowledge", "discipline"] as const).map((pillar) => {
          const p = PILLAR_COLORS[pillar];
          const xp = xpData[`${pillar}Xp` as keyof typeof xpData] as number;
          const maxXp = Math.max(xpData.bodyXp, xpData.mindXp, xpData.knowledgeXp, xpData.disciplineXp, 1);
          return (
            <div key={pillar} className="text-center">
              <div className="text-[9px] text-muted-foreground mb-0.5">{p.label}</div>
              <div className="h-1 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full ${p.bg.replace('/20', '')}`}
                  style={{ width: `${Math.max(2, (xp / maxXp) * 100)}%`, opacity: 0.7 }} />
              </div>
              <div className={`text-[9px] font-medium mt-0.5 ${p.text}`}>{xp}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// Growth Loop Visualization
// ============================================================
function GrowthLoopCard({ pillar }: { pillar: "body" | "mind" | "knowledge" | "discipline" }) {
  const p = PILLAR_COLORS[pillar];
  const { data: loop } = trpc.gamification.growthLoop.useQuery({ pillar });
  const updateLoop = trpc.gamification.updateLoop.useMutation();

  if (!loop) return null;

  const phases = [
    { key: "learn" as const, label: "Học", icon: BookOpen, progress: loop.learnProgress },
    { key: "practice" as const, label: "Thực hành", icon: Target, progress: loop.practiceProgress },
    { key: "develop" as const, label: "Phát triển", icon: TrendingUp, progress: loop.developProgress },
  ];

  const currentPhaseIdx = phases.findIndex(ph => ph.key === loop.phase);

  return (
    <div className="rounded-xl p-3 border border-border/50" style={{ background: "oklch(0.15 0.01 200 / 0.5)" }}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${p.bg}`}>
            <Zap className={`w-3 h-3 ${p.text}`} />
          </div>
          <span className={`text-xs font-bold ${p.text}`}>{p.label}</span>
          <span className="text-[10px] text-muted-foreground">Vòng {loop.loopNumber}</span>
        </div>
        {loop.phase === "complete" && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">Hoàn thành!</span>
        )}
      </div>

      <div className="flex items-center gap-1">
        {phases.map((ph, idx) => {
          const isActive = idx === currentPhaseIdx && loop.phase !== "complete";
          const isDone = idx < currentPhaseIdx || loop.phase === "complete";
          const PhIcon = ph.icon;
          return (
            <div key={ph.key} className="flex-1 flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center mb-1 border-2 transition-all ${
                isDone ? "border-green-500 bg-green-500/20" :
                isActive ? `border-current ${p.bg}` :
                "border-border/30 bg-muted/20"
              }`}>
                {isDone ? <Check className="w-3.5 h-3.5 text-green-400" /> :
                  <PhIcon className={`w-3 h-3 ${isActive ? p.text : "text-muted-foreground/50"}`} />}
              </div>
              <span className={`text-[9px] ${isActive ? p.text : "text-muted-foreground/50"}`}>{ph.label}</span>
              {isActive && (
                <div className="w-full h-1 rounded-full bg-muted mt-1 overflow-hidden">
                  <div className={`h-full rounded-full`}
                    style={{ width: `${ph.progress}%`, background: "oklch(0.72 0.15 195)" }} />
                </div>
              )}
            </div>
          );
        })}
        <div className="flex flex-col items-center">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center mb-1 border-2 ${
            loop.phase === "complete" ? "border-yellow-500 bg-yellow-500/20" : "border-border/30 bg-muted/20"
          }`}>
            <Repeat className={`w-3 h-3 ${loop.phase === "complete" ? "text-yellow-400" : "text-muted-foreground/50"}`} />
          </div>
          <span className="text-[9px] text-muted-foreground/50">Lặp lại</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Activity Type Label
// ============================================================
function activityLabel(type: string): string {
  const labels: Record<string, string> = {
    kegel_session: "Kegel", meditation_session: "Thiền",
    stretch_session: "Giãn cơ", journal_entry: "Nhật ký",
    challenge_checkin: "Thử thách", routine_complete: "Routine",
    lesson_complete: "Bài học", course_complete: "Khóa học",
    assessment_complete: "Đánh giá", streak_milestone: "Streak",
    loop_complete: "Vòng lặp", daily_login: "Đăng nhập",
  };
  return labels[type] || type;
}

// ============================================================
// Main Component
// ============================================================
export default function HabitCalendar() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(today));
  const [activeTab, setActiveTab] = useState<ViewTab>("calendar");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newHabit, setNewHabit] = useState<{
    title: string; type: "custom" | "routine" | "meditation" | "journal";
    timeSlot: "morning" | "midday" | "evening" | "anytime";
    recurrence: "none" | "daily" | "weekdays" | "weekends";
  }>({
    title: "", type: "custom",
    timeSlot: "morning", recurrence: "none",
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-lg font-bold mb-2">Đăng nhập để sử dụng</h2>
          <Button onClick={() => window.location.href = getLoginUrl()} className="mt-2">Đăng nhập</Button>
        </div>
        <BottomNav />
      </div>
    );
  }

  // Data queries
  const startDate = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-01`;
  const endDate = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${new Date(currentYear, currentMonth + 1, 0).getDate()}`;

  const { data: calendarEntries } = trpc.calendar.entries.useQuery({ startDate, endDate });
  const { data: activitySummary } = trpc.gamification.dailySummary.useQuery({ startDate, endDate });
  const { data: xpData } = trpc.gamification.xpLevel.useQuery();
  const { data: dayActivities } = trpc.gamification.dayDetail.useQuery({ date: selectedDate });
  const { data: dayHabits } = trpc.calendar.byDate.useQuery({ date: selectedDate });
  const { data: allBadges } = trpc.gamification.allBadges.useQuery();
  const { data: myBadges } = trpc.gamification.myBadges.useQuery();

  const utils = trpc.useUtils();
  const toggleMut = trpc.calendar.toggle.useMutation({
    onSuccess: () => {
      utils.calendar.entries.invalidate();
      utils.calendar.byDate.invalidate();
    },
  });
  const addMut = trpc.calendar.add.useMutation({
    onSuccess: () => {
      utils.calendar.entries.invalidate();
      utils.calendar.byDate.invalidate();
      setShowAddForm(false);
      setNewHabit({ title: "", type: "custom", timeSlot: "morning", recurrence: "none" });
      toast.success("Đã thêm thói quen!");
    },
  });
  const deleteMut = trpc.calendar.delete.useMutation({
    onSuccess: () => {
      utils.calendar.entries.invalidate();
      utils.calendar.byDate.invalidate();
    },
  });

  const monthDays = useMemo(() => getMonthDays(currentYear, currentMonth), [currentYear, currentMonth]);

  // Build calendar data map
  const calendarMap = useMemo(() => {
    const map: Record<string, { habits: number; completed: number; xp: number; pillars: string[] }> = {};
    if (calendarEntries) {
      for (const entry of calendarEntries) {
        if (!map[entry.date]) map[entry.date] = { habits: 0, completed: 0, xp: 0, pillars: [] };
        map[entry.date].habits++;
        if (entry.completed) map[entry.date].completed++;
      }
    }
    if (activitySummary) {
      for (const day of activitySummary) {
        if (!map[day.date]) map[day.date] = { habits: 0, completed: 0, xp: 0, pillars: [] };
        map[day.date].xp = day.totalXp;
        map[day.date].pillars = day.pillars ? day.pillars.split(",") : [];
      }
    }
    return map;
  }, [calendarEntries, activitySummary]);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const unlockedBadgeIds = useMemo(() => new Set((myBadges || []).map(b => b.badgeId)), [myBadges]);

  const handleAddHabit = () => {
    if (!newHabit.title.trim()) return;
    addMut.mutate({
      title: newHabit.title,
      type: newHabit.type,
      date: selectedDate,
      timeSlot: newHabit.timeSlot,
      recurrence: newHabit.recurrence,
    });
  };

  // Group habits by time slot
  const groupedHabits = useMemo(() => {
    const groups: Record<string, typeof dayHabits> = { morning: [], midday: [], evening: [], anytime: [] };
    if (dayHabits) {
      for (const h of dayHabits) {
        const slot = h.timeSlot || "anytime";
        if (!groups[slot]) groups[slot] = [];
        groups[slot]!.push(h);
      }
    }
    return groups;
  }, [dayHabits]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with XP bar */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border/30">
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <h1 className="text-base font-bold font-display" style={{ color: "oklch(0.72 0.15 195)" }}>
            COMMAND CENTER
          </h1>
          <div className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" style={{ color: "oklch(0.72 0.15 195)" }} />
            <span className="text-xs font-bold" style={{ color: "oklch(0.72 0.15 195)" }}>
              {xpData?.totalXp || 0} XP
            </span>
          </div>
        </div>

        {xpData && <XpLevelBar xpData={xpData as any} />}

        {/* Tab switcher */}
        <div className="flex gap-1 px-4 pb-2">
          {([
            { key: "calendar" as const, label: "Lịch", icon: Calendar },
            { key: "growth" as const, label: "Phát triển", icon: TrendingUp },
            { key: "badges" as const, label: "Huy hiệu", icon: Trophy },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab.key
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground/70"
              }`}
              style={activeTab === tab.key ? { background: "oklch(0.72 0.15 195 / 0.1)" } : {}}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ============ CALENDAR TAB ============ */}
        {activeTab === "calendar" && (
          <motion.div key="calendar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Month navigation */}
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-muted">
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <span className="text-sm font-bold">{MONTHS_VI[currentMonth]} {currentYear}</span>
              <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-muted">
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-0 px-3">
              {DAYS_VI.map(d => (
                <div key={d} className="text-center text-[10px] text-muted-foreground py-1">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-0 px-3 mb-3">
              {monthDays.map((day, idx) => {
                const dateStr = formatDate(day.date);
                const isToday = dateStr === formatDate(today);
                const isSelected = dateStr === selectedDate;
                const dayData = calendarMap[dateStr];
                const hasActivity = dayData && (dayData.habits > 0 || dayData.xp > 0);
                const allDone = dayData && dayData.habits > 0 && dayData.completed === dayData.habits;

                return (
                  <button
                    key={idx}
                    onClick={() => { setSelectedDate(dateStr); }}
                    className={`relative aspect-square flex flex-col items-center justify-center rounded-lg text-xs transition-all ${
                      !day.isCurrentMonth ? "text-muted-foreground/30" :
                      isSelected ? "font-bold" :
                      isToday ? "font-bold" :
                      "text-foreground/80"
                    }`}
                    style={isSelected ? { background: "oklch(0.72 0.15 195 / 0.15)", color: "oklch(0.72 0.15 195)" } :
                      isToday ? { background: "oklch(0.72 0.15 195 / 0.05)" } : {}}
                  >
                    <span>{day.date.getDate()}</span>
                    {hasActivity && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayData.pillars.slice(0, 4).map((p, i) => (
                          <div key={i} className={`w-1 h-1 rounded-full ${PILLAR_COLORS[p]?.bg.replace('/20', '') || 'bg-muted'}`}
                            style={{ opacity: 0.8 }} />
                        ))}
                        {dayData.habits > 0 && !dayData.pillars.length && (
                          <div className={`w-1 h-1 rounded-full ${allDone ? 'bg-green-500' : 'bg-cyan-500'}`} />
                        )}
                      </div>
                    )}
                    {dayData?.xp ? (
                      <span className="text-[7px] font-bold" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
                        +{dayData.xp}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Selected day detail */}
            <div className="px-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long" })}
                </h3>
                <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={() => setShowAddForm(true)}>
                  <Plus className="w-3 h-3" /> Thêm
                </Button>
              </div>

              {/* XP earned today */}
              {dayActivities && dayActivities.xpTotal > 0 && (
                <div className="flex items-center gap-2 mb-3 p-2 rounded-lg" style={{ background: "oklch(0.72 0.15 195 / 0.05)" }}>
                  <Zap className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
                  <span className="text-xs font-bold" style={{ color: "oklch(0.72 0.15 195)" }}>
                    +{dayActivities.xpTotal} XP hôm nay
                  </span>
                  <div className="flex gap-1 ml-auto">
                    {dayActivities.pillarsActive.map((p: string) => (
                      <span key={p} className={`text-[9px] px-1.5 py-0.5 rounded-full ${PILLAR_COLORS[p]?.bg} ${PILLAR_COLORS[p]?.text}`}>
                        {PILLAR_COLORS[p]?.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Activities timeline */}
              {dayActivities && dayActivities.activities.length > 0 && (
                <div className="mb-3">
                  <h4 className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                    <Activity className="w-3 h-3" /> Hoạt động
                  </h4>
                  <div className="space-y-1">
                    {dayActivities.activities.map((act: any, i: number) => {
                      const p = PILLAR_COLORS[act.pillar];
                      return (
                        <div key={i} className="flex items-center gap-2 p-1.5 rounded-lg bg-muted/30">
                          <div className={`w-5 h-5 rounded flex items-center justify-center ${p?.bg}`}>
                            <Zap className={`w-2.5 h-2.5 ${p?.text}`} />
                          </div>
                          <span className="text-xs flex-1">{activityLabel(act.activityType)}</span>
                          <span className="text-[10px] font-bold" style={{ color: "oklch(0.72 0.15 195)" }}>
                            +{act.xpEarned} XP
                          </span>
                          <span className={`text-[9px] px-1 rounded ${p?.bg} ${p?.text}`}>{p?.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Habits by time slot */}
              {(["morning", "midday", "evening", "anytime"] as const).map(slot => {
                const habits = groupedHabits[slot];
                if (!habits || habits.length === 0) return null;
                const SlotIcon = TIME_SLOT_LABELS[slot].icon;
                return (
                  <div key={slot} className="mb-3">
                    <h4 className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1">
                      <SlotIcon className="w-3 h-3" /> {TIME_SLOT_LABELS[slot].label}
                    </h4>
                    <div className="space-y-1">
                      {habits.map((h: any) => {
                        const TypeIcon = TYPE_ICONS[h.type] || Sparkles;
                        const colorClass = TYPE_COLORS[h.type] || "bg-gray-500";
                        return (
                          <div key={h.id} className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                            h.completed ? "border-green-500/30 bg-green-500/5" : "border-border/30 bg-muted/20"
                          }`}>
                            <button
                              onClick={() => toggleMut.mutate({ habitId: h.id })}
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                h.completed ? "border-green-500 bg-green-500" : "border-muted-foreground/30"
                              }`}
                            >
                              {h.completed ? <Check className="w-3 h-3 text-white" /> : null}
                            </button>
                            <div className={`w-1.5 h-5 rounded-full ${colorClass}`} />
                            <span className={`text-xs flex-1 ${h.completed ? "line-through text-muted-foreground" : ""}`}>
                              {h.title}
                            </span>
                            <button onClick={() => deleteMut.mutate({ habitId: h.id })}
                              className="p-1 rounded hover:bg-red-500/10">
                              <Trash2 className="w-3 h-3 text-muted-foreground" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Empty state */}
              {(!dayHabits || dayHabits.length === 0) && (!dayActivities || dayActivities.activities.length === 0) && (
                <div className="text-center py-8">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-muted-foreground/30" />
                  <p className="text-xs text-muted-foreground">Chưa có hoạt động nào</p>
                  <Button size="sm" variant="outline" className="mt-2 text-xs" onClick={() => setShowAddForm(true)}>
                    Thêm thói quen
                  </Button>
                </div>
              )}
            </div>

            {/* Add habit form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center"
                  onClick={() => setShowAddForm(false)}
                >
                  <motion.div
                    initial={{ y: 300 }} animate={{ y: 0 }} exit={{ y: 300 }}
                    className="w-full max-w-[480px] bg-background rounded-t-2xl p-4 border-t border-border/30"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold">Thêm thói quen</h3>
                      <button onClick={() => setShowAddForm(false)}><X className="w-4 h-4" /></button>
                    </div>
                    <input
                      className="w-full bg-muted/30 border border-border/30 rounded-lg px-3 py-2 text-sm mb-3"
                      placeholder="Tên thói quen..."
                      value={newHabit.title}
                      onChange={e => setNewHabit(h => ({ ...h, title: e.target.value }))}
                    />
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div>
                        <label className="text-[10px] text-muted-foreground mb-1 block">Loại</label>
                        <select className="w-full bg-muted/30 border border-border/30 rounded-lg px-2 py-1.5 text-xs"
                          value={newHabit.type}
                          onChange={e => setNewHabit(h => ({ ...h, type: e.target.value as any }))}>
                          <option value="custom">Tùy chỉnh</option>
                          <option value="routine">Routine</option>
                          <option value="meditation">Thiền</option>
                          <option value="journal">Nhật ký</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] text-muted-foreground mb-1 block">Thời gian</label>
                        <select className="w-full bg-muted/30 border border-border/30 rounded-lg px-2 py-1.5 text-xs"
                          value={newHabit.timeSlot}
                          onChange={e => setNewHabit(h => ({ ...h, timeSlot: e.target.value as any }))}>
                          <option value="morning">Sáng</option>
                          <option value="midday">Trưa</option>
                          <option value="evening">Tối</option>
                          <option value="anytime">Bất kỳ</option>
                        </select>
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="text-[10px] text-muted-foreground mb-1 block">Lặp lại</label>
                      <div className="flex gap-1.5">
                        {(["none", "daily", "weekdays", "weekends"] as const).map(r => (
                          <button key={r}
                            onClick={() => setNewHabit(h => ({ ...h, recurrence: r }))}
                            className={`flex-1 py-1.5 rounded-lg text-[10px] font-medium border transition-all ${
                              newHabit.recurrence === r ? "border-current" : "border-border/30"
                            }`}
                            style={newHabit.recurrence === r ? { color: "oklch(0.72 0.15 195)", background: "oklch(0.72 0.15 195 / 0.1)" } : {}}
                          >
                            {r === "none" ? "1 lần" : r === "daily" ? "Hàng ngày" : r === "weekdays" ? "T2-T6" : "T7-CN"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full" onClick={handleAddHabit} disabled={!newHabit.title.trim()}>
                      Thêm vào lịch
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ============ GROWTH TAB ============ */}
        {activeTab === "growth" && (
          <motion.div key="growth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-4 pt-3">
            <h3 className="text-sm font-bold mb-1">Vòng Lặp Phát Triển</h3>
            <p className="text-[10px] text-muted-foreground mb-3">
              Học → Thực hành → Phát triển → Lặp lại. Mỗi vòng lặp nâng cấp bạn lên tầm cao mới.
            </p>

            <div className="space-y-2 mb-4">
              {(["body", "mind", "knowledge", "discipline"] as const).map(pillar => (
                <GrowthLoopCard key={pillar} pillar={pillar} />
              ))}
            </div>

            {/* Quick actions to advance loops */}
            <h3 className="text-sm font-bold mb-2">Hành Động Tiếp Theo</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button onClick={() => navigate("/programs")}
                className="flex items-center gap-2 p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-500/20">
                  <Dumbbell className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold">Tập luyện</div>
                  <div className="text-[9px] text-muted-foreground">Thân +XP</div>
                </div>
              </button>
              <button onClick={() => navigate("/meditation")}
                className="flex items-center gap-2 p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/20">
                  <Brain className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold">Thiền định</div>
                  <div className="text-[9px] text-muted-foreground">Tâm +XP</div>
                </div>
              </button>
              <button onClick={() => navigate("/academy")}
                className="flex items-center gap-2 p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-500/20">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold">Học tập</div>
                  <div className="text-[9px] text-muted-foreground">Trí +XP</div>
                </div>
              </button>
              <button onClick={() => navigate("/challenges")}
                className="flex items-center gap-2 p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-500/20">
                  <Flame className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold">Thử thách</div>
                  <div className="text-[9px] text-muted-foreground">Kỷ luật +XP</div>
                </div>
              </button>
            </div>

            {/* Recent activities */}
            <h3 className="text-sm font-bold mb-2">Hoạt Động Gần Đây</h3>
            <RecentActivities />
          </motion.div>
        )}

        {/* ============ BADGES TAB ============ */}
        {activeTab === "badges" && (
          <motion.div key="badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-4 pt-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold">Bộ Sưu Tập Huy Hiệu</h3>
              <span className="text-xs text-muted-foreground">
                {myBadges?.length || 0} / {allBadges?.length || 0}
              </span>
            </div>

            {/* Badge categories */}
            {(["streak", "sessions", "pillar", "challenge", "loop", "special"] as const).map(category => {
              const categoryBadges = (allBadges || []).filter(b => b.category === category);
              if (categoryBadges.length === 0) return null;
              const categoryLabels: Record<string, string> = {
                streak: "Streak", sessions: "Phiên tập", pillar: "Trụ cột",
                challenge: "Thử thách", loop: "Vòng lặp", special: "Đặc biệt",
              };
              return (
                <div key={category} className="mb-4">
                  <h4 className="text-xs text-muted-foreground mb-2">{categoryLabels[category]}</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {categoryBadges.map(badge => {
                      const isUnlocked = unlockedBadgeIds.has(badge.badgeId);
                      return (
                        <div key={badge.badgeId}
                          className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all ${
                            isUnlocked ? RARITY_COLORS[badge.rarity] : "border-border/20 opacity-40"
                          }`}
                          style={isUnlocked ? { background: `${badge.color}10` } : {}}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${
                            isUnlocked ? "" : "grayscale"
                          }`} style={{ background: isUnlocked ? `${badge.color}20` : undefined }}>
                            <Trophy className="w-4 h-4" style={{ color: isUnlocked ? badge.color : undefined }} />
                          </div>
                          <span className="text-[10px] font-bold text-center leading-tight">{badge.titleVi}</span>
                          <span className="text-[8px] text-muted-foreground text-center mt-0.5">{badge.descriptionVi}</span>
                          <span className={`text-[8px] mt-1 px-1.5 rounded-full ${
                            badge.rarity === "legendary" ? "bg-yellow-500/20 text-yellow-400" :
                            badge.rarity === "epic" ? "bg-purple-500/20 text-purple-400" :
                            badge.rarity === "rare" ? "bg-blue-500/20 text-blue-400" :
                            "bg-gray-500/20 text-gray-400"
                          }`}>
                            {badge.rarity === "legendary" ? "Huyền thoại" :
                             badge.rarity === "epic" ? "Sử thi" :
                             badge.rarity === "rare" ? "Hiếm" : "Phổ biến"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}

// ============================================================
// Recent Activities Sub-component
// ============================================================
function RecentActivities() {
  const { data: activities } = trpc.gamification.activities.useQuery({ limit: 20 });

  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-6">
        <Activity className="w-6 h-6 mx-auto mb-2 text-muted-foreground/30" />
        <p className="text-xs text-muted-foreground">Chưa có hoạt động nào</p>
      </div>
    );
  }

  return (
    <div className="space-y-1 mb-4">
      {activities.map((act, i) => {
        const p = PILLAR_COLORS[act.pillar];
        return (
          <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-muted/20">
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${p?.bg}`}>
              <Zap className={`w-3 h-3 ${p?.text}`} />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs">{activityLabel(act.activityType)}</span>
              <span className="text-[9px] text-muted-foreground ml-1">{act.date}</span>
            </div>
            <span className="text-[10px] font-bold" style={{ color: "oklch(0.72 0.15 195)" }}>
              +{act.xpEarned}
            </span>
          </div>
        );
      })}
    </div>
  );
}
