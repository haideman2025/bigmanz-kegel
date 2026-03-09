/**
 * BIG MANZ — Stretch Dashboard
 * Shows recommended program, 28-day calendar, and daily session entry
 */
import { useState, useMemo } from "react";
import { useLocation, useSearch } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Lock, CheckCircle2, Play,
  Flame, Calendar, Trophy, Target, Zap, Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { loadStretchAssessment, hasCompletedStretchAssessment } from "./StretchAssessment";

const PROGRAM_ICONS: Record<string, string> = {
  "flexibility": "🧘",
  "pain-relief": "💪",
  "posture": "🏋️",
  "keep-fit": "🔥",
  "recovery": "♻️",
};

const DIFFICULTY_COLORS: Record<string, string> = {
  "beginner": "text-green-400",
  "intermediate": "text-yellow-400",
  "advanced": "text-orange-400",
};

export default function StretchDashboard() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const recommendedProgramId = params.get("program") || loadStretchAssessment()?.recommendedProgramId || "flexibility";

  const { isAuthenticated } = useAuth();
  const [selectedProgramId, setSelectedProgramId] = useState(recommendedProgramId);

  // Fetch programs
  const { data: programs, isLoading: loadingPrograms } = trpc.stretch.programs.useQuery();

  // Fetch selected program details
  const { data: programData, isLoading: loadingProgram } = trpc.stretch.program.useQuery(
    { programId: selectedProgramId },
    { enabled: !!selectedProgramId }
  );

  // Fetch user progress (only if authenticated)
  const { data: userProgress } = trpc.stretch.progress.useQuery(
    { programId: selectedProgramId },
    { enabled: isAuthenticated }
  );

  // Fetch subscription status
  const { data: subscription } = trpc.subscription.status.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const assessment = loadStretchAssessment();
  const flexibilityIndex = assessment?.flexibilityIndex || 50;

  // Completed days set
  const completedDays = useMemo(() => {
    if (!userProgress) return new Set<number>();
    return new Set(userProgress.map((p: any) => p.dayNumber));
  }, [userProgress]);

  // Current day (next uncompleted)
  const currentDay = useMemo(() => {
    for (let i = 1; i <= 28; i++) {
      if (!completedDays.has(i)) return i;
    }
    return 28;
  }, [completedDays]);

  // Check if day is locked (beyond free trial)
  const isDayLocked = (dayNumber: number): boolean => {
    if (!subscription) return dayNumber > 7;
    if (subscription.hasAccess) {
      if (subscription.tier === "free") return dayNumber > 7;
      return false; // paid users have full access
    }
    return dayNumber > 7; // expired trial
  };

  const selectedProgram = programData?.program;
  const programDays = programData?.days || [];

  // Stats
  const totalCompleted = completedDays.size;
  const streak = useMemo(() => {
    let s = 0;
    for (let i = currentDay - 1; i >= 1; i--) {
      if (completedDays.has(i)) s++;
      else break;
    }
    return s;
  }, [completedDays, currentDay]);

  if (!hasCompletedStretchAssessment()) {
    navigate("/stretch/assessment");
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate("/")} className="p-2 -ml-2 rounded-full hover:bg-muted/20">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-base font-bold text-foreground tracking-wide">STRETCHING</h1>
          <div className="w-9" />
        </div>

        {/* Flexibility Score Card */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Chỉ số linh hoạt</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-cyan-400">{flexibilityIndex}</span>
                <span className="text-xs text-muted-foreground">/100</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="flex items-center gap-1 text-orange-400">
                  <Flame className="w-4 h-4" />
                  <span className="text-lg font-bold">{streak}</span>
                </div>
                <p className="text-[10px] text-muted-foreground">Streak</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 text-green-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-lg font-bold">{totalCompleted}</span>
                </div>
                <p className="text-[10px] text-muted-foreground">Hoàn thành</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Program Selector */}
      <div className="px-4 mb-4">
        <h3 className="text-xs font-semibold text-muted-foreground tracking-widest mb-3 uppercase">
          Chương trình
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {loadingPrograms ? (
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-28 h-16 rounded-xl bg-muted/20 animate-pulse shrink-0" />
              ))}
            </div>
          ) : (
            programs?.map((prog: any) => (
              <button
                key={prog.id}
                onClick={() => setSelectedProgramId(prog.id)}
                className={`shrink-0 px-4 py-3 rounded-xl border transition-all duration-200 ${
                  selectedProgramId === prog.id
                    ? "border-cyan-500 bg-cyan-500/10"
                    : "border-muted/20 bg-muted/5 hover:border-muted/40"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{PROGRAM_ICONS[prog.id] || "🏃"}</span>
                  <div className="text-left">
                    <p className={`text-xs font-semibold ${selectedProgramId === prog.id ? "text-cyan-400" : "text-foreground"}`}>
                      {prog.nameVi}
                    </p>
                    <p className="text-[10px] text-muted-foreground">{prog.totalDays} ngày</p>
                  </div>
                </div>
                {prog.id === recommendedProgramId && (
                  <div className="mt-1">
                    <span className="text-[9px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded-full font-medium">
                      Đề xuất
                    </span>
                  </div>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Program Info */}
      {selectedProgram && (
        <div className="px-4 mb-4">
          <div className="bg-muted/5 border border-muted/15 rounded-xl p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-base font-bold text-foreground">{selectedProgram.nameVi}</h3>
              <span className={`text-xs font-medium ${DIFFICULTY_COLORS[selectedProgram.difficulty] || "text-muted-foreground"}`}>
                {selectedProgram.difficulty === "beginner" ? "Cơ bản" : selectedProgram.difficulty === "intermediate" ? "Trung bình" : "Nâng cao"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              {selectedProgram.description}
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" />
                <span>{selectedProgram.durationDays} ngày</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                <span>10-15 phút/ngày</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Target className="w-3.5 h-3.5" />
                <span>{(selectedProgram.focusAreas as string[])?.slice(0, 2).join(", ")}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 28-Day Calendar Grid */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
            Lịch 28 ngày
          </h3>
          <span className="text-xs text-cyan-400 font-medium">
            {totalCompleted}/28 ngày
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
            const isCompleted = completedDays.has(day);
            const isCurrent = day === currentDay;
            const isLocked = isDayLocked(day);
            const dayData = programDays.find((d: any) => d.dayNumber === day);
            const isRestDay = dayData?.isRestDay;

            return (
              <button
                key={day}
                onClick={() => {
                  if (isLocked) {
                    navigate("/stretch/upgrade");
                    return;
                  }
                  if (!isCompleted && !isRestDay) {
                    navigate(`/stretch/session/${selectedProgramId}/${day}`);
                  }
                }}
                disabled={isCompleted && !isCurrent}
                className={`relative aspect-square rounded-lg flex flex-col items-center justify-center transition-all duration-200 ${
                  isCompleted
                    ? "bg-cyan-500/20 border border-cyan-500/40"
                    : isCurrent
                    ? "bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border-2 border-cyan-500 shadow-[0_0_12px_oklch(0.72_0.15_195/0.3)]"
                    : isLocked
                    ? "bg-muted/10 border border-muted/10 opacity-50"
                    : isRestDay
                    ? "bg-muted/5 border border-muted/10"
                    : "bg-muted/5 border border-muted/15 hover:border-muted/30"
                }`}
              >
                {isLocked ? (
                  <Lock className="w-3 h-3 text-muted-foreground" />
                ) : isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                ) : isCurrent ? (
                  <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                ) : isRestDay ? (
                  <span className="text-[10px] text-muted-foreground">😴</span>
                ) : (
                  <span className={`text-xs font-medium ${isCurrent ? "text-cyan-400" : "text-muted-foreground"}`}>
                    {day}
                  </span>
                )}
                <span className={`text-[8px] mt-0.5 ${isCompleted ? "text-cyan-400" : "text-muted-foreground/60"}`}>
                  {isRestDay ? "Nghỉ" : `Ngày ${day}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Start Today's Session CTA */}
      {!completedDays.has(currentDay) && (
        <div className="px-4 mb-4">
          <Button
            onClick={() => {
              if (isDayLocked(currentDay)) {
                navigate("/stretch/upgrade");
              } else {
                navigate(`/stretch/session/${selectedProgramId}/${currentDay}`);
              }
            }}
            className="w-full py-6 text-base font-semibold bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white rounded-xl"
          >
            <Play className="w-5 h-5 mr-2 fill-white" />
            Bắt đầu Ngày {currentDay}
          </Button>
        </div>
      )}

      {/* Subscription Banner (if trial or expired) */}
      {subscription && (subscription.tier === "free" || !subscription.hasAccess) && (
        <div className="px-4 mb-4">
          <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-amber-400 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  {subscription.hasAccess
                    ? `Dùng thử: còn ${subscription.daysLeft} ngày`
                    : "Đã hết thời gian dùng thử"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Nâng cấp để mở khóa toàn bộ 28 ngày
                </p>
              </div>
              <Button
                size="sm"
                onClick={() => navigate("/stretch/upgrade")}
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs px-3"
              >
                Nâng cấp
              </Button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
