/**
 * DESIGN: Deep Current — Men's Health Platform
 * Learn page: 3 tabs - Hướng dẫn (exercise guides), Kiến thức (health articles),
 * Dinh dưỡng (nutrition & lifestyle). Expanded with fertility crisis awareness.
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
  Apple,
  AlertTriangle,
  TrendingDown,
  Dumbbell,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { ExerciseInfographicGallery } from "@/components/ExerciseGuide";

type TabId = "guide" | "knowledge" | "nutrition";

interface Article {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: string;
  content: string[];
}

const healthArticles: Article[] = [
  {
    id: "what-is-kegel",
    icon: <BookOpen className="w-4 h-4" />,
    title: "Bài tập Kegel là gì?",
    category: "Cơ bản",
    content: [
      "Bài tập Kegel là phương pháp tập luyện nhắm vào nhóm cơ sàn chậu (pelvic floor muscles) — nhóm cơ nằm ở vùng đáy chậu, có vai trò nâng đỡ bàng quang, trực tràng và các cơ quan sinh dục.",
      "Được đặt tên theo bác sĩ Arnold Kegel, người đầu tiên mô tả phương pháp này vào năm 1948. Ban đầu được phát triển cho phụ nữ sau sinh, nhưng nghiên cứu hiện đại đã chứng minh hiệu quả vượt trội cho nam giới.",
      "Bài tập Kegel đơn giản nhưng cực kỳ hiệu quả: bạn chỉ cần siết (squeeze) và thả (relax) cơ sàn chậu theo nhịp. Không cần thiết bị, không cần phòng tập, và hoàn toàn kín đáo.",
    ],
  },
  {
    id: "fertility-crisis",
    icon: <AlertTriangle className="w-4 h-4" />,
    title: "Khủng hoảng sinh sản nam giới toàn cầu",
    category: "Cảnh báo",
    content: [
      "Theo nghiên cứu đăng trên Human Reproduction Update (2023), số lượng tinh trùng trung bình ở nam giới đã giảm hơn 50% trong 50 năm qua — từ 101 triệu/ml xuống còn 49 triệu/ml.",
      "Tại Việt Nam, tỉ lệ vô sinh hiếm muộn ở các cặp vợ chồng đã tăng từ 7.7% (2010) lên khoảng 15% (2024), trong đó yếu tố nam giới chiếm 40-50% nguyên nhân.",
      "Nguyên nhân chính: lối sống ít vận động, stress kéo dài, thiếu ngủ, chế độ ăn thiếu dinh dưỡng, tiếp xúc hóa chất, và thói quen ngồi nhiều trước máy tính.",
      "Tập luyện Kegel kết hợp với lối sống lành mạnh đã được chứng minh giúp cải thiện chất lượng tinh trùng, tăng lưu thông máu vùng chậu, và hỗ trợ sức khỏe sinh sản tổng thể.",
    ],
  },
  {
    id: "benefits-men",
    icon: <Zap className="w-4 h-4" />,
    title: "Lợi ích cho nam giới",
    category: "Sức khỏe",
    content: [
      "Nghiên cứu khoa học đã chứng minh bài tập Kegel mang lại nhiều lợi ích đáng kể cho nam giới:",
      "✦ Cải thiện kiểm soát: Theo BJU International, 82.5% nam giới gặp vấn đề về kiểm soát đã cải thiện đáng kể sau 12 tuần tập Kegel đều đặn.",
      "✦ Tăng cường sức bền: Cơ sàn chậu khỏe mạnh giúp cải thiện sức bền và hiệu suất tổng thể.",
      "✦ Hỗ trợ sức khỏe tiết niệu: Giảm nguy cơ tiểu không kiểm soát, đặc biệt quan trọng khi tuổi tác tăng lên.",
      "✦ Cải thiện tuần hoàn máu: Tập luyện đều đặn giúp tăng cường lưu thông máu đến vùng chậu.",
      "✦ Tăng testosterone tự nhiên: Kết hợp Kegel với bài tập thể lực giúp kích thích sản sinh testosterone.",
    ],
  },
  {
    id: "how-to-find",
    icon: <Shield className="w-4 h-4" />,
    title: "Cách xác định cơ sàn chậu",
    category: "Hướng dẫn",
    content: [
      "Bước quan trọng nhất trước khi bắt đầu tập Kegel là xác định đúng nhóm cơ sàn chậu:",
      "Phương pháp 1 — Dừng dòng nước: Khi đi tiểu, thử dừng dòng nước giữa chừng. Nhóm cơ bạn sử dụng chính là cơ sàn chậu. (Chỉ dùng để xác định, không tập khi đi tiểu.)",
      "Phương pháp 2 — Co rút: Tưởng tượng bạn đang cố nhịn xì hơi. Cảm giác co thắt ở vùng hậu môn và đáy chậu chính là cơ sàn chậu.",
      "⚠ Lưu ý: Khi tập Kegel, KHÔNG siết cơ bụng, đùi hoặc mông. Chỉ tập trung vào cơ sàn chậu. Hít thở bình thường.",
    ],
  },
  {
    id: "meditation-benefits",
    icon: <Brain className="w-4 h-4" />,
    title: "Thiền thở & Sức khỏe tinh thần",
    category: "Tâm",
    content: [
      "Stress kéo dài là kẻ thù số 1 của sức khỏe sinh lý nam giới. Cortisol (hormone stress) ức chế trực tiếp sản sinh testosterone.",
      "Box Breathing (thở hộp 4-4-4-4): Kỹ thuật được Navy SEALs sử dụng. Hít 4s → Giữ 4s → Thở 4s → Giữ 4s. Giảm cortisol ngay lập tức.",
      "Wim Hof Method: 30 hơi thở sâu nhanh → giữ hơi → hít sâu giữ 15s. Tăng cường hệ miễn dịch, cải thiện tuần hoàn máu, và tăng năng lượng.",
      "Thiền chánh niệm 5 phút mỗi ngày: Ngồi yên, tập trung vào hơi thở. Giảm stress, cải thiện giấc ngủ, và tăng khả năng tập trung.",
      "Kết hợp thiền thở trước bài tập Kegel giúp tăng nhận thức cơ thể (body awareness), từ đó siết cơ sàn chậu chính xác hơn.",
    ],
  },
  {
    id: "exercise-combo",
    icon: <Dumbbell className="w-4 h-4" />,
    title: "Bài tập thể lực hỗ trợ",
    category: "Thân",
    content: [
      "Ngoài Kegel, các bài tập thể lực sau đây giúp tăng cường sức khỏe vùng chậu và testosterone:",
      "✦ Pelvic Bridge (Nâng hông): Nằm ngửa, co gối, nâng hông lên. Kết hợp siết Kegel khi nâng. 3 hiệp x 15 lần.",
      "✦ Deep Squat (Squat sâu): Squat xuống sâu, giữ 30s. Tăng linh hoạt vùng chậu và sức mạnh chân. 3 hiệp x 10 lần.",
      "✦ Plank + Kegel: Giữ plank 30-60s, đồng thời siết cơ sàn chậu. Tập core và sàn chậu cùng lúc.",
      "✦ Walking/Running: 30 phút đi bộ nhanh hoặc chạy bộ mỗi ngày giúp cải thiện tuần hoàn máu toàn thân.",
      "Lưu ý: Tập thể lực nặng (deadlift, squat nặng) nên kết hợp Kegel để bảo vệ sàn chậu khỏi áp lực quá mức.",
    ],
  },
  {
    id: "manz-protocol",
    icon: <Heart className="w-4 h-4" />,
    title: "MANZ Protocol™",
    category: "BIG MANZ",
    content: [
      "MANZ Protocol™ là hệ thống toàn diện được thiết kế bởi BIG MANZ:",
      "M — Massage: Bôi F1 Depth Foundation Gel massage vùng đáy chậu trước khi tập.",
      "A — Activate: Bài tập Kegel + thể lực theo cấp độ trên ứng dụng DEPTH TRAINING.",
      "N — Nourish: Dinh dưỡng đúng cách, nghỉ ngơi đầy đủ, giảm stress.",
      "Z — Zone: Duy trì streak hàng ngày, đạt trạng thái tối ưu (The Zone).",
      "Khi kết hợp cả 4 bước: sản phẩm hỗ trợ từ bên ngoài (F1 + C1) + tập luyện từ bên trong (Kegel + Thể lực + Thiền) = kết quả bền vững.",
    ],
  },
];

const nutritionArticles: Article[] = [
  {
    id: "testosterone-foods",
    icon: <Apple className="w-4 h-4" />,
    title: "Thực phẩm tăng Testosterone tự nhiên",
    category: "Dinh dưỡng",
    content: [
      "Testosterone là hormone quan trọng nhất cho sức khỏe nam giới. Chế độ ăn đúng có thể tăng testosterone tự nhiên 20-30%:",
      "✦ Trứng: Nguồn cholesterol lành mạnh — nguyên liệu sản sinh testosterone. 2-3 quả/ngày.",
      "✦ Hàu & hải sản: Giàu kẽm (zinc) — khoáng chất thiết yếu cho sản sinh testosterone và tinh trùng.",
      "✦ Rau họ cải (bông cải xanh, cải xoăn): Chứa DIM giúp cân bằng estrogen, gián tiếp tăng testosterone.",
      "✦ Tỏi: Chứa allicin giúp giảm cortisol, từ đó tăng testosterone. 2-3 tép tỏi sống/ngày.",
      "✦ Quả bơ: Giàu chất béo lành mạnh, vitamin B6, và kẽm — bộ ba tăng testosterone.",
      "✦ Hạt bí ngô: Nguồn magiê và kẽm dồi dào. 30g/ngày như snack.",
    ],
  },
  {
    id: "foods-to-avoid",
    icon: <TrendingDown className="w-4 h-4" />,
    title: "Thực phẩm cần tránh",
    category: "Cảnh báo",
    content: [
      "Một số thực phẩm và thói quen có thể làm giảm testosterone và chất lượng tinh trùng:",
      "✗ Đồ uống có cồn: Rượu bia làm giảm testosterone trực tiếp. Hạn chế tối đa 2 ly/tuần.",
      "✗ Đồ ăn chế biến sẵn: Chứa nhiều chất bảo quản, phẩm màu, và trans fat — kẻ thù của testosterone.",
      "✗ Đường tinh luyện: Tăng insulin đột ngột → giảm testosterone. Hạn chế nước ngọt, bánh kẹo.",
      "✗ Đậu nành quá nhiều: Chứa phytoestrogen có thể ảnh hưởng cân bằng hormone nếu dùng quá mức.",
      "✗ Thức ăn nhanh: Giàu trans fat và sodium — giảm chất lượng tinh trùng đến 35% (nghiên cứu Harvard).",
    ],
  },
  {
    id: "lifestyle-habits",
    icon: <Shield className="w-4 h-4" />,
    title: "Thói quen sinh hoạt lành mạnh",
    category: "Lối sống",
    content: [
      "Ngoài tập luyện và dinh dưỡng, các thói quen hàng ngày ảnh hưởng lớn đến sức khỏe sinh lý:",
      "✦ Ngủ 7-8 tiếng/đêm: Testosterone được sản sinh chủ yếu trong giấc ngủ sâu (giai đoạn REM). Thiếu ngủ giảm testosterone 15%.",
      "✦ Tránh ngồi quá lâu: Đứng dậy mỗi 45 phút. Ngồi liên tục tăng nhiệt độ vùng chậu, ảnh hưởng tinh trùng.",
      "✦ Tắm nước mát: Nhiệt độ cao (xông hơi, tắm nóng thường xuyên) làm giảm sản sinh tinh trùng. Tinh hoàn cần nhiệt độ thấp hơn thân nhiệt 2-3°C.",
      "✦ Quản lý stress: Thiền 5 phút/ngày, tập thở, hoặc đi bộ trong thiên nhiên. Cortisol cao = Testosterone thấp.",
      "✦ Hạn chế điện thoại trong túi quần: Sóng điện từ có thể ảnh hưởng chất lượng tinh trùng (nghiên cứu đang được tiếp tục).",
      "✦ Mặc quần lót thoáng mát: Boxer thay vì brief. Giữ nhiệt độ vùng sinh dục ở mức tối ưu.",
    ],
  },
  {
    id: "supplement-guide",
    icon: <Zap className="w-4 h-4" />,
    title: "Bổ sung vi chất quan trọng",
    category: "Dinh dưỡng",
    content: [
      "Các vi chất quan trọng cho sức khỏe sinh lý nam giới:",
      "✦ Kẽm (Zinc): 15-30mg/ngày. Thiếu kẽm là nguyên nhân phổ biến nhất gây giảm testosterone ở nam giới Việt Nam.",
      "✦ Vitamin D: 2000-4000 IU/ngày. 70% người Việt thiếu vitamin D. Phơi nắng 15 phút/ngày hoặc bổ sung.",
      "✦ Magiê: 400mg/ngày. Cải thiện giấc ngủ và hỗ trợ sản sinh testosterone.",
      "✦ Omega-3: 1-2g/ngày từ dầu cá. Giảm viêm, cải thiện chất lượng tinh trùng.",
      "✦ Ashwagandha: 600mg/ngày. Thảo dược Ayurveda được chứng minh tăng testosterone 17% và cải thiện chất lượng tinh trùng.",
      "⚠ Lưu ý: Tham khảo ý kiến bác sĩ trước khi bổ sung. Kết hợp với sản phẩm BIG MANZ để tối ưu hiệu quả.",
    ],
  },
];

export default function Learn() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("guide");

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "guide", label: "Hướng dẫn", icon: <Eye className="w-3.5 h-3.5" /> },
    { id: "knowledge", label: "Kiến thức", icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: "nutrition", label: "Dinh dưỡng", icon: <Apple className="w-3.5 h-3.5" /> },
  ];

  const renderArticles = (articles: Article[]) => (
    <div className="px-4 space-y-2">
      {articles.map((article, index) => (
        <motion.div
          key={article.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: index * 0.05 }}
        >
          <button
            onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
            className="w-full text-left"
          >
            <div
              className="rounded-xl p-4 transition-all duration-300"
              style={{
                background: "oklch(0.13 0.025 240)",
                border: expandedId === article.id
                  ? "1px solid oklch(0.72 0.15 195 / 0.25)"
                  : "1px solid oklch(0.22 0.03 240 / 0.5)",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      background: article.category === "Cảnh báo" ? "oklch(0.65 0.18 20 / 0.1)" : "oklch(0.72 0.15 195 / 0.1)",
                      color: article.category === "Cảnh báo" ? "oklch(0.65 0.18 20)" : "oklch(0.72 0.15 195)",
                    }}
                  >
                    {article.icon}
                  </div>
                  <div>
                    <p className="text-foreground text-sm font-medium font-display">{article.title}</p>
                    <p className="text-muted-foreground text-[10px] mt-0.5">{article.category}</p>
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
                    <div className="pt-3.5 mt-3.5 space-y-3" style={{ borderTop: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
                      {article.content.map((paragraph, i) => (
                        <p key={i} className="text-muted-foreground text-[13px] leading-relaxed">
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
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-3">
        <h1 className="text-xl font-bold text-foreground font-display">Kiến Thức</h1>
        <p className="text-muted-foreground text-xs mt-1">
          Hiểu sâu hơn để sống khỏe hơn
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="px-4 mb-4">
        <div className="flex rounded-xl p-1" style={{ background: "oklch(0.12 0.02 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setExpandedId(null); }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium font-display transition-all duration-300"
              style={{
                background: activeTab === tab.id ? "oklch(0.72 0.15 195 / 0.12)" : "transparent",
                color: activeTab === tab.id ? "oklch(0.72 0.15 195)" : "oklch(0.55 0.03 240)",
                border: activeTab === tab.id ? "1px solid oklch(0.72 0.15 195 / 0.2)" : "1px solid transparent",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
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
            <div className="px-4">
              <ExerciseInfographicGallery />
            </div>

            {/* Quick Tips */}
            <div className="px-4 mt-5">
              <div className="rounded-xl p-4" style={{ background: "oklch(0.72 0.15 195 / 0.05)", border: "1px solid oklch(0.72 0.15 195 / 0.15)" }}>
                <p className="text-xs font-bold font-display tracking-wider uppercase mb-3" style={{ color: "oklch(0.72 0.15 195)" }}>
                  Mẹo quan trọng
                </p>
                <div className="space-y-2.5">
                  {[
                    "Không siết cơ bụng, đùi hoặc mông — chỉ tập trung cơ sàn chậu",
                    "Hít thở bình thường, không nín thở khi tập",
                    "Tập 3 lần/ngày, mỗi lần 5 phút để đạt hiệu quả tối ưu",
                    "Kết hợp với MANZ Protocol™ để tăng hiệu quả",
                  ].map((tip, i) => (
                    <div key={i} className="flex gap-2.5 items-start">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "oklch(0.72 0.15 195 / 0.15)" }}>
                        <span className="text-[9px] font-bold font-number" style={{ color: "oklch(0.72 0.15 195)" }}>{i + 1}</span>
                      </div>
                      <p className="text-muted-foreground text-[12px] leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : activeTab === "knowledge" ? (
          <motion.div
            key="knowledge"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Fertility Crisis Alert Banner */}
            <div className="px-4 mb-4">
              <div
                className="rounded-2xl p-4"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.18 20 / 0.08), oklch(0.14 0.025 240))",
                  border: "1px solid oklch(0.65 0.18 20 / 0.2)",
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.65 0.18 20 / 0.1)", border: "1px solid oklch(0.65 0.18 20 / 0.2)" }}>
                    <TrendingDown className="w-4 h-4" style={{ color: "oklch(0.65 0.18 20)" }} />
                  </div>
                  <div>
                    <p className="text-foreground text-[13px] font-semibold font-display">Tỉ lệ sinh toàn cầu đang giảm</p>
                    <p className="text-muted-foreground text-[11px] mt-1 leading-relaxed">
                      Số lượng tinh trùng nam giới giảm 50% trong 50 năm. Tại VN, tỉ lệ vô sinh tăng gấp đôi. Hành động ngay hôm nay.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {renderArticles(healthArticles)}

            {/* BIG MANZ CTA */}
            <div className="px-4 mt-5">
              <div className="rounded-2xl p-4 text-center" style={{ background: "oklch(0.12 0.02 240)", border: "1px solid oklch(0.22 0.03 240 / 0.4)" }}>
                <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase font-display mb-2">
                  BIG MANZ — FOR THE BIG THINGS
                </p>
                <p className="text-foreground text-sm font-medium leading-relaxed">
                  Kết hợp tập luyện với<br />CORE DEPTH SYSTEM
                </p>
                <a
                  href="https://bigmanz.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 px-5 py-2 rounded-xl text-[12px] font-medium font-display"
                  style={{ background: "oklch(0.72 0.15 195 / 0.1)", border: "1px solid oklch(0.72 0.15 195 / 0.25)", color: "oklch(0.72 0.15 195)" }}
                >
                  Tìm hiểu thêm <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="nutrition"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Nutrition intro */}
            <div className="px-4 mb-4">
              <div
                className="rounded-2xl p-4"
                style={{
                  background: "linear-gradient(135deg, oklch(0.75 0.12 80 / 0.08), oklch(0.14 0.025 240))",
                  border: "1px solid oklch(0.75 0.12 80 / 0.2)",
                }}
              >
                <p className="text-[10px] font-display tracking-[0.15em] uppercase mb-1" style={{ color: "oklch(0.75 0.12 80 / 0.7)" }}>
                  Cân bằng Tiền - Thân - Tâm - Trí
                </p>
                <p className="text-foreground text-[13px] font-semibold font-display">
                  Dinh dưỡng & Lối sống
                </p>
                <p className="text-muted-foreground text-[11px] mt-1 leading-relaxed">
                  Tập luyện chỉ chiếm 30%. 70% còn lại đến từ dinh dưỡng, giấc ngủ, và thói quen hàng ngày.
                </p>
              </div>
            </div>

            {renderArticles(nutritionArticles)}

            {/* Product recommendation */}
            <div className="px-4 mt-5">
              <a
                href="https://bigmanz.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl p-4"
                style={{
                  background: "linear-gradient(135deg, oklch(0.16 0.04 195), oklch(0.12 0.03 220))",
                  border: "1px solid oklch(0.72 0.15 195 / 0.15)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "oklch(0.72 0.15 195 / 0.1)", border: "1px solid oklch(0.72 0.15 195 / 0.2)" }}>
                    <ExternalLink className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
                  </div>
                  <div>
                    <p className="text-foreground text-[13px] font-semibold font-display">Sản phẩm BIG MANZ</p>
                    <p className="text-muted-foreground text-[11px] mt-0.5">F1 Gel & C1 Spray — bổ trợ tối ưu cho lộ trình tập luyện</p>
                  </div>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
