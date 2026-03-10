/**
 * BIG MANZ — Challenge Detail Page (Enhanced)
 * Shows challenge overview with visual guides, daily practice instructions
 * with step-by-step illustrations, and ability to add to habit calendar.
 */
import { useState, useMemo } from "react";
import { useLocation, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Flame, Calendar, ChevronRight, ChevronDown, ChevronUp,
  CheckCircle2, Play, BookOpen, AlertTriangle, Heart,
  Clock, Zap, Star, Lock, CalendarPlus, Sparkles, Target,
  Eye, Image as ImageIcon, ListChecks, Trophy, ArrowRight,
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

const CATEGORY_ACCENT: Record<string, string> = {
  fitness: "text-green-400",
  mindset: "text-purple-400",
  discipline: "text-red-400",
  social: "text-blue-400",
  health: "text-pink-400",
};

const DIFFICULTY_LABELS: Record<number, string> = {
  1: "Dễ", 2: "Trung bình", 3: "Khó", 4: "Rất khó", 5: "Cực khó",
};

const WEEK_THEMES: Record<number, { title: string; desc: string; icon: typeof Target }> = {
  1: { title: "Xây Nền Tảng", desc: "Làm quen và tạo thói quen cơ bản", icon: Target },
  2: { title: "Tăng Cường", desc: "Nâng cao cường độ và kỷ luật", icon: Zap },
  3: { title: "Bứt Phá", desc: "Chinh phục và duy trì bền vững", icon: Trophy },
};

type PracticeStep = { step: number; instruction: string; duration: string; tip: string };

export default function ChallengeDetail() {
  const params = useParams<{ challengeId: string }>();
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showOverview, setShowOverview] = useState(true);
  const [addingToCalendar, setAddingToCalendar] = useState(false);
  const [expandedWeek, setExpandedWeek] = useState<number>(1);
  const [imageZoom, setImageZoom] = useState<string | null>(null);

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
        toast.success("Đã tham gia challenge! \u{1F525}");
      }
    },
  });

  const addToCalendarMutation = trpc.challenges.addToCalendar.useMutation({
    onSuccess: (data) => {
      toast.success(`Đã thêm ${data?.count} ngày vào lịch!`);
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
  const accentColor = challenge ? (CATEGORY_ACCENT[challenge.category] ?? CATEGORY_ACCENT.discipline) : CATEGORY_ACCENT.discipline;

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
    if (!isJoined) {
      await joinMutation.mutateAsync({ challengeId: challenge.id });
    }
    setAddingToCalendar(true);
    await addToCalendarMutation.mutateAsync({
      challengeId: challenge.id,
      challengeName: challenge.nameVi,
      durationDays: challenge.durationDays,
      color: challenge.category === 'fitness' ? 'green' : challenge.category === 'mindset' ? 'purple' : 'red',
    });
  };

  // Render rich content with markdown-like formatting
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h2 key={i} className="text-lg font-bold text-foreground mt-5 mb-2">{line.replace('# ', '')}</h2>;
      if (line.startsWith('## ')) return <h3 key={i} className="text-base font-semibold text-foreground mt-4 mb-1.5">{line.replace('## ', '')}</h3>;
      if (line.startsWith('### ')) return <h4 key={i} className="text-sm font-semibold text-foreground mt-3 mb-1">{line.replace('### ', '')}</h4>;
      if (line.startsWith('- **')) {
        const parts = line.replace('- **', '').split('**');
        return (
          <div key={i} className="flex items-start gap-2 my-1.5">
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
      if (line.startsWith('|')) return null;
      if (line.startsWith('⚠️')) return (
        <div key={i} className="flex items-start gap-2 my-2 bg-amber-500/5 p-2.5 rounded-lg">
          <AlertTriangle className="w-3 h-3 text-amber-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-300">{line.replace('⚠️ ', '')}</p>
        </div>
      );
      if (line.trim() === '') return <div key={i} className="h-2" />;
      if (/^\d+\./.test(line)) {
        const num = line.match(/^(\d+)/)?.[1] ?? '1';
        return (
          <div key={i} className="flex items-start gap-2 my-1.5">
            <span className="text-xs bg-red-500/20 text-red-300 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              {num}
            </span>
            <p className="text-sm text-muted-foreground">{line.replace(/^\d+\.\s*/, '')}</p>
          </div>
        );
      }
      return <p key={i} className="text-sm text-muted-foreground leading-relaxed my-1">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Image Zoom Modal */}
      {imageZoom && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setImageZoom(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={imageZoom}
            alt="Hướng dẫn"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          <button
            className="absolute top-12 right-4 text-white/70 text-sm"
            onClick={() => setImageZoom(null)}
          >
            Đóng ✕
          </button>
        </motion.div>
      )}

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

        <button
          onClick={() => navigate("/challenges")}
          className="absolute top-12 left-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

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

      {/* Progress Bar for joined challenges */}
      {isJoined && activeChallenge && (
        <div className="px-5 pt-3">
          <div className="bg-card/40 rounded-xl p-3 border border-green-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-green-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Ngày {activeChallenge.currentDay}/{challenge.durationDays}
              </span>
              <span className="text-xs text-muted-foreground">
                {Math.round((activeChallenge.currentDay / challenge.durationDays) * 100)}%
              </span>
            </div>
            <div className="h-2 bg-card/60 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(activeChallenge.currentDay / challenge.durationDays) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-5 py-3 flex gap-3">
        {!isJoined ? (
          <Button
            onClick={handleJoinAndAddCalendar}
            disabled={joinMutation.isPending || addToCalendarMutation.isPending}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white h-12 text-base"
          >
            <CalendarPlus className="w-5 h-5 mr-2" />
            {addingToCalendar ? "Đang thêm vào lịch..." : "Tham Gia & Thêm Vào Lịch"}
          </Button>
        ) : (
          <div className="flex-1 flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setShowOverview(false);
                setSelectedDay((activeChallenge?.currentDay ?? 0) + 1);
              }}
              className="flex-1 border-red-500/30 text-red-400 h-11"
            >
              <Play className="w-4 h-4 mr-2" />
              Tiếp Tục Ngày {(activeChallenge?.currentDay ?? 0) + 1}
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => navigate("/calendar")}
              className="border-cyan-500/30 text-cyan-400 h-11 w-11"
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
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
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
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
              !showOverview
                ? "bg-red-500/20 text-red-300"
                : "text-muted-foreground"
            }`}
          >
            <ListChecks className="w-4 h-4 inline mr-1.5" />
            Lộ Trình 21 Ngày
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
            {/* Overview Image (Step-by-step illustration) */}
            {overview.imageUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl overflow-hidden border border-border/20 cursor-pointer"
                onClick={() => setImageZoom(overview.imageUrl!)}
              >
                <div className="relative">
                  <img
                    src={overview.imageUrl}
                    alt="Hướng dẫn thực hành"
                    className="w-full h-auto object-contain bg-card/40"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                    <Eye className="w-3 h-3 text-white/70" />
                    <span className="text-[10px] text-white/70">Nhấn để phóng to</span>
                  </div>
                </div>
                <div className="bg-card/60 px-3 py-2 flex items-center gap-2">
                  <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs text-muted-foreground">Infographic hướng dẫn thực hành</span>
                </div>
              </motion.div>
            )}

            {/* Benefits */}
            {overview.benefitsVi && (
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-green-400" />
                  <h3 className="text-sm font-semibold text-green-400">Lợi Ích Khoa Học</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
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
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {overview.warningsVi}
                </p>
              </div>
            )}

            {/* Overview Practice Steps (if any) */}
            {overview.practiceSteps != null && (
              <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-cyan-400">Cách Thực Hành Cơ Bản</h3>
                </div>
                <div className="space-y-3">
                  {(overview.practiceSteps as PracticeStep[]).map((step) => (
                    <div key={step.step} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-cyan-400">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{step.instruction}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {step.duration}
                          </span>
                        </div>
                        {step.tip && (
                          <p className="text-xs text-cyan-400/70 mt-1 italic">Tip: {step.tip}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Article Content */}
            <div className="bg-card/40 rounded-xl p-4">
              <div className="prose prose-sm prose-invert max-w-none">
                {renderContent(overview.contentVi)}
              </div>
            </div>

            {/* CTA to start daily guides */}
            <Button
              onClick={() => { setShowOverview(false); setSelectedDay(null); }}
              className="w-full bg-gradient-to-r from-red-500 to-amber-500 text-white h-12"
            >
              <ListChecks className="w-5 h-5 mr-2" />
              Xem Lộ Trình 21 Ngày Chi Tiết
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        )}

        {/* DAILY GUIDES TAB - Accordion by Week */}
        {!showOverview && selectedDay === null && (
          <motion.div
            key="daily-list"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-5 space-y-3"
          >
            {[1, 2, 3].map(week => {
              const weekGuides = dailyGuides.filter(g => {
                if (week === 1) return g.dayNumber >= 1 && g.dayNumber <= 7;
                if (week === 2) return g.dayNumber >= 8 && g.dayNumber <= 14;
                return g.dayNumber >= 15 && g.dayNumber <= 21;
              });

              const weekTheme = WEEK_THEMES[week];
              const WeekIcon = weekTheme.icon;
              const completedInWeek = weekGuides.filter(g =>
                activeChallenge && activeChallenge.currentDay >= g.dayNumber
              ).length;
              const isExpanded = expandedWeek === week;

              return (
                <div key={week} className="bg-card/30 rounded-xl border border-border/20 overflow-hidden">
                  {/* Week Header */}
                  <button
                    onClick={() => setExpandedWeek(isExpanded ? 0 : week)}
                    className="w-full text-left p-4 flex items-center gap-3"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      week === 1 ? "bg-green-500/20" : week === 2 ? "bg-amber-500/20" : "bg-red-500/20"
                    }`}>
                      <WeekIcon className={`w-5 h-5 ${
                        week === 1 ? "text-green-400" : week === 2 ? "text-amber-400" : "text-red-400"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-foreground">Tuần {week}: {weekTheme.title}</h3>
                        <span className="text-[10px] bg-card/60 px-1.5 py-0.5 rounded text-muted-foreground">
                          {completedInWeek}/7
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{weekTheme.desc}</p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>

                  {/* Week Progress Bar */}
                  <div className="px-4 pb-2">
                    <div className="h-1.5 bg-card/60 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          week === 1 ? "bg-green-500" : week === 2 ? "bg-amber-500" : "bg-red-500"
                        }`}
                        style={{ width: `${(completedInWeek / 7) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Expanded Day List */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pb-3 space-y-1.5">
                          {weekGuides.map((guide, idx) => {
                            const isCompleted = activeChallenge && activeChallenge.currentDay >= guide.dayNumber;
                            const isCurrent = activeChallenge && activeChallenge.currentDay + 1 === guide.dayNumber;
                            const hasImage = !!guide.imageUrl;

                            return (
                              <motion.button
                                key={guide.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.04 }}
                                onClick={() => setSelectedDay(guide.dayNumber)}
                                className={`w-full text-left rounded-lg p-3 border transition-all ${
                                  isCurrent
                                    ? "border-red-500/40 bg-red-500/10"
                                    : isCompleted
                                    ? "border-green-500/20 bg-green-500/5"
                                    : "border-border/10 bg-card/20 hover:bg-card/40"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  {/* Day Number Badge */}
                                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                    isCompleted ? "bg-green-500/20" : isCurrent ? "bg-red-500/20" : "bg-card/60"
                                  }`}>
                                    {isCompleted ? (
                                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    ) : isCurrent ? (
                                      <Play className="w-4 h-4 text-red-400" />
                                    ) : (
                                      <span className="text-xs font-bold text-muted-foreground">{guide.dayNumber}</span>
                                    )}
                                  </div>

                                  {/* Content Preview */}
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-medium text-foreground truncate">
                                      {guide.titleVi}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-0.5">
                                      <div className="flex gap-0.5">
                                        {Array.from({ length: guide.difficulty }).map((_, i) => (
                                          <Star key={i} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                                        ))}
                                      </div>
                                      <span className="text-[10px] text-muted-foreground">
                                        {DIFFICULTY_LABELS[guide.difficulty] ?? ""}
                                      </span>
                                      {hasImage && (
                                        <span className="text-[10px] text-cyan-400 flex items-center gap-0.5">
                                          <ImageIcon className="w-2.5 h-2.5" /> Có ảnh
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Thumbnail if has image */}
                                  {hasImage && (
                                    <img
                                      src={guide.imageUrl!}
                                      alt=""
                                      className="w-12 h-9 rounded object-cover flex-shrink-0 opacity-70"
                                    />
                                  )}

                                  <ChevronRight className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
                                </div>
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* SELECTED DAY GUIDE (Full Detail) */}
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
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại lộ trình
            </button>

            {/* Day Header Card */}
            <div className="bg-gradient-to-r from-red-500/10 to-amber-500/10 border border-red-500/20 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-red-400">{selectedDay}</span>
                </div>
                <div className="flex-1">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                    Ngày {selectedDay} / {challenge.durationDays}
                  </div>
                  <h2 className="text-base font-bold text-foreground">{selectedGuide.titleVi}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-0.5">
                      {Array.from({ length: selectedGuide.difficulty }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {DIFFICULTY_LABELS[selectedGuide.difficulty] ?? ""}
                    </span>
                  </div>
                </div>
              </div>
              {/* Day progress bar */}
              <div className="mt-3 h-1 bg-card/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-amber-400 rounded-full"
                  style={{ width: `${(selectedDay / challenge.durationDays) * 100}%` }}
                />
              </div>
            </div>

            {/* Day Image (if available) */}
            {selectedGuide.imageUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl overflow-hidden border border-border/20 cursor-pointer"
                onClick={() => setImageZoom(selectedGuide.imageUrl!)}
              >
                <img
                  src={selectedGuide.imageUrl}
                  alt={selectedGuide.titleVi}
                  className="w-full h-auto object-contain bg-card/40"
                />
                <div className="bg-card/60 px-3 py-2 flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-xs text-muted-foreground">Nhấn để phóng to hình ảnh hướng dẫn</span>
                </div>
              </motion.div>
            )}

            {/* Main Content */}
            <div className="bg-card/40 rounded-xl p-4">
              <div className="prose prose-sm prose-invert max-w-none">
                {renderContent(selectedGuide.contentVi)}
              </div>
            </div>

            {/* Practice Steps (Enhanced) */}
            {selectedGuide.practiceSteps != null && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-1">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-foreground">Các Bước Thực Hành</h3>
                </div>
                <div className="space-y-2">
                  {(selectedGuide.practiceSteps as PracticeStep[]).map((step, idx) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-card/40 rounded-xl p-4 border border-cyan-500/10"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-cyan-400">{step.step}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-foreground leading-snug">{step.instruction}</p>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="text-xs text-muted-foreground flex items-center gap-1 bg-card/60 px-2 py-0.5 rounded-full">
                              <Clock className="w-3 h-3 text-cyan-400" />
                              {step.duration}
                            </span>
                          </div>
                          {step.tip && (
                            <div className="mt-2 bg-cyan-500/5 border border-cyan-500/10 rounded-lg px-3 py-2">
                              <p className="text-xs text-cyan-400/90 flex items-start gap-1.5">
                                <Sparkles className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                <span>{step.tip}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Benefits for this day */}
            {selectedGuide.benefitsVi && (
              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-green-400" />
                  <h3 className="text-sm font-semibold text-green-400">Lợi Ích Hôm Nay</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {selectedGuide.benefitsVi}
                </p>
              </div>
            )}

            {/* Warnings for this day */}
            {selectedGuide.warningsVi && (
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-amber-400">Lưu Ý</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {selectedGuide.warningsVi}
                </p>
              </div>
            )}

            {/* Motivation Quote */}
            {selectedGuide.motivationVi && (
              <div className="bg-gradient-to-r from-amber-500/5 to-red-500/5 border border-amber-500/20 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-amber-400">Động Lực Hôm Nay</h3>
                </div>
                <p className="text-base text-foreground/90 italic leading-relaxed text-center py-2">
                  "{selectedGuide.motivationVi}"
                </p>
              </div>
            )}

            {/* Navigation between days */}
            <div className="flex gap-2 pt-2">
              {selectedDay > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDay(selectedDay - 1)}
                  className="flex-1 border-border/30 h-10"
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
                  className="flex-1 border-border/30 h-10"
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
