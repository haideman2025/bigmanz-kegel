/**
 * BIG MANZ — 21-Day Challenges Hub
 * Browse challenges, join, and track daily check-ins
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Trophy, Flame, Brain, Heart, Users, Dumbbell,
  ChevronRight, CheckCircle2, Play, Zap, Calendar,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { toast } from "sonner";

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  fitness: { icon: Dumbbell, color: "text-green-400", bg: "bg-green-500/20" },
  mindset: { icon: Brain, color: "text-purple-400", bg: "bg-purple-500/20" },
  discipline: { icon: Target, color: "text-red-400", bg: "bg-red-500/20" },
  social: { icon: Users, color: "text-blue-400", bg: "bg-blue-500/20" },
  health: { icon: Heart, color: "text-pink-400", bg: "bg-pink-500/20" },
};

const DIFFICULTY_CONFIG: Record<string, { label: string; color: string }> = {
  easy: { label: "Dễ", color: "text-green-400" },
  medium: { label: "Trung bình", color: "text-yellow-400" },
  hard: { label: "Khó", color: "text-orange-400" },
  extreme: { label: "Cực khó", color: "text-red-400" },
};

export default function ChallengesHub() {
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showActive, setShowActive] = useState(false);

  const { data: challenges, isLoading } = trpc.challenges.list.useQuery();
  const { data: activeChallenges, refetch: refetchActive } = trpc.challenges.active.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const joinMutation = trpc.challenges.join.useMutation({
    onSuccess: (data) => {
      if (data?.alreadyJoined) {
        toast.info("Bạn đã tham gia challenge này rồi!");
      } else {
        toast.success("Đã tham gia challenge! 🔥");
        refetchActive();
      }
    },
  });

  const logActivity = trpc.gamification.logActivity.useMutation();
  const checkInMutation = trpc.challenges.checkIn.useMutation({
    onSuccess: (data) => {
      if (data?.alreadyCheckedIn) {
        toast.info("Bạn đã check-in hôm nay rồi!");
      } else {
        toast.success("Check-in thành công! 💪");
        refetchActive();
        logActivity.mutate({
          activityType: 'challenge_checkin',
          pillar: 'discipline',
          xpEarned: 25,
        });
      }
    },
  });

  const filteredChallenges = selectedCategory
    ? challenges?.filter(c => c.category === selectedCategory)
    : challenges;

  const categories = [
    { id: null, label: "Tất cả" },
    { id: "fitness", label: "Thể chất" },
    { id: "mindset", label: "Tư duy" },
    { id: "discipline", label: "Kỷ luật" },
    { id: "health", label: "Sức khỏe" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 via-background/80 to-background" />
        <div className="relative px-5 pt-14 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-red-400" />
              <span className="text-xs font-medium text-red-400 uppercase tracking-wider">
                Thử Thách
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground mt-1">
              21 Ngày Thay Đổi
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Chọn thử thách, cam kết 21 ngày, thay đổi cuộc đời
            </p>
          </motion.div>
        </div>
      </div>

      {/* Active challenges toggle */}
      {isAuthenticated && activeChallenges && activeChallenges.length > 0 && (
        <div className="px-5 mb-4">
          <button
            onClick={() => setShowActive(!showActive)}
            className="w-full bg-red-500/10 border border-red-500/30 rounded-xl p-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-foreground">
                Challenges đang tham gia ({activeChallenges.length})
              </span>
            </div>
            <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${showActive ? "rotate-90" : ""}`} />
          </button>

          {showActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="mt-2 space-y-2"
            >
              {activeChallenges.map((uc) => {
                const challenge = challenges?.find(c => c.id === uc.challengeId);
                if (!challenge) return null;
                const config = CATEGORY_CONFIG[challenge.category] ?? CATEGORY_CONFIG.fitness;
                const Icon = config.icon;
                const nextDay = uc.currentDay + 1;

                return (
                  <div
                    key={uc.id}
                    className="bg-card/60 rounded-xl p-3 border border-border/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-foreground truncate">
                          {challenge.nameVi}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-muted-foreground">
                            Ngày {uc.currentDay}/{challenge.durationDays}
                          </span>
                          <span className="text-[10px] text-red-400">
                            🔥 {uc.streakCount} streak
                          </span>
                        </div>
                        {/* Progress bar */}
                        <div className="h-1 bg-card rounded-full mt-1.5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-red-500 to-amber-400 rounded-full"
                            style={{ width: `${(uc.currentDay / challenge.durationDays) * 100}%` }}
                          />
                        </div>
                      </div>
                      {nextDay <= challenge.durationDays && (
                        <Button
                          size="sm"
                          onClick={() => checkInMutation.mutate({
                            userChallengeId: uc.id,
                            dayNumber: nextDay,
                          })}
                          disabled={checkInMutation.isPending}
                          className="bg-red-500 hover:bg-red-600 text-white text-xs px-3"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Ngày {nextDay}
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      )}

      {/* Category filter */}
      <div className="px-5 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id ?? "all"}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-red-500/20 text-red-300 border border-red-500/40"
                  : "bg-card/60 text-muted-foreground border border-border/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Challenges list */}
      <div className="px-5 space-y-3">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-card/40 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          filteredChallenges?.map((challenge, idx) => {
            const config = CATEGORY_CONFIG[challenge.category] ?? CATEGORY_CONFIG.fitness;
            const diff = DIFFICULTY_CONFIG[challenge.difficulty] ?? DIFFICULTY_CONFIG.easy;
            const Icon = config.icon;
            const isJoined = activeChallenges?.some(ac => ac.challengeId === challenge.id);

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate(`/challenges/${challenge.id}`)}
                className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/40 p-4 cursor-pointer active:scale-[0.98] transition-transform"
              >
                <div className="flex items-start gap-3">
                  {challenge.imageUrl ? (
                    <img
                      src={challenge.imageUrl}
                      alt={challenge.nameVi}
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className={`w-14 h-14 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-6 h-6 ${config.color}`} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground text-sm truncate">
                        {challenge.nameVi}
                      </h3>
                      {isJoined && (
                        <span className="text-[9px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full">
                          Đang tham gia
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                      {challenge.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className={`text-[10px] font-medium ${diff.color}`}>
                        {diff.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                        <Calendar className="w-3 h-3" />
                        {challenge.durationDays} ngày
                      </span>
                    </div>
                  </div>
                  {!isJoined && (
                    <Button
                      size="sm"
                      onClick={() => joinMutation.mutate({ challengeId: challenge.id })}
                      disabled={joinMutation.isPending}
                      className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 text-xs"
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Tham gia
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}
