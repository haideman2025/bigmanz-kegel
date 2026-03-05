/**
 * Admin Dashboard — View and manage all user assessment data
 * Only accessible by admin users (role === 'admin')
 * Shows: user stats, assessment answers, training progress
 */
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ClipboardCheck,
  Activity,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Search,
  Shield,
  User,
  Calendar,
  Target,
  Heart,
  Brain,
  Dumbbell,
  Moon,
  Zap,
  TrendingUp,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

// Assessment field labels for Vietnamese display
const FIELD_LABELS: Record<string, string> = {
  ageRange: "Độ tuổi",
  partnerStatus: "Tình trạng quan hệ",
  primaryGoal: "Mục tiêu chính",
  experienceLevel: "Kinh nghiệm tập luyện",
  currentIssues: "Vấn đề hiện tại",
  controlLevel: "Mức kiểm soát",
  staminaSatisfaction: "Hài lòng về sức bền",
  mentalDuringIntimacy: "Tâm lý khi gần gũi",
  stressLevel: "Mức căng thẳng",
  confidenceLevel: "Mức tự tin",
  exerciseFrequency: "Tần suất tập luyện",
  screenTime: "Thời gian dùng màn hình",
  sleepQuality: "Chất lượng giấc ngủ",
  lifestyleHabits: "Thói quen sinh hoạt",
  dietQuality: "Chất lượng dinh dưỡng",
  commitment: "Mức cam kết",
};

