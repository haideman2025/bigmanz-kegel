/**
 * DESIGN: Deep Current — Ocean Depth Aesthetic
 * Learn page: comprehensive educational content with:
 * - Full infographic gallery of exercise techniques
 * - Posture and position guides with images
 * - Knowledge articles about Kegel benefits
 * - BIG MANZ product integration (MANZ Protocol™)
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  Shield,
  Heart,
  Zap,
  Brain,
  Eye,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { ExerciseInfographicGallery } from "@/components/ExerciseGuide";

const ACHIEVEMENT_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663384433292/9q6sMPn4hVotLCbp8FdcTT/achievement-glow-HNEypzhF3bp4MybgVtLNMi.webp";

type TabId = "guide" | "knowledge";

interface Article {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: string;
  content: string[];
}

const articles: Article[] = [
  {
    id: "what-is-kegel",
    icon: <BookOpen className="w-4 h-4" />,
    title: "Bài tập Kegel là gì?",
    category: "Cơ bản",
    content: [
      "Bài tập Kegel là phương pháp tập luyện nhắm vào nhóm cơ sàn chậu (pelvic floor muscles) — nhóm cơ nằm ở vùng đáy chậu, có vai trò nâng đỡ bàng quang, trực tràng và các cơ quan sinh dục.",
      "Được đặt tên theo bác sĩ Arnold Kegel, người đầu tiên mô tả phương pháp này vào năm 1948. Ban đầu được phát triển cho phụ nữ sau sinh, nhưng nghiên cứu hiện đại đã chứng minh hiệu quả vượt trội cho nam giới.",
      "Cơ sàn chậu giống như một \"võng\" cơ bắp nâng đỡ toàn bộ vùng chậu. Khi nhóm cơ này yếu đi, nó có thể dẫn đến nhiều vấn đề sức khỏe ở nam giới.",
      "Bài tập Kegel đơn giản nhưng cực kỳ hiệu quả: bạn chỉ cần siết (squeeze) và thả (relax) cơ sàn chậu theo nhịp. Không cần thiết bị, không cần phòng tập, và hoàn toàn kín đáo.",
    ],
  },
  {
    id: "benefits-men",
    icon: <Zap className="w-4 h-4" />,
    title: "Lợi ích cho nam giới",
    category: "Sức khỏe",
    content: [
      "Nghiên cứu khoa học đã chứng minh bài tập Kegel mang lại nhiều lợi ích đáng kể cho nam giới:",
      "✦ Cải thiện kiểm soát: Theo nghiên cứu trên BJU International, 82.5% nam giới gặp vấn đề về kiểm soát đã cải thiện đáng kể sau 12 tuần tập Kegel đều đặn.",
      "✦ Tăng cường sức bền: Cơ sàn chậu khỏe mạnh giúp cải thiện sức bền và hiệu suất tổng thể. Đây là nền tảng cho sự tự tin trong mọi khía cạnh.",
      "✦ Hỗ trợ sức khỏe tiết niệu: Giảm nguy cơ tiểu không kiểm soát, đặc biệt quan trọng khi tuổi tác tăng lên.",
      "✦ Cải thiện tuần hoàn máu: Tập luyện đều đặn giúp tăng cường lưu thông máu đến vùng chậu, hỗ trợ sức khỏe tổng thể.",
    ],
  },
  {
    id: "how-to-find",
    icon: <Shield className="w-4 h-4" />,
    title: "Cách xác định cơ sàn chậu",
    category: "Hướng dẫn",
    content: [
      "Bước quan trọng nhất trước khi bắt đầu tập Kegel là xác định đúng nhóm cơ sàn chậu:",
      "Phương pháp 1 — Dừng dòng nước: Khi đi tiểu, thử dừng dòng nước giữa chừng. Nhóm cơ bạn sử dụng để làm điều này chính là cơ sàn chậu. (Chỉ dùng để xác định, không tập thường xuyên khi đi tiểu.)",
      "Phương pháp 2 — Co rút: Tưởng tượng bạn đang cố nhịn xì hơi. Cảm giác co thắt ở vùng hậu môn và đáy chậu chính là cơ sàn chậu đang hoạt động.",
      "Phương pháp 3 — Nâng lên: Tưởng tượng bạn đang \"nâng\" vùng đáy chậu lên phía trong cơ thể.",
      "⚠ Lưu ý: Khi tập Kegel, KHÔNG siết cơ bụng, đùi hoặc mông. Chỉ tập trung vào cơ sàn chậu. Hít thở bình thường, không nín thở.",
    ],
  },
  {
    id: "tips",
    icon: <Brain className="w-4 h-4" />,
    title: "Mẹo tập hiệu quả",
    category: "Nâng cao",
    content: [
      "Để đạt hiệu quả tối đa từ bài tập Kegel, hãy áp dụng những nguyên tắc sau:",
      "✦ Kiên trì là chìa khóa: Cần 4-6 tuần tập đều đặn để thấy cải thiện đáng kể, và 3 tháng để đạt hiệu quả tối ưu.",
      "✦ Tập đúng cách: Chất lượng quan trọng hơn số lượng. 10 lần siết đúng cách hiệu quả hơn 50 lần siết sai.",
      "✦ Tập mọi lúc mọi nơi: Bạn có thể tập khi ngồi làm việc, lái xe, xem TV, hoặc trước khi ngủ — hoàn toàn kín đáo.",
      "✦ Kết hợp với MANZ Protocol™: Bài tập Kegel là bước SUSTAIN — kết hợp với F1 Gel (BUILD) và C1 Spray (PERFORM) để đạt kết quả toàn diện.",
      "✦ Theo dõi tiến trình: Sử dụng ứng dụng này để ghi lại mỗi phiên tập. Nhìn thấy streak tăng lên sẽ giúp bạn duy trì động lực.",
    ],
  },
  {
    id: "manz-protocol",
    icon: <Heart className="w-4 h-4" />,
    title: "MANZ Protocol™",
    category: "BIG MANZ",
    content: [
      "MANZ Protocol™ là hệ thống toàn diện được thiết kế bởi BIG MANZ:",
      "① CLEAN — Vệ sinh đúng cách. Nền tảng của mọi thứ bắt đầu từ sự sạch sẽ.",
      "② BUILD — Xây dựng nền tảng với F1 Depth Foundation Gel. Sử dụng hàng ngày trong 3-5 tuần.",
      "③ PERFORM — Kiểm soát với C1 Depth Control Spray. Sử dụng khi cần để tự tin trong những khoảnh khắc quan trọng.",
      "④ SUSTAIN — Duy trì bằng kỷ luật. Bài tập Kegel hàng ngày chính là bước này.",
      "Khi kết hợp cả 4 bước: sản phẩm hỗ trợ từ bên ngoài (F1 + C1) kết hợp với tập luyện từ bên trong (Kegel) = kết quả bền vững.",
    ],
  },
];

export default function Learn() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("guide");

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-4">
        <div className="flex items-center gap-3 mb-1">
          <BookOpen className="w-5 h-5 text-[oklch(0.72_0.15_195)]" />
          <h1 className="text-xl font-bold text-foreground font-display">
            Kiến Thức
          </h1>
        </div>
        <p className="text-muted-foreground text-sm">
          Hiểu sâu hơn để tập hiệu quả hơn.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="px-4 mb-4">
        <div
          className="flex rounded-xl p-1"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <button
            onClick={() => setActiveTab("guide")}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium font-display transition-all duration-300"
            style={{
              background:
                activeTab === "guide"
                  ? "oklch(0.72 0.15 195 / 0.12)"
                  : "transparent",
              color:
                activeTab === "guide"
                  ? "oklch(0.72 0.15 195)"
                  : "oklch(0.55 0.03 240)",
              border:
                activeTab === "guide"
                  ? "1px solid oklch(0.72 0.15 195 / 0.2)"
                  : "1px solid transparent",
            }}
          >
            <Eye className="w-3.5 h-3.5" />
            Hướng dẫn
          </button>
          <button
            onClick={() => setActiveTab("knowledge")}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium font-display transition-all duration-300"
            style={{
              background:
                activeTab === "knowledge"
                  ? "oklch(0.72 0.15 195 / 0.12)"
                  : "transparent",
              color:
                activeTab === "knowledge"
                  ? "oklch(0.72 0.15 195)"
                  : "oklch(0.55 0.03 240)",
              border:
                activeTab === "knowledge"
                  ? "1px solid oklch(0.72 0.15 195 / 0.2)"
                  : "1px solid transparent",
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Kiến thức
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "guide" ? (
          <motion.div
            key="guide"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Infographic Gallery */}
            <div className="px-4">
              <ExerciseInfographicGallery />
            </div>

            {/* Quick Tips Card */}
            <div className="px-4 mt-6">
              <div
                className="rounded-xl p-4"
                style={{
                  background: "oklch(0.72 0.15 195 / 0.05)",
                  border: "1px solid oklch(0.72 0.15 195 / 0.15)",
                }}
              >
                <p
                  className="text-xs font-bold font-display tracking-wider uppercase mb-3"
                  style={{ color: "oklch(0.72 0.15 195)" }}
                >
                  Mẹo quan trọng
                </p>
                <div className="space-y-2.5">
                  {[
                    "Không siết cơ bụng, đùi hoặc mông — chỉ tập trung cơ sàn chậu",
                    "Hít thở bình thường, không nín thở khi tập",
                    "Tập 3 lần/ngày, mỗi lần 5 phút để đạt hiệu quả tối ưu",
                    "Kết hợp với MANZ Protocol™ để tăng hiệu quả gấp đôi",
                  ].map((tip, i) => (
                    <div key={i} className="flex gap-2.5 items-start">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          background: "oklch(0.72 0.15 195 / 0.15)",
                        }}
                      >
                        <span
                          className="text-[9px] font-bold font-number"
                          style={{ color: "oklch(0.72 0.15 195)" }}
                        >
                          {i + 1}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-[12px] leading-relaxed">
                        {tip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="knowledge"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Featured Card */}
            <div className="px-4 mb-4">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl"
                style={{ border: "1px solid oklch(0.72 0.15 195 / 0.2)" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-25"
                  style={{ backgroundImage: `url(${ACHIEVEMENT_IMG})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
                <div className="relative p-5">
                  <p
                    className="text-xs font-medium tracking-[0.2em] uppercase font-display mb-2"
                    style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
                  >
                    ENDURANCE HAS DEPTH
                  </p>
                  <h2 className="text-foreground text-lg font-bold font-display leading-tight">
                    Sức mạnh thực sự
                    <br />
                    đến từ chiều sâu
                  </h2>
                  <p className="text-muted-foreground text-xs mt-2 leading-relaxed max-w-[260px]">
                    Chỉ 5 phút mỗi ngày. Kiên trì tập luyện Kegel kết hợp MANZ
                    Protocol™ để đạt kết quả toàn diện.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Articles */}
            <div className="px-4 space-y-2">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <button
                    onClick={() =>
                      setExpandedId(
                        expandedId === article.id ? null : article.id
                      )
                    }
                    className="w-full text-left"
                  >
                    <div
                      className="rounded-xl p-4 transition-all duration-300"
                      style={{
                        background: "oklch(0.13 0.025 240)",
                        border:
                          expandedId === article.id
                            ? "1px solid oklch(0.72 0.15 195 / 0.25)"
                            : "1px solid oklch(0.22 0.03 240 / 0.5)",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{
                              background: "oklch(0.72 0.15 195 / 0.1)",
                              color: "oklch(0.72 0.15 195)",
                            }}
                          >
                            {article.icon}
                          </div>
                          <div>
                            <p className="text-foreground text-sm font-medium font-display">
                              {article.title}
                            </p>
                            <p className="text-muted-foreground text-[10px] mt-0.5">
                              {article.category}
                            </p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-muted-foreground transition-transform duration-300 flex-shrink-0 ${
                            expandedId === article.id ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      <AnimatePresence>
                        {expandedId === article.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div
                              className="pt-3.5 mt-3.5 space-y-3"
                              style={{
                                borderTop:
                                  "1px solid oklch(0.22 0.03 240 / 0.4)",
                              }}
                            >
                              {article.content.map((paragraph, i) => (
                                <p
                                  key={i}
                                  className="text-muted-foreground text-[13px] leading-relaxed"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* BIG MANZ CTA */}
            <div className="px-4 mt-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.3 }}
                className="rounded-2xl p-5 text-center"
                style={{
                  background: "oklch(0.12 0.02 240)",
                  border: "1px solid oklch(0.22 0.03 240 / 0.4)",
                }}
              >
                <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase font-display mb-2">
                  BIG MANZ — FOR THE BIG THINGS
                </p>
                <p className="text-foreground text-sm font-medium leading-relaxed">
                  Kết hợp Kegel Training với
                  <br />
                  CORE DEPTH SYSTEM
                </p>
                <a
                  href="https://bigmanz.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl text-sm font-medium font-display transition-all active:scale-[0.97]"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.1)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.25)",
                    color: "oklch(0.72 0.15 195)",
                  }}
                >
                  Tìm hiểu thêm
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
