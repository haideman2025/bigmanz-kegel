/**
 * BIG MANZ — Stretch Session (Exercise Player)
 * Sequential exercise flow with timer, instructions, and progress
 */
import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Pause, Play, SkipForward,
  CheckCircle2, Clock, Flame, X, RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

// Body area emoji map
const BODY_AREA_EMOJI: Record<string, string> = {
  neck: "🦴", shoulders: "💆", chest: "💪", upper_back: "🔙",
  lower_back: "⬇️", hips: "🦵", legs: "🦶", full_body: "🏃",
};

export default function StretchSession() {
  const [, navigate] = useLocation();
  const params = useParams<{ programId: string; day: string }>();
  const programId = params.programId || "flexibility";
  const dayNumber = parseInt(params.day || "1");

  const { isAuthenticated } = useAuth();

  // Fetch day exercises
  const { data: dayData, isLoading } = trpc.stretch.dayExercises.useQuery(
    { programId, dayNumber },
    { enabled: !!programId && !!dayNumber }
  );

  const completeDay = trpc.stretch.completeDay.useMutation();

  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [exercisesCompleted, setExercisesCompleted] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const exercises = dayData?.exercises || [];
  const day = dayData?.day;
  const currentExercise = exercises[currentExIndex];

  // Initialize timer when exercise changes
  useEffect(() => {
    if (currentExercise) {
      const duration = currentExercise.customDuration || currentExercise.durationSeconds || 30;
      setTimeLeft(duration);
      setIsPlaying(false);
    }
  }, [currentExIndex, currentExercise]);

  // Timer logic
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            // Exercise complete
            handleExerciseComplete();
            return 0;
          }
          return prev - 1;
        });
        setTotalElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, timeLeft]);

  const handleExerciseComplete = useCallback(() => {
    setIsPlaying(false);
    setExercisesCompleted((prev) => prev + 1);

    if (currentExIndex < exercises.length - 1) {
      // Rest period between exercises
      setIsResting(true);
      setTimeLeft(10); // 10s rest
      setTimeout(() => {
        setIsResting(false);
        setCurrentExIndex((prev) => prev + 1);
      }, 10000);
    } else {
      // All exercises done!
      setShowComplete(true);
      handleSessionComplete();
    }
  }, [currentExIndex, exercises.length]);

  const handleSessionComplete = async () => {
    if (isAuthenticated) {
      try {
        await completeDay.mutateAsync({
          programId,
          dayNumber,
          durationSeconds: totalElapsed,
          exercisesCompleted: exercises.length,
        });
        toast.success("Hoàn thành phiên tập!");
      } catch (e) {
        console.error("Failed to save progress:", e);
      }
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipExercise = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setExercisesCompleted((prev) => prev + 1);
    if (currentExIndex < exercises.length - 1) {
      setCurrentExIndex((prev) => prev + 1);
    } else {
      setShowComplete(true);
      handleSessionComplete();
    }
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsPlaying(false);
    const duration = currentExercise?.customDuration || currentExercise?.durationSeconds || 30;
    setTimeLeft(duration);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-20 h-20 rounded-full bg-muted/20 mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Đang tải bài tập...</p>
        </div>
      </div>
    );
  }

  // Rest day
  if (day?.isRestDay) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <span className="text-6xl mb-4">😴</span>
        <h2 className="text-xl font-bold text-foreground mb-2">Ngày nghỉ ngơi</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Cơ thể cần thời gian phục hồi. Hãy nghỉ ngơi và quay lại ngày mai!
        </p>
        <Button onClick={() => navigate("/stretch")} variant="outline" className="border-cyan-500/30 text-cyan-400">
          Quay lại
        </Button>
      </div>
    );
  }

  // Completion screen
  if (showComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-foreground mb-2"
        >
          Tuyệt vời!
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-muted-foreground text-center text-sm mb-6"
        >
          Bạn đã hoàn thành Ngày {dayNumber}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex gap-6 mb-8"
        >
          <div className="text-center">
            <div className="flex items-center gap-1 text-cyan-400">
              <Clock className="w-4 h-4" />
              <span className="text-lg font-bold">{formatTime(totalElapsed)}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Thời gian</p>
          </div>
          <div className="text-center">
            <div className="flex items-center gap-1 text-orange-400">
              <Flame className="w-4 h-4" />
              <span className="text-lg font-bold">{exercisesCompleted}</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Bài tập</p>
          </div>
        </motion.div>

        <Button
          onClick={() => navigate("/stretch")}
          className="w-full max-w-xs py-5 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-xl font-semibold"
        >
          Quay lại Dashboard
        </Button>
      </div>
    );
  }

  // Rest between exercises
  if (isResting) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Nghỉ giữa bài</p>
          <div className="text-6xl font-bold text-cyan-400 mb-4">{timeLeft}</div>
          <p className="text-sm text-muted-foreground">Chuẩn bị cho bài tiếp theo...</p>
          <p className="text-base font-semibold text-foreground mt-4">
            {exercises[currentExIndex + 1]?.nameVi || ""}
          </p>
        </motion.div>
      </div>
    );
  }

  if (!currentExercise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Không tìm thấy bài tập</p>
      </div>
    );
  }

  const totalDuration = currentExercise.customDuration || currentExercise.durationSeconds || 30;
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <button
          onClick={() => {
            if (timerRef.current) clearInterval(timerRef.current);
            navigate("/stretch");
          }}
          className="p-2 rounded-full hover:bg-muted/20"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>
        <div className="text-center">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Ngày {dayNumber}</p>
          <p className="text-xs font-semibold text-foreground">
            {currentExIndex + 1} / {exercises.length}
          </p>
        </div>
        <button onClick={skipExercise} className="p-2 rounded-full hover:bg-muted/20">
          <SkipForward className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Exercise progress bar */}
      <div className="px-4 mb-4">
        <div className="flex gap-1">
          {exercises.map((_: any, i: number) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i < currentExIndex
                  ? "bg-cyan-500"
                  : i === currentExIndex
                  ? "bg-cyan-500/50"
                  : "bg-muted/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Exercise Content */}
      <div className="flex-1 flex flex-col items-center px-6 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExercise.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full text-center"
          >
            {/* Exercise icon/illustration area */}
            <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-6 overflow-hidden">
              {currentExercise.imageUrl ? (
                <img
                  src={currentExercise.imageUrl}
                  alt={currentExercise.nameVi}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-5xl">
                  {BODY_AREA_EMOJI[currentExercise.bodyArea] || "🧘"}
                </span>
              )}
            </div>

            {/* Exercise name */}
            <h2 className="text-xl font-bold text-foreground mb-1">
              {currentExercise.nameVi}
            </h2>
            <p className="text-sm text-muted-foreground mb-1">
              {currentExercise.nameEn}
            </p>

            {/* Body area tag */}
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-6">
              <span>{BODY_AREA_EMOJI[currentExercise.bodyArea]}</span>
              <span>{currentExercise.bodyArea}</span>
            </div>

            {/* Instructions */}
            <div className="text-left bg-muted/5 border border-muted/15 rounded-xl p-4 mb-6">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                Hướng dẫn
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {currentExercise.descriptionVi}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Timer & Controls */}
      <div className="px-6 pb-8">
        {/* Circular timer */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-36 h-36">
            {/* Background circle */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60" cy="60" r="54"
                fill="none"
                stroke="oklch(0.3 0.02 240)"
                strokeWidth="6"
              />
              <circle
                cx="60" cy="60" r="54"
                fill="none"
                stroke="oklch(0.72 0.15 195)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 54}`}
                strokeDashoffset={`${2 * Math.PI * 54 * (1 - progressPercent / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-foreground font-mono">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={resetTimer}
            className="w-12 h-12 rounded-full bg-muted/10 border border-muted/20 flex items-center justify-center hover:bg-muted/20 transition-all"
          >
            <RotateCcw className="w-5 h-5 text-muted-foreground" />
          </button>

          <button
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shadow-[0_0_20px_oklch(0.72_0.15_195/0.4)] hover:shadow-[0_0_30px_oklch(0.72_0.15_195/0.6)] transition-all"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white" />
            ) : (
              <Play className="w-7 h-7 text-white fill-white ml-0.5" />
            )}
          </button>

          <button
            onClick={skipExercise}
            className="w-12 h-12 rounded-full bg-muted/10 border border-muted/20 flex items-center justify-center hover:bg-muted/20 transition-all"
          >
            <SkipForward className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
