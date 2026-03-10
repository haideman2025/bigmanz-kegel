/**
 * BIG MANZ — Meditation & Breathwork Hub
 * Shows all meditation programs, user progress, and quick-start sessions
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Brain, Wind, Moon, Target, Flame,
  Play, Lock, CheckCircle2, ChevronRight,
  Clock, Zap, Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  meditation: { icon: Brain, color: "text-purple-400", bg: "bg-purple-500/20" },
  breathwork: { icon: Wind, color: "text-cyan-400", bg: "bg-cyan-500/20" },
  sleep: { icon: Moon, color: "text-indigo-400", bg: "bg-indigo-500/20" },
  focus: { icon: Target, color: "text-amber-400", bg: "bg-amber-500/20" },
  stress: { icon: Flame, color: "text-red-400", bg: "bg-red-500/20" },
};

const DIFFICULTY_LABELS: Record<string, { label: string; color: string }> = {
  beginner: { label: "Cơ bản", color: "text-green-400" },
  intermediate: { label: "Trung bình", color: "text-yellow-400" },
  advanced: { label: "Nâng cao", color: "text-orange-400" },
};

export default function MeditationHub() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: programs, isLoading } = trpc.meditation.programs.useQuery();
  const { data: progress } = trpc.meditation.progress.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const filteredPrograms = selectedCategory
    ? programs?.filter(p => p.category === selectedCategory)
    : programs;

  const totalSessions = progress?.length ?? 0;
  const totalMinutes = Math.round((progress?.reduce((sum, p) => sum + p.durationActual, 0) ?? 0) / 60);

  const categories = [
    { id: null, label: "Tất cả", icon: Zap },
    { id: "meditation", label: "Thiền", icon: Brain },
    { id: "breathwork", label: "Thở", icon: Wind },
    { id: "sleep", label: "Ngủ", icon: Moon },
    { id: "focus", label: "Tập trung", icon: Target },
    { id: "stress", label: "Stress", icon: Flame },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-background/80 to-background" />
        <div className="relative px-5 pt-14 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1"
          >
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              <span className="text-xs font-medium text-purple-400 uppercase tracking-wider">
                Thiền & Thở
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground">
              Làm Chủ Tâm Trí
            </h1>
            <p className="text-sm text-muted-foreground">
              Thiền định và kỹ thuật thở giúp bạn bình tĩnh, tập trung và mạnh mẽ hơn
            </p>
          </motion.div>

          {/* Stats row */}
          {isAuthenticated && totalSessions > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex gap-3 mt-4"
            >
              <div className="flex-1 bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/50">
                <div className="flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-xs text-muted-foreground">Sessions</span>
                </div>
                <p className="text-lg font-bold text-foreground mt-0.5">{totalSessions}</p>
              </div>
              <div className="flex-1 bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/50">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs text-muted-foreground">Phút thiền</span>
                </div>
                <p className="text-lg font-bold text-foreground mt-0.5">{totalMinutes}</p>
              </div>
              <div className="flex-1 bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/50">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs text-muted-foreground">Chương trình</span>
                </div>
                <p className="text-lg font-bold text-foreground mt-0.5">
                  {new Set(progress?.map(p => p.programId)).size}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Category filter */}
      <div className="px-5 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id ?? "all"}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-purple-500/30 text-purple-300 border border-purple-500/50"
                    : "bg-card/60 text-muted-foreground border border-border/30 hover:border-border"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Programs list */}
      <div className="px-5 space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-28 bg-card/40 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          filteredPrograms?.map((program, idx) => {
            const config = CATEGORY_CONFIG[program.category] ?? CATEGORY_CONFIG.meditation;
            const diff = DIFFICULTY_LABELS[program.difficulty] ?? DIFFICULTY_LABELS.beginner;
            const Icon = config.icon;
            const programProgress = progress?.filter(p => p.programId === program.id) ?? [];
            const completedDays = new Set(programProgress.map(p => p.sessionId)).size;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate(`/meditation/${program.id}`)}
                className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/40 p-4 cursor-pointer hover:border-purple-500/40 transition-all active:scale-[0.98]"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground text-sm truncate pr-2">
                        {program.nameVi}
                      </h3>
                      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {program.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`text-[10px] font-medium ${diff.color}`}>
                        {diff.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {program.durationDays} ngày
                      </span>
                      {completedDays > 0 && (
                        <span className="text-[10px] text-purple-400 flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          {completedDays}/{program.durationDays}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}
