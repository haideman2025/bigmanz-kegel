/**
 * DESIGN: Deep Current — Ocean Depth / Men's Health Platform
 * ExerciseGuide: Shows inline SVG illustrations during training.
 * NO CDN dependencies — all illustrations are embedded in the app.
 */
import { motion, AnimatePresence } from "framer-motion";
import {
  getExerciseIllustration,
  SqueezeIllustration,
  EnduranceIllustration,
  QuickSqueezeIllustration,
  BreathingIllustration,
  PostureIllustration,
  FindMuscleIllustration,
} from "./Illustrations";

type StepType = "squeeze" | "hold" | "relax" | "rest" | "inhale" | "exhale" | "active" | "pause";

const LABELS: Record<string, string> = {
  squeeze: "SIẾT CHẶT",
  hold: "GIỮ",
  relax: "THẢ LỎNG",
  rest: "NGHỈ",
  inhale: "HÍT VÀO",
  exhale: "THỞ RA",
  active: "VẬN ĐỘNG",
  pause: "NGHỈ",
};

const INSTRUCTIONS: Record<string, string[]> = {
  squeeze: [
    "Siết cơ sàn chậu hướng lên trên",
    "Giữ bụng, đùi, mông thả lỏng hoàn toàn",
    "Tưởng tượng đang nâng vùng đáy chậu lên",
  ],
  hold: [
    "Duy trì lực siết ổn định",
    "Hít thở đều, không nín thở",
    "Giữ nguyên cường độ, đừng để cơ chùng",
  ],
  relax: [
    "Thả lỏng hoàn toàn cơ sàn chậu",
    "Cảm nhận cơ giãn ra từ từ",
    "Hít vào nhẹ nhàng, thư giãn toàn thân",
  ],
  rest: [
    "Hít thở sâu, chuẩn bị cho lần tiếp",
    "Thả lỏng toàn bộ cơ thể",
    "Tập trung vào nhịp thở đều đặn",
  ],
  inhale: [
    "Hít vào sâu qua mũi",
    "Phình bụng ra, phổi mở rộng",
    "Cảm nhận năng lượng tràn vào cơ thể",
  ],
  exhale: [
    "Thở ra từ từ qua miệng",
    "Xẹp bụng, đẩy hết khí ra",
    "Thả lỏng vai và cổ",
  ],
  active: [
    "Thực hiện động tác theo hướng dẫn",
    "Giữ form đúng, không vội",
    "Phối hợp hơi thở với chuyển động",
  ],
  pause: [
    "Nghỉ ngắn, phục hồi",
    "Hít thở đều, thả lỏng cơ",
    "Chuẩn bị cho hiệp tiếp theo",
  ],
};

const BREATHING: Record<string, string> = {
  squeeze: "↗ Thở ra khi siết",
  hold: "↔ Thở đều, nhẹ nhàng",
  relax: "↙ Hít vào khi thả",
  rest: "○ Hít sâu... thở ra...",
  inhale: "↗ Hít vào sâu qua mũi",
  exhale: "↙ Thở ra từ từ qua miệng",
  active: "↔ Thở đều theo nhịp động tác",
  pause: "○ Thở tự nhiên, thư giãn",
};

interface TrainingGuideProps {
  stepType: StepType;
  animate?: boolean;
  customInstruction?: string;
}

