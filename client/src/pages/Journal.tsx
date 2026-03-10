/**
 * BIG MANZ — Journal
 * Morning & evening journaling with gratitude, goals, mood tracking
 */
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun, Moon, BookOpen, ChevronLeft, ChevronRight,
  Save, CheckCircle2, Calendar, Smile,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { toast } from "sonner";

const MOOD_EMOJIS = [
  { value: 1, emoji: "😫", label: "Rất tệ" },
  { value: 2, emoji: "😟", label: "Không tốt" },
  { value: 3, emoji: "😐", label: "Bình thường" },
  { value: 4, emoji: "😊", label: "Tốt" },
  { value: 5, emoji: "🔥", label: "Tuyệt vời" },
];

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function formatDateVi(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const days = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  return `${days[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}`;
}

export default function Journal() {
  const { isAuthenticated } = useAuth();
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [activeTab, setActiveTab] = useState<"morning" | "evening">("morning");

  // Form state
  const [gratitude1, setGratitude1] = useState("");
  const [gratitude2, setGratitude2] = useState("");
  const [gratitude3, setGratitude3] = useState("");
  const [todayGoal, setTodayGoal] = useState("");
  const [affirmation, setAffirmation] = useState("");
  const [bestThing, setBestThing] = useState("");
  const [lesson, setLesson] = useState("");
  const [improvement, setImprovement] = useState("");
  const [moodScore, setMoodScore] = useState<number | null>(null);
  const [freeText, setFreeText] = useState("");

  // Fetch entries for selected date
  const { data: entries, refetch } = trpc.journal.byDate.useQuery(
    { date: selectedDate },
    { enabled: isAuthenticated }
  );

  // Fetch recent entries for calendar
  const { data: recentEntries } = trpc.journal.list.useQuery(
    { limit: 60 },
    { enabled: isAuthenticated }
  );

  const logActivity = trpc.gamification.logActivity.useMutation();
  const saveMutation = trpc.journal.save.useMutation({
    onSuccess: () => {
      toast.success("Đã lưu nhật ký! ✍️");
      refetch();
      logActivity.mutate({
        activityType: 'journal_entry',
        pillar: 'mind',
        xpEarned: 20,
        sourceId: selectedDate,
        metadata: { type: activeTab, date: selectedDate },
      });
    },
    onError: () => {
      toast.error("Lỗi khi lưu");
    },
  });

  // Load existing entry when date/tab changes
  useMemo(() => {
    const entry = entries?.find(e => e.type === activeTab);
    if (entry) {
      setGratitude1(entry.gratitude1 ?? "");
      setGratitude2(entry.gratitude2 ?? "");
      setGratitude3(entry.gratitude3 ?? "");
      setTodayGoal(entry.todayGoal ?? "");
      setAffirmation(entry.affirmation ?? "");
      setBestThing(entry.bestThing ?? "");
      setLesson(entry.lesson ?? "");
      setImprovement(entry.improvement ?? "");
      setMoodScore(entry.moodScore ?? null);
      setFreeText(entry.freeText ?? "");
    } else {
      setGratitude1(""); setGratitude2(""); setGratitude3("");
      setTodayGoal(""); setAffirmation("");
      setBestThing(""); setLesson(""); setImprovement("");
      setMoodScore(null); setFreeText("");
    }
  }, [entries, activeTab]);

  const handleSave = () => {
    saveMutation.mutate({
      type: activeTab,
      date: selectedDate,
      gratitude1: gratitude1 || undefined,
      gratitude2: gratitude2 || undefined,
      gratitude3: gratitude3 || undefined,
      todayGoal: todayGoal || undefined,
      affirmation: affirmation || undefined,
      bestThing: bestThing || undefined,
      lesson: lesson || undefined,
      improvement: improvement || undefined,
      moodScore: moodScore ?? undefined,
      freeText: freeText || undefined,
    });
  };

  const navigateDate = (offset: number) => {
    const d = new Date(selectedDate + "T00:00:00");
    d.setDate(d.getDate() + offset);
    setSelectedDate(d.toISOString().slice(0, 10));
  };

  // Days with entries
  const entryDates = new Set(recentEntries?.map(e => e.date) ?? []);
  const hasExistingEntry = entries?.some(e => e.type === activeTab);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-background/80 to-background" />
        <div className="relative px-5 pt-14 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span className="text-xs font-medium text-amber-400 uppercase tracking-wider">
                Nhật Ký
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground mt-1">
              Viết Mỗi Ngày
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Date selector */}
      <div className="px-5 mb-4">
        <div className="flex items-center justify-between bg-card/60 rounded-xl p-2 border border-border/30">
          <button onClick={() => navigateDate(-1)} className="p-1.5 hover:bg-card rounded-lg">
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">{formatDateVi(selectedDate)}</p>
            <p className="text-[10px] text-muted-foreground">{selectedDate}</p>
          </div>
          <button
            onClick={() => navigateDate(1)}
            disabled={selectedDate >= getToday()}
            className="p-1.5 hover:bg-card rounded-lg disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Morning / Evening tabs */}
      <div className="px-5 mb-4">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("morning")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === "morning"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "bg-card/40 text-muted-foreground border border-border/20"
            }`}
          >
            <Sun className="w-4 h-4" />
            Buổi Sáng
            {entries?.some(e => e.type === "morning") && (
              <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("evening")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === "evening"
                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"
                : "bg-card/40 text-muted-foreground border border-border/20"
            }`}
          >
            <Moon className="w-4 h-4" />
            Buổi Tối
            {entries?.some(e => e.type === "evening") && (
              <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            )}
          </button>
        </div>
      </div>

      {/* Journal form */}
      <div className="px-5 space-y-4">
        {/* Mood */}
        <div className="bg-card/40 rounded-xl p-4 border border-border/30">
          <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1.5">
            <Smile className="w-3.5 h-3.5" />
            Tâm trạng hôm nay
          </p>
          <div className="flex justify-between">
            {MOOD_EMOJIS.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setMoodScore(mood.value)}
                className={`flex flex-col items-center gap-1 p-1.5 rounded-lg transition-all ${
                  moodScore === mood.value
                    ? "bg-amber-500/20 border border-amber-500/40 scale-110"
                    : "hover:bg-card/60"
                }`}
              >
                <span className="text-xl">{mood.emoji}</span>
                <span className="text-[8px] text-muted-foreground">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "morning" ? (
            <motion.div
              key="morning"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {/* Gratitude */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-amber-400 font-medium mb-3">
                  🙏 3 điều biết ơn hôm nay
                </p>
                <div className="space-y-2">
                  <input
                    value={gratitude1}
                    onChange={(e) => setGratitude1(e.target.value)}
                    placeholder="1. Tôi biết ơn..."
                    className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-amber-500/40 focus:outline-none"
                  />
                  <input
                    value={gratitude2}
                    onChange={(e) => setGratitude2(e.target.value)}
                    placeholder="2. Tôi biết ơn..."
                    className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-amber-500/40 focus:outline-none"
                  />
                  <input
                    value={gratitude3}
                    onChange={(e) => setGratitude3(e.target.value)}
                    placeholder="3. Tôi biết ơn..."
                    className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-amber-500/40 focus:outline-none"
                  />
                </div>
              </div>

              {/* Today's goal */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-amber-400 font-medium mb-3">
                  🎯 Mục tiêu quan trọng nhất hôm nay
                </p>
                <input
                  value={todayGoal}
                  onChange={(e) => setTodayGoal(e.target.value)}
                  placeholder="Hôm nay tôi sẽ..."
                  className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-amber-500/40 focus:outline-none"
                />
              </div>

              {/* Affirmation */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-amber-400 font-medium mb-3">
                  💪 Câu khẳng định
                </p>
                <input
                  value={affirmation}
                  onChange={(e) => setAffirmation(e.target.value)}
                  placeholder="Tôi là người..."
                  className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-amber-500/40 focus:outline-none"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="evening"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Best thing today */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-indigo-400 font-medium mb-3">
                  ⭐ Điều tốt nhất hôm nay
                </p>
                <textarea
                  value={bestThing}
                  onChange={(e) => setBestThing(e.target.value)}
                  placeholder="Điều tốt nhất hôm nay là..."
                  rows={2}
                  className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-indigo-500/40 focus:outline-none resize-none"
                />
              </div>

              {/* Lesson learned */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-indigo-400 font-medium mb-3">
                  📚 Bài học hôm nay
                </p>
                <textarea
                  value={lesson}
                  onChange={(e) => setLesson(e.target.value)}
                  placeholder="Hôm nay tôi đã học được..."
                  rows={2}
                  className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-indigo-500/40 focus:outline-none resize-none"
                />
              </div>

              {/* Improvement */}
              <div className="bg-card/40 rounded-xl p-4 border border-border/30">
                <p className="text-xs text-indigo-400 font-medium mb-3">
                  🔄 Ngày mai tôi sẽ cải thiện
                </p>
                <textarea
                  value={improvement}
                  onChange={(e) => setImprovement(e.target.value)}
                  placeholder="Ngày mai tôi sẽ..."
                  rows={2}
                  className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-indigo-500/40 focus:outline-none resize-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Free text */}
        <div className="bg-card/40 rounded-xl p-4 border border-border/30">
          <p className="text-xs text-muted-foreground font-medium mb-3">
            ✏️ Ghi chú tự do
          </p>
          <textarea
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            placeholder="Viết bất cứ điều gì bạn muốn..."
            rows={3}
            className="w-full bg-background/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 border border-border/20 focus:border-border focus:outline-none resize-none"
          />
        </div>

        {/* Save button */}
        <Button
          onClick={handleSave}
          disabled={saveMutation.isPending}
          className={`w-full ${
            activeTab === "morning"
              ? "bg-amber-500 hover:bg-amber-600"
              : "bg-indigo-500 hover:bg-indigo-600"
          } text-white`}
        >
          <Save className="w-4 h-4 mr-2" />
          {saveMutation.isPending ? "Đang lưu..." : hasExistingEntry ? "Cập nhật" : "Lưu nhật ký"}
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
