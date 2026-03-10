/**
 * BIG MANZ — Routines Hub
 * Browse routine templates, activate routines, and track daily completion
 */
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sun, Moon, Clock, CheckCircle2, Plus,
  ChevronRight, Zap, Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { toast } from "sonner";

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  morning: { icon: Sun, color: "text-amber-400", bg: "bg-amber-500/20", label: "Buổi sáng" },
  evening: { icon: Moon, color: "text-indigo-400", bg: "bg-indigo-500/20", label: "Buổi tối" },
  midday: { icon: Clock, color: "text-cyan-400", bg: "bg-cyan-500/20", label: "Giữa ngày" },
  workout: { icon: Activity, color: "text-green-400", bg: "bg-green-500/20", label: "Tập luyện" },
};

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function RoutinesHub() {
  const { isAuthenticated } = useAuth();
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);

  const { data: templates, isLoading } = trpc.routines.templates.useQuery();
  const { data: myRoutines, refetch: refetchRoutines } = trpc.routines.myRoutines.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: logs } = trpc.routines.logs.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const createMutation = trpc.routines.create.useMutation({
    onSuccess: () => {
      toast.success("Đã kích hoạt routine! ⚡");
      refetchRoutines();
    },
  });

  const logMutation = trpc.routines.logCompletion.useMutation({
    onSuccess: () => {
      toast.success("Đã hoàn thành routine! 🎯");
    },
  });

  const handleActivateTemplate = (template: any) => {
    createMutation.mutate({
      templateId: template.id,
      nameVi: template.nameVi,
      category: template.category,
      activities: template.activities,
    });
  };

  const handleCompleteRoutine = (routineId: number, activities: any) => {
    logMutation.mutate({
      routineId,
      date: getToday(),
      completedActivities: activities,
      completionRate: 100,
    });
  };

  // Check if routine was completed today
  const todayLogs = logs?.filter(l => l.date === getToday()) ?? [];
  const completedRoutineIds = new Set(todayLogs.map(l => l.routineId));
  const activeRoutineIds = new Set(myRoutines?.map(r => r.templateId) ?? []);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/20 via-background/80 to-background" />
        <div className="relative px-5 pt-14 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-400 uppercase tracking-wider">
                Routines
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display text-foreground mt-1">
              Thói Quen Hàng Ngày
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Xây dựng routine sáng/tối để tối ưu hóa ngày của bạn
            </p>
          </motion.div>
        </div>
      </div>

      {/* My active routines */}
      {isAuthenticated && myRoutines && myRoutines.length > 0 && (
        <div className="px-5 mb-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Routine của tôi</h2>
          <div className="space-y-2">
            {myRoutines.map((routine) => {
              const config = CATEGORY_CONFIG[routine.category] ?? CATEGORY_CONFIG.morning;
              const Icon = config.icon;
              const isCompletedToday = completedRoutineIds.has(routine.id);
              const activities = (routine.activities as any[]) ?? [];

              return (
                <div
                  key={routine.id}
                  className={`rounded-xl border p-3 transition-all ${
                    isCompletedToday
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-card/60 border-border/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {routine.nameVi}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">
                        {activities.length} hoạt động · {config.label}
                      </p>
                    </div>
                    {isCompletedToday ? (
                      <div className="flex items-center gap-1 text-green-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs">Xong</span>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleCompleteRoutine(routine.id, activities)}
                        disabled={logMutation.isPending}
                        className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs"
                      >
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Hoàn thành
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Routine templates */}
      <div className="px-5">
        <h2 className="text-sm font-semibold text-foreground mb-3">Routine gợi ý</h2>
        <div className="space-y-3">
          {isLoading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-card/40 rounded-2xl animate-pulse" />
            ))
          ) : (
            templates?.map((template, idx) => {
              const config = CATEGORY_CONFIG[template.category] ?? CATEGORY_CONFIG.morning;
              const Icon = config.icon;
              const isExpanded = expandedTemplate === template.id;
              const isActive = activeRoutineIds.has(template.id);
              const activities = (template.activities as any[]) ?? [];

              return (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/40 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedTemplate(isExpanded ? null : template.id)}
                    className="w-full p-4 flex items-start gap-3 text-left"
                  >
                    <div className={`w-11 h-11 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground text-sm truncate">
                          {template.nameVi}
                        </h3>
                        {isActive && (
                          <span className="text-[9px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full">
                            Đang dùng
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {template.description}
                      </p>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                          <Clock className="w-3 h-3" />
                          {template.durationMinutes} phút
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {activities.length} hoạt động
                        </span>
                        <span className={`text-[10px] ${config.color}`}>
                          {config.label}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 mt-1 ${isExpanded ? "rotate-90" : ""}`} />
                  </button>

                  {/* Expanded activities */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="px-4 pb-4"
                    >
                      <div className="space-y-2 mb-3">
                        {activities.map((act: any, i: number) => (
                          <div key={i} className="flex items-center gap-2 bg-background/40 rounded-lg p-2">
                            <div className="w-6 h-6 rounded-md bg-card flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                              {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground">{act.name}</p>
                              <p className="text-[10px] text-muted-foreground truncate">{act.description}</p>
                            </div>
                            <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                              {Math.floor(act.duration / 60)}p
                            </span>
                          </div>
                        ))}
                      </div>

                      {!isActive && (
                        <Button
                          onClick={() => handleActivateTemplate(template)}
                          disabled={createMutation.isPending}
                          className="w-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Kích hoạt routine này
                        </Button>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