export default function ExerciseGuide({
  stepType,
  animate = true,
  customInstruction,
}: TrainingGuideProps) {
  const label = LABELS[stepType] || "";
  const instructions = customInstruction
    ? [customInstruction]
    : INSTRUCTIONS[stepType] || [];
  const breathing = BREATHING[stepType] || "";
  const isActive =
    stepType === "squeeze" ||
    stepType === "hold" ||
    stepType === "inhale" ||
    stepType === "active";

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={stepType}
          initial={animate ? { opacity: 0, scale: 0.95 } : false}
          animate={{ opacity: 1, scale: 1 }}
          exit={animate ? { opacity: 0, scale: 0.95 } : undefined}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="w-full"
        >
          {/* Large Illustration Container */}
          <div
            className="relative w-full flex items-center justify-center rounded-2xl overflow-hidden mx-auto py-4"
            style={{
              minHeight: "220px",
              background: isActive
                ? "linear-gradient(135deg, oklch(0.12 0.04 195 / 0.8), oklch(0.08 0.02 240 / 0.9))"
                : "linear-gradient(135deg, oklch(0.10 0.02 260 / 0.6), oklch(0.08 0.015 240 / 0.8))",
              boxShadow: isActive
                ? "0 0 40px oklch(0.72 0.15 195 / 0.2), 0 8px 32px oklch(0 0 0 / 0.4)"
                : "0 0 20px oklch(0.45 0.06 220 / 0.1), 0 8px 32px oklch(0 0 0 / 0.3)",
              border: isActive
                ? "2px solid oklch(0.72 0.15 195 / 0.25)"
                : "2px solid oklch(0.22 0.03 240 / 0.3)",
            }}
          >
            {/* Inline SVG Illustration */}
            <div className="relative z-10">
              {getExerciseIllustration(stepType, 180)}
            </div>

            {/* Label badge */}
            <div className="absolute top-3 left-3 z-20">
              <div
                className="px-3 py-1.5 rounded-lg backdrop-blur-md"
                style={{
                  background: isActive
                    ? "oklch(0.72 0.15 195 / 0.15)"
                    : "oklch(0.45 0.06 220 / 0.1)",
                  border: isActive
                    ? "1px solid oklch(0.72 0.15 195 / 0.25)"
                    : "1px solid oklch(0.45 0.06 220 / 0.15)",
                }}
              >
                <p
                  className="text-[11px] font-bold tracking-[0.2em]"
                  style={{
                    fontFamily: "'Outfit', system-ui",
                    color: isActive
                      ? "oklch(0.85 0.12 195)"
                      : "oklch(0.7 0.04 220)",
                  }}
                >
                  {label}
                </p>
              </div>
            </div>

            {/* Breathing cue */}
            <div className="absolute bottom-3 left-3 right-3 z-20">
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center gap-2"
              >
                <motion.div
                  animate={{
                    scale:
                      stepType === "squeeze" || stepType === "inhale" || stepType === "active"
                        ? [1, 0.6, 1]
                        : stepType === "relax" || stepType === "exhale"
                        ? [0.6, 1, 0.6]
                        : [0.8, 1, 0.8],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: "oklch(0.72 0.15 195 / 0.7)" }}
                />
                <p
                  className="text-[12px] font-medium"
                  style={{ color: "oklch(0.85 0.08 195)" }}
                >
                  {breathing}
                </p>
              </motion.div>
            </div>

            {/* Glow pulse for active states */}
            {isActive && animate && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0, 0.15, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(circle at center, oklch(0.72 0.15 195 / 0.2), transparent 70%)",
                }}
              />
            )}
          </div>

          {/* Text Instructions Below */}
          <div className="mt-3 px-1">
            <div className="space-y-1.5">
              {instructions.map((instruction, i) => (
                <motion.div
                  key={`${stepType}-${i}`}
                  initial={animate ? { opacity: 0, x: -8 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                    style={{
                      background: isActive
                        ? "oklch(0.72 0.15 195 / 0.6)"
                        : "oklch(0.45 0.06 220 / 0.4)",
                    }}
                  />
                  <p
                    className="text-[12px] leading-relaxed"
                    style={{
                      color: isActive
                        ? "oklch(0.80 0.06 195)"
                        : "oklch(0.55 0.03 240)",
                    }}
                  >
                    {instruction}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Full infographic gallery showing all exercise techniques — using inline SVGs
 */
export function ExerciseInfographicGallery() {
  const techniques = [
    {
      id: "find-muscle",
      title: "Xác định cơ sàn chậu",
      description: "Bước đầu tiên: tìm đúng nhóm cơ. Thử dừng dòng nước khi đi tiểu — đó chính là cơ sàn chậu.",
      illustration: <FindMuscleIllustration size={120} />,
    },
    {
      id: "basic-squeeze",
      title: "Siết cơ bản",
      description: "Siết cơ sàn chậu hướng lên trên trong 3-5 giây. Giữ bụng, đùi, mông thả lỏng hoàn toàn.",
      illustration: <SqueezeIllustration size={120} />,
    },
    {
      id: "endurance-hold",
      title: "Giữ bền",
      description: "Siết và giữ nguyên lực trong 5-15 giây. Hít thở đều, không nín thở.",
      illustration: <EnduranceIllustration size={120} />,
    },
    {
      id: "quick-squeeze",
      title: "Siết nhanh",
      description: "Siết-thả nhanh liên tục trong 2 giây mỗi lần. Rèn luyện phản xạ và tốc độ co cơ.",
      illustration: <QuickSqueezeIllustration size={120} />,
    },
    {
      id: "breathing",
      title: "Phối hợp hô hấp",
      description: "Thở ra khi siết, hít vào khi thả. Phối hợp nhịp thở giúp tăng hiệu quả bài tập lên 40%.",
      illustration: <BreathingIllustration size={120} />,
    },
    {
      id: "posture",
      title: "Tư thế đúng",
      description: "Ngồi thẳng lưng, hai chân đặt phẳng trên sàn. Không khom lưng khi tập.",
      illustration: <PostureIllustration size={120} />,
    },
  ];

  return (
    <div className="space-y-3">
      {techniques.map((tech, index) => (
        <motion.div
          key={tech.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.14 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.6)",
          }}
        >
          <div className="flex items-center p-4 gap-4">
            {/* Inline SVG illustration */}
            <div className="flex-shrink-0">
              {tech.illustration}
            </div>
            <div className="flex-1 min-w-0">
              <h3
                className="text-sm font-bold mb-1"
                style={{ color: "oklch(0.92 0.01 240)", fontFamily: "'Outfit', system-ui" }}
              >
                {tech.title}
              </h3>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                {tech.description}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
