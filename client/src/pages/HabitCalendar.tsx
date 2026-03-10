/**
 * BIG MANZ — Habit Calendar
 * Interactive calendar for managing daily habits, challenges, routines.
 * Users can add habits, view daily schedule, and track completion.
 */
import { useState, useMemo, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Plus, Check, Trash2,
  Calendar, Flame, Brain, BookOpen, Dumbbell, Sparkles,
  Sun, Moon, Clock, Repeat, X,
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
  challenge: Flame,
  routine: Repeat,
  meditation: Brain,
  journal: BookOpen,
  custom: Sparkles,
};

const TYPE_COLORS: Record<string, string> = {
  challenge: "bg-red-500",
  routine: "bg-cyan-500",
  meditation: "bg-purple-500",
  journal: "bg-amber-500",
  custom: "bg-green-500",
};

const TIME_SLOT_LABELS: Record<string, { label: string; icon: typeof Sun }> = {
  morning: { label: "Sáng", icon: Sun },
  midday: { label: "Trưa", icon: Clock },
  evening: { label: "Tối", icon: Moon },
  anytime: { label: "Bất kỳ", icon: Clock },
};

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const days: Array<{ date: Date; isCurrentMonth: boolean }> = [];

  // Previous month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, prevMonthDays - i),
      isCurrentMonth: false,
    });
  }

  // Current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
    });
  }

  // Next month padding
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
    });
  }

  return days;
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export default function HabitCalendar() {
  const [, navigate] = useLocation();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const today = useMemo(() => new Date(), []);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(today));
  const [showAddModal, setShowAddModal] = useState(false);

  // Add habit form state
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<"challenge" | "routine" | "meditation" | "journal" | "custom">("custom");
  const [newTimeSlot, setNewTimeSlot] = useState<"morning" | "midday" | "evening" | "anytime">("morning");
  const [newRecurrence, setNewRecurrence] = useState<"none" | "daily" | "weekdays" | "weekends" | "weekly">("none");
  const [newColor, setNewColor] = useState("cyan");

  const monthDays = useMemo(() => getMonthDays(currentYear, currentMonth), [currentYear, currentMonth]);

  // Get start/end dates for the visible calendar
  const startDate = useMemo(() => formatDate(monthDays[0].date), [monthDays]);
  const endDate = useMemo(() => formatDate(monthDays[monthDays.length - 1].date), [monthDays]);

  const { data: calendarEntries, refetch: refetchEntries } = trpc.calendar.entries.useQuery(
    { startDate, endDate },
    { enabled: isAuthenticated }
  );

  const { data: dayEntries, refetch: refetchDay } = trpc.calendar.byDate.useQuery(
    { date: selectedDate },
    { enabled: isAuthenticated && !!selectedDate }
  );

  const addMutation = trpc.calendar.add.useMutation({
    onSuccess: () => {
      toast.success("Đã thêm thói quen! ✅");
      setShowAddModal(false);
      setNewTitle("");
      refetchEntries();
      refetchDay();
    },
  });

  const addRecurringMutation = trpc.calendar.addRecurring.useMutation({
    onSuccess: (data) => {
      toast.success(`Đã thêm ${data?.count} ngày! 🔄`);
      setShowAddModal(false);
      setNewTitle("");
      refetchEntries();
      refetchDay();
    },
  });

  const toggleMutation = trpc.calendar.toggle.useMutation({
    onSuccess: () => {
      refetchEntries();
      refetchDay();
    },
  });

  const deleteMutation = trpc.calendar.delete.useMutation({
    onSuccess: () => {
      toast.success("Đã xóa!");
      refetchEntries();
      refetchDay();
    },
  });

  // Group entries by date for calendar dots
  const entriesByDate = useMemo(() => {
    const map: Record<string, Array<{ type: string; completed: number }>> = {};
    calendarEntries?.forEach(entry => {
      const d = entry.date;
      if (!map[d]) map[d] = [];
      map[d].push({ type: entry.type, completed: entry.completed });
    });
    return map;
  }, [calendarEntries]);

  const prevMonth = useCallback(() => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonth(m => m - 1);
    }
  }, [currentMonth]);

  const nextMonth = useCallback(() => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonth(m => m + 1);
    }
  }, [currentMonth]);

  const handleAddHabit = () => {
    if (!newTitle.trim()) {
      toast.error("Vui lòng nhập tên thói quen");
      return;
    }

    if (newRecurrence !== "none") {
      // Add recurring: 30 days from selected date
      const start = new Date(selectedDate);
      const end = new Date(start);
      end.setDate(end.getDate() + 30);
      addRecurringMutation.mutate({
        title: newTitle,
        type: newType,
        startDate: selectedDate,
        endDate: formatDate(end),
        timeSlot: newTimeSlot,
        recurrence: newRecurrence,
        color: newColor,
      });
    } else {
      addMutation.mutate({
        title: newTitle,
        type: newType,
        date: selectedDate,
        timeSlot: newTimeSlot,
        color: newColor,
      });
    }
  };

  if (!authLoading && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 pb-24">
        <Calendar className="w-16 h-16 text-cyan-400 mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">Lịch Thói Quen</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Đăng nhập để quản lý lịch thói quen hàng ngày của bạn
        </p>
        <Button
          onClick={() => { window.location.href = getLoginUrl(); }}
          className="bg-cyan-500 hover:bg-cyan-600 text-white"
        >
          Đăng Nhập
        </Button>
        <BottomNav />
      </div>
    );
  }

  const todayStr = formatDate(today);
  const selectedDateObj = new Date(selectedDate + "T00:00:00");
  const selectedDayName = DAYS_VI[selectedDateObj.getDay()];

  // Group day entries by time slot
  const groupedEntries = useMemo(() => {
    const groups: Record<string, typeof dayEntries> = {
      morning: [],
      midday: [],
      evening: [],
      anytime: [],
    };
    dayEntries?.forEach(entry => {
      const slot = entry.timeSlot as string;
      if (groups[slot]) {
        groups[slot]!.push(entry);
      } else {
        groups.anytime!.push(entry);
      }
    });
    return groups;
  }, [dayEntries]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-5 pt-14 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-display text-foreground">Lịch Thói Quen</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Xây dựng kỷ luật mỗi ngày</p>
          </div>
          <Button
            size="sm"
            onClick={() => setShowAddModal(true)}
            className="bg-cyan-500 hover:bg-cyan-600 text-white"
          >
            <Plus className="w-4 h-4 mr-1" />
            Thêm
          </Button>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="px-5 mb-3">
        <div className="flex items-center justify-between">
          <button onClick={prevMonth} className="w-8 h-8 rounded-lg bg-card/40 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <h2 className="text-base font-semibold text-foreground">
            {MONTHS_VI[currentMonth]} {currentYear}
          </h2>
          <button onClick={nextMonth} className="w-8 h-8 rounded-lg bg-card/40 flex items-center justify-center">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="px-5 mb-4">
        <div className="bg-card/30 rounded-xl p-3">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS_VI.map(day => (
              <div key={day} className="text-center text-[10px] font-medium text-muted-foreground uppercase">
                {day}
              </div>
            ))}
          </div>

          {/* Date cells */}
          <div className="grid grid-cols-7 gap-1">
            {monthDays.map(({ date, isCurrentMonth }, idx) => {
              const dateStr = formatDate(date);
              const isToday = dateStr === todayStr;
              const isSelected = dateStr === selectedDate;
              const entries = entriesByDate[dateStr];
              const hasEntries = entries && entries.length > 0;
              const allCompleted = hasEntries && entries.every(e => e.completed === 1);
              const someCompleted = hasEntries && entries.some(e => e.completed === 1);

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? "bg-cyan-500/20 ring-1 ring-cyan-500/50"
                      : isToday
                      ? "bg-red-500/10 ring-1 ring-red-500/30"
                      : "hover:bg-card/40"
                  } ${!isCurrentMonth ? "opacity-30" : ""}`}
                >
                  <span className={`text-xs font-medium ${
                    isSelected ? "text-cyan-400" : isToday ? "text-red-400" : "text-foreground"
                  }`}>
                    {date.getDate()}
                  </span>

                  {/* Habit dots */}
                  {hasEntries && (
                    <div className="flex gap-0.5 mt-0.5">
                      {entries.slice(0, 3).map((e, i) => (
                        <div
                          key={i}
                          className={`w-1 h-1 rounded-full ${
                            e.completed === 1 ? "bg-green-400" : TYPE_COLORS[e.type] ?? "bg-gray-400"
                          }`}
                        />
                      ))}
                      {entries.length > 3 && (
                        <span className="text-[6px] text-muted-foreground">+{entries.length - 3}</span>
                      )}
                    </div>
                  )}

                  {/* Completion indicator */}
                  {allCompleted && hasEntries && (
                    <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-2 h-2 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Date Details */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              {selectedDayName}, {selectedDateObj.getDate()}/{selectedDateObj.getMonth() + 1}
            </h3>
            <p className="text-xs text-muted-foreground">
              {dayEntries?.length ?? 0} thói quen
              {dayEntries && dayEntries.filter(e => e.completed === 1).length > 0 &&
                ` · ${dayEntries.filter(e => e.completed === 1).length} hoàn thành`
              }
            </p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowAddModal(true)}
            className="text-cyan-400"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {/* Time slot groups */}
        {(["morning", "midday", "evening", "anytime"] as const).map(slot => {
          const slotEntries = groupedEntries[slot];
          if (!slotEntries || slotEntries.length === 0) return null;
          const SlotIcon = TIME_SLOT_LABELS[slot].icon;

          return (
            <div key={slot} className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <SlotIcon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {TIME_SLOT_LABELS[slot].label}
                </span>
              </div>

              <div className="space-y-2">
                {slotEntries.map((entry, idx) => {
                  const TypeIcon = TYPE_ICONS[entry.type] ?? Sparkles;
                  const isCompleted = entry.completed === 1;

                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`flex items-center gap-3 bg-card/40 rounded-xl p-3 border transition-all ${
                        isCompleted ? "border-green-500/20 bg-green-500/5" : "border-border/20"
                      }`}
                    >
                      {/* Toggle button */}
                      <button
                        onClick={() => toggleMutation.mutate({ habitId: entry.id })}
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          isCompleted
                            ? "bg-green-500 border-green-500"
                            : "border-muted-foreground/30 hover:border-cyan-400"
                        }`}
                      >
                        {isCompleted && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${
                          isCompleted ? "text-muted-foreground line-through" : "text-foreground"
                        }`}>
                          {entry.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <TypeIcon className="w-3 h-3 text-muted-foreground" />
                          <span className="text-[10px] text-muted-foreground capitalize">{entry.type}</span>
                          {entry.recurrence !== "none" && (
                            <span className="text-[10px] text-cyan-400/60 flex items-center gap-0.5">
                              <Repeat className="w-2.5 h-2.5" />
                              {entry.recurrence}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Color dot */}
                      <div className={`w-2 h-2 rounded-full ${TYPE_COLORS[entry.type] ?? "bg-gray-400"}`} />

                      {/* Delete */}
                      <button
                        onClick={() => deleteMutation.mutate({ habitId: entry.id })}
                        className="w-6 h-6 rounded-full hover:bg-red-500/10 flex items-center justify-center"
                      >
                        <Trash2 className="w-3 h-3 text-muted-foreground/50 hover:text-red-400" />
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Empty state */}
        {(!dayEntries || dayEntries.length === 0) && (
          <div className="text-center py-8">
            <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Chưa có thói quen nào</p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Thêm thói quen hoặc tham gia thử thách để bắt đầu
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowAddModal(true)}
              className="mt-3 border-cyan-500/30 text-cyan-400"
            >
              <Plus className="w-3 h-3 mr-1" />
              Thêm Thói Quen
            </Button>
          </div>
        )}
      </div>

      {/* Add Habit Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-card rounded-t-2xl p-5 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">Thêm Thói Quen</h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Tên thói quen</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="VD: Thiền 10 phút, Tập thể dục..."
                  className="w-full bg-background border border-border/30 rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                />
              </div>

              {/* Type */}
              <div className="mb-4">
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Loại</label>
                <div className="grid grid-cols-5 gap-2">
                  {(["challenge", "routine", "meditation", "journal", "custom"] as const).map(type => {
                    const Icon = TYPE_ICONS[type];
                    return (
                      <button
                        key={type}
                        onClick={() => setNewType(type)}
                        className={`flex flex-col items-center gap-1 py-2 px-1 rounded-lg border transition-all ${
                          newType === type
                            ? "border-cyan-500/50 bg-cyan-500/10"
                            : "border-border/20 bg-background"
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${newType === type ? "text-cyan-400" : "text-muted-foreground"}`} />
                        <span className="text-[9px] text-muted-foreground capitalize">{
                          type === "challenge" ? "Thử thách" :
                          type === "routine" ? "Routine" :
                          type === "meditation" ? "Thiền" :
                          type === "journal" ? "Nhật ký" : "Khác"
                        }</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot */}
              <div className="mb-4">
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Thời gian</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["morning", "midday", "evening", "anytime"] as const).map(slot => {
                    const SlotIcon = TIME_SLOT_LABELS[slot].icon;
                    return (
                      <button
                        key={slot}
                        onClick={() => setNewTimeSlot(slot)}
                        className={`flex flex-col items-center gap-1 py-2 rounded-lg border transition-all ${
                          newTimeSlot === slot
                            ? "border-cyan-500/50 bg-cyan-500/10"
                            : "border-border/20 bg-background"
                        }`}
                      >
                        <SlotIcon className={`w-4 h-4 ${newTimeSlot === slot ? "text-cyan-400" : "text-muted-foreground"}`} />
                        <span className="text-[10px] text-muted-foreground">{TIME_SLOT_LABELS[slot].label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recurrence */}
              <div className="mb-6">
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Lặp lại</label>
                <div className="grid grid-cols-5 gap-2">
                  {(["none", "daily", "weekdays", "weekends", "weekly"] as const).map(rec => (
                    <button
                      key={rec}
                      onClick={() => setNewRecurrence(rec)}
                      className={`py-2 rounded-lg border text-[10px] transition-all ${
                        newRecurrence === rec
                          ? "border-cyan-500/50 bg-cyan-500/10 text-cyan-400"
                          : "border-border/20 bg-background text-muted-foreground"
                      }`}
                    >
                      {rec === "none" ? "1 lần" :
                       rec === "daily" ? "Hàng ngày" :
                       rec === "weekdays" ? "T2-T6" :
                       rec === "weekends" ? "T7-CN" : "Hàng tuần"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <Button
                onClick={handleAddHabit}
                disabled={addMutation.isPending || addRecurringMutation.isPending}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                {addMutation.isPending || addRecurringMutation.isPending
                  ? "Đang thêm..."
                  : newRecurrence !== "none"
                  ? "Thêm Thói Quen Lặp Lại (30 ngày)"
                  : "Thêm Thói Quen"
                }
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
