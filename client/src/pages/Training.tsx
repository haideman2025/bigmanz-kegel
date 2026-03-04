/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Training page: immersive full-screen exercise timer with:
 * - LARGE infographic illustrations that change per step
 * - Clear on-screen text instructions guiding each movement
 * - Background ambient music with controls
 * - Breathing cues and vibration feedback
 * - Compact timer + progress indicators
 */
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Pause,
  Play,
  SkipForward,
  Check,
  Music,
  Music2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useExercise, type ExerciseStep } from "@/contexts/ExerciseContext";
import ExerciseGuide from "@/components/ExerciseGuide";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

type TrainingState = "ready" | "active" | "paused" | "complete";

interface ProgramData {
  id: string;
  nameVi: string;
  depthLabel: string;
  steps: ExerciseStep[];
  reps: number;
  totalDuration: number;
}

export default function Training() {
  const params = useParams<{ programId: string }>();
  const [, navigate] = useLocation();
  const { getProgram, completeSession, progress, programs } = useExercise();

  const programId =
    params.programId ||
    programs.find((p) => p.level === progress.currentLevel)?.id ||
    "surface";
  const program = getProgram(programId);

  if (!program) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Chương trình không tồn tại.
          </p>
          <button
            onClick={() => navigate("/")}
            className="text-[oklch(0.72_0.15_195)] text-sm underline"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  return (
    <TrainingSession
      key={program.id}
      program={program}
      onComplete={(duration) => {
        completeSession(program.id, duration);
      }}
      onExit={() => navigate("/")}
    />
  );
}

