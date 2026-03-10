/**
 * BIG MANZ — Meditation Session Player
 * Timer-based guided meditation/breathwork with step-by-step guidance
 */
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Play, Pause, SkipForward, CheckCircle2,
  Brain, Wind, Moon, Target, Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { useAudioPlayer, SCENE_LABELS, type AmbientScene } from "@/hooks/useAudioPlayer";
import { Volume2, VolumeX, Waves, CloudRain, TreePine, Music } from "lucide-react";

const MOOD_EMOJIS = [
  { value: 1, emoji: "😫", label: "Rất tệ" },
  { value: 2, emoji: "😟", label: "Không tốt" },
  { value: 3, emoji: "😐", label: "Bình thường" },
  { value: 4, emoji: "😊", label: "Tốt" },
  { value: 5, emoji: "🧘", label: "Tuyệt vời" },
];

type Phase = "mood-before" | "countdown" | "active" | "mood-after" | "complete";

export default function MeditationSession() {
  const [, navigate] = useLocation();
  const params = useParams<{ sessionId: string }>();
  const sessionId = parseInt(params.sessionId);
  const { isAuthenticated } = useAuth();

  const [phase, setPhase] = useState<Phase>("mood-before");
  const [moodBefore, setMoodBefore] = useState<number | null>(null);
  const [moodAfter, setMoodAfter] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(3);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audio = useAudioPlayer();

  const { data: session, isLoading } = trpc.meditation.session.useQuery(
    { sessionId },
    { enabled: !isNaN(sessionId) }
  );

  const logActivity = trpc.gamification.logActivity.useMutation();
  const completeMutation = trpc.meditation.complete.useMutation({
    onSuccess: () => {
      toast.success("Hoàn thành! 🧘");
      logActivity.mutate({
        activityType: 'meditation_session',
        pillar: 'mind',
        xpEarned: Math.min(40, 15 + Math.floor((session?.durationSeconds || 0) / 60) * 3),
        sourceId: String(sessionId),
        metadata: { sessionId, programId: session?.programId },
      });
    },
  });

  // Initialize timer when session loads
  useEffect(() => {
    if (session) {
      setTimeLeft(session.durationSeconds);
    }
  }, [session]);

  // Countdown phase
  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown <= 0) {
      setPhase("active");
      audio.startAmbient();
      audio.playBowl();
      audio.speakText("Bắt đầu thiền định. Hãy thả lỏng và hít thở sâu");
      return;
    }
    audio.playCountdown(countdown === 1);
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, countdown, audio]);

  // Active timer
  useEffect(() => {
    if (phase !== "active" || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          audio.stopAmbient();
          audio.playBowl();
          audio.speakText("Phiên thiền kết thúc. Bạn làm rất tốt");
          setPhase("mood-after");
          return 0;
        }
        // Breathing cues every 30 seconds
        if (prev % 30 === 0 && prev > 10) {
          audio.playInhale();
        } else if (prev % 30 === 15 && prev > 10) {
          audio.playExhale();
        }
        return prev - 1;
      });
      setElapsedTime(prev => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, isPaused]);

  const handleStartMoodBefore = () => {
    setPhase("countdown");
    setCountdown(3);
  };

  const handleSkipMoodBefore = () => {
    setPhase("countdown");
    setCountdown(3);
  };

  const handleComplete = useCallback(() => {
    if (isAuthenticated && session) {
      completeMutation.mutate({
        sessionId: session.id,
        programId: session.programId,
        durationActual: elapsedTime,
        moodBefore: moodBefore ?? undefined,
        moodAfter: moodAfter ?? undefined,
      });
    }
    setPhase("complete");
  }, [isAuthenticated, session, elapsedTime, moodBefore, moodAfter]);

  const handleFinishEarly = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    audio.stopAmbient();
    audio.playBowl();
    setPhase("mood-after");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = session ? ((session.durationSeconds - timeLeft) / session.durationSeconds) * 100 : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-5">
        <p className="text-muted-foreground">Không tìm thấy session</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/meditation")}>
          Quay lại
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[200px] h-[200px] rounded-full bg-cyan-500/5 blur-[80px]" />
      </div>

      {/* Close button */}
      <button
        onClick={() => {
          if (phase === "active") {
            if (confirm("Bạn có muốn dừng session này?")) {
              window.history.back();
            }
          } else {
            window.history.back();
          }
        }}
        className="absolute top-12 right-5 z-10 w-8 h-8 rounded-full bg-card/60 flex items-center justify-center"
      >
        <X className="w-4 h-4 text-muted-foreground" />
      </button>

      <AnimatePresence mode="wait">
        {/* MOOD BEFORE */}
        {phase === "mood-before" && (
          <motion.div
            key="mood-before"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-8"
          >
            <Brain className="w-10 h-10 text-purple-400 mb-4" />
            <h2 className="text-xl font-bold text-foreground text-center mb-2">
              Bạn đang cảm thấy thế nào?
            </h2>
            <p className="text-sm text-muted-foreground text-center mb-8">
              Đánh giá tâm trạng trước khi bắt đầu
            </p>

            <div className="flex gap-3 mb-8">
              {MOOD_EMOJIS.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setMoodBefore(mood.value)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    moodBefore === mood.value
                      ? "bg-purple-500/20 border border-purple-500/50 scale-110"
                      : "bg-card/40 border border-transparent hover:bg-card/60"
                  }`}
                >
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="text-[9px] text-muted-foreground">{mood.label}</span>
                </button>
              ))}
            </div>

            <Button
              onClick={handleStartMoodBefore}
              className="bg-purple-500 hover:bg-purple-600 text-white px-8"
            >
              Bắt đầu
            </Button>
            <button
              onClick={handleSkipMoodBefore}
              className="text-xs text-muted-foreground mt-3 hover:text-foreground"
            >
              Bỏ qua
            </button>
          </motion.div>
        )}

        {/* COUNTDOWN */}
        {phase === "countdown" && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-7xl font-bold text-purple-400 font-display"
            >
              {countdown}
            </motion.div>
            <p className="text-sm text-muted-foreground mt-4">Chuẩn bị...</p>
          </motion.div>
        )}

        {/* ACTIVE SESSION */}
        {phase === "active" && (
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col px-6 pt-16"
          >
            {/* Session title */}
            <div className="text-center mb-6">
              <p className="text-xs text-purple-400 uppercase tracking-wider mb-1">
                Ngày {session.dayNumber}
              </p>
              <h2 className="text-lg font-bold text-foreground font-display">
                {session.titleVi}
              </h2>
              {session.technique && (
                <p className="text-xs text-muted-foreground mt-1">
                  {session.technique.replace(/_/g, " ")}
                </p>
              )}
            </div>

            {/* Timer circle */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative w-56 h-56">
                {/* Background circle */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <circle
                    cx="100" cy="100" r="90"
                    fill="none"
                    stroke="oklch(0.18 0.02 240)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="100" cy="100" r="90"
                    fill="none"
                    stroke="oklch(0.72 0.15 270)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 90}`}
                    strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
                    className="transition-all duration-1000"
                  />
                </svg>

                {/* Breathing animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: isPaused ? 1 : [1, 1.15, 1],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-28 h-28 rounded-full bg-purple-500/10 flex items-center justify-center"
                  >
                    <span className="text-3xl font-bold text-foreground font-display">
                      {formatTime(timeLeft)}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6 mt-8">
                <button
                  onClick={handleFinishEarly}
                  className="w-10 h-10 rounded-full bg-card/60 flex items-center justify-center"
                >
                  <SkipForward className="w-4 h-4 text-muted-foreground" />
                </button>
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center"
                >
                  {isPaused ? (
                    <Play className="w-6 h-6 text-purple-400 ml-0.5" />
                  ) : (
                    <Pause className="w-6 h-6 text-purple-400" />
                  )}
                </button>
                <div className="w-10 h-10" /> {/* Spacer */}
              </div>
            </div>

            {/* Guidance text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-card/40 backdrop-blur-sm rounded-2xl border border-border/30 p-4 mb-8"
            >
              <p className="text-sm text-foreground/80 leading-relaxed">
                {session.guidanceVi}
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* MOOD AFTER */}
        {phase === "mood-after" && (
          <motion.div
            key="mood-after"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-8"
          >
            <CheckCircle2 className="w-12 h-12 text-purple-400 mb-4" />
            <h2 className="text-xl font-bold text-foreground text-center mb-2">
              Tuyệt vời!
            </h2>
            <p className="text-sm text-muted-foreground text-center mb-2">
              Bạn đã thiền {formatTime(elapsedTime)}
            </p>
            <p className="text-sm text-muted-foreground text-center mb-8">
              Bây giờ bạn cảm thấy thế nào?
            </p>

            <div className="flex gap-3 mb-8">
              {MOOD_EMOJIS.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setMoodAfter(mood.value)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    moodAfter === mood.value
                      ? "bg-purple-500/20 border border-purple-500/50 scale-110"
                      : "bg-card/40 border border-transparent hover:bg-card/60"
                  }`}
                >
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="text-[9px] text-muted-foreground">{mood.label}</span>
                </button>
              ))}
            </div>

            <Button
              onClick={handleComplete}
              className="bg-purple-500 hover:bg-purple-600 text-white px-8"
              disabled={completeMutation.isPending}
            >
              {completeMutation.isPending ? "Đang lưu..." : "Hoàn thành"}
            </Button>
            <button
              onClick={handleComplete}
              className="text-xs text-muted-foreground mt-3 hover:text-foreground"
            >
              Bỏ qua
            </button>
          </motion.div>
        )}

        {/* COMPLETE */}
        {phase === "complete" && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative min-h-screen flex flex-col items-center justify-center px-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-purple-400" />
            </motion.div>

            <h2 className="text-2xl font-bold text-foreground text-center mb-2 font-display">
              Session Hoàn Thành!
            </h2>
            <p className="text-sm text-muted-foreground text-center mb-1">
              {session.titleVi}
            </p>
            <p className="text-sm text-purple-400 mb-6">
              Thời gian: {formatTime(elapsedTime)}
            </p>

            {/* Mood comparison */}
            {moodBefore && moodAfter && (
              <div className="bg-card/40 rounded-xl p-4 mb-6 w-full max-w-xs">
                <p className="text-xs text-muted-foreground text-center mb-2">Tâm trạng</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="text-center">
                    <span className="text-2xl">{MOOD_EMOJIS[moodBefore - 1]?.emoji}</span>
                    <p className="text-[10px] text-muted-foreground mt-1">Trước</p>
                  </div>
                  <span className="text-muted-foreground">→</span>
                  <div className="text-center">
                    <span className="text-2xl">{MOOD_EMOJIS[moodAfter - 1]?.emoji}</span>
                    <p className="text-[10px] text-muted-foreground mt-1">Sau</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => navigate(`/meditation/${session.programId}`)}
              >
                Về chương trình
              </Button>
              <Button
                onClick={() => navigate("/meditation")}
                className="bg-purple-500 hover:bg-purple-600 text-white"
              >
                Trang chủ Thiền
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
