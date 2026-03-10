/**
 * BIG MANZ — Challenge Detail Page
 * Shows challenge overview article, daily guides with step-by-step instructions,
 * and ability to add to habit calendar.
 */
import { useState, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Flame, Calendar, ChevronRight, ChevronDown,
  CheckCircle2, Play, BookOpen, AlertTriangle, Heart,
  Clock, Zap, Star, Lock, CalendarPlus, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { toast } from "sonner";

const CATEGORY_COLORS: Record<string, string> = {
  fitness: "from-green-600/40 to-green-900/60",
  mindset: "from-purple-600/40 to-purple-900/60",
  discipline: "from-red-600/40 to-red-900/60",
  social: "from-blue-600/40 to-blue-900/60",
  health: "from-pink-600/40 to-pink-900/60",
};

const DIFFICULTY_STARS: Record<number, string> = {
  1: "Dễ", 2: "Trung bình", 3: "Khó", 4: "Rất khó", 5: "Cực khó",
};

export default function ChallengeDetail() {
  const params = useParams<{ challengeId: string }>();
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showOverview, setShowOverview] = useState(true);
  const [addingToCalendar, setAddingToCalendar] = useState(false);

  const challengeId = params.challengeId;

  const { data: challenge, isLoading: loadingChallenge } = trpc.challenges.detail.useQuery(
    { challengeId: challengeId! },
    { enabled: !!challengeId }
  );

  const { data: guides, isLoading: loadingGuides } = trpc.challenges.guides.useQuery(
    { challengeId: challengeId! },
    { enabled: !!challengeId }
  );

  const { data: activeChallenges } = trpc.challenges.active.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const joinMutation = trpc.challenges.join.useMutation({
    onSuccess: (data) => {
      if (data?.alreadyJoined) {
        toast.info("Bạn đã tham gia challenge này rồi!");
      } else {
        toast.success("Đã tham gia challenge! 🔥");
      }
    },
  });

  const addToCalendarMutation = trpc.challenges.addToCalendar.useMutation({
    onSuccess: (data) => {
      toast.success(`Đã thêm ${data?.count} ngày vào lịch! 📅`);
      setAddingToCalendar(false);
    },
  });

  const overview = useMemo(() => guides?.find(g => g.dayNumber === 0), [guides]);
  const dailyGuides = useMemo(() => guides?.filter(g => g.dayNumber > 0) ?? [], [guides]);
  const selectedGuide = useMemo(
    () => selectedDay !== null ? dailyGuides.find(g => g.dayNumber === selectedDay) : null,
    [selectedDay, dailyGuides]
  );

  const isJoined = activeChallenges?.some(ac => ac.challengeId === challengeId);
  const activeChallenge = activeChallenges?.find(ac => ac.challengeId === challengeId);
  const gradientClass = challenge ? (CATEGORY_COLORS[challenge.category] ?? CATEGORY_COLORS.discipline) : CATEGORY_COLORS.discipline;

  if (loadingChallenge || loadingGuides) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Đang tải...</div>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Không tìm thấy thử thách</div>
      </div>
    );
  }

  const handleJoinAndAddCalendar = async () => {
    if (!isAuthenticated) {
      toast.error("Vui lòng đăng nhập để tham gia");
      return;
    }
    // Join challenge
    if (!isJoined) {
      await joinMutation.mutateAsync({ challengeId: challenge.id });
    }
    // Add to calendar
    setAddingToCalendar(true);
    await addToCalendarMutation.mutateAsync({
      challengeId: challenge.id,
      challengeName: challenge.nameVi,
      durationDays: challenge.durationDays,
      color: challenge.category === 'fitness' ? 'green' : challenge.category === 'mindset' ? 'purple' : 'red',
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Header with Image */}
      <div className="relative h-72 overflow-hidden">
        {challenge.imageUrl ? (
          <img
            src={challenge.imageUrl}
            alt={challenge.nameVi}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate("/challenges")}
          className="absolute top-12 left-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Challenge info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-4 h-4 text-red-400" />
              <span className="text-xs font-medium text-red-400 uppercase tracking-wider">
                {challenge.durationDays} Ngày Thử Thách
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground">
              {challenge.nameVi}
            </h1>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {challenge.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-5 py-4 flex gap-3">
        {!isJoined ? (
          <Button
            onClick={handleJoinAndAddCalendar}
            disabled={joinMutation.isPending || addToCalendarMutation.isPending}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
          >
            <CalendarPlus className="w-4 h-4 mr-2" />
            {addingToCalendar ? "Đang thêm vào lịch..." : "Tham Gia & Thêm Vào Lịch"}
          </Button>
        ) : (
          <div className="flex-1 flex gap-2">
            <div className="flex-1 bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400 font-medium">
                Đang tham gia — Ngày {activeChallenge?.currentDay ?? 0}/{challenge.durationDays}
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate("/calendar")}
              className="border-cyan-500/30 text-cyan-400"
            >
              <Calendar className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Tab: Overview / Daily Guides */}
      <div className="px-5 mb-4">
        <div className="flex gap-2 bg-card/40 rounded-xl p-1">
          <button
            onClick={() => { setShowOverview(true); setSelectedDay(null); }}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              showOverview && selectedDay === null
                ? "bg-red-500/20 text-red-300"
                : "text-muted-foreground"
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-1.5" />
            Tổng Quan
          </button>
          <button
            onClick={() => { setShowOverview(false); setSelectedDay(null); }}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              !showOverview
                ? "bg-red-500/20 text-red-300"
                : "text-muted-foreground"
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-1.5" />
            Hướng Dẫn Từng Ngày
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* OVERVIEW TAB */}
        {showOverview && selectedDay === null && overview && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-5 space-y-4"
          >
            {/* Benefits */}
            {overview.benefitsVi && (
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-green-400" />
                  <h3 className="text-sm font-semibold text-green-400">Lợi Ích</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {overview.benefitsVi}
                </p>
              </div>
            )}

            {/* Warnings */}
            {overview.warningsVi && (
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-amber-400">Lưu Ý An Toàn</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {overview.warningsVi}
                </p>
              </div>
            )}

            {/* Article Content */}
            <div className="bg-card/40 rounded-xl p-4">
              <div className="prose prose-sm prose-invert max-w-none">
                {overview.contentVi.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h2 key={i} className="text-lg font-bold text-foreground mt-4 mb-2">{line.replace('# ', '')}</h2>;
                  if (line.startsWith('## ')) return <h3 key={i} className="text-base font-semibold text-foreground mt-3 mb-1.5">{line.replace('## ', '')}</h3>;
                  if (line.startsWith('- **')) {
                    const parts = line.replace('- **', '').split('**');
                    return (
                      <div key={i} className="flex items-start gap-2 my-1">
                        <Sparkles className="w-3 h-3 text-cyan-400 mt-1 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">
                          <strong className="text-foreground">{parts[0]}</strong>
                          {parts.slice(1).join('')}
                        </p>
                      </div>
                    );
                  }
                  if (line.startsWith('- ')) return (
                    <div key={i} className="flex items-start gap-2 my-1">
                      <span className="text-cyan-400 mt-0.5">•</span>
                      <p className="text-sm text-muted-foreground">{line.replace('- ', '')}</p>
                    </div>
                  );
                  if (line.startsWith('|')) return null; // Skip table rows (rendered separately)
                  if (line.startsWith('⚠️')) return (
                    <div key={i} className="flex items-start gap-2 my-1 bg-amber-500/5 p-2 rounded-lg">
                      <AlertTriangle className="w-3 h-3 text-amber-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-amber-300">{line.replace('⚠️ ', '')}</p>
                    </div>
                  );
                  if (line.trim() === '') return <div key={i} className="h-2" />;
                  if (line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') || line.startsWith('4.')) {
                    return (
                      <div key={i} className="flex items-start gap-2 my-1">
                        <span className="text-xs bg-red-500/20 text-red-300 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          {line.charAt(0)}
                        </span>
                        <p className="text-sm text-muted-foreground">{line.substring(3)}</p>
                      </div>
                    );
                  }
                  return <p key={i} className="text-sm text-muted-foreground leading-relaxed my-1">{line}</p>;
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* DAILY GUIDES TAB */}
        {!showOverview && selectedDay === null && (
          <motion.div
            key="daily-list"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-5 space-y-2"
          >
            {/* Week headers */}
            {[1, 2, 3].map(week => {
              const weekGuides = dailyGuides.filter(g => {
                if (week === 1) return g.dayNumber >= 1 && g.dayNumber <= 7;
                if (week === 2) return g.dayNumber >= 8 && g.dayNumber <= 14;
                return g.dayNumber >= 15 && g.dayNumber <= 21;
              });

              return (
                <div key={week}>
                  <div className="flex items-center gap-2 mb-2 mt-3">
                    <div className="h-px flex-1 bg-border/30" />
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Tuần {week}
                    </span>
                    <div className="h-px flex-1 bg-border/30" />
                  </div>

                  {weekGuides.map((guide, idx) => {
                    const isCompleted = activeChallenge && activeChallenge.currentDay >= guide.dayNumber;
                    const isCurrent = activeChallenge && activeChallenge.currentDay + 1 === guide.dayNumber;
                    const isLocked = !isJoined || (activeChallenge && activeChallenge.currentDay + 1 < guide.dayNumber);

                    return (
                      <motion.button
                        key={guide.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        onClick={() => setSelectedDay(guide.dayNumber)}
                        className={`w-full text-left bg-card/40 rounded-xl p-3 mb-2 border transition-all ${
                          isCurrent
                            ? "border-red-500/40 bg-red-500/5"
                            : isCompleted
                            ? "border-green-500/20 bg-green-500/5"
                            : "border-border/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isCompleted
                              ? "bg-green-500/20"
                              : isCurrent
                              ? "bg-red-500/20"
                              : "bg-card/60"
                          }`}>
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                            ) : isCurrent ? (
                              <Play className="w-4 h-4 text-red-400" />
                            ) : isLocked ? (
                              <Lock className="w-3.5 h-3.5 text-muted-foreground/50" />
                            ) : (
                              <span className="text-xs font-bold text-muted-foreground">{guide.dayNumber}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-foreground truncate">
                              {guide.titleVi}
                            </h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              {/* Difficulty stars */}
                              <div className="flex gap-0.5">
                                {Array.from({ length: guide.difficulty }).map((_, i) => (
                                  <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                                ))}
                              </div>
                              <span className="text-[10px] text-muted-foreground">
                                {DIFFICULTY_STARS[guide.difficulty] ?? ""}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              );
            })}
          </motion.div>
        )}

        {/* SELECTED DAY GUIDE */}
        {selectedDay !== null && selectedGuide && (
          <motion.div
            key={`day-${selectedDay}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-5 space-y-4"
          >
            {/* Back to list */}
            <button
              onClick={() => setSelectedDay(null)}
              className="flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại danh sách
            </button>

            {/* Day header */}
            <div className="bg-gradient-to-r from-red-500/10 to-amber-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-red-400">{selectedDay}</span>
                </div>
                <div>
                  <h2 className="text-base font-bold text-foreground">{selectedGuide.titleVi}</h2>
                  <div className="flex gap-0.5 mt-0.5">
                    {Array.from({ length: selectedGuide.difficulty }).map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="bg-card/40 rounded-xl p-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {selectedGuide.contentVi}
              </p>
            </div>

            {/* Practice Steps */}
            {selectedGuide.practiceSteps != null && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  Các Bước Thực Hành
                </h3>
                {(selectedGuide.practiceSteps as {step: number; instruction: string; duration: string; tip: string}[]).map((step) => (
                  <div
                    key={step.step}
                    className="bg-card/40 rounded-xl p-3 border border-border/20"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-cyan-400">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{step.instruction}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {step.duration}
                          </span>
                        </div>
                        {step.tip && (
                          <p className="text-xs text-cyan-400/80 mt-1 italic">
                            💡 {step.tip}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Motivation */}
            {selectedGuide.motivationVi && (
              <div className="bg-gradient-to-r from-amber-500/5 to-red-500/5 border border-amber-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-amber-400">Động Lực</h3>
                </div>
                <p className="text-sm text-foreground/80 italic leading-relaxed">
                  {selectedGuide.motivationVi}
                </p>
              </div>
            )}

            {/* Navigation between days */}
            <div className="flex gap-2">
              {selectedDay > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDay(selectedDay - 1)}
                  className="flex-1 border-border/30"
                >
                  <ArrowLeft className="w-3 h-3 mr-1" />
                  Ngày {selectedDay - 1}
                </Button>
              )}
              {selectedDay < (challenge.durationDays ?? 21) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDay(selectedDay + 1)}
                  className="flex-1 border-border/30"
                >
                  Ngày {selectedDay + 1}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
