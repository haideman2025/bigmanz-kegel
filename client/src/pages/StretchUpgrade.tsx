/**
 * BIG MANZ — Stretch Upgrade / Paywall
 * Subscription tiers: Tuần 49K / Tháng 149K / Quý 349K / Năm 999K
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft, Check, Zap, Shield, Crown, Star,
  Lock, Unlock, Calendar, Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";

interface PricingTier {
  id: "weekly" | "monthly" | "quarterly" | "yearly";
  name: string;
  price: string;
  priceNum: number;
  perDay: string;
  badge?: string;
  popular?: boolean;
  savings?: string;
}

const tiers: PricingTier[] = [
  {
    id: "weekly",
    name: "Tuần",
    price: "49.000đ",
    priceNum: 49000,
    perDay: "7.000đ/ngày",
  },
  {
    id: "monthly",
    name: "Tháng",
    price: "149.000đ",
    priceNum: 149000,
    perDay: "4.967đ/ngày",
    popular: true,
    badge: "Phổ biến",
    savings: "Tiết kiệm 30%",
  },
  {
    id: "quarterly",
    name: "Quý",
    price: "349.000đ",
    priceNum: 349000,
    perDay: "3.878đ/ngày",
    savings: "Tiết kiệm 45%",
  },
  {
    id: "yearly",
    name: "Năm",
    price: "999.000đ",
    priceNum: 999000,
    perDay: "2.737đ/ngày",
    badge: "Tốt nhất",
    savings: "Tiết kiệm 61%",
  },
];

const features = [
  { icon: <Unlock className="w-4 h-4" />, text: "Mở khóa toàn bộ 28 ngày tập" },
  { icon: <Flame className="w-4 h-4" />, text: "5 chương trình chuyên biệt" },
  { icon: <Calendar className="w-4 h-4" />, text: "Lịch tập cá nhân hóa" },
  { icon: <Shield className="w-4 h-4" />, text: "Hướng dẫn chi tiết từng bài" },
  { icon: <Star className="w-4 h-4" />, text: "Theo dõi tiến trình & streak" },
  { icon: <Crown className="w-4 h-4" />, text: "Kết hợp Kegel + Stretching" },
];

export default function StretchUpgrade() {
  const [, navigate] = useLocation();
  const [selectedTier, setSelectedTier] = useState<PricingTier["id"]>("monthly");
  const { isAuthenticated } = useAuth();

  const upgrade = trpc.subscription.upgrade.useMutation();

  const handleUpgrade = async () => {
    if (!isAuthenticated) {
      toast.error("Vui lòng đăng nhập trước khi nâng cấp");
      return;
    }

    try {
      await upgrade.mutateAsync({ tier: selectedTier });
      toast.success("Nâng cấp thành công!");
      navigate("/stretch");
    } catch (e) {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center px-4 pt-4 pb-2">
        <button onClick={() => navigate("/stretch")} className="p-2 -ml-2 rounded-full hover:bg-muted/20">
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
      </div>

      <div className="px-5 pb-8">
        {/* Hero */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center mx-auto mb-4"
          >
            <Crown className="w-8 h-8 text-amber-400" />
          </motion.div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Mở khóa toàn bộ
          </h1>
          <p className="text-sm text-muted-foreground">
            Nâng cấp để truy cập đầy đủ chương trình 28 ngày
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-muted/5 border border-muted/10"
            >
              <div className="text-cyan-400">{f.icon}</div>
              <span className="text-xs text-foreground">{f.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Pricing Tiers */}
        <div className="space-y-2.5 mb-6">
          {tiers.map((tier) => (
            <button
              key={tier.id}
              onClick={() => setSelectedTier(tier.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border-2 transition-all duration-200 ${
                selectedTier === tier.id
                  ? tier.popular
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-cyan-500 bg-cyan-500/10"
                  : "border-muted/20 bg-muted/5 hover:border-muted/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedTier === tier.id
                      ? tier.popular
                        ? "border-amber-500 bg-amber-500"
                        : "border-cyan-500 bg-cyan-500"
                      : "border-muted/40"
                  }`}
                >
                  {selectedTier === tier.id && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{tier.name}</span>
                    {tier.badge && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${
                        tier.popular
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-cyan-500/20 text-cyan-400"
                      }`}>
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  {tier.savings && (
                    <p className="text-[10px] text-green-400">{tier.savings}</p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-foreground">{tier.price}</p>
                <p className="text-[10px] text-muted-foreground">{tier.perDay}</p>
              </div>
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleUpgrade}
          disabled={upgrade.isPending}
          className="w-full py-6 text-base font-semibold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black rounded-xl"
        >
          {upgrade.isPending ? "Đang xử lý..." : "Nâng cấp ngay"}
        </Button>

        {/* Note */}
        <p className="text-center text-[10px] text-muted-foreground mt-3">
          Thanh toán an toàn. Hủy bất cứ lúc nào.
        </p>
      </div>
    </div>
  );
}
