/**
 * DESIGN: Deep Current — Ocean Depth / Men's Health Platform
 * ExerciseGuide: Shows HIGH-QUALITY AI-generated exercise illustrations during training.
 * Images show anatomical body postures with muscle highlights and directional arrows.
 * Uses CDN images tied to webdev project lifecycle (persistent).
 */
import { motion, AnimatePresence } from "framer-motion";

type StepType = "squeeze" | "hold" | "relax" | "rest" | "inhale" | "exhale" | "active" | "pause";

// ★ AI-Generated exercise images — high quality, anatomical style
const EXERCISE_IMAGES: Record<string, string> = {
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-squeeze-WgDK6M3gSHe9Bepx7s8qYR.webp",
  hold: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-hold-6e4eojYXs8UcgocAUzYuNF.webp",
  relax: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-relax-nAHwgKCHa7sCL3xsfE9dm5.webp",
  rest: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-rest-jFQG87DndqnGyNayQaDntu.webp",
  inhale: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-aW5W4sBhtGTkj7gTUke4TT.webp",
  exhale: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-aW5W4sBhtGTkj7gTUke4TT.webp",
  active: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-bridge-BdrMZxwR8AE4NFLuNEL2A7.webp",
  pause: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-meditation-erR3tfTAaSddqrQCvmLAYz.webp",
};

