/**
 * LEAGUE — Duolingo-inspired weekly leaderboard
 * Shows current league tier, user ranking, and weekly XP competition.
 */
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Trophy, ChevronLeft, Crown, Medal, Zap, TrendingUp, TrendingDown, Shield,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";

const TIER_CONFIG: Record<string, { name: string; color: string; bg: string; icon: string }> = {
  bronze: { name: "Đồng", color: "oklch(0.72 0.10 60)", bg: "oklch(0.15 0.04 60)", icon: "🥉" },
  silver: { name: "Bạc", color: "oklch(0.75 0.03 240)", bg: "oklch(0.15 0.02 240)", icon: "🥈" },
  gold: { name: "Vàng", color: "oklch(0.80 0.16 80)", bg: "oklch(0.15 0.06 80)", icon: "🥇" },
  diamond: { name: "Kim Cương", color: "oklch(0.80 0.14 220)", bg: "oklch(0.15 0.05 220)", icon: "💎" },
};

export default function League() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: league } = trpc.league.current.useQuery();
  const { data: leaderboard } = trpc.league.leaderboard.useQuery(
    { leagueId: league?.leagueId || 0 },
    { enabled: !!league?.leagueId }
  );

  const tier = TIER_CONFIG[league?.tier || "bronze"] || TIER_CONFIG.bronze;

  // Find current user rank
  const myRank = leaderboard?.findIndex((m: any) => m.userId === user?.id);
  const myEntry = myRank !== undefined && myRank >= 0 ? leaderboard?.[myRank] : null;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-[oklch(0.2_0.03_240)]">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate("/")} className="p-1 rounded-lg text-muted-foreground">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold font-display text-foreground">Bảng Xếp Hạng</h1>
        </div>
      </div>

      {/* Tier Banner */}
      <div
        className="mx-4 mt-4 p-5 rounded-2xl border text-center"
        style={{
          background: `linear-gradient(135deg, ${tier.bg}, oklch(0.10 0.02 240))`,
          borderColor: `${tier.color}30`,
        }}
      >
        <div className="text-4xl mb-2">{tier.icon}</div>
        <h2 className="text-xl font-bold" style={{ color: tier.color }}>
          Hạng {tier.name}
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          Tuần này • Top 3 thăng hạng, Bottom 3 xuống hạng
        </p>
        {myEntry && (
          <div className="mt-3 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" style={{ color: tier.color }} />
            <span className="text-sm font-bold" style={{ color: tier.color }}>
              {myEntry.weeklyXp} XP
            </span>
            <span className="text-xs text-muted-foreground">
              • Hạng #{(myRank || 0) + 1}
            </span>
          </div>
        )}
      </div>

      {/* Promotion/Demotion Zone Legend */}
      <div className="mx-4 mt-4 flex items-center gap-4 text-[10px]">
        <div className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3 text-green-400" />
          <span className="text-green-400">Thăng hạng</span>
        </div>
        <div className="flex items-center gap-1">
          <Shield className="w-3 h-3 text-muted-foreground" />
          <span className="text-muted-foreground">An toàn</span>
        </div>
        <div className="flex items-center gap-1">
          <TrendingDown className="w-3 h-3 text-red-400" />
          <span className="text-red-400">Xuống hạng</span>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="mx-4 mt-3 space-y-1.5">
        {leaderboard?.map((member: any, index: number) => {
          const isMe = member.userId === user?.id;
          const isPromotion = index < 3;
          const isDemotion = index >= (leaderboard?.length || 0) - 3;
          const rankColor = isPromotion
            ? "oklch(0.72 0.18 150)"
            : isDemotion
            ? "oklch(0.72 0.15 25)"
            : "oklch(0.5 0.02 240)";

          return (
            <motion.div
              key={member.userId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                isMe
                  ? "bg-cyan-glow/5 border-cyan-glow/30"
                  : "bg-[oklch(0.1_0.02_240)] border-[oklch(0.18_0.02_240)]"
              }`}
            >
              {/* Rank */}
              <div className="w-8 text-center shrink-0">
                {index === 0 ? (
                  <Crown className="w-5 h-5 text-yellow-400 mx-auto" />
                ) : index === 1 ? (
                  <Medal className="w-5 h-5 text-gray-300 mx-auto" />
                ) : index === 2 ? (
                  <Medal className="w-5 h-5 text-orange-400 mx-auto" />
                ) : (
                  <span className="text-sm font-bold" style={{ color: rankColor }}>
                    {index + 1}
                  </span>
                )}
              </div>

              {/* Avatar */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                style={{
                  background: isMe ? "oklch(0.72 0.15 195)" : "oklch(0.2 0.03 240)",
                  color: isMe ? "black" : "oklch(0.6 0.02 240)",
                }}
              >
                {(member.userName || "?")[0]?.toUpperCase()}
              </div>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${isMe ? "text-cyan-glow" : "text-foreground"}`}>
                  {isMe ? "Bạn" : member.userName || `Người dùng #${member.userId}`}
                </p>
              </div>

              {/* XP */}
              <div className="flex items-center gap-1 shrink-0">
                <Zap className="w-3.5 h-3.5" style={{ color: tier.color }} />
                <span className="text-sm font-bold" style={{ color: tier.color }}>
                  {member.weeklyXp}
                </span>
              </div>

              {/* Zone indicator */}
              <div className="shrink-0">
                {isPromotion && <TrendingUp className="w-4 h-4 text-green-400" />}
                {isDemotion && <TrendingDown className="w-4 h-4 text-red-400" />}
              </div>
            </motion.div>
          );
        })}

        {(!leaderboard || leaderboard.length === 0) && (
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-30" />
            <p className="text-sm text-muted-foreground">Chưa có dữ liệu bảng xếp hạng</p>
            <p className="text-xs text-muted-foreground mt-1">Hoàn thành hoạt động để tham gia!</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
