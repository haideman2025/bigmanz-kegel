/**
 * BIG MANZ — Meditation Program Detail
 * Shows 28-day session list with progress tracking
 */
import { useState, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft, Play, Lock, CheckCircle2,
  Clock, Brain, Wind, Moon, Target, Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; color: string; gradient: string }> = {
  meditation: { icon: Brain, color: "text-purple-400", gradient: "from-purple-900/40" },
  breathwork: { icon: Wind, color: "text-cyan-400", gradient: "from-cyan-900/40" },
  sleep: { icon: Moon, color: "text-indigo-400", gradient: "from-indigo-900/40" },
  focus: { icon: Target, color: "text-amber-400", gradient: "from-amber-900/40" },
  stress: { icon: Flame, color: "text-red-400", gradient: "from-red-900/40" },
};

export default function MeditationProgram() {
  const [, navigate] = useLocation();
  const params = useParams<{ programId: string }>();
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = trpc.meditation.program.useQuery(
    { programId: params.programId },
    { enabled: !!params.programId }
  );

  const { data: progress } = trpc.meditation.progress.useQuery(
    { programId: params.programId },
    { enabled: isAuthenticated && !!params.programId }
  );

  const program = data?.program;
  const sessions = data?.sessions ?? [];
  const completedSessionIds = new Set(progress?.map(p => p.sessionId) ?? []);

  const config = CATEGORY_CONFIG[program?.category ?? "meditation"] ?? CATEGORY_CONFIG.meditation;
  const Icon = config.icon;

  // Group sessions by week
  const weeks = useMemo(() => {
    const grouped: { week: number; sessions: typeof sessions }[] = [];
    for (let i = 0; i < sessions.length; i += 7) {
      grouped.push({
        week: Math.floor(i / 7) + 1,
        sessions: sessions.slice(i, i + 7),
      });
    }
    return grouped;
  }, [sessions]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} phút`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-5">
        <p className="text-muted-foreground">Không tìm thấy chương trình</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/meditation")}>
          Quay lại
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b ${config.gradient} via-background/80 to-background`} />
        <div className="relative px-5 pt-12 pb-6">
          <button
            onClick={() => navigate("/meditation")}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Quay lại</span>
          </button>

          <div className="flex items-start gap-3">
            <div className={`w-14 h-14 rounded-xl bg-${program.category === 'meditation' ? 'purple' : program.category === 'breathwork' ? 'cyan' : program.category === 'sleep' ? 'indigo' : program.category === 'focus' ? 'amber' : 'red'}-500/20 flex items-center justify-center`}>
              <Icon className={`w-7 h-7 ${config.color}`} />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold font-display text-foreground">
                {program.nameVi}
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                {program.description}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] text-muted-foreground bg-card/60 px-2 py-0.5 rounded-full">
                  {program.durationDays} ngày
                </span>
                <span className="text-[10px] text-muted-foreground bg-card/60 px-2 py-0.5 rounded-full">
                  {completedSessionIds.size}/{sessions.length} hoàn thành
                </span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-1.5 bg-card rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${sessions.length > 0 ? (completedSessionIds.size / sessions.length) * 100 : 0}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sessions by week */}
      <div className="px-5 space-y-6">
        {weeks.map((week) => (
          <div key={week.week}>
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">
              Tuần {week.week}
            </h2>
            <div className="space-y-2">
              {week.sessions.map((session) => {
                const isCompleted = completedSessionIds.has(session.id);
                // Unlock logic: first session always unlocked, rest need previous completed
                const prevSession = sessions.find(s => s.dayNumber === session.dayNumber - 1);
                const isUnlocked = session.dayNumber === 1 || !prevSession || completedSessionIds.has(prevSession.id);

                return (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (session.dayNumber % 7) * 0.03 }}
                    onClick={() => {
                      if (isUnlocked) {
                        navigate(`/meditation/session/${session.id}`);
                      }
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      isCompleted
                        ? "bg-purple-500/10 border-purple-500/30"
                        : isUnlocked
                        ? "bg-card/60 border-border/40 cursor-pointer hover:border-purple-500/40 active:scale-[0.98]"
                        : "bg-card/30 border-border/20 opacity-50"
                    }`}
                  >
                    {/* Day number */}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isCompleted
                        ? "bg-purple-500/30"
                        : isUnlocked
                        ? "bg-card"
                        : "bg-card/50"
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-purple-400" />
                      ) : isUnlocked ? (
                        <span className="text-sm font-bold text-foreground">{session.dayNumber}</span>
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </div>

                    {/* Session info */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-medium truncate ${
                        isCompleted ? "text-purple-300" : "text-foreground"
                      }`}>
                        {session.titleVi}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">
                          {formatDuration(session.durationSeconds)}
                        </span>
                        {session.technique && (
                          <span className="text-[10px] text-purple-400/70">
                            {session.technique.replace(/_/g, " ")}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Play button */}
                    {isUnlocked && !isCompleted && (
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <Play className="w-3.5 h-3.5 text-purple-400 ml-0.5" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
