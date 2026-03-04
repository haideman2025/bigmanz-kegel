/**
 * Post-Training Product Recommendation CTA
 * Shows contextual product recommendation after completing a training session.
 * - Kegel exercises → recommend F1 Gel
 * - Advanced level → recommend C1 Spray
 * - High streak → recommend Combo
 * Includes share achievement button for viral loop.
 */
import { motion } from "framer-motion";
import { ExternalLink, Share2, Droplets, Zap, Gift, Trophy, Flame } from "lucide-react";

const BIGMANZ_URL = "https://bigmanz.vn";

interface PostTrainingCTAProps {
  programId: string;
  programName: string;
  streak: number;
  totalSessions: number;
  duration: number;
  reps: number;
}

type RecommendationType = "f1" | "c1" | "combo" | "streak";

function getRecommendation(
  programId: string,
  streak: number,
  totalSessions: number
): { type: RecommendationType; title: string; desc: string; cta: string; url: string; color: string; icon: React.ReactNode } {
  // High streak users → Combo
  if (streak >= 7 || totalSessions >= 14) {
    return {
      type: "combo",
      title: "DEPTH COMBO",
      desc: `Streak ${streak} ngày! Nâng cấp với combo F1 + C1 để tối ưu kết quả tập luyện.`,
      cta: "Xem Combo tiết kiệm",
      url: BIGMANZ_URL,
      color: "oklch(0.80 0.12 80)",
      icon: <Gift className="w-5 h-5" />,
    };
  }

  // Advanced programs → C1 Spray
  const advancedPrograms = ["midnight", "hadal", "abyss", "deep"];
  if (advancedPrograms.includes(programId)) {
    return {
      type: "c1",
      title: "C1 DEPTH CONTROL",
      desc: "Bạn đang ở cấp độ nâng cao. C1 Spray giúp tăng cường kiểm soát, phối hợp hoàn hảo với bài tập này.",
      cta: "Tìm hiểu C1 Spray",
      url: `${BIGMANZ_URL}#c1`,
      color: "oklch(0.65 0.18 20)",
      icon: <Zap className="w-5 h-5" />,
    };
  }

  // Default → F1 Gel
  return {
    type: "f1",
    title: "F1 DEPTH FOUNDATION",
    desc: "Bôi F1 Gel trước khi tập Kegel giúp tăng lưu thông máu và cảm nhận cơ sàn chậu rõ hơn.",
    cta: "Tìm hiểu F1 Gel",
    url: `${BIGMANZ_URL}#f1`,
    color: "oklch(0.72 0.15 195)",
    icon: <Droplets className="w-5 h-5" />,
  };
}

export default function PostTrainingCTA({
  programId,
  programName,
  streak,
  totalSessions,
  duration,
  reps,
}: PostTrainingCTAProps) {
  const rec = getRecommendation(programId, streak, totalSessions);

  const handleShare = async () => {
    const shareText = `Vừa hoàn thành ${programName} trên DEPTH TRAINING! ${streak > 1 ? `Streak ${streak} ngày liên tiếp.` : ""} Tập luyện sức khỏe nam giới miễn phí tại bigmanz.vn/app`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "DEPTH TRAINING - BIG MANZ",
          text: shareText,
          url: "https://bigmanz.vn/app",
        });
      } catch {
        // User cancelled share
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        // Could show a toast here
      } catch {
        // Fallback: open Facebook share dialog
        window.open(
          `https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=${encodeURIComponent("https://bigmanz.vn/app")}`,
          "_blank",
          "width=600,height=400"
        );
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="w-full max-w-[320px] mt-6 space-y-3"
    >
      {/* Streak milestone celebration */}
      {(streak === 3 || streak === 7 || streak === 14 || streak === 30) && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, type: "spring" }}
          className="rounded-xl p-3 text-center"
          style={{
            background: "oklch(0.80 0.12 80 / 0.08)",
            border: "1px solid oklch(0.80 0.12 80 / 0.2)",
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <Trophy className="w-4 h-4" style={{ color: "oklch(0.80 0.12 80)" }} />
            <span className="text-[12px] font-bold font-display" style={{ color: "oklch(0.80 0.12 80)" }}>
              MILESTONE!
            </span>
          </div>
          <p className="text-[11px] text-foreground/70">
            {streak} ngày liên tiếp! Bạn thuộc top {streak >= 14 ? "5%" : streak >= 7 ? "15%" : "30%"} người dùng kiên trì nhất.
          </p>
        </motion.div>
      )}

      {/* Product recommendation */}
      <a
        href={rec.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl overflow-hidden active:scale-[0.98] transition-transform"
        style={{
          background: `${rec.color}06`,
          border: `1px solid ${rec.color}20`,
        }}
      >
        <div className="p-3.5">
          <div className="flex items-center gap-2.5 mb-2">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: `${rec.color}12`,
                border: `1px solid ${rec.color}25`,
              }}
            >
              <div style={{ color: rec.color }}>{rec.icon}</div>
            </div>
            <div>
              <p className="text-[11px] font-bold font-display" style={{ color: rec.color }}>
                {rec.title}
              </p>
              <p className="text-[9px] text-muted-foreground/60 font-display">GỢI Ý TỪ DEPTH COACH™</p>
            </div>
          </div>
          <p className="text-[11px] text-foreground/60 leading-relaxed">{rec.desc}</p>
        </div>
        <div
          className="flex items-center justify-between px-3.5 py-2.5"
          style={{
            background: `${rec.color}06`,
            borderTop: `1px solid ${rec.color}12`,
          }}
        >
          <span className="text-[11px] font-semibold font-display" style={{ color: rec.color }}>
            {rec.cta}
          </span>
          <ExternalLink className="w-3.5 h-3.5" style={{ color: rec.color }} />
        </div>
      </a>

      {/* Share achievement */}
      <button
        onClick={handleShare}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-medium font-display transition-all active:scale-[0.97]"
        style={{
          background: "oklch(0.15 0.03 240)",
          border: "1px solid oklch(0.25 0.03 240 / 0.5)",
          color: "oklch(0.72 0.15 195 / 0.7)",
        }}
      >
        <Share2 className="w-3.5 h-3.5" />
        Chia sẻ thành tích
        {streak > 1 && (
          <span className="flex items-center gap-0.5 text-[10px]" style={{ color: "oklch(0.65 0.18 20 / 0.7)" }}>
            <Flame className="w-3 h-3" /> {streak}
          </span>
        )}
      </button>
    </motion.div>
  );
}
