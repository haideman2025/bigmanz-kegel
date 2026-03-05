/**
 * Lesson Viewer — Displays lesson content with markdown rendering and completion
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

const EXERCISE_ICONS: Record<string, { icon: React.ElementType; label: string; color: string; bg: string }> = {
  read: { icon: BookOpen, label: "Đọc hiểu", color: "text-blue-400", bg: "bg-blue-400/10" },
  practice: { icon: Play, label: "Thực hành", color: "text-green-400", bg: "bg-green-400/10" },
  reflect: { icon: Sparkles, label: "Suy ngẫm", color: "text-purple-400", bg: "bg-purple-400/10" },
  challenge: { icon: Target, label: "Thử thách", color: "text-orange-400", bg: "bg-orange-400/10" },
};

/** Simple markdown-to-JSX renderer for lesson content */
function renderMarkdown(md: string) {
  const lines = md.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Headers
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="text-base font-display font-bold text-foreground mt-5 mb-2">
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-sm font-display font-semibold text-foreground mt-4 mb-1.5">
          {renderInline(line.slice(4))}
        </h3>
      );
    }
    // Blockquote
    else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={i} className="border-l-2 border-cyan-glow/50 pl-3 py-1 my-3 text-xs text-muted-foreground italic bg-cyan-glow/5 rounded-r-lg pr-3">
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
        <div key={i} className="flex gap-2 text-xs text-foreground/90 leading-relaxed my-1 pl-1">
          <span className="text-cyan-glow mt-0.5 shrink-0">•</span>
          <span>{renderInline(line.slice(2))}</span>
        </div>
      );
    }
    // Numbered list
    else if (line.match(/^\d+\. /)) {
      const num = line.match(/^(\d+)\./)?.[1] || "1";
      elements.push(
        <div key={i} className="flex gap-2 text-xs text-foreground/90 leading-relaxed my-1 pl-1">
          <span className="text-cyan-glow font-bold shrink-0 w-4 text-right">{num}.</span>
          <span>{renderInline(line.replace(/^\d+\.\s*/, ""))}</span>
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
      elements.push(<div key={i} className="h-2" />);
    }
    // Regular paragraph
    else {
      elements.push(
        <p key={i} className="text-xs text-foreground/85 leading-relaxed my-1.5">
          {renderInline(line)}
        </p>
      );
    }

    i++;
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  // Bold
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    // Italic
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
    <div key={baseKey} className="my-3 overflow-x-auto">
      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="text-left py-1.5 px-2 text-muted-foreground font-medium border-b border-border/50">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className="py-1.5 px-2 text-foreground/80 border-b border-border/30">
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

  const completeMutation = trpc.academy.completeLesson.useMutation({
    onSuccess: (result) => {
      if (!result.alreadyCompleted) {
        toast.success(`+${lesson?.xpReward || 50} XP`, {
          description: "Bài học hoàn thành!",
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
    <div className="min-h-screen bg-background pb-8">
      {/* Top bar */}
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

      {/* Lesson header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] text-muted-foreground">
            Ngày {lesson.dayNumber}
          </span>
          {isCompleted && (
            <span className="text-[10px] text-[oklch(0.72_0.18_150)] flex items-center gap-0.5">
              <CheckCircle2 className="w-3 h-3" />
              Đã hoàn thành
            </span>
          )}
        </div>
        <h1 className="text-lg font-display font-bold text-foreground">
          {lesson.titleVi}
        </h1>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 py-2"
      >
        {renderMarkdown(lesson.contentVi)}
      </motion.div>

      {/* Practice Instructions */}
      {lesson.practiceInstructions && (
        <div className="px-4 mt-4">
          <div className={`rounded-xl p-4 border ${exerciseInfo.bg} border-${exerciseInfo.color.replace("text-", "")}/20`}
            style={{ borderColor: `color-mix(in oklch, currentColor 20%, transparent)` }}
          >
            <div className={`flex items-center gap-2 mb-2 ${exerciseInfo.color}`}>
              <ExIcon className="w-4 h-4" />
              <span className="text-sm font-display font-semibold">Bài tập thực hành</span>
            </div>
            <p className="text-xs text-foreground/80 leading-relaxed">
              {lesson.practiceInstructions}
            </p>
          </div>
        </div>
      )}

      {/* Complete button */}
      <div className="px-4 mt-6">
        {!isCompleted ? (
          <Button
            onClick={handleComplete}
            disabled={completeMutation.isPending}
            className="w-full bg-gradient-to-r from-cyan-glow to-[oklch(0.65_0.15_195)] text-background font-display font-bold py-5 rounded-xl"
          >
            {completeMutation.isPending ? (
              <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Hoàn thành bài học (+{lesson.xpReward} XP)
              </>
            )}
          </Button>
        ) : (
          <div className="text-center py-3 rounded-xl bg-[oklch(0.72_0.18_150/0.1)] border border-[oklch(0.72_0.18_150/0.2)]">
            <CheckCircle2 className="w-5 h-5 text-[oklch(0.72_0.18_150)] mx-auto mb-1" />
            <p className="text-xs text-[oklch(0.72_0.18_150)]">Đã hoàn thành</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="px-4 mt-4 flex gap-2">
        {prevLesson && (
          <button
            onClick={() => navigate(`/academy/lesson/${prevLesson.id}`)}
            className="flex-1 flex items-center gap-2 p-3 rounded-xl bg-card/40 border border-border/50 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-3 h-3 shrink-0" />
            <span className="truncate">{prevLesson.titleVi}</span>
          </button>
        )}
        {nextLesson && (
          <button
            onClick={() => navigate(`/academy/lesson/${nextLesson.id}`)}
            className="flex-1 flex items-center justify-end gap-2 p-3 rounded-xl bg-card/40 border border-border/50 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="truncate">{nextLesson.titleVi}</span>
            <ChevronRight className="w-3 h-3 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
