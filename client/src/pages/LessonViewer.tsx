/**
 * Lesson Viewer — Landing-page style visual storytelling with hero images
 */
import { useState, useEffect, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, CheckCircle2, BookOpen, Play, Sparkles,
  Target, Zap, Clock, ChevronLeft, ChevronRight,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const EXERCISE_ICONS: Record<string, { icon: React.ElementType; label: string; color: string; bg: string; gradient: string }> = {
  read: { icon: BookOpen, label: "Đọc hiểu", color: "text-blue-400", bg: "bg-blue-400/10", gradient: "from-blue-500/20 to-transparent" },
  practice: { icon: Play, label: "Thực hành", color: "text-green-400", bg: "bg-green-400/10", gradient: "from-green-500/20 to-transparent" },
  reflect: { icon: Sparkles, label: "Suy ngẫm", color: "text-purple-400", bg: "bg-purple-400/10", gradient: "from-purple-500/20 to-transparent" },
  challenge: { icon: Target, label: "Thử thách", color: "text-orange-400", bg: "bg-orange-400/10", gradient: "from-orange-500/20 to-transparent" },
};

/** Simple markdown-to-JSX renderer for lesson content */
function renderMarkdown(md: string) {
  const lines = md.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Markdown images: ![alt](url)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      elements.push(
        <div key={i} className="my-5 -mx-4 sm:-mx-6">
          <div className="relative overflow-hidden rounded-xl mx-4 sm:mx-6">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="w-full h-auto rounded-xl shadow-lg shadow-black/20 border border-white/5"
            />
            <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
          </div>
        </div>
      );
    }
    // Headers
    else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="text-base font-display font-bold text-foreground mt-6 mb-3 flex items-center gap-2">
          <span className="w-1 h-5 bg-cyan-glow rounded-full" />
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-sm font-display font-semibold text-foreground mt-5 mb-2">
          {renderInline(line.slice(4))}
        </h3>
      );
    }
    // Blockquote
    else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={i} className="border-l-2 border-cyan-glow/50 pl-4 py-2 my-4 text-xs text-muted-foreground italic bg-cyan-glow/5 rounded-r-xl pr-4">
          {renderInline(line.slice(2))}
        </blockquote>
      );
    }
    // Table
    else if (line.includes("|") && lines[i + 1]?.includes("---")) {
      const tableLines: string[] = [line];
      let j = i + 1;
      while (j < lines.length && lines[j].includes("|")) {
        tableLines.push(lines[j]);
        j++;
      }
      elements.push(renderTable(tableLines, i));
      i = j;
      continue;
    }
    // List items
    else if (line.match(/^[-*] /)) {
      elements.push(
        <div key={i} className="flex gap-2.5 text-xs text-foreground/90 leading-relaxed my-1.5 pl-1">
          <span className="text-cyan-glow mt-0.5 shrink-0">•</span>
          <span>{renderInline(line.slice(2))}</span>
        </div>
      );
    }
    // Numbered list
    else if (line.match(/^\d+\. /)) {
      const num = line.match(/^(\d+)\./)?.[1] || "1";
      elements.push(
        <div key={i} className="flex gap-2.5 text-xs text-foreground/90 leading-relaxed my-1.5 pl-1">
          <span className="text-cyan-glow font-bold shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-cyan-glow/10 text-[10px]">{num}</span>
          <span className="pt-0.5">{renderInline(line.replace(/^\d+\.\s*/, ""))}</span>
        </div>
      );
    }
    // Checkbox items
    else if (line.startsWith("✅") || line.startsWith("❌")) {
      elements.push(
        <div key={i} className="text-xs text-foreground/90 leading-relaxed my-1">
          {renderInline(line)}
        </div>
      );
    }
    // Empty line
    else if (line.trim() === "") {
      elements.push(<div key={i} className="h-3" />);
    }
    // Regular paragraph
    else {
      elements.push(
        <p key={i} className="text-[13px] text-foreground/85 leading-[1.8] my-2">
          {renderInline(line)}
        </p>
      );
    }

    i++;
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    const italicParts = part.split(/(\*[^*]+\*)/g);
    return italicParts.map((ip, j) => {
      if (ip.startsWith("*") && ip.endsWith("*") && !ip.startsWith("**")) {
        return <em key={`${i}-${j}`} className="italic text-muted-foreground">{ip.slice(1, -1)}</em>;
      }
      return <span key={`${i}-${j}`}>{ip}</span>;
    });
  });
}