const FIELD_ICONS: Record<string, React.ReactNode> = {
  ageRange: <User className="w-3.5 h-3.5" />,
  partnerStatus: <Heart className="w-3.5 h-3.5" />,
  primaryGoal: <Target className="w-3.5 h-3.5" />,
  experienceLevel: <Dumbbell className="w-3.5 h-3.5" />,
  currentIssues: <AlertTriangle className="w-3.5 h-3.5" />,
  controlLevel: <Shield className="w-3.5 h-3.5" />,
  staminaSatisfaction: <Zap className="w-3.5 h-3.5" />,
  mentalDuringIntimacy: <Brain className="w-3.5 h-3.5" />,
  stressLevel: <Activity className="w-3.5 h-3.5" />,
  confidenceLevel: <TrendingUp className="w-3.5 h-3.5" />,
  exerciseFrequency: <Dumbbell className="w-3.5 h-3.5" />,
  sleepQuality: <Moon className="w-3.5 h-3.5" />,
};

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [expandedUser, setExpandedUser] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "assessed" | "no-assessment">("all");

  // Fetch admin data
  const { data: stats, isLoading: statsLoading } = trpc.admin.stats.useQuery(undefined, {
    retry: false,
  });
  const { data: allUsers, isLoading: usersLoading } = trpc.admin.users.useQuery(undefined, {
    retry: false,
  });

  // Filter and search
  const filteredUsers = useMemo(() => {
    if (!allUsers) return [];
    let filtered = allUsers;

    // Filter by assessment status
    if (filterTab === "assessed") {
      filtered = filtered.filter(u => u.assessment !== null);
    } else if (filterTab === "no-assessment") {
      filtered = filtered.filter(u => u.assessment === null);
    }

    // Search by name or email
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(u =>
        (u.name?.toLowerCase().includes(q)) ||
        (u.email?.toLowerCase().includes(q)) ||
        u.id.toString().includes(q)
      );
    }

    return filtered;
  }, [allUsers, filterTab, searchQuery]);

  // Check admin access
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <Shield className="w-12 h-12 mx-auto mb-4" style={{ color: "oklch(0.65 0.18 20)" }} />
          <h1 className="text-xl font-bold font-display text-foreground mb-2">Không có quyền truy cập</h1>
          <p className="text-muted-foreground text-sm mb-4">Trang này chỉ dành cho quản trị viên.</p>
          <button onClick={() => navigate("/")} className="text-sm" style={{ color: "oklch(0.72 0.15 195)" }}>
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  const isLoading = statsLoading || usersLoading;

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div
        className="sticky top-0 z-50 px-4 py-3 flex items-center gap-3"
        style={{
          background: "oklch(0.10 0.02 240 / 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid oklch(0.22 0.03 240 / 0.4)",
        }}
      >
        <button onClick={() => navigate("/")} className="p-1.5 rounded-lg" style={{ color: "oklch(0.72 0.15 195)" }}>
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold font-display text-foreground">Admin Dashboard</h1>
          <p className="text-[10px] text-muted-foreground">Quản lý người dùng & dữ liệu khảo sát</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.72 0.15 195)" }} />
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="px-4 py-4 grid grid-cols-3 gap-3">
            <StatCard
              icon={<Users className="w-4 h-4" />}
              label="Tổng users"
              value={stats?.totalUsers ?? 0}
              color="oklch(0.72 0.15 195)"
            />
            <StatCard
              icon={<ClipboardCheck className="w-4 h-4" />}
              label="Đã khảo sát"
              value={stats?.totalAssessments ?? 0}
              color="oklch(0.75 0.15 150)"
            />
            <StatCard
              icon={<Activity className="w-4 h-4" />}
              label="Đang tập"
              value={stats?.totalWithProgress ?? 0}
              color="oklch(0.75 0.15 55)"
            />
          </div>

          {/* Filter Tabs */}
          <div className="px-4 mb-3 flex gap-2">
            {([
              { key: "all", label: "Tất cả" },
              { key: "assessed", label: "Đã khảo sát" },
              { key: "no-assessment", label: "Chưa khảo sát" },
            ] as const).map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilterTab(tab.key)}
                className="px-3 py-1.5 rounded-lg text-[11px] font-medium font-display transition-all"
                style={{
                  background: filterTab === tab.key ? "oklch(0.72 0.15 195 / 0.15)" : "oklch(0.14 0.025 240)",
                  border: `1px solid ${filterTab === tab.key ? "oklch(0.72 0.15 195 / 0.3)" : "oklch(0.22 0.03 240 / 0.3)"}`,
                  color: filterTab === tab.key ? "oklch(0.90 0.08 195)" : "oklch(0.55 0.02 240)",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="px-4 mb-4">
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{
                background: "oklch(0.14 0.025 240)",
                border: "1px solid oklch(0.22 0.03 240 / 0.4)",
              }}
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm theo tên, email, hoặc ID..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-transparent text-foreground text-sm w-full outline-none placeholder:text-muted-foreground/50"
              />
            </div>
          </div>

          {/* User Count */}
          <div className="px-4 mb-3">
            <p className="text-[11px] text-muted-foreground">
              Hiển thị {filteredUsers.length} / {allUsers?.length ?? 0} người dùng
            </p>
          </div>

          {/* User List */}
          <div className="px-4 space-y-2">
            {filteredUsers.map(u => (
              <UserCard
                key={u.id}
                user={u}
                isExpanded={expandedUser === u.id}
                onToggle={() => setExpandedUser(expandedUser === u.id ? null : u.id)}
              />
            ))}

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
                <p className="text-muted-foreground text-sm">Không tìm thấy người dùng nào</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl p-3"
      style={{
        background: "oklch(0.13 0.025 240)",
        border: "1px solid oklch(0.22 0.03 240 / 0.4)",
      }}
    >
      <div className="flex items-center gap-1.5 mb-2" style={{ color }}>
        {icon}
      </div>
      <p className="text-xl font-bold font-number text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function UserCard({
  user,
  isExpanded,
  onToggle,
}: {
  user: any;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const hasAssessment = user.assessment !== null;
  const hasProgress = user.progress !== null;
  const answers = hasAssessment ? (user.assessment.answers as Record<string, any>) : null;
  const progressData = hasProgress ? (user.progress.progressData as Record<string, any>) : null;

  return (
    <motion.div
      layout
      className="rounded-xl overflow-hidden"
      style={{
        background: "oklch(0.13 0.025 240)",
        border: `1px solid ${isExpanded ? "oklch(0.72 0.15 195 / 0.3)" : "oklch(0.22 0.03 240 / 0.4)"}`,
      }}
    >
      {/* User Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-3 text-left"
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: hasAssessment ? "oklch(0.72 0.15 195 / 0.1)" : "oklch(0.22 0.03 240 / 0.3)",
            border: `1px solid ${hasAssessment ? "oklch(0.72 0.15 195 / 0.2)" : "oklch(0.22 0.03 240 / 0.4)"}`,
          }}
        >
          <User className="w-4 h-4" style={{ color: hasAssessment ? "oklch(0.72 0.15 195)" : "oklch(0.45 0.02 240)" }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[13px] font-semibold font-display text-foreground truncate">
              {user.name || "Chưa có tên"}
            </p>
            {user.role === "admin" && (
              <span
                className="text-[9px] px-1.5 py-0.5 rounded font-medium"
                style={{ background: "oklch(0.75 0.15 55 / 0.15)", color: "oklch(0.75 0.15 55)" }}
              >
                ADMIN
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground truncate">{user.email || "—"}</p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Status badges */}
          <div className="flex gap-1">
            {hasAssessment && (
              <div
                className="w-5 h-5 rounded flex items-center justify-center"
                style={{ background: "oklch(0.72 0.15 195 / 0.1)" }}
                title="Đã khảo sát"
              >
                <ClipboardCheck className="w-3 h-3" style={{ color: "oklch(0.72 0.15 195)" }} />
              </div>
            )}
            {hasProgress && (
              <div
                className="w-5 h-5 rounded flex items-center justify-center"
                style={{ background: "oklch(0.75 0.15 150 / 0.1)" }}
                title="Đang tập luyện"
              >
                <Activity className="w-3 h-3" style={{ color: "oklch(0.75 0.15 150)" }} />
              </div>
            )}
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 space-y-3" style={{ borderTop: "1px solid oklch(0.22 0.03 240 / 0.3)" }}>
              {/* User Info */}
              <div className="pt-3 grid grid-cols-2 gap-2">
                <InfoItem label="User ID" value={`#${user.id}`} />
                <InfoItem label="Đăng ký" value={formatDate(user.createdAt)} />
                <InfoItem label="Đăng nhập cuối" value={formatDate(user.lastSignedIn)} />
                <InfoItem label="Phương thức" value={user.loginMethod || "—"} />
              </div>

              {/* Assessment Data */}
              {hasAssessment && answers ? (
                <div>
                  <p
                    className="text-[10px] font-bold font-display tracking-[0.15em] uppercase mb-2 flex items-center gap-1.5"
                    style={{ color: "oklch(0.72 0.15 195 / 0.7)" }}
                  >
                    <ClipboardCheck className="w-3 h-3" />
                    DỮ LIỆU KHẢO SÁT
                  </p>
                  <div className="space-y-1.5">
                    {Object.entries(answers).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-start gap-2 py-1.5 px-2 rounded-lg"
                        style={{ background: "oklch(0.10 0.02 240 / 0.5)" }}
                      >
                        <div className="flex-shrink-0 mt-0.5" style={{ color: "oklch(0.72 0.15 195 / 0.5)" }}>
                          {FIELD_ICONS[key] || <Target className="w-3.5 h-3.5" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] text-muted-foreground">{FIELD_LABELS[key] || key}</p>
                          <p className="text-[12px] text-foreground break-words">
                            {Array.isArray(value) ? (value as string[]).join(", ") : String(value)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground/50 mt-2">
                    Khảo sát lúc: {formatDate(user.assessment.createdAt)}
                  </p>
                </div>
              ) : (
                <div
                  className="py-4 text-center rounded-lg"
                  style={{ background: "oklch(0.10 0.02 240 / 0.5)" }}
                >
                  <ClipboardCheck className="w-6 h-6 mx-auto mb-1.5 text-muted-foreground/30" />
                  <p className="text-[11px] text-muted-foreground">Chưa làm khảo sát</p>
                </div>
              )}

              {/* Training Progress */}
              {hasProgress && progressData ? (
                <div>
                  <p
                    className="text-[10px] font-bold font-display tracking-[0.15em] uppercase mb-2 flex items-center gap-1.5"
                    style={{ color: "oklch(0.75 0.15 150 / 0.7)" }}
                  >
                    <Activity className="w-3 h-3" />
                    TIẾN TRÌNH TẬP LUYỆN
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <InfoItem label="Level hiện tại" value={`Level ${progressData.currentLevel ?? "—"}`} />
                    <InfoItem label="Tổng phiên tập" value={`${progressData.totalSessions ?? 0} phiên`} />
                    <InfoItem label="Streak hiện tại" value={`${progressData.currentStreak ?? 0} ngày`} />
                    <InfoItem label="Streak dài nhất" value={`${progressData.longestStreak ?? 0} ngày`} />
                    <InfoItem
                      label="Tổng thời gian"
                      value={`${Math.round((progressData.totalTime ?? 0) / 60)} phút`}
                    />
                    <InfoItem label="Tập gần nhất" value={progressData.lastTrainingDate || "—"} />
                  </div>
                </div>
              ) : (
                <div
                  className="py-4 text-center rounded-lg"
                  style={{ background: "oklch(0.10 0.02 240 / 0.5)" }}
                >
                  <Activity className="w-6 h-6 mx-auto mb-1.5 text-muted-foreground/30" />
                  <p className="text-[11px] text-muted-foreground">Chưa có dữ liệu tập luyện</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="px-2 py-1.5 rounded-lg"
      style={{ background: "oklch(0.10 0.02 240 / 0.5)" }}
    >
      <p className="text-[9px] text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="text-[12px] text-foreground font-medium">{value}</p>
    </div>
  );
}

function formatDate(dateStr: string | Date | null): string {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}
