/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * ExerciseGuide: Shows medical-style infographic illustrations during training.
 * Maps each exercise step type to a relevant anatomical illustration.
 * Provides detailed on-screen text instructions for each step.
 */
import { motion, AnimatePresence } from "framer-motion";

// Medical infographic illustrations mapped to exercise states
const STEP_IMAGES: Record<string, string> = {
  squeeze:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step2-squeeze-5EWVmAqnHqkKCBPDDJsNfQ.webp",
  hold:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step3-hold-3rnHKU8gYTTFMrqzBaJJRE.webp",
  relax:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step4-relax-5YPXDTrVpqJgRfHKdZk5Uc.webp",
  rest:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step5-breathing-9GjJrWyFVPFjYHEFxVxHY5.webp",
};

// Program-specific illustrations
export const PROGRAM_IMAGES: Record<string, string> = {
  "find-muscle":
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step1-find-muscle-d3Vu5oqzVWpxjbXFgpxVrQ.webp",
  "quick-squeeze":
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-quick-squeeze-nrdc45tRGVSqgRNBNNHqJc.webp",
  "endurance-hold":
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-endurance-hold-5W7vXtjLve5guy9n87agBj.webp",
  staircase:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-staircase-HmhcDU5xMCjfJfdWmoUYNF.webp",
  "posture-correct":
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-posture-correct-cEgxA5jAf3iRvs4Lm4TE9L.webp",
  "positions-guide":
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-positions-guide-HJJ5XhdeaKmbvg7nYodBtL.webp",
  breathing:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/kegel-step5-breathing-9GjJrWyFVPFjYHEFxVxHY5.webp",
};

const LABELS: Record<string, string> = {
  squeeze: "SIẾT CHẶT",
  hold: "GIỮ",
  relax: "THẢ LỎNG",
  rest: "NGHỈ",
};

// Detailed on-screen instructions for each step type
const INSTRUCTIONS: Record<string, string> = {
  squeeze: "Siết cơ sàn chậu hướng lên trên — giữ bụng, đùi, mông thả lỏng",
  hold: "Duy trì lực siết ổn định — hít thở đều, không nín thở",
  relax: "Thả lỏng hoàn toàn — cảm nhận cơ giãn ra từ từ",
  rest: "Hít thở sâu, chuẩn bị cho lần lặp tiếp theo",
};

// Breathing cues
const BREATHING: Record<string, string> = {
  squeeze: "Thở ra khi siết",
  hold: "Thở đều, nhẹ nhàng",
  relax: "Hít vào khi thả",
  rest: "Hít sâu... thở ra...",
};

interface ExerciseGuideProps {
  stepType: "squeeze" | "hold" | "relax" | "rest";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  showInstruction?: boolean;
  showBreathing?: boolean;
  animate?: boolean;
}