// Gallery images for Learn page
export const TECHNIQUE_IMAGES = {
  anatomy: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-anatomy-bkQYjHEojREeCLyad34XBZ.webp",
  squeeze: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-squeeze-WgDK6M3gSHe9Bepx7s8qYR.webp",
  hold: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-hold-6e4eojYXs8UcgocAUzYuNF.webp",
  quick: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-quick-jwN6U8kKqwPrrvWvsxCYN4.webp",
  staircase: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-staircase-3aycjB9FGEvJih9Lumkvm6.webp",
  breathing: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-breathing-aW5W4sBhtGTkj7gTUke4TT.webp",
  bridge: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-bridge-BdrMZxwR8AE4NFLuNEL2A7.webp",
  relax: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-relax-nAHwgKCHa7sCL3xsfE9dm5.webp",
  meditation: "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/ex-meditation-erR3tfTAaSddqrQCvmLAYz.webp",
};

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
    "Siết cơ sàn chậu hướng LÊN TRÊN ↑",
    "Giữ bụng, đùi, mông thả lỏng hoàn toàn",
    "Tưởng tượng đang nâng vùng đáy chậu lên",
  ],
  hold: [
    "Duy trì lực siết ổn định 🔒",
    "Hít thở đều, KHÔNG nín thở",
    "Giữ nguyên cường độ, đừng để cơ chùng",
  ],
  relax: [
    "Thả lỏng hoàn toàn cơ sàn chậu ↓",
    "Cảm nhận cơ giãn ra từ từ",
    "Hít vào nhẹ nhàng, thư giãn toàn thân",
  ],
  rest: [
    "Hít thở sâu, chuẩn bị cho lần tiếp",
    "Thả lỏng toàn bộ cơ thể",
    "Tập trung vào nhịp thở đều đặn",
  ],
  inhale: [
    "Hít vào SÂU qua mũi ↓",
    "Phình bụng ra, phổi mở rộng",
    "Cảm nhận năng lượng tràn vào cơ thể",
  ],
  exhale: [
    "Thở ra TỪ TỪ qua miệng ↑",
    "Xẹp bụng, đẩy hết khí ra",
    "Thả lỏng vai và cổ",
  ],
  active: [
    "Thực hiện động tác theo hình minh họa",
    "Giữ form đúng, không vội vàng",
    "Phối hợp hơi thở với chuyển động",
  ],
  pause: [
    "Nghỉ ngắn, phục hồi năng lượng",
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
  const imageUrl = EXERCISE_IMAGES[stepType] || EXERCISE_IMAGES.squeeze;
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
          {/* ★ LARGE Image Container — Full width */}
          <div
            className="relative w-full rounded-2xl overflow-hidden mx-auto"
            style={{
              boxShadow: isActive
                ? "0 0 40px oklch(0.72 0.15 195 / 0.2), 0 8px 32px oklch(0 0 0 / 0.4)"
                : "0 0 20px oklch(0.45 0.06 220 / 0.1), 0 8px 32px oklch(0 0 0 / 0.3)",
              border: isActive
                ? "2px solid oklch(0.72 0.15 195 / 0.25)"
                : "2px solid oklch(0.22 0.03 240 / 0.3)",
            }}
          >
            {/* ★ HIGH-QUALITY AI Image — Full width, auto height */}
            <img
              src={imageUrl}
              alt={label}
              className="w-full h-auto object-cover"
              style={{
                maxHeight: "360px",
                objectPosition: "center",
              }}
              loading="eager"
            />

            {/* Label badge — top left */}
            <div className="absolute top-3 left-3 z-20">
              <div
                className="px-4 py-2 rounded-xl backdrop-blur-md"
                style={{
                  background: isActive
                    ? "oklch(0.10 0.04 195 / 0.7)"
                    : "oklch(0.10 0.02 240 / 0.7)",
                  border: isActive
                    ? "1px solid oklch(0.72 0.15 195 / 0.3)"
                    : "1px solid oklch(0.45 0.06 220 / 0.2)",
                }}
              >
                <p
                  className="text-sm font-bold tracking-[0.2em]"
                  style={{
                    fontFamily: "'Outfit', system-ui",
                    color: isActive
                      ? "oklch(0.90 0.12 195)"
                      : "oklch(0.75 0.04 220)",
                  }}
                >
                  {label}
                </p>
              </div>
            </div>

            {/* Breathing cue — bottom overlay */}
            <div className="absolute bottom-3 left-3 right-3 z-20">
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg backdrop-blur-md"
                style={{
                  background: "oklch(0.08 0.02 240 / 0.75)",
                }}
              >
                <motion.div
                  animate={{
                    scale:
                      stepType === "squeeze" || stepType === "inhale" || stepType === "active"
                        ? [1, 0.5, 1]
                        : stepType === "relax" || stepType === "exhale"
                        ? [0.5, 1, 0.5]
                        : [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: "oklch(0.72 0.15 195 / 0.8)" }}
                />
                <p
                  className="text-sm font-semibold"
                  style={{ color: "oklch(0.88 0.08 195)" }}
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

          {/* ★ Text Instructions Below — Larger, clearer */}
          <div className="mt-4 px-2">
            <div className="space-y-2">
              {instructions.map((instruction, i) => (
                <motion.div
                  key={`${stepType}-${i}`}
                  initial={animate ? { opacity: 0, x: -10 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1.5"
                    style={{
                      background: isActive
                        ? "oklch(0.72 0.15 195 / 0.7)"
                        : "oklch(0.45 0.06 220 / 0.5)",
                    }}
                  />
                  <p
                    className="text-[15px] leading-relaxed font-medium"
                    style={{
                      color: isActive
                        ? "oklch(0.82 0.06 195)"
                        : "oklch(0.58 0.03 240)",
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
 * Full infographic gallery showing all exercise techniques — using AI-generated images
 */
export function ExerciseInfographicGallery() {
  const techniques = [
    {
      id: "find-muscle",
      title: "Xác định cơ sàn chậu",
      description: "Bước đầu tiên: tìm đúng nhóm cơ. Thử dừng dòng nước khi đi tiểu — đó chính là cơ sàn chậu.",
      image: TECHNIQUE_IMAGES.anatomy,
    },
    {
      id: "basic-squeeze",
      title: "Siết cơ bản",
      description: "Siết cơ sàn chậu hướng lên trên trong 3-5 giây. Giữ bụng, đùi, mông thả lỏng hoàn toàn.",
      image: TECHNIQUE_IMAGES.squeeze,
    },
    {
      id: "endurance-hold",
      title: "Giữ bền",
      description: "Siết và giữ nguyên lực trong 5-15 giây. Hít thở đều, không nín thở.",
      image: TECHNIQUE_IMAGES.hold,
    },
    {
      id: "quick-squeeze",
      title: "Siết nhanh",
      description: "Siết-thả nhanh liên tục trong 2 giây mỗi lần. Rèn luyện phản xạ và tốc độ co cơ.",
      image: TECHNIQUE_IMAGES.quick,
    },
    {
      id: "staircase",
      title: "Bậc thang cường độ",
      description: "Tăng dần lực siết theo 5 bậc: 25% → 50% → 75% → 90% → 100%. Rồi giảm dần.",
      image: TECHNIQUE_IMAGES.staircase,
    },
    {
      id: "breathing",
      title: "Phối hợp hô hấp",
      description: "Thở ra khi siết, hít vào khi thả. Phối hợp nhịp thở giúp tăng hiệu quả bài tập lên 40%.",
      image: TECHNIQUE_IMAGES.breathing,
    },
    {
      id: "bridge",
      title: "Cầu mông (Glute Bridge)",
      description: "Nằm ngửa, gập gối, nâng hông lên. Kết hợp siết cơ sàn chậu khi nâng — tăng sức mạnh toàn vùng.",
      image: TECHNIQUE_IMAGES.bridge,
    },
    {
      id: "relax",
      title: "Kỹ thuật thả lỏng",
      description: "Thả lỏng hoàn toàn cơ sàn chậu sau mỗi lần siết. Pha thả lỏng quan trọng không kém pha siết.",
      image: TECHNIQUE_IMAGES.relax,
    },
    {
      id: "meditation",
      title: "Thiền định & thư giãn",
      description: "Kết hợp thiền với bài tập Kegel giúp giảm stress, tăng testosterone tự nhiên.",
      image: TECHNIQUE_IMAGES.meditation,
    },
  ];

  return (
    <div className="space-y-4">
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
          {/* ★ Large AI-generated image on top */}
          <div className="w-full overflow-hidden">
            <img
              src={tech.image}
              alt={tech.title}
              className="w-full h-auto object-cover"
              style={{ maxHeight: "280px", objectPosition: "center" }}
              loading="lazy"
            />
          </div>
          {/* Text below */}
          <div className="p-4">
            <h3
              className="text-base font-bold mb-1.5"
              style={{ color: "oklch(0.92 0.01 240)", fontFamily: "'Outfit', system-ui" }}
            >
              {tech.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {tech.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
