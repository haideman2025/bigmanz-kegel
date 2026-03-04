/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Training page: immersive full-screen exercise timer with:
 * - Infographic illustrations that change per step
 * - On-screen text instructions guiding each movement
 * - Background ambient music with controls
 * - Breathing cues and vibration feedback
 * - Ripple animations on squeeze, depth gradient shifts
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
      {/* Ripple effects during squeeze */}
      {state === "active" && isSqueezing && (
        <>
          {[0, 0.6, 1.2].map((delay) => (
            <motion.div
              key={`ripple-${delay}-${currentRep}`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ borderColor: "oklch(0.72 0.15 195 / 0.12)" }}
              initial={{ width: 80, height: 80, opacity: 0.4 }}
              animate={{ width: 500, height: 500, opacity: 0 }}
              transition={{
                duration: 2.5,
                delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
        </>
      )}

      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
        <button
          onClick={handleExit}
          className="w-10 h-10 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="text-center">
          <p className="text-[11px] text-muted-foreground font-display tracking-wider uppercase">
            {program.depthLabel}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={audio.toggleMusic}
            className="w-10 h-10 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
          >
            {audio.musicEnabled ? (
              <Music className="w-4 h-4 text-[oklch(0.72_0.15_195)]" />
            ) : (
              <Music2 className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
          <button
            onClick={() => setVibrationEnabled(!vibrationEnabled)}
            className="w-10 h-10 rounded-full bg-[oklch(0.14_0.025_240/0.5)] backdrop-blur-sm flex items-center justify-center"
          >
            {vibrationEnabled ? (
              <Volume2 className="w-4 h-4 text-foreground" />
            ) : (
              <VolumeX className="w-4 h-4 text-muted-foreground" />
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
              className="text-8xl font-bold font-display"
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
        <div
          className="relative z-10 flex flex-col items-center justify-center px-4"
          style={{ minHeight: "calc(100vh - 80px)" }}
        >
          {/* Rep counter */}
          <p className="text-muted-foreground text-xs font-number tracking-wider mb-3">
            LẦN LẶP {currentRep + 1} / {program.reps}
          </p>

          {/* Infographic illustration */}
          <div className="mb-3">
            <ExerciseGuide
              stepType={currentStep?.type || "rest"}
              size="md"
              showLabel={false}
              showInstruction={false}
              showBreathing={false}
              animate={true}
            />
          </div>

          {/* Central breathing circle with timer */}
          <div className="relative">
            {/* Outer ring SVG */}
            <svg
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              width="220"
              height="220"
              viewBox="0 0 220 220"
            >
              <circle
                cx="110"
                cy="110"
                r="104"
                fill="none"
                stroke="oklch(0.20 0.03 240)"
                strokeWidth="1.5"
              />
              <circle
                cx="110"
                cy="110"
                r="104"
                fill="none"
                stroke={stateColor}
                strokeWidth="2.5"
                strokeDasharray={`${2 * Math.PI * 104}`}
                strokeDashoffset={`${
                  2 *
                  Math.PI *
                  104 *
                  (1 -
                    (currentStep
                      ? (currentStep.duration - stepTimeLeft) /
                        currentStep.duration
                      : 0))
                }`}
                strokeLinecap="round"
                transform="rotate(-90 110 110)"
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
                scale: isSqueezing ? 1.12 : 0.9,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-48 h-48 rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at center, ${
                  isSqueezing
                    ? "oklch(0.72 0.15 195 / 0.1)"
                    : "oklch(0.45 0.06 220 / 0.05)"
                }, transparent 70%)`,
                boxShadow: isSqueezing
                  ? "0 0 50px oklch(0.72 0.15 195 / 0.2), inset 0 0 30px oklch(0.72 0.15 195 / 0.06)"
                  : "0 0 15px oklch(0.45 0.06 220 / 0.08)",
              }}
            >
              <div className="text-center">
                <motion.p
                  key={stepTimeLeft}
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  className="text-6xl font-bold font-number"
                  style={{ color: stateColor }}
                >
                  {stepTimeLeft}
                </motion.p>
                <p
                  className="text-sm mt-1.5 font-semibold font-display tracking-widest uppercase"
                  style={{ color: stateColor }}
                >
                  {currentStep?.label}
                </p>
              </div>
            </motion.div>
          </div>

          {/* On-screen text instruction */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`instruction-${currentStep?.type}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-5 text-center max-w-[280px]"
            >
              <p
                className="text-[13px] leading-relaxed font-medium"
                style={{
                  color: isSqueezing
                    ? "oklch(0.80 0.08 195)"
                    : "oklch(0.55 0.03 240)",
                }}
              >
                {currentStep?.type === "squeeze" &&
                  "Siết cơ sàn chậu hướng lên — giữ bụng, đùi, mông thả lỏng"}
                {currentStep?.type === "hold" &&
                  "Duy trì lực siết ổn định — hít thở đều, không nín thở"}
                {currentStep?.type === "relax" &&
                  "Thả lỏng hoàn toàn — cảm nhận cơ giãn ra từ từ"}
                {currentStep?.type === "rest" &&
                  "Hít thở sâu, chuẩn bị cho lần lặp tiếp theo"}
              </p>
              {/* Breathing cue */}
              <motion.div
                className="flex items-center justify-center gap-2 mt-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <motion.div
                  animate={{
                    scale:
                      currentStep?.type === "squeeze"
                        ? [1, 0.6, 1]
                        : currentStep?.type === "relax"
                        ? [0.6, 1, 0.6]
                        : [0.8, 1, 0.8],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-2 h-2 rounded-full"
                  style={{ background: "oklch(0.72 0.15 195 / 0.5)" }}
                />
                <p
                  className="text-[11px] italic"
                  style={{ color: "oklch(0.55 0.06 195)" }}
                >
                  {currentStep?.type === "squeeze" && "Thở ra khi siết"}
                  {currentStep?.type === "hold" && "Thở đều, nhẹ nhàng"}
                  {currentStep?.type === "relax" && "Hít vào khi thả"}
                  {currentStep?.type === "rest" && "Hít sâu... thở ra..."}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Step indicators */}
          <div className="flex items-center gap-2 mt-6">
            {program.steps.map((step, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-500"
                style={{
                  width: i === currentStepIndex ? "28px" : "18px",
                  height: "7px",
                  backgroundColor:
                    i === currentStepIndex
                      ? "oklch(0.72 0.15 195)"
                      : i < currentStepIndex
                      ? "oklch(0.72 0.15 195 / 0.3)"
                      : "oklch(0.20 0.03 240)",
                  boxShadow:
                    i === currentStepIndex
                      ? "0 0 8px oklch(0.72 0.15 195 / 0.5)"
                      : "none",
                }}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-8 mt-8">
            <button
              onClick={skipRep}
              className="w-12 h-12 rounded-full flex items-center justify-center active:scale-95 transition-transform"
              style={{
                background: "oklch(0.14 0.025 240 / 0.5)",
                border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              <SkipForward className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={togglePause}
              className="w-16 h-16 rounded-full flex items-center justify-center active:scale-95 transition-transform"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "2px solid oklch(0.72 0.15 195 / 0.35)",
                boxShadow:
                  "0 0 20px oklch(0.72 0.15 195 / 0.2), 0 0 60px oklch(0.72 0.15 195 / 0.08)",
              }}
            >
              {state === "paused" ? (
                <Play
                  className="w-7 h-7 ml-0.5"
                  style={{
                    color: "oklch(0.72 0.15 195)",
                    fill: "oklch(0.72 0.15 195)",
                  }}
                />
              ) : (
                <Pause
                  className="w-7 h-7"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                />
              )}
            </button>
            <div className="w-12 h-12" />
          </div>

          {/* Overall progress bar */}
          <div className="w-52 mt-6">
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
            <p className="text-muted-foreground text-[10px] text-center mt-2 font-number">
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-bold text-foreground font-display"
            >
              Hoàn thành!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-sm mt-2 text-center"
            >
              {program.nameVi} — {program.reps} lần lặp
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 mt-10"
            >
              <div className="text-center">
                <p
                  className="text-3xl font-bold font-number"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  {Math.floor(totalElapsed / 60)}:
                  {String(totalElapsed % 60).padStart(2, "0")}
                </p>
                <p className="text-muted-foreground text-xs mt-1">Thời gian</p>
              </div>
              <div
                className="w-px"
                style={{ background: "oklch(0.22 0.03 240 / 0.5)" }}
              />
              <div className="text-center">
                <p
                  className="text-3xl font-bold font-number"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  {program.reps}
                </p>
                <p className="text-muted-foreground text-xs mt-1">Lần lặp</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 mt-12 w-full max-w-[280px]"
            >
              <button
                onClick={handleExit}
                className="w-full py-4 rounded-xl font-semibold font-display tracking-wide transition-all active:scale-[0.98]"
                style={{
                  background: "oklch(0.72 0.15 195 / 0.12)",
                  border: "1px solid oklch(0.72 0.15 195 / 0.3)",
                  color: "oklch(0.72 0.15 195)",
                }}
              >
                VỀ TRANG CHỦ
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-[10px] tracking-[0.3em] uppercase font-display mt-12"
              style={{ color: "oklch(0.60 0.03 240 / 0.3)" }}
            >
              BIG MANZ — ENDURANCE HAS DEPTH
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
