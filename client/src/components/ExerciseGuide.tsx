/**
 * DESIGN: Deep Current — Ocean Depth / Men's Health Platform
 * ExerciseGuide: Shows LARGE infographic illustrations during training.
 * Supports all step types: squeeze, hold, relax, rest, inhale, exhale, active, pause
 */
import { motion, AnimatePresence } from "framer-motion";

// CDN image URLs (verified working)
const CDN = {
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step2-squeeze-2rjZJnhqPRFdFkPrjqTvPT.png",
  hold: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step3-hold-gTUQxHVBrqcN7xtABPFhAi.png",
  relax: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step4-relax-j8BUhVYsGNKNNwvFkRzLFi.png",
  breathing: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step5-breathing-kZjCuAjTpXp3pJALVjJVmh.png",
  findMuscle: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step1-find-muscle-gvUxFYCLjWKPtEE5pVEbSn.png",
  quickSqueeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-quick-squeeze-4aCVbLMRKuT2xGBwGjfCjp.png",
  endurance: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-endurance-hold-bBhXLN2XFCqFnCcqN2JMQH.png",
  staircase: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-staircase-dxkfJqGkGXJjZXDqJJcXVP.png",
  posture: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-posture-correct-5JHxwNKDdKSJJBfqmqwHKi.png",
  positions: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-positions-guide-2ypyaLRQzSCNJcVpKBRzuX.png",
  meditation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/meditation-guide-AaWGbPxF5C9qWJNrHXAvQU.webp",
};

// Step type to image mapping — covers ALL step types
const STEP_IMAGES: Record<string, string> = {
  squeeze: CDN.squeeze,
  hold: CDN.hold,
  relax: CDN.relax,
  rest: CDN.breathing,
  inhale: CDN.breathing,
  exhale: CDN.meditation,
  active: CDN.posture,
  pause: CDN.relax,
};

// Program-specific illustrations for gallery
export const PROGRAM_IMAGES: Record<string, string> = {
  "find-muscle": CDN.findMuscle,
  "quick-squeeze": CDN.quickSqueeze,
  "endurance-hold": CDN.endurance,
  staircase: CDN.staircase,
  "posture-correct": CDN.posture,
  "positions-guide": CDN.positions,
  breathing: CDN.breathing,
  meditation: CDN.meditation,
};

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
  const imgSrc = STEP_IMAGES[stepType] || STEP_IMAGES.rest;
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
          {/* Large Image Container */}
          <div
            className="relative w-full aspect-[4/3] max-h-[260px] rounded-2xl overflow-hidden mx-auto"
            style={{
              boxShadow: isActive
                ? "0 0 40px oklch(0.72 0.15 195 / 0.3), 0 8px 32px oklch(0 0 0 / 0.4)"
                : "0 0 20px oklch(0.45 0.06 220 / 0.15), 0 8px 32px oklch(0 0 0 / 0.3)",
              border: isActive
                ? "2px solid oklch(0.72 0.15 195 / 0.3)"
                : "2px solid oklch(0.22 0.03 240 / 0.3)",
            }}
          >
            <img
              src={imgSrc}
              alt={label}
              className="w-full h-full object-cover"
              loading="eager"
            />

            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.06 0.025 240 / 0.85) 0%, oklch(0.06 0.025 240 / 0.3) 40%, transparent 60%)",
              }}
            />

            {/* Label badge */}
            <div className="absolute top-3 left-3">
              <div
                className="px-3 py-1.5 rounded-lg backdrop-blur-md"
                style={{
                  background: isActive
                    ? "oklch(0.72 0.15 195 / 0.2)"
                    : "oklch(0.45 0.06 220 / 0.15)",
                  border: isActive
                    ? "1px solid oklch(0.72 0.15 195 / 0.3)"
                    : "1px solid oklch(0.45 0.06 220 / 0.2)",
                }}
              >
                <p
                  className="text-[11px] font-bold font-display tracking-[0.2em]"
                  style={{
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
            <div className="absolute bottom-3 left-3 right-3">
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
                    "radial-gradient(circle at center, oklch(0.72 0.15 195 / 0.3), transparent 70%)",
                }}
              />
            )}
          </div>

          {/* Text Instructions Below Image */}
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
 * Full infographic gallery showing all exercise techniques
 */
export function ExerciseInfographicGallery() {
  const techniques = [
    {
      id: "find-muscle",
      title: "Xác định cơ sàn chậu",
      description: "Bước đầu tiên: tìm đúng nhóm cơ. Thử dừng dòng nước khi đi tiểu — đó chính là cơ sàn chậu.",
      image: CDN.findMuscle,
    },
    {
      id: "basic-squeeze",
      title: "Siết cơ bản",
      description: "Siết cơ sàn chậu hướng lên trên trong 3-5 giây. Giữ bụng, đùi, mông thả lỏng hoàn toàn.",
      image: CDN.squeeze,
    },
    {
      id: "endurance-hold",
      title: "Giữ bền",
      description: "Siết và giữ nguyên lực trong 5-15 giây. Hít thở đều, không nín thở.",
      image: CDN.endurance,
    },
    {
      id: "quick-squeeze",
      title: "Siết nhanh",
      description: "Siết-thả nhanh liên tục trong 2 giây mỗi lần. Rèn luyện phản xạ và tốc độ co cơ.",
      image: CDN.quickSqueeze,
    },
    {
      id: "breathing",
      title: "Phối hợp hô hấp",
      description: "Thở ra khi siết, hít vào khi thả. Phối hợp nhịp thở giúp tăng hiệu quả bài tập lên 40%.",
      image: CDN.breathing,
    },
    {
      id: "posture",
      title: "Tư thế đúng",
      description: "Ngồi thẳng lưng, hai chân đặt phẳng trên sàn. Không khom lưng khi tập.",
      image: CDN.posture,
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
          <div className="aspect-[16/9] relative overflow-hidden">
            <img
              src={tech.image}
              alt={tech.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, oklch(0.10 0.025 240 / 0.9) 0%, transparent 50%)",
              }}
            />
            <div className="absolute bottom-3 left-3">
              <h3
                className="text-sm font-bold font-display"
                style={{ color: "oklch(0.92 0.01 240)" }}
              >
                {tech.title}
              </h3>
            </div>
          </div>
          <div className="p-3">
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              {tech.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