export default function ExerciseGuide({
  stepType,
  size = "md",
  showLabel = true,
  showInstruction = true,
  showBreathing = false,
  animate = true,
}: ExerciseGuideProps) {
  const imgSrc = STEP_IMAGES[stepType] || STEP_IMAGES.rest;
  const label = LABELS[stepType] || "";
  const instruction = INSTRUCTIONS[stepType] || "";
  const breathing = BREATHING[stepType] || "";

  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-28 h-28",
    lg: "w-40 h-40",
  };

  const isActive = stepType === "squeeze" || stepType === "hold";

  return (
    <div className="flex flex-col items-center gap-2">
      <AnimatePresence mode="wait">
        <motion.div
          key={stepType}
          initial={animate ? { opacity: 0, scale: 0.85 } : false}
          animate={{
            opacity: 1,
            scale: isActive ? 1.05 : 1,
          }}
          exit={animate ? { opacity: 0, scale: 0.85 } : undefined}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className={`${sizeClasses[size]} rounded-2xl overflow-hidden relative`}
          style={{
            boxShadow: isActive
              ? "0 0 30px oklch(0.72 0.15 195 / 0.35), 0 0 60px oklch(0.72 0.15 195 / 0.12)"
              : "0 0 15px oklch(0.45 0.06 220 / 0.15)",
            border: isActive
              ? "1.5px solid oklch(0.72 0.15 195 / 0.35)"
              : "1.5px solid oklch(0.22 0.03 240 / 0.4)",
          }}
        >
          <img
            src={imgSrc}
            alt={label}
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Glow overlay for active states */}
          {isActive && animate && (
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: [0, 0.2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background:
                  "radial-gradient(circle, oklch(0.72 0.15 195 / 0.25), transparent 70%)",
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {showLabel && (
        <motion.p
          key={`label-${stepType}`}
          initial={animate ? { opacity: 0, y: 5 } : false}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-bold font-display tracking-[0.15em] uppercase"
          style={{
            color: isActive
              ? "oklch(0.72 0.15 195)"
              : "oklch(0.50 0.04 220)",
          }}
        >
          {label}
        </motion.p>
      )}

      {showInstruction && (
        <AnimatePresence mode="wait">
          <motion.p
            key={`inst-${stepType}`}
            initial={animate ? { opacity: 0, y: 3 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={animate ? { opacity: 0, y: -3 } : undefined}
            transition={{ duration: 0.3 }}
            className="text-[11px] text-center max-w-[220px] leading-relaxed"
            style={{
              color: isActive
                ? "oklch(0.80 0.06 195)"
                : "oklch(0.55 0.03 240)",
            }}
          >
            {instruction}
          </motion.p>
        </AnimatePresence>
      )}

      {showBreathing && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`breath-${stepType}`}
            initial={animate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={animate ? { opacity: 0 } : undefined}
            className="flex items-center gap-1.5 mt-1"
          >
            <motion.div
              animate={{
                scale: stepType === "squeeze" || stepType === "relax" ? [1, 1.3, 1] : [1, 1.1, 1],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-2 h-2 rounded-full"
              style={{ background: "oklch(0.72 0.15 195 / 0.5)" }}
            />
            <p
              className="text-[10px] italic"
              style={{ color: "oklch(0.60 0.06 195)" }}
            >
              {breathing}
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

/**
 * Full infographic gallery showing all exercise techniques with images
 */
export function ExerciseInfographicGallery() {
  const techniques = [
    {
      id: "find-muscle",
      title: "Xác định cơ sàn chậu",
      description: "Bước đầu tiên: tìm đúng nhóm cơ. Thử dừng dòng nước khi đi tiểu — đó chính là cơ sàn chậu.",
      image: PROGRAM_IMAGES["find-muscle"],
    },
    {
      id: "basic-squeeze",
      title: "Siết cơ bản",
      description: "Siết cơ sàn chậu hướng lên trên trong 3-5 giây. Giữ bụng, đùi, mông thả lỏng hoàn toàn.",
      image: STEP_IMAGES.squeeze,
    },
    {
      id: "endurance-hold",
      title: "Giữ bền",
      description: "Siết và giữ nguyên lực trong 5-15 giây. Hít thở đều, không nín thở. Đây là bài tập xây dựng sức bền.",
      image: PROGRAM_IMAGES["endurance-hold"],
    },
    {
      id: "quick-squeeze",
      title: "Siết nhanh",
      description: "Siết-thả nhanh liên tục trong 2 giây mỗi lần. Rèn luyện phản xạ và tốc độ co cơ.",
      image: PROGRAM_IMAGES["quick-squeeze"],
    },
    {
      id: "staircase",
      title: "Bậc thang",
      description: "Tăng dần cường độ siết qua 3 mức: nhẹ → vừa → mạnh. Giữ ở mức mạnh nhất rồi thả từ từ.",
      image: PROGRAM_IMAGES.staircase,
    },
    {
      id: "breathing",
      title: "Phối hợp hô hấp",
      description: "Thở ra khi siết, hít vào khi thả. Phối hợp nhịp thở giúp tăng hiệu quả bài tập lên 40%.",
      image: PROGRAM_IMAGES.breathing,
    },
  ];

  const guides = [
    {
      id: "posture",
      title: "Tư thế đúng vs sai",
      description: "Ngồi thẳng lưng, hai chân đặt phẳng trên sàn. Không khom lưng hoặc bắt chéo chân khi tập.",
      image: PROGRAM_IMAGES["posture-correct"],
    },
    {
      id: "positions",
      title: "Các tư thế tập luyện",
      description: "Bạn có thể tập Kegel ở 3 tư thế: nằm ngửa (dễ nhất), ngồi ghế, và đứng (khó nhất).",
      image: PROGRAM_IMAGES["positions-guide"],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Technique Cards */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-1 h-4 rounded-full"
            style={{ background: "oklch(0.72 0.15 195)" }}
          />
          <h3 className="text-foreground text-sm font-bold font-display">
            Kỹ thuật tập luyện
          </h3>
        </div>
        <div className="space-y-2.5">
          {techniques.map((tech, index) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="rounded-xl overflow-hidden flex gap-3"
              style={{
                background: "oklch(0.13 0.025 240)",
                border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              <div
                className="w-24 h-24 flex-shrink-0 overflow-hidden"
                style={{
                  borderRight: "1px solid oklch(0.22 0.03 240 / 0.3)",
                }}
              >
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="py-3 pr-3 flex flex-col justify-center">
                <p className="text-foreground text-[13px] font-semibold font-display leading-tight">
                  {tech.title}
                </p>
                <p className="text-muted-foreground text-[11px] leading-relaxed mt-1">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Posture & Position Guides */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-1 h-4 rounded-full"
            style={{ background: "oklch(0.65 0.18 20)" }}
          />
          <h3 className="text-foreground text-sm font-bold font-display">
            Hướng dẫn tư thế
          </h3>
        </div>
        <div className="space-y-2.5">
          {guides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.08 }}
              className="rounded-xl overflow-hidden"
              style={{
                background: "oklch(0.13 0.025 240)",
                border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <p className="text-foreground text-[13px] font-semibold font-display">
                  {guide.title}
                </p>
                <p className="text-muted-foreground text-[11px] leading-relaxed mt-1">
                  {guide.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
