/**
 * DAILY PATH — Duolingo-inspired main screen
 * Shows personalized daily activity nodes in a vertical path,
 * daily goal progress bar, streak counter, and celebrations.
 */
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Flame, Target, Zap, ChevronRight, Check, Lock, Star,
  BookOpen, Brain, Dumbbell, PenLine, Trophy, Sparkles,
  Settings, Gift, Snowflake,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import BottomNav from "@/components/BottomNav";
import { useState, useEffect, useMemo } from "react";

const today = () => new Date().toISOString().split("T")[0];

const GOAL_OPTIONS = [
  { label: "Nhẹ nhàng", value: 5, key: "casual" as const, emoji: "🌱" },
  { label: "Đều đặn", value: 10, key: "regular" as const, emoji: "💪" },
  { label: "Nghiêm túc", value: 15, key: "serious" as const, emoji: "🔥" },
  { label: "Tối đa", value: 20, key: "intense" as const, emoji: "⚡" },
];

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  kegel: Dumbbell,
  meditation: Brain,
  journal: PenLine,
  challenge: Flame,
  academy: BookOpen,
  stretch: Sparkles,
  routine: Target,
  bonus: Gift,
};

const ACTIVITY_COLORS: Record<string, string> = {
  kegel: "oklch(0.72 0.15 195)",
  meditation: "oklch(0.75 0.12 280)",
  journal: "oklch(0.78 0.14 80)",
  challenge: "oklch(0.72 0.18 30)",
  academy: "oklch(0.70 0.15 150)",
  stretch: "oklch(0.75 0.12 320)",
  routine: "oklch(0.72 0.14 220)",
  bonus: "oklch(0.80 0.16 60)",
};

