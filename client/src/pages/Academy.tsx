/**
 * DEPTH ACADEMY — Main learning hub
 * Shows 5 pillars, user stats, and course library with cover images
 */
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dumbbell, Brain, BookOpen, Flame, Crown,
  ChevronRight, Zap, Trophy, Target, Lock,
  Sparkles, GraduationCap, Clock,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";

const PILLAR_ICONS: Record<string, React.ElementType> = {
  Dumbbell, Brain, BookOpen, Flame, Crown,
};

const DIFFICULTY_LABELS: Record<string, { label: string; color: string }> = {
  beginner: { label: "Cơ bản", color: "text-green-400" },
  intermediate: { label: "Trung cấp", color: "text-yellow-400" },
  advanced: { label: "Nâng cao", color: "text-red-400" },
};

export default function Academy() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const { data: pillars = [] } = trpc.academy.pillars.useQuery();
  const { data: allCourses = [] } = trpc.academy.courses.useQuery();
  const { data: stats } = trpc.academy.stats.useQuery(undefined, { enabled: isAuthenticated });
  const { data: userProgress = [] } = trpc.academy.userProgress.useQuery(undefined, { enabled: isAuthenticated });

  const completedLessonIds = useMemo(() => new Set(userProgress.map(p => p.lessonId)), [userProgress]);

  const filteredCourses = useMemo(() => {
    if (!activePillar) return allCourses;
    return allCourses.filter(c => c.pillarId === activePillar);
  }, [allCourses, activePillar]);

  // Group progress by course
  const courseProgressMap = useMemo(() => {
    const map: Record<string, number> = {};
    userProgress.forEach(p => {
      map[p.courseId] = (map[p.courseId] || 0) + 1;
    });
    return map;
  }, [userProgress]);

  const xpForNextLevel = stats ? (stats.currentLevel) * 200 : 200;
  const currentLevelXp = stats ? stats.totalXp - ((stats.currentLevel - 1) * 200) : 0;
  const xpProgress = Math.min((currentLevelXp / 200) * 100, 100);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="relative px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan-glow" />
              DEPTH ACADEMY
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Nâng cấp kỹ năng toàn diện cho đàn ông
            </p>
          </div>
        </div>

        {/* Stats Bar */}
        {isAuthenticated && stats && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card/60 backdrop-blur-sm rounded-xl p-3 border border-border/50"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-glow/20 to-cyan-glow/5 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-cyan-glow" />
                </div>
                <div>
                  <span className="text-sm font-bold text-foreground">Level {stats.currentLevel}</span>
                  <span className="text-xs text-muted-foreground ml-2">{stats.totalXp} XP</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-400" />
                  {stats.currentStreak}d
                </span>
                <span className="flex items-center gap-1">
                  <Trophy className="w-3 h-3 text-yellow-400" />
                  {stats.lessonsCompleted}
                </span>
              </div>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-glow to-[oklch(0.75_0.15_280)] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 text-right">
              {currentLevelXp}/{200} XP → Level {stats.currentLevel + 1}
            </p>
          </motion.div>
        )}
      </div>

      {/* Pillar Selector */}
      <div className="px-4 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActivePillar(null)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              !activePillar
                ? "bg-cyan-glow/20 text-cyan-glow border border-cyan-glow/30"
                : "bg-card/60 text-muted-foreground border border-border/50 hover:text-foreground"
            }`}
          >
            Tất cả
          </button>
          {pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || BookOpen;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(activePillar === pillar.id ? null : pillar.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activePillar === pillar.id
                    ? "text-foreground border"
                    : "bg-card/60 text-muted-foreground border border-border/50 hover:text-foreground"
                }`}
                style={activePillar === pillar.id ? {
                  backgroundColor: `color-mix(in oklch, ${pillar.color} 20%, transparent)`,
                  borderColor: `color-mix(in oklch, ${pillar.color} 40%, transparent)`,
                  color: pillar.color,
                } : {}}
              >
                <Icon className="w-3 h-3" />
                {pillar.nameVi}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Pillar Description */}
      <AnimatePresence mode="wait">
        {activePillar && (
          <motion.div
            key={activePillar}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 mb-4"
          >
            {pillars.filter(p => p.id === activePillar).map(pillar => {
              const Icon = PILLAR_ICONS[pillar.icon] || BookOpen;
              return (
                <div
                  key={pillar.id}
                  className="rounded-xl p-4 border"
                  style={{
                    backgroundColor: `color-mix(in oklch, ${pillar.color} 8%, var(--card))`,
                    borderColor: `color-mix(in oklch, ${pillar.color} 20%, transparent)`,
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                    <span className="font-display font-bold text-sm" style={{ color: pillar.color }}>
                      {pillar.nameVi} — {pillar.nameEn}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Course Grid */}
      <div className="px-4 space-y-3">
        <h2 className="text-sm font-display font-semibold text-foreground flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-glow" />
          {activePillar
            ? `Khóa học ${pillars.find(p => p.id === activePillar)?.nameVi || ""}`
            : "Tất cả khóa học"}
          <span className="text-xs text-muted-foreground font-normal">({filteredCourses.length})</span>
        </h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar || "all"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {filteredCourses.map((course, i) => {
              const pillar = pillars.find(p => p.id === course.pillarId);
              const Icon = PILLAR_ICONS[pillar?.icon || "BookOpen"] || BookOpen;
              const diff = DIFFICULTY_LABELS[course.difficulty] || DIFFICULTY_LABELS.beginner;
              const completed = courseProgressMap[course.id] || 0;
              const progress = Math.min((completed / course.totalLessons) * 100, 100);
              const isComplete = completed >= course.totalLessons;

              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/academy/course/${course.id}`)}
                  className="group rounded-xl overflow-hidden border border-border/50 active:scale-[0.98] transition-transform cursor-pointer bg-card/60 backdrop-blur-sm"
                >
                  {/* Course Cover Image */}
                  {course.imageUrl ? (
                    <div className="relative w-full aspect-[16/8] overflow-hidden">
                      <img
                        src={course.imageUrl}
                        alt={course.nameVi}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Gradient overlay for readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      
                      {/* Pillar badge on image */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-1"
                          style={{
                            backgroundColor: `color-mix(in oklch, ${pillar?.color || "oklch(0.72 0.15 195)"} 30%, rgba(0,0,0,0.5))`,
                            color: "white",
                          }}
                        >
                          <Icon className="w-2.5 h-2.5" />
                          {pillar?.nameVi}
                        </span>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full backdrop-blur-sm bg-black/40 ${diff.color}`}>
                          {diff.label}
                        </span>
                      </div>

                      {/* Completion badge */}
                      {isComplete && (
                        <div className="absolute top-2.5 right-2.5 bg-[oklch(0.72_0.18_150/0.9)] text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm">
                          Hoàn thành ✓
                        </div>
                      )}

                      {/* Title overlay on image */}
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="text-sm font-display font-bold text-white drop-shadow-lg">
                          {course.nameVi}
                        </h3>
                      </div>
                    </div>
                  ) : (
                    /* Fallback: icon-based header if no image */
                    <div
                      className="relative w-full h-20 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, color-mix(in oklch, ${pillar?.color || "oklch(0.72 0.15 195)"} 20%, var(--card)), var(--card))`,
                      }}
                    >
                      <Icon className="w-10 h-10 opacity-20" style={{ color: pillar?.color }} />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="text-sm font-display font-bold text-foreground">
                          {course.nameVi}
                        </h3>
                      </div>
                    </div>
                  )}

                  {/* Course Info */}
                  <div className="p-3">
                    <p className="text-[11px] text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {course.durationDays} ngày
                        </span>
                        <span className="flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          {course.totalLessons} bài
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3 text-yellow-400" />
                          {course.xpReward} XP
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>

                    {/* Progress bar */}
                    {completed > 0 && (
                      <div className="mt-2">
                        <div className="h-1 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${progress}%`,
                              backgroundColor: isComplete ? "oklch(0.72 0.18 150)" : pillar?.color || "oklch(0.72 0.15 195)",
                            }}
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {isComplete ? "Hoàn thành" : `${completed}/${course.totalLessons} bài`}
                          {isComplete && " ✓"}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
}
