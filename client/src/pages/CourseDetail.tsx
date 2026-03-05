/**
 * Course Detail — Shows course info with hero image and lesson list
 */
import { useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, Dumbbell, Brain, BookOpen, Flame, Crown,
  CheckCircle2, Circle, Lock, Clock, Zap, Play,
  ChevronRight, Target, Sparkles,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

const PILLAR_ICONS: Record<string, React.ElementType> = {
  Dumbbell, Brain, BookOpen, Flame, Crown,
};

const EXERCISE_ICONS: Record<string, { icon: React.ElementType; label: string; color: string }> = {
  read: { icon: BookOpen, label: "Đọc", color: "text-blue-400" },
  practice: { icon: Play, label: "Thực hành", color: "text-green-400" },
  reflect: { icon: Sparkles, label: "Suy ngẫm", color: "text-purple-400" },
  challenge: { icon: Target, label: "Thử thách", color: "text-orange-400" },
};

export default function CourseDetail() {
  const params = useParams<{ courseId: string }>();
  const courseId = params.courseId || "";
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = trpc.academy.course.useQuery({ courseId });
  const { data: pillars = [] } = trpc.academy.pillars.useQuery();
  const { data: userProgress = [] } = trpc.academy.userProgress.useQuery(
    { courseId },
    { enabled: isAuthenticated }
  );

  const completedLessonIds = useMemo(
    () => new Set(userProgress.map(p => p.lessonId)),
    [userProgress]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-glow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data?.course) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <p className="text-muted-foreground mb-4">Không tìm thấy khóa học</p>
        <button onClick={() => navigate("/learn")} className="text-cyan-glow text-sm">
          ← Quay lại
        </button>
      </div>
    );
  }

  const { course, lessons } = data;
  const pillar = pillars.find(p => p.id === course.pillarId);
  const Icon = PILLAR_ICONS[pillar?.icon || "BookOpen"] || BookOpen;
  const completedCount = lessons.filter(l => completedLessonIds.has(l.id)).length;
  const progress = Math.min((completedCount / course.totalLessons) * 100, 100);
  const isComplete = completedCount >= course.totalLessons;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Hero Image Header */}
      {course.imageUrl ? (
        <div className="relative w-full aspect-[16/9] overflow-hidden">
          <img
            src={course.imageUrl}
            alt={course.nameVi}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          {/* Back button */}
          <button
            onClick={() => navigate("/learn")}
            className="absolute top-4 left-4 flex items-center gap-1 text-white/90 hover:text-white transition-colors bg-black/30 backdrop-blur-sm rounded-full px-3 py-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-medium">Quay lại</span>
          </button>

          {/* Course title on image */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1 mb-2"
              style={{
                backgroundColor: `color-mix(in oklch, ${pillar?.color || "oklch(0.72 0.15 195)"} 30%, rgba(0,0,0,0.5))`,
                color: "white",
              }}
            >
              <Icon className="w-3 h-3" />
              {pillar?.nameVi} — {pillar?.nameEn}
            </span>
            <h1 className="text-xl font-display font-bold text-white drop-shadow-lg">
              {course.nameVi}
            </h1>
          </div>
        </div>
      ) : (
        /* Fallback header without image */
        <div className="relative px-4 pt-4 pb-6">
          <button
            onClick={() => navigate("/learn")}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs">Quay lại</span>
          </button>

          <div className="flex items-start gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: `color-mix(in oklch, ${pillar?.color || "oklch(0.72 0.15 195)"} 15%, transparent)`,
              }}
            >
              <Icon className="w-6 h-6" style={{ color: pillar?.color }} />
            </div>
            <div>
              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded-full inline-block mb-1"
                style={{
                  backgroundColor: `color-mix(in oklch, ${pillar?.color || "oklch(0.72 0.15 195)"} 15%, transparent)`,
                  color: pillar?.color,
                }}
              >
                {pillar?.nameVi} — {pillar?.nameEn}
              </span>
              <h1 className="text-lg font-display font-bold text-foreground">
                {course.nameVi}
              </h1>
            </div>
          </div>
        </div>
      )}

      {/* Course Info Section */}
      <div className="px-4 mt-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          {course.description}
        </p>

        {course.expertSource && (
          <p className="text-[10px] text-muted-foreground/60 mt-2 italic">
            Nguồn: {course.expertSource}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.durationDays} ngày
          </span>
          <span className="flex items-center gap-1">
            <Target className="w-3.5 h-3.5" />
            {course.totalLessons} bài học
          </span>
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            {course.xpReward} XP
          </span>
        </div>

        {/* Progress */}
        {isAuthenticated && completedCount > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Tiến trình</span>
              <span className="font-medium" style={{ color: isComplete ? "oklch(0.72 0.18 150)" : pillar?.color }}>
                {completedCount}/{course.totalLessons} {isComplete && "✓"}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: isComplete ? "oklch(0.72 0.18 150)" : pillar?.color }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Lesson List */}
      <div className="px-4 mt-6 space-y-2">
        <h2 className="text-sm font-display font-semibold text-foreground mb-3">
          Nội dung khóa học
        </h2>

        {lessons.map((lesson, i) => {
          const isCompleted = completedLessonIds.has(lesson.id);
          const exerciseInfo = EXERCISE_ICONS[lesson.exerciseType || "read"];
          const ExIcon = exerciseInfo.icon;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => navigate(`/academy/lesson/${lesson.id}`)}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer active:scale-[0.98] ${
                isCompleted
                  ? "bg-[oklch(0.72_0.18_150/0.05)] border-[oklch(0.72_0.18_150/0.2)]"
                  : "bg-card/40 border-border/50 hover:border-border"
              }`}
            >
              {/* Day number / status */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                isCompleted
                  ? "bg-[oklch(0.72_0.18_150/0.15)]"
                  : "bg-muted"
              }`}>
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-[oklch(0.72_0.18_150)]" />
                ) : (
                  <span className="text-xs font-bold text-muted-foreground">
                    {lesson.dayNumber}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-medium truncate ${
                  isCompleted ? "text-foreground/70" : "text-foreground"
                }`}>
                  {lesson.titleVi}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[10px] flex items-center gap-0.5 ${exerciseInfo.color}`}>
                    <ExIcon className="w-2.5 h-2.5" />
                    {exerciseInfo.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {lesson.readTimeMinutes} phút
                  </span>
                  <span className="text-[10px] text-yellow-400/70 flex items-center gap-0.5">
                    <Zap className="w-2.5 h-2.5" />
                    {lesson.xpReward}
                  </span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
