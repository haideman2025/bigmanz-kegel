/**
 * DESIGN: Deep Current — BIG MANZ Product Integration
 * Shop page: showcases F1 Gel and C1 Spray with links to bigmanz.vn
 * Products are positioned as training supplements, not standalone sales.
 */
import { motion } from "framer-motion";
import { ExternalLink, ChevronRight, Shield, Zap, Droplets, Timer, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

const BIGMANZ_URL = "https://bigmanz.vn";

const products = [
  {
    id: "f1",
    name: "F1 DEPTH FOUNDATION",
    tagline: "Nền tảng sức mạnh",
    description: "Gel bôi tăng cường lưu thông máu vùng sinh dục. Sử dụng trước khi tập Kegel để tối ưu hiệu quả bài tập.",
    benefits: [
      "Tăng lưu thông máu vùng sàn chậu",
      "Hỗ trợ phục hồi sau tập luyện",
      "Thành phần thiên nhiên, an toàn",
      "Kết hợp hoàn hảo với bài tập Kegel",
    ],
    usage: "Bôi 1-2 pump trước khi tập Kegel 15-20 phút",
    trainingTip: "Sử dụng F1 trước bài tập Mặt Nước hoặc Vùng Nông để cảm nhận rõ hơn cơ sàn chậu",
    color: "oklch(0.72 0.15 195)",
    icon: <Droplets className="w-5 h-5" />,
    url: `${BIGMANZ_URL}#f1`,
  },
  {
    id: "c1",
    name: "C1 DEPTH CONTROL",
    tagline: "Kiểm soát vượt trội",
    description: "Spray kiểm soát cảm giác. Bổ trợ cho giai đoạn tập luyện nâng cao khi cần kiểm soát tối đa.",
    benefits: [
      "Tăng cường kiểm soát cảm giác",
      "Kéo dài thời gian hoạt động",
      "Tác dụng nhanh trong 10-15 phút",
      "Phối hợp với Kegel level 4-6",
    ],
    usage: "Xịt 2-3 nhát trước hoạt động 10-15 phút",
    trainingTip: "Kết hợp C1 với bài tập Vùng Nửa Đêm trở lên để đạt kiểm soát toàn diện",
    color: "oklch(0.65 0.18 20)",
    icon: <Zap className="w-5 h-5" />,
    url: `${BIGMANZ_URL}#c1`,
  },
];

const combos = [
  {
    name: "DEPTH COMBO",
    description: "F1 Gel + C1 Spray + Ứng dụng DEPTH TRAINING miễn phí",
    highlight: "Gói hoàn chỉnh cho hành trình sức khỏe nam giới",
    url: BIGMANZ_URL,
  },
];

export default function Shop() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-xl" style={{ background: "oklch(0.10 0.02 240 / 0.9)", borderBottom: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate("/")} className="p-1">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-sm font-bold font-display tracking-wider">BIG MANZ</h1>
          <div className="w-6" />
        </div>
      </div>

      {/* Hero Banner */}
      <div className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl p-5 text-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.16 0.04 195), oklch(0.12 0.03 220))",
            border: "1px solid oklch(0.72 0.15 195 / 0.15)",
          }}
        >
          <p className="text-[10px] font-display tracking-[0.3em] uppercase mb-1" style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}>
            BIG MANZ · FOR THE BIG THINGS
          </p>
          <h2 className="text-xl font-extrabold font-display text-foreground">
            Sản phẩm bổ trợ
          </h2>
          <p className="text-muted-foreground text-[12px] mt-2 leading-relaxed max-w-[300px] mx-auto">
            Kết hợp sản phẩm BIG MANZ với lộ trình tập luyện để đạt hiệu quả tối ưu
          </p>
        </motion.div>
      </div>

      {/* Products */}
      <div className="px-4 mt-4 space-y-3">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="rounded-2xl overflow-hidden"
            style={{
              background: "oklch(0.14 0.025 240)",
              border: `1px solid ${product.color}20`,
            }}
          >
            {/* Product Header */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${product.color}15`,
                    border: `1px solid ${product.color}30`,
                  }}
                >
                  <div style={{ color: product.color }}>{product.icon}</div>
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display" style={{ color: product.color }}>
                    {product.name}
                  </h3>
                  <p className="text-[10px] text-muted-foreground">{product.tagline}</p>
                </div>
              </div>

              <p className="text-[12px] text-foreground/80 leading-relaxed">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="mt-3 space-y-1.5">
                {product.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: `${product.color}60` }} />
                    <p className="text-[11px] text-foreground/70">{benefit}</p>
                  </div>
                ))}
              </div>

              {/* Usage */}
              <div className="mt-3 rounded-xl p-3" style={{ background: `${product.color}08`, border: `1px solid ${product.color}15` }}>
                <p className="text-[10px] font-display font-medium uppercase tracking-wider mb-1" style={{ color: `${product.color}90` }}>
                  Cách sử dụng
                </p>
                <p className="text-[11px] text-foreground/70">{product.usage}</p>
              </div>

              {/* Training Tip */}
              <div className="mt-2 rounded-xl p-3" style={{ background: "oklch(0.72 0.15 195 / 0.05)", border: "1px solid oklch(0.72 0.15 195 / 0.1)" }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <Shield className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
                  <p className="text-[10px] font-display font-medium" style={{ color: "oklch(0.72 0.15 195 / 0.8)" }}>
                    DEPTH COACH™ GỢI Ý
                  </p>
                </div>
                <p className="text-[11px] text-foreground/60">{product.trainingTip}</p>
              </div>
            </div>

            {/* CTA */}
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 transition-all"
              style={{
                background: `${product.color}08`,
                borderTop: `1px solid ${product.color}15`,
              }}
            >
              <span className="text-[12px] font-semibold font-display" style={{ color: product.color }}>
                Xem chi tiết tại bigmanz.vn
              </span>
              <ExternalLink className="w-4 h-4" style={{ color: product.color }} />
            </a>
          </motion.div>
        ))}
      </div>

      {/* Combo Section */}
      <div className="px-4 mt-4">
        <h2 className="text-[11px] font-medium text-muted-foreground mb-2.5 font-display tracking-[0.15em] uppercase">
          Combo tiết kiệm
        </h2>
        {combos.map((combo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <a
              href={combo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl p-4 active:scale-[0.99] transition-transform"
              style={{
                background: "linear-gradient(135deg, oklch(0.18 0.05 195), oklch(0.14 0.04 220))",
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold font-display text-[oklch(0.72_0.15_195)]">
                    {combo.name}
                  </h3>
                  <p className="text-[11px] text-foreground/80 mt-1">{combo.description}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{combo.highlight}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-[oklch(0.72_0.15_195)] flex-shrink-0" />
              </div>
            </a>
          </motion.div>
        ))}
      </div>

      {/* MANZ Protocol */}
      <div className="px-4 mt-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.14 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.4)",
          }}
        >
          <h3 className="text-[11px] font-display font-medium tracking-[0.15em] uppercase text-muted-foreground mb-3">
            MANZ Protocol™
          </h3>
          <div className="space-y-2">
            {[
              { letter: "M", word: "Massage", desc: "Bôi F1 Gel massage vùng đáy chậu" },
              { letter: "A", word: "Activate", desc: "Bài tập Kegel theo cấp độ" },
              { letter: "N", word: "Nourish", desc: "Dinh dưỡng & nghỉ ngơi đúng cách" },
              { letter: "Z", word: "Zone", desc: "Duy trì streak, đạt trạng thái tối ưu" },
            ].map((item) => (
              <div key={item.letter} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
                  style={{
                    background: "oklch(0.72 0.15 195 / 0.1)",
                    color: "oklch(0.72 0.15 195)",
                    border: "1px solid oklch(0.72 0.15 195 / 0.2)",
                  }}
                >
                  {item.letter}
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-foreground font-display">{item.word}</p>
                  <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a
            href={BIGMANZ_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 mt-4 py-2.5 rounded-xl text-[12px] font-semibold font-display transition-all"
            style={{
              background: "oklch(0.72 0.15 195 / 0.1)",
              color: "oklch(0.72 0.15 195)",
              border: "1px solid oklch(0.72 0.15 195 / 0.2)",
            }}
          >
            Khám phá tại bigmanz.vn
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
