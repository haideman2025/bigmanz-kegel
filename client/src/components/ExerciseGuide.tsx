/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * ExerciseGuide: Shows LARGE medical-style infographic illustrations during training.
 * Full-width images with clear text instructions overlay.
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
};

// Breathing cues
const BREATHING: Record<string, string> = {
  squeeze: "↗ Thở ra khi siết",
  hold: "↔ Thở đều, nhẹ nhàng",
  relax: "↙ Hít vào khi thả",
  rest: "○ Hít sâu... thở ra...",
};

interface TrainingGuideProps {
  stepType: "squeeze" | "hold" | "relax" | "rest";
  animate?: boolean;
}

/**
 * LARGE training guide — shows full-width image + text instructions
 * This is the main component shown during active training
 */
export default function ExerciseGuide({
  stepType,
  animate = true,
}: TrainingGuideProps) {
  const imgSrc = STEP_IMAGES[stepType] || STEP_IMAGES.rest;
  const label = LABELS[stepType] || "";
  const instructions = INSTRUCTIONS[stepType] || [];
  const breathing = BREATHING[stepType] || "";
  const isActive = stepType === "squeeze" || stepType === "hold";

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
            className="relative w-full aspect-[4/3] max-h-[240px] rounded-2xl overflow-hidden mx-auto"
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

            {/* Gradient overlay for text readability */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.06 0.025 240 / 0.85) 0%, oklch(0.06 0.025 240 / 0.3) 40%, transparent 60%)",
              }}
            />

            {/* Label badge on image */}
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

            {/* Breathing cue on image */}
            <div className="absolute bottom-3 left-3 right-3">
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center gap-2"
              >
                <motion.div
                  animate={{
                    scale:
                      stepType === "squeeze"
                        ? [1, 0.6, 1]
                        : stepType === "relax"
                        ? [0.6, 1, 0.6]
                        : [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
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
 * Full infographic gallery showing all exercise techniques with images
 */
export function ExerciseInfographicGallery() {
  const techniques = [
    {
      id: "find-muscle",
      title: "Xác định cơ sàn chậu",
      description:
        "Bước đầu tiên: tìm đúng nhóm cơ. Thử dừng dòng nước khi đi tiểu — đó chính là cơ sàn chậu.",
      image: PROGRAM_IMAGES["find-muscle"],
    },
    {
      id: "basic-squeeze",
      title: "Siết cơ bản",
      description:
        "Siết cơ sàn chậu hướng lên trên trong 3-5 giây. Giữ bụng, đùi, mông thả lỏng hoàn toàn.",
      image: STEP_IMAGES.squeeze,
    },
    {
      id: "endurance-hold",
      title: "Giữ bền",
      description:
        "Siết và giữ nguyên lực trong 5-15 giây. Hít thở đều, không nín thở. Đây là bài tập xây dựng sức bền.",
      image: PROGRAM_IMAGES["endurance-hold"],
    },
    {
      id: "quick-squeeze",
      title: "Siết nhanh",
      description:
        "Siết-thả nhanh liên tục trong 2 giây mỗi lần. Rèn luyện phản xạ và tốc độ co cơ.",
      image: PROGRAM_IMAGES["quick-squeeze"],
    },
    {
      id: "staircase",
      title: "Bậc thang",
      description:
        "Tăng dần cường độ siết qua 3 mức: nhẹ → vừa → mạnh. Giữ ở mức mạnh nhất rồi thả từ từ.",
      image: PROGRAM_IMAGES.staircase,
    },
    {
      id: "breathing",
      title: "Phối hợp hô hấp",
      description:
        "Thở ra khi siết, hít vào khi thả. Phối hợp nhịp thở giúp tăng hiệu quả bài tập lên 40%.",
      image: PROGRAM_IMAGES.breathing,
    },
  ];

  const guides = [
    {
      id: "posture",
      title: "Tư thế đúng vs sai",
      description:
        "Ngồi thẳng lưng, hai chân đặt phẳng trên sàn. Không khom lưng hoặc bắt chéo chân khi tập.",
      image: PROGRAM_IMAGES["posture-correct"],
    },
    {
      id: "positions",
      title: "Các tư thế tập luyện",
      description:
        "Bạn có thể tập Kegel ở 3 tư thế: nằm ngửa (dễ nhất), ngồi ghế, và đứng (khó nhất).",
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
              className="rounded-xl overflow-hidden"
              style={{
                background: "oklch(0.13 0.025 240)",
                border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              {/* Large image on top */}
              <div className="w-full h-44 overflow-hidden">
                <img
                  src={tech.image}
                  alt={tech.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <p className="text-foreground text-[14px] font-semibold font-display leading-tight">
                  {tech.title}
                </p>
                <p className="text-muted-foreground text-[12px] leading-relaxed mt-1.5">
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
              <div className="h-48 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <p className="text-foreground text-[14px] font-semibold font-display">
                  {guide.title}
                </p>
                <p className="text-muted-foreground text-[12px] leading-relaxed mt-1.5">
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