export default function DailyPath() {
  const [, navigate] = useLocation();
  const [showGoalPicker, setShowGoalPicker] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationData, setCelebrationData] = useState<any>(null);

  const dateStr = useMemo(() => today(), []);

  const { data: goal } = trpc.dailyGoal.get.useQuery();
  const { data: progress } = trpc.dailyGoal.progress.useQuery({ date: dateStr });
  const { data: streak } = trpc.streak.get.useQuery();
  const { data: pathNodes, refetch: refetchPath } = trpc.dailyPath.get.useQuery({ date: dateStr });
  const { data: celebrations } = trpc.celebrations.pending.useQuery();
  const { data: reactivation } = trpc.streak.reactivation.useQuery();

  const setGoalMutation = trpc.dailyGoal.set.useMutation({
    onSuccess: () => setShowGoalPicker(false),
  });
  const completeNodeMutation = trpc.dailyPath.completeNode.useMutation({
    onSuccess: () => refetchPath(),
  });
  const markCelebrationMutation = trpc.celebrations.markShown.useMutation();

  // Show celebrations
  useEffect(() => {
    if (celebrations && celebrations.length > 0 && !showCelebration) {
      setCelebrationData(celebrations[0]);
      setShowCelebration(true);
    }
  }, [celebrations, showCelebration]);

  const dismissCelebration = () => {
    if (celebrationData) {
      markCelebrationMutation.mutate({ celebrationId: celebrationData.id });
    }
    setShowCelebration(false);
    setCelebrationData(null);
  };

  const progressPercent = progress
    ? Math.min(100, (progress.minutesCompleted / progress.goalMinutes) * 100)
    : 0;

  const completedNodes = pathNodes?.filter((n: any) => n.status === "completed").length || 0;
  const totalNodes = pathNodes?.length || 0;

  return (
    <div className="min-h-screen bg-background relative pb-24">
      {/* Header — Streak + Goal + Settings */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-[oklch(0.72_0.15_195/0.1)]">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Streak */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Flame className="w-6 h-6 text-orange-400" />
              {(streak?.currentStreak || 0) > 0 && (
                <div className="absolute -top-1 -right-2 bg-orange-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {streak?.currentStreak || 0}
                </div>
              )}
            </div>
            <div className="text-xs">
              <div className="font-bold text-foreground">{streak?.currentStreak || 0} ngày</div>
              <div className="text-muted-foreground text-[10px]">Streak</div>
            </div>
          </div>

          {/* Daily Goal Progress Ring */}
          <button
            onClick={() => setShowGoalPicker(true)}
            className="relative flex items-center gap-2"
          >
            <div className="relative w-10 h-10">
              <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="oklch(0.2 0.02 240)" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15" fill="none"
                  stroke={progress?.goalMet ? "oklch(0.72 0.18 150)" : "oklch(0.72 0.15 195)"}
                  strokeWidth="3"
                  strokeDasharray={`${progressPercent * 0.942} 100`}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {progress?.goalMet ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Target className="w-3.5 h-3.5 text-cyan-glow" />
                )}
              </div>
            </div>
            <div className="text-xs text-left">
              <div className="font-bold text-foreground">
                {progress?.minutesCompleted || 0}/{progress?.goalMinutes || goal?.goalMinutes || 10}p
              </div>
              <div className="text-muted-foreground text-[10px]">Mục tiêu</div>
            </div>
          </button>

          {/* Settings */}
          <button onClick={() => navigate("/settings")} className="p-2 rounded-xl text-muted-foreground">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-2">
          <div className="h-1.5 bg-[oklch(0.15_0.02_240)] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: progress?.goalMet
                  ? "linear-gradient(90deg, oklch(0.72 0.18 150), oklch(0.80 0.16 120))"
                  : "linear-gradient(90deg, oklch(0.72 0.15 195), oklch(0.80 0.12 195))",
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Reactivation Banner */}
      {reactivation?.needsReactivation && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-4 p-4 rounded-2xl border border-orange-500/30"
          style={{ background: "linear-gradient(135deg, oklch(0.15 0.05 30), oklch(0.12 0.03 30))" }}
        >
          <div className="flex items-center gap-3">
            <div className="text-3xl">😴</div>
            <div>
              <p className="text-sm font-bold text-orange-300">Chào mừng trở lại!</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Đã {reactivation.daysAway} ngày rồi. Hãy bắt đầu nhẹ nhàng hôm nay!
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Streak Freeze Banner */}
      {streak && streak.freezesAvailable > 0 && (
        <div className="mx-4 mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-[oklch(0.12_0.03_220)] border border-[oklch(0.3_0.08_220/0.3)]">
          <Snowflake className="w-4 h-4 text-blue-400" />
          <span className="text-[11px] text-muted-foreground">
            {streak.freezesAvailable} Streak Freeze có sẵn
          </span>
        </div>
      )}

      {/* Section Title */}
      <div className="px-4 mt-5 mb-3">
        <h2 className="text-lg font-bold font-display text-foreground">Hành trình hôm nay</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {completedNodes}/{totalNodes} hoạt động • {progress?.minutesCompleted || 0} phút
        </p>
      </div>

      {/* Daily Path — Vertical Node List */}
      <div className="px-4 relative">
        {/* Vertical line */}
        <div className="absolute left-[2.15rem] top-0 bottom-0 w-0.5 bg-[oklch(0.2_0.02_240)]" />

        <div className="space-y-3">
          {pathNodes?.map((node: any, index: number) => {
            const Icon = ACTIVITY_ICONS[node.activityType] || Star;
            const color = ACTIVITY_COLORS[node.activityType] || "oklch(0.72 0.15 195)";
            const isCompleted = node.status === "completed";
            const isLocked = node.status === "locked";
            const isAvailable = node.status === "available";

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="relative flex items-start gap-3"
              >
                {/* Node Circle */}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all shrink-0 ${
                    isCompleted
                      ? "border-green-500 bg-green-500/20"
                      : isLocked
                      ? "border-[oklch(0.25_0.02_240)] bg-[oklch(0.1_0.01_240)]"
                      : "border-current bg-[oklch(0.12_0.03_240)]"
                  }`}
                  style={{ color: isCompleted ? "oklch(0.72 0.18 150)" : isLocked ? "oklch(0.3 0.02 240)" : color }}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <Icon className="w-4.5 h-4.5" />
                  )}
                  {/* Glow effect for available */}
                  {isAvailable && !isCompleted && (
                    <div
                      className="absolute inset-0 rounded-full animate-pulse"
                      style={{ boxShadow: `0 0 12px ${color}40` }}
                    />
                  )}
                </div>

                {/* Node Content */}
                <button
                  onClick={() => {
                    if (isCompleted || isLocked) return;
                    // Navigate to the activity
                    navigate(node.activityRoute);
                  }}
                  disabled={isLocked}
                  className={`flex-1 p-3 rounded-xl border transition-all text-left ${
                    isCompleted
                      ? "bg-[oklch(0.12_0.04_150/0.3)] border-green-500/20 opacity-70"
                      : isLocked
                      ? "bg-[oklch(0.08_0.01_240)] border-[oklch(0.15_0.02_240)] opacity-40"
                      : "bg-[oklch(0.12_0.03_240)] border-[oklch(0.25_0.04_240)] hover:border-current active:scale-[0.98]"
                  }`}
                  style={{ color: isCompleted ? "oklch(0.72 0.18 150)" : isLocked ? undefined : color }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`text-sm font-semibold ${isCompleted ? "line-through text-muted-foreground" : isLocked ? "text-muted-foreground" : "text-foreground"}`}>
                        {node.activityTitle}
                      </h3>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {node.activityDescription}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3" style={{ color }} />
                        <span className="text-[10px] font-bold" style={{ color }}>
                          +{node.xpReward}
                        </span>
                      </div>
                      {!isCompleted && !isLocked && (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-[10px] text-muted-foreground">
                      ~{node.estimatedMinutes} phút
                    </span>
                    {node.isRequired && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-cyan-glow/10 text-cyan-glow font-medium">
                        Bắt buộc
                      </span>
                    )}
                    {!node.isRequired && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[oklch(0.8_0.16_60/0.1)] text-[oklch(0.8_0.16_60)] font-medium">
                        Bonus
                      </span>
                    )}
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 mt-6 grid grid-cols-3 gap-2">
        <div className="p-3 rounded-xl bg-[oklch(0.1_0.02_240)] border border-[oklch(0.2_0.03_240)] text-center">
          <div className="text-lg font-bold text-orange-400">{streak?.currentStreak || 0}</div>
          <div className="text-[10px] text-muted-foreground">Streak</div>
        </div>
        <div className="p-3 rounded-xl bg-[oklch(0.1_0.02_240)] border border-[oklch(0.2_0.03_240)] text-center">
          <div className="text-lg font-bold text-cyan-glow">{streak?.totalActiveDays || 0}</div>
          <div className="text-[10px] text-muted-foreground">Tổng ngày</div>
        </div>
        <div className="p-3 rounded-xl bg-[oklch(0.1_0.02_240)] border border-[oklch(0.2_0.03_240)] text-center">
          <div className="text-lg font-bold text-purple-400">{streak?.bestStreak || 0}</div>
          <div className="text-[10px] text-muted-foreground">Kỷ lục</div>
        </div>
      </div>

      {/* Goal Picker Modal */}
      <AnimatePresence>
        {showGoalPicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setShowGoalPicker(false)}
          >
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[480px] bg-[oklch(0.12_0.02_240)] border-t border-[oklch(0.25_0.04_240)] rounded-t-3xl p-6"
            >
              <h3 className="text-lg font-bold text-foreground mb-1">Mục tiêu hàng ngày</h3>
              <p className="text-xs text-muted-foreground mb-4">
                Chọn thời gian tập luyện mỗi ngày để duy trì streak
              </p>
              <div className="grid grid-cols-2 gap-3">
                {GOAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setGoalMutation.mutate({ goalMinutes: opt.value, goalLabel: opt.key })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      goal?.goalLabel === opt.key
                        ? "border-cyan-glow bg-cyan-glow/10"
                        : "border-[oklch(0.25_0.04_240)] bg-[oklch(0.08_0.01_240)] hover:border-[oklch(0.4_0.06_240)]"
                    }`}
                  >
                    <div className="text-2xl mb-1">{opt.emoji}</div>
                    <div className="text-sm font-bold text-foreground">{opt.value} phút</div>
                    <div className="text-[11px] text-muted-foreground">{opt.label}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && celebrationData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={dismissCelebration}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", damping: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 p-6 rounded-3xl text-center"
              style={{ background: "linear-gradient(135deg, oklch(0.15 0.06 195), oklch(0.12 0.04 240))" }}
            >
              <CelebrationContent event={celebrationData} />
              <button
                onClick={dismissCelebration}
                className="mt-4 px-6 py-2 rounded-full bg-cyan-glow text-black font-bold text-sm"
              >
                Tuyệt vời!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}

function CelebrationContent({ event }: { event: any }) {
  const type = event.eventType;
  if (type === "daily_goal_met") {
    return (
      <>
        <div className="text-5xl mb-3">🎯</div>
        <h3 className="text-lg font-bold text-foreground">Hoàn thành mục tiêu!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Bạn đã đạt mục tiêu hôm nay. Streak +1!
        </p>
      </>
    );
  }
  if (type?.startsWith("streak_")) {
    const days = type.split("_")[1];
    return (
      <>
        <div className="text-5xl mb-3">🔥</div>
        <h3 className="text-lg font-bold text-orange-300">{days} ngày streak!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Kỷ luật tạo nên sự khác biệt. Tiếp tục phát huy!
        </p>
      </>
    );
  }
  if (type === "level_up") {
    return (
      <>
        <div className="text-5xl mb-3">⬆️</div>
        <h3 className="text-lg font-bold text-cyan-glow">Lên Level!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Bạn đã đạt level mới. Hành trình phát triển tiếp tục!
        </p>
      </>
    );
  }
  if (type === "badge_unlock") {
    return (
      <>
        <div className="text-5xl mb-3">🏅</div>
        <h3 className="text-lg font-bold text-yellow-300">Huy hiệu mới!</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Bạn đã mở khóa một huy hiệu mới!
        </p>
      </>
    );
  }
  return (
    <>
      <div className="text-5xl mb-3">🎉</div>
      <h3 className="text-lg font-bold text-foreground">Chúc mừng!</h3>
      <p className="text-sm text-muted-foreground mt-1">Bạn đã đạt một cột mốc mới!</p>
    </>
  );
}