function TrainingSession({
  program,
  onComplete,
  onExit,
}: {
  program: ProgramData;
  onComplete: (duration: number) => void;
  onExit: () => void;
}) {
  const [state, setState] = useState<TrainingState>("ready");
  const [currentRep, setCurrentRep] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepTimeLeft, setStepTimeLeft] = useState(0);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [countdown, setCountdown] = useState(3);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  // Audio player
  const audio = useAudioPlayer();

  // Use refs to avoid stale closures in setInterval
  const repRef = useRef(currentRep);
  const stepRef = useRef(currentStepIndex);
  repRef.current = currentRep;
  stepRef.current = currentStepIndex;

  const totalSteps = program.steps.length;
  const currentStep = program.steps[currentStepIndex];

  const vibrate = useCallback(
    (pattern: number | number[]) => {
      if (vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    },
    [vibrationEnabled]
  );

  // Countdown before start
  useEffect(() => {
    if (state !== "ready") return;
    if (countdown <= 0) {
      setState("active");
      setStepTimeLeft(program.steps[0].duration);
      startTimeRef.current = Date.now();
      vibrate(200);
      audio.startAmbient();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, state, program.steps, vibrate, audio]);

  // Main exercise timer
  useEffect(() => {
    if (state !== "active") return;

    intervalRef.current = setInterval(() => {
      setTotalElapsed((prev) => prev + 1);
      setStepTimeLeft((prev) => {
        if (prev <= 1) {
          const curStep = stepRef.current;
          const curRep = repRef.current;
          const nextStep = curStep + 1;

          if (nextStep >= totalSteps) {
            const nextRep = curRep + 1;
            if (nextRep >= program.reps) {
              setState("complete");
              const duration = Math.round(
                (Date.now() - startTimeRef.current) / 1000
              );
              onComplete(duration);
              vibrate([200, 100, 200, 100, 400]);
              audio.stopAmbient();
              audio.playCompletion();
              if (intervalRef.current) clearInterval(intervalRef.current);
              return 0;
            }
            setCurrentRep(nextRep);
            setCurrentStepIndex(0);
            vibrate(150);
            audio.playTick();
            return program.steps[0].duration;
          }

          setCurrentStepIndex(nextStep);
          const nextStepType = program.steps[nextStep].type;
          vibrate(
            nextStepType === "squeeze" || nextStepType === "hold" ? 200 : 100
          );
          audio.playTick();
          return program.steps[nextStep].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state, totalSteps, program, onComplete, vibrate, audio]);

  // Handle pause/resume music
  useEffect(() => {
    if (state === "paused") {
      audio.pauseAmbient();
    } else if (state === "active") {
      audio.resumeAmbient();
    }
  }, [state, audio]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audio.stopAmbient();
    };
  }, [audio]);

  const togglePause = () => {
    if (state === "active") {
      setState("paused");
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else if (state === "paused") {
      setState("active");
    }
  };

  const skipRep = () => {
    const nextRep = currentRep + 1;
    if (nextRep >= program.reps) {
      setState("complete");
      const duration = Math.round(
        (Date.now() - startTimeRef.current) / 1000
      );
      onComplete(duration);
      vibrate([200, 100, 200, 100, 400]);
      audio.stopAmbient();
      audio.playCompletion();
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    setCurrentRep(nextRep);
    setCurrentStepIndex(0);
    setStepTimeLeft(program.steps[0].duration);
  };

  const handleExit = () => {
    audio.stopAmbient();
    onExit();
  };

  const isSqueezing =
    currentStep?.type === "squeeze" || currentStep?.type === "hold";
  const progressPercent =
    program.reps > 0
      ? ((currentRep + currentStepIndex / totalSteps) / program.reps) * 100
      : 0;

  const stateColor = isSqueezing
    ? "oklch(0.72 0.15 195)"
    : "oklch(0.45 0.06 220)";
  const bgDepth = isSqueezing
    ? "oklch(0.06 0.025 240)"
    : "oklch(0.10 0.02 240)";

  return (
    <div
      className="min-h-screen relative overflow-hidden transition-colors duration-1000"
      style={{
        backgroundColor:
          state === "complete" ? "oklch(0.10 0.02 240)" : bgDepth,
      }}
    >
      {/* Subtle ripple effects during squeeze */}
      {state === "active" && isSqueezing && (
        <>
          {[0, 0.8, 1.6].map((delay) => (
            <motion.div
              key={`ripple-${delay}-${currentRep}`}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ borderColor: "oklch(0.72 0.15 195 / 0.08)" }}
              initial={{ width: 60, height: 60, opacity: 0.3 }}
              animate={{ width: 400, height: 400, opacity: 0 }}
              transition={{
                duration: 3,
                delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
        </>
      )}

      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-1">
        <button
          onClick={handleExit}
          className="w-9 h-9 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <div className="text-center">
          <p className="text-[10px] text-muted-foreground font-display tracking-wider uppercase">
            {program.depthLabel}
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={audio.toggleMusic}
            className="w-9 h-9 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
          >
            {audio.musicEnabled ? (
              <Music className="w-3.5 h-3.5 text-[oklch(0.72_0.15_195)]" />
            ) : (
              <Music2 className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          <button
            onClick={() => setVibrationEnabled(!vibrationEnabled)}
            className="w-9 h-9 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
          >
            {vibrationEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-foreground" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Countdown */}
      <AnimatePresence>
        {state === "ready" && countdown > 0 && (
          <motion.div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center"
            exit={{ opacity: 0 }}
          >
            <motion.p
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-8xl font-extrabold font-number"
              style={{
                color: "oklch(0.72 0.15 195)",
                textShadow:
                  "0 0 20px oklch(0.72 0.15 195 / 0.6), 0 0 60px oklch(0.72 0.15 195 / 0.3)",
              }}
            >
              {countdown}
            </motion.p>
            <p className="text-muted-foreground text-sm mt-4 font-display">
              Chuẩn bị...
            </p>
            <p className="text-[oklch(0.72_0.15_195/0.5)] text-xs mt-2">
              Ngồi thẳng lưng, thả lỏng vai
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Exercise View */}
      {(state === "active" || state === "paused") && (
        <div className="relative z-10 flex flex-col items-center px-4 pt-2">
          {/* Rep counter + Step label */}
          <div className="flex items-center justify-between w-full mb-3">
            <p className="text-muted-foreground text-[10px] font-number tracking-wider">
              LẦN {currentRep + 1} / {program.reps}
            </p>
            <div className="flex items-center gap-1.5">
              {program.steps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-500"
                  style={{
                    width: i === currentStepIndex ? "20px" : "6px",
                    height: "6px",
                    backgroundColor:
                      i === currentStepIndex
                        ? "oklch(0.72 0.15 195)"
                        : i < currentStepIndex
                        ? "oklch(0.72 0.15 195 / 0.3)"
                        : "oklch(0.20 0.03 240)",
                    boxShadow:
                      i === currentStepIndex
                        ? "0 0 6px oklch(0.72 0.15 195 / 0.5)"
                        : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* LARGE Infographic Image + Instructions */}
          <div className="w-full">
            <ExerciseGuide
              stepType={(currentStep?.type || "rest") as any}
              animate={true}
              customInstruction={currentStep?.instruction}
            />
          </div>

          {/* Timer Circle — compact but prominent */}
          <div className="relative mt-4">
            <svg
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              width="140"
              height="140"
              viewBox="0 0 140 140"
            >
              <circle
                cx="70"
                cy="70"
                r="64"
                fill="none"
                stroke="oklch(0.20 0.03 240)"
                strokeWidth="1.5"
              />
              <circle
                cx="70"
                cy="70"
                r="64"
                fill="none"
                stroke={stateColor}
                strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 64}`}
                strokeDashoffset={`${
                  2 *
                  Math.PI *
                  64 *
                  (1 -
                    (currentStep
                      ? (currentStep.duration - stepTimeLeft) /
                        currentStep.duration
                      : 0))
                }`}
                strokeLinecap="round"
                transform="rotate(-90 70 70)"
                className="transition-all duration-1000 ease-linear"
                style={{
                  filter: isSqueezing
                    ? "drop-shadow(0 0 6px oklch(0.72 0.15 195 / 0.5))"
                    : "none",
                }}
              />
            </svg>

            <motion.div
              animate={{
                scale: isSqueezing ? 1.08 : 0.92,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-[120px] h-[120px] rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at center, ${
                  isSqueezing
                    ? "oklch(0.72 0.15 195 / 0.08)"
                    : "oklch(0.45 0.06 220 / 0.04)"
                }, transparent 70%)`,
              }}
            >
              <div className="text-center">
                <motion.p
                  key={stepTimeLeft}
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  className="text-5xl font-bold font-number"
                  style={{ color: stateColor }}
                >
                  {stepTimeLeft}
                </motion.p>
                <p
                  className="text-[11px] mt-0.5 font-semibold font-display tracking-widest uppercase"
                  style={{ color: stateColor }}
                >
                  {currentStep?.label}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6 mt-4">
            <button
              onClick={skipRep}
              className="w-11 h-11 rounded-full flex items-center justify-center active:scale-95 transition-transform"
              style={{
                background: "oklch(0.14 0.025 240 / 0.5)",
                border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              <SkipForward className="w-4 h-4 text-muted-foreground" />
            </button>
            <button
              onClick={togglePause}
              className="w-14 h-14 rounded-full flex items-center justify-center active:scale-95 transition-transform"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "2px solid oklch(0.72 0.15 195 / 0.35)",
                boxShadow:
                  "0 0 20px oklch(0.72 0.15 195 / 0.2), 0 0 60px oklch(0.72 0.15 195 / 0.08)",
              }}
            >
              {state === "paused" ? (
                <Play
                  className="w-6 h-6 ml-0.5"
                  style={{
                    color: "oklch(0.72 0.15 195)",
                    fill: "oklch(0.72 0.15 195)",
                  }}
                />
              ) : (
                <Pause
                  className="w-6 h-6"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                />
              )}
            </button>
            <div className="w-11 h-11" />
          </div>

          {/* Overall progress bar */}
          <div className="w-48 mt-3">
            <div
              className="h-1 rounded-full overflow-hidden"
              style={{ background: "oklch(0.18 0.02 240)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPercent}%`,
                  background: "oklch(0.72 0.15 195)",
                }}
              />
            </div>
            <p className="text-muted-foreground text-[10px] text-center mt-1.5 font-number">
              {Math.round(progressPercent)}% hoàn thành
            </p>
          </div>
        </div>
      )}

      {/* Completion Screen */}
      <AnimatePresence>
        {state === "complete" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2,
              }}
              className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "2px solid oklch(0.72 0.15 195 / 0.35)",
                boxShadow:
                  "0 0 40px oklch(0.72 0.15 195 / 0.3), 0 0 80px oklch(0.72 0.15 195 / 0.1)",
              }}
            >
              <Check
                className="w-12 h-12"
                style={{ color: "oklch(0.72 0.15 195)" }}
              />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold text-foreground font-display"
            >
              Hoàn thành!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-sm mt-2 text-center"
            >
              {program.nameVi} · {program.reps} lần lặp
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-3 mt-8 w-full max-w-[280px]"
            >
              <div
                className="rounded-xl p-3 text-center"
                style={{
                  background: "oklch(0.13 0.025 240)",
                  border: "1px solid oklch(0.22 0.03 240 / 0.5)",
                }}
              >
                <p className="text-foreground font-bold text-lg font-number">
                  {Math.floor(totalElapsed / 60)}:{String(totalElapsed % 60).padStart(2, "0")}
                </p>
                <p className="text-muted-foreground text-[10px] mt-0.5">
                  Thời gian
                </p>
              </div>
              <div
                className="rounded-xl p-3 text-center"
                style={{
                  background: "oklch(0.13 0.025 240)",
                  border: "1px solid oklch(0.22 0.03 240 / 0.5)",
                }}
              >
                <p className="text-foreground font-bold text-lg font-number">
                  {program.reps}
                </p>
                <p className="text-muted-foreground text-[10px] mt-0.5">
                  Lần lặp
                </p>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col gap-3 mt-8 w-full max-w-[280px]"
            >
              <button
                onClick={handleExit}
                className="w-full py-3.5 rounded-xl font-medium font-display text-sm active:scale-[0.97] transition-transform"
                style={{
                  background: "oklch(0.72 0.15 195 / 0.1)",
                  border: "1px solid oklch(0.72 0.15 195 / 0.3)",
                  color: "oklch(0.72 0.15 195)",
                }}
              >
                Về trang chủ
              </button>
            </motion.div>

            {/* Motivational quote */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-muted-foreground/40 text-[10px] mt-8 text-center italic font-display"
            >
              "Endurance has depth" — BIG MANZ
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
