/**
 * AuthGate — Protects routes behind authentication.
 * Shows a beautiful login prompt for unauthenticated users.
 * Assessment and Assessment Result are PUBLIC (no auth needed).
 * All other main features require login.
 */
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { motion } from "framer-motion";
import { Shield, Zap, Trophy, Lock, ChevronRight, Loader2 } from "lucide-react";

interface AuthGateProps {
  children: React.ReactNode;
  /** If true, show a full-page login prompt instead of redirecting */
  softGate?: boolean;
}

export function AuthGate({ children, softGate = true }: AuthGateProps) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
              }}
            >
              <Shield className="w-7 h-7" style={{ color: "oklch(0.72 0.15 195)" }} />
            </div>
            <Loader2
              className="absolute -bottom-1 -right-1 w-5 h-5 animate-spin"
              style={{ color: "oklch(0.72 0.15 195)" }}
            />
          </div>
          <p className="text-muted-foreground text-sm font-display">Đang kiểm tra...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  if (softGate) {
    return <LoginPrompt />;
  }

  // Hard redirect
  window.location.href = getLoginUrl();
  return null;
}

function LoginPrompt() {
  const handleLogin = () => {
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.72 0.15 195 / 0.08) 0%, transparent 60%), radial-gradient(ellipse at 50% 100%, oklch(0.60 0.15 195 / 0.05) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* Logo / Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div
            className="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.15 195 / 0.15), oklch(0.60 0.15 195 / 0.1))",
              border: "1.5px solid oklch(0.72 0.15 195 / 0.3)",
              boxShadow: "0 0 40px oklch(0.72 0.15 195 / 0.1)",
            }}
          >
            <Lock className="w-8 h-8" style={{ color: "oklch(0.72 0.15 195)" }} />
          </div>
          <p
            className="text-[10px] font-medium tracking-[0.4em] uppercase mb-2 font-display"
            style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
          >
            BIG MANZ · DEPTH TRAINING
          </p>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Đăng nhập để tiếp tục
          </h1>
          <p className="text-muted-foreground text-sm mt-2 max-w-[280px] mx-auto leading-relaxed">
            Tạo tài khoản miễn phí để mở khóa toàn bộ tính năng tập luyện và theo dõi tiến trình
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-sm space-y-3 mb-8"
        >
          <BenefitItem
            icon={<Zap className="w-4 h-4" />}
            title="Lộ trình cá nhân hóa"
            description="Chương trình tập luyện được thiết kế riêng cho bạn"
            delay={0.3}
          />
          <BenefitItem
            icon={<Trophy className="w-4 h-4" />}
            title="Theo dõi tiến trình"
            description="Streak, achievements, và thống kê chi tiết"
            delay={0.4}
          />
          <BenefitItem
            icon={<Shield className="w-4 h-4" />}
            title="Đồng bộ đa thiết bị"
            description="Dữ liệu được lưu trữ an toàn trên cloud"
            delay={0.5}
          />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="w-full max-w-sm"
        >
          <button
            onClick={handleLogin}
            className="w-full py-4 rounded-xl font-semibold font-display text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-all"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.15 195), oklch(0.60 0.15 195))",
              color: "oklch(0.98 0.01 240)",
              boxShadow: "0 4px 20px oklch(0.72 0.15 195 / 0.3), 0 0 60px oklch(0.72 0.15 195 / 0.1)",
            }}
          >
            Đăng ký / Đăng nhập miễn phí
            <ChevronRight className="w-4 h-4" />
          </button>

          <p className="text-center text-muted-foreground text-[10px] mt-3">
            Hoàn toàn miễn phí · Không yêu cầu thẻ tín dụng
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function BenefitItem({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      className="flex items-center gap-3 p-3 rounded-xl"
      style={{
        background: "oklch(0.14 0.025 240 / 0.5)",
        border: "1px solid oklch(0.22 0.03 240 / 0.4)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: "oklch(0.72 0.15 195 / 0.1)",
          border: "1px solid oklch(0.72 0.15 195 / 0.2)",
        }}
      >
        <div style={{ color: "oklch(0.72 0.15 195)" }}>{icon}</div>
      </div>
      <div>
        <p className="text-foreground text-[13px] font-semibold font-display">{title}</p>
        <p className="text-muted-foreground text-[11px]">{description}</p>
      </div>
    </motion.div>
  );
}

export default AuthGate;