function renderTable(lines: string[], baseKey: number) {
  const headers = lines[0].split("|").filter(c => c.trim()).map(c => c.trim());
  const rows = lines.slice(2).map(l => l.split("|").filter(c => c.trim()).map(c => c.trim()));

  return (
    <div key={baseKey} className="my-4 overflow-x-auto rounded-xl border border-border/30">
      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr className="bg-card/50">
            {headers.map((h, i) => (
              <th key={i} className="text-left py-2 px-3 text-muted-foreground font-medium border-b border-border/50">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="hover:bg-card/30 transition-colors">
              {row.map((cell, ci) => (
                <td key={ci} className="py-2 px-3 text-foreground/80 border-b border-border/20">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LessonViewer() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params.lessonId || "";
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [imageLoaded, setImageLoaded] = useState(false);

  const { data: lesson, isLoading } = trpc.academy.lesson.useQuery({ lessonId });
  const { data: userProgress = [] } = trpc.academy.userProgress.useQuery(
    { courseId: lesson?.courseId || "" },
    { enabled: isAuthenticated && !!lesson?.courseId }
  );

  // Get all lessons in the same course for navigation
  const { data: courseData } = trpc.academy.course.useQuery(
    { courseId: lesson?.courseId || "" },
    { enabled: !!lesson?.courseId }
  );

  const logActivity = trpc.gamification.logActivity.useMutation();
  const completeMutation = trpc.academy.completeLesson.useMutation({
    onSuccess: (result) => {
      if (!result.alreadyCompleted) {
        toast.success(`+${lesson?.xpReward || 50} XP`, {
          description: "Bài học hoàn thành!",
        });
        logActivity.mutate({
          activityType: 'lesson_complete',
          pillar: 'knowledge',
          xpEarned: lesson?.xpReward || 50,
          sourceId: String(lessonId),
        });
      }
      utils.academy.userProgress.invalidate();
      utils.academy.stats.invalidate();
    },
  });

  const utils = trpc.useUtils();

  const isCompleted = useMemo(
    () => userProgress.some(p => p.lessonId === lessonId),
    [userProgress, lessonId]
  );

  // Find prev/next lessons
  const { prevLesson, nextLesson } = useMemo(() => {
    if (!courseData?.lessons) return { prevLesson: null, nextLesson: null };
    const idx = courseData.lessons.findIndex(l => l.id === lessonId);
    return {
      prevLesson: idx > 0 ? courseData.lessons[idx - 1] : null,
      nextLesson: idx < courseData.lessons.length - 1 ? courseData.lessons[idx + 1] : null,
    };
  }, [courseData, lessonId]);

  // Reset image loaded state when lesson changes
  useEffect(() => {
    setImageLoaded(false);
  }, [lessonId]);

  // Set document title
  useEffect(() => {
    if (lesson) {
      document.title = `${lesson.titleVi} | DEPTH ACADEMY`;
    }
    return () => { document.title = "BIG MANZ - Tập Kegel & Sức Khỏe Nam Giới"; };
  }, [lesson]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-glow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <p className="text-muted-foreground mb-4">Không tìm thấy bài học</p>
        <button onClick={() => navigate("/learn")} className="text-cyan-glow text-sm">
          ← Quay lại
        </button>
      </div>
    );
  }

  const exerciseInfo = EXERCISE_ICONS[lesson.exerciseType || "read"];
  const ExIcon = exerciseInfo.icon;
  const hasImage = !!(lesson as any).imageUrl;

  const handleComplete = () => {
    if (!isAuthenticated) {
      toast.error("Đăng nhập để lưu tiến trình");
      return;
    }
    completeMutation.mutate({
      lessonId: lesson.id,
      courseId: lesson.courseId,
      xpEarned: lesson.xpReward,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ===== HERO SECTION — Landing Page Style ===== */}
      {hasImage ? (
        <div className="relative w-full" style={{ minHeight: "280px" }}>
          {/* Hero Image */}
          <div className="absolute inset-0 overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-b from-card/80 to-background animate-pulse" />
            )}
            <img
              src={(lesson as any).imageUrl}
              alt={lesson.titleVi}
              className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImageLoaded(true)}
            />
            {/* Gradient overlays for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
          </div>

          {/* Back button floating */}
          <div className="absolute top-0 left-0 right-0 z-20 px-4 py-3 flex items-center justify-between">
            <button
              onClick={() => navigate(`/academy/course/${lesson.courseId}`)}
              className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors bg-black/30 backdrop-blur-md rounded-full px-3 py-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-medium">Khóa học</span>
            </button>
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md rounded-full px-3 py-1.5">
              <span className={`text-[10px] flex items-center gap-1 ${exerciseInfo.color}`}>
                <ExIcon className="w-3 h-3" />
                {exerciseInfo.label}
              </span>
              <span className="text-[10px] text-white/60">|</span>
              <span className="text-[10px] text-white/70 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {lesson.readTimeMinutes} phút
              </span>
            </div>
          </div>

          {/* Title overlay at bottom of hero */}
          <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] text-cyan-glow font-medium tracking-wider uppercase">
                  Ngày {lesson.dayNumber}
                </span>
                {isCompleted && (
                  <span className="text-[10px] text-[oklch(0.72_0.18_150)] flex items-center gap-0.5 bg-[oklch(0.72_0.18_150/0.15)] px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Đã hoàn thành
                  </span>
                )}
              </div>
              <h1 className="text-xl font-display font-bold text-white leading-tight drop-shadow-lg">
                {lesson.titleVi}
              </h1>
            </motion.div>
          </div>
        </div>
      ) : (
        /* Fallback: No image — clean header */
        <>
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border/30 px-4 py-3">
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigate(`/academy/course/${lesson.courseId}`)}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-xs">Khóa học</span>
              </button>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] flex items-center gap-1 ${exerciseInfo.color}`}>
                  <ExIcon className="w-3 h-3" />
                  {exerciseInfo.label}
                </span>
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {lesson.readTimeMinutes} phút
                </span>
              </div>
            </div>
          </div>
          <div className="px-4 pt-4 pb-2">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] text-muted-foreground">Ngày {lesson.dayNumber}</span>
              {isCompleted && (
                <span className="text-[10px] text-[oklch(0.72_0.18_150)] flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" />
                  Đã hoàn thành
                </span>
              )}
            </div>
            <h1 className="text-lg font-display font-bold text-foreground">{lesson.titleVi}</h1>
          </div>
        </>
      )}

      {/* ===== CONTENT SECTION ===== */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: hasImage ? 0.3 : 0 }}
        className="px-5 py-4"
      >
        {/* XP reward badge */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/30">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold">{lesson.xpReward} XP</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">{lesson.readTimeMinutes} phút đọc</span>
          </div>
          <div className={`flex items-center gap-1.5 ${exerciseInfo.color}`}>
            <ExIcon className="w-3.5 h-3.5" />
            <span className="text-xs">{exerciseInfo.label}</span>
          </div>
        </div>

        {/* Markdown content */}
        {renderMarkdown(lesson.contentVi)}
      </motion.div>

      {/* ===== PRACTICE INSTRUCTIONS ===== */}
      {lesson.practiceInstructions && (
        <div className="px-5 mt-2">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={`rounded-2xl p-5 border ${exerciseInfo.bg} border-border/30`}
          >
            <div className={`flex items-center gap-2 mb-3 ${exerciseInfo.color}`}>
              <ExIcon className="w-5 h-5" />
              <span className="text-sm font-display font-bold">Bài tập thực hành</span>
            </div>
            <p className="text-[13px] text-foreground/80 leading-[1.8]">
              {lesson.practiceInstructions}
            </p>
          </motion.div>
        </div>
      )}

      {/* ===== COMPLETE BUTTON ===== */}
      <div className="px-5 mt-8">
        {!isCompleted ? (
          <Button
            onClick={handleComplete}
            disabled={completeMutation.isPending}
            className="w-full bg-gradient-to-r from-cyan-glow to-[oklch(0.65_0.15_195)] text-background font-display font-bold py-6 rounded-2xl text-sm shadow-lg shadow-cyan-glow/20"
          >
            {completeMutation.isPending ? (
              <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Hoàn thành bài học (+{lesson.xpReward} XP)
              </>
            )}
          </Button>
        ) : (
          <div className="text-center py-4 rounded-2xl bg-[oklch(0.72_0.18_150/0.1)] border border-[oklch(0.72_0.18_150/0.2)]">
            <CheckCircle2 className="w-6 h-6 text-[oklch(0.72_0.18_150)] mx-auto mb-1.5" />
            <p className="text-sm text-[oklch(0.72_0.18_150)] font-medium">Đã hoàn thành</p>
          </div>
        )}
      </div>

      {/* ===== NAVIGATION ===== */}
      <div className="px-5 mt-6 pb-10 flex gap-3">
        {prevLesson && (
          <button
            onClick={() => navigate(`/academy/lesson/${prevLesson.id}`)}
            className="flex-1 flex items-center gap-2 p-4 rounded-2xl bg-card/40 border border-border/50 text-xs text-muted-foreground hover:text-foreground hover:border-cyan-glow/30 transition-all"
          >
            <ChevronLeft className="w-4 h-4 shrink-0 text-cyan-glow" />
            <div className="text-left">
              <div className="text-[10px] text-muted-foreground mb-0.5">Bài trước</div>
              <span className="truncate block text-foreground/80">{prevLesson.titleVi}</span>
            </div>
          </button>
        )}
        {nextLesson && (
          <button
            onClick={() => navigate(`/academy/lesson/${nextLesson.id}`)}
            className="flex-1 flex items-center justify-end gap-2 p-4 rounded-2xl bg-card/40 border border-border/50 text-xs text-muted-foreground hover:text-foreground hover:border-cyan-glow/30 transition-all"
          >
            <div className="text-right">
              <div className="text-[10px] text-muted-foreground mb-0.5">Bài tiếp</div>
              <span className="truncate block text-foreground/80">{nextLesson.titleVi}</span>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0 text-cyan-glow" />
          </button>
        )}
      </div>
    </div>
  );
}
