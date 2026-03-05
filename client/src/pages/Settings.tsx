/**
 * DESIGN: Deep Current — Settings Page
 * Profile, notifications, data management, about section.
 * Includes reset assessment, reset progress, notification preferences.
 */
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  User,
  Bell,
  Shield,
  Trash2,
  Info,
  ExternalLink,
  RotateCcw,
  Volume2,
  Vibrate,
  Clock,
  Heart,
} from "lucide-react";
import { useExercise } from "@/contexts/ExerciseContext";
import { hasCompletedAssessment } from "./Assessment";
import { useAuth } from "@/_core/hooks/useAuth";
import { LayoutDashboard } from "lucide-react";

const NOTIF_KEY = "bigmanz_notifications";
const REMINDER_KEY = "bigmanz_reminder_time";

function loadNotifPrefs(): { sound: boolean; vibration: boolean; reminders: boolean } {
  try {
    const stored = localStorage.getItem(NOTIF_KEY);
    return stored ? JSON.parse(stored) : { sound: true, vibration: true, reminders: true };
  } catch {
    return { sound: true, vibration: true, reminders: true };
  }
}

function saveNotifPrefs(prefs: { sound: boolean; vibration: boolean; reminders: boolean }) {
  localStorage.setItem(NOTIF_KEY, JSON.stringify(prefs));
}

export default function Settings() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { progress, resetProgress } = useExercise();
  const assessed = hasCompletedAssessment();
  const [notifPrefs, setNotifPrefs] = useState(loadNotifPrefs);
  const [reminderTime, setReminderTime] = useState(() => localStorage.getItem(REMINDER_KEY) || "09:00");
  const [showResetConfirm, setShowResetConfirm] = useState<"progress" | "assessment" | "all" | null>(null);

  const toggleNotif = (key: keyof typeof notifPrefs) => {
    const updated = { ...notifPrefs, [key]: !notifPrefs[key] };
    setNotifPrefs(updated);
    saveNotifPrefs(updated);
  };

  const handleReminderChange = (time: string) => {
    setReminderTime(time);
    localStorage.setItem(REMINDER_KEY, time);
  };

  const handleReset = (type: "progress" | "assessment" | "all") => {
    if (type === "progress" || type === "all") {
      resetProgress();
    }
    if (type === "assessment" || type === "all") {
      localStorage.removeItem("bigmanz_kegel_assessment");
    }
    setShowResetConfirm(null);
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0.14 0.025 240 / 0.5)",
              border: "1px solid oklch(0.22 0.03 240 / 0.3)",
            }}
          >
            <ChevronLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground font-display">Cài đặt</h1>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.15 195 / 0.1)",
                border: "1px solid oklch(0.72 0.15 195 / 0.2)",
              }}
            >
              <User className="w-5 h-5" style={{ color: "oklch(0.72 0.15 195)" }} />
            </div>
            <div className="flex-1">
              <p className="text-foreground text-[14px] font-semibold font-display">DEPTH WARRIOR</p>
              <p className="text-muted-foreground text-[11px] mt-0.5">
                Level {progress.currentLevel} · {progress.totalSessions} phiên · Streak {progress.currentStreak}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Admin Dashboard Link (admin only) */}
      {user?.role === "admin" && (
        <div className="px-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.02 }}
          >
            <button
              onClick={() => navigate("/admin")}
              className="w-full rounded-2xl p-4 flex items-center gap-3 text-left"
              style={{
                background: "linear-gradient(135deg, oklch(0.75 0.15 55 / 0.08), oklch(0.13 0.025 240))",
                border: "1px solid oklch(0.75 0.15 55 / 0.2)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "oklch(0.75 0.15 55 / 0.1)",
                  border: "1px solid oklch(0.75 0.15 55 / 0.2)",
                }}
              >
                <LayoutDashboard className="w-5 h-5" style={{ color: "oklch(0.75 0.15 55)" }} />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-[13px] font-semibold font-display">Admin Dashboard</p>
                <p className="text-muted-foreground text-[11px]">Quản lý người dùng & dữ liệu khảo sát</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </motion.div>
        </div>
      )}

      {/* Notification Preferences */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Bell className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
            <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
              Thông báo
            </h3>
          </div>

          <div className="space-y-3">
            <ToggleRow
              icon={<Volume2 className="w-4 h-4" />}
              label="Âm thanh"
              description="Phát âm thanh khi hoàn thành bài tập"
              enabled={notifPrefs.sound}
              onToggle={() => toggleNotif("sound")}
            />
            <ToggleRow
              icon={<Vibrate className="w-4 h-4" />}
              label="Rung"
              description="Rung khi chuyển giai đoạn tập"
              enabled={notifPrefs.vibration}
              onToggle={() => toggleNotif("vibration")}
            />
            <ToggleRow
              icon={<Clock className="w-4 h-4" />}
              label="Nhắc nhở tập luyện"
              description="Nhắc nhở hàng ngày"
              enabled={notifPrefs.reminders}
              onToggle={() => toggleNotif("reminders")}
            />

            {notifPrefs.reminders && (
              <div className="pl-8">
                <label className="text-[11px] text-muted-foreground block mb-1">Giờ nhắc nhở</label>
                <input
                  type="time"
                  value={reminderTime}
                  onChange={(e) => handleReminderChange(e.target.value)}
                  className="rounded-lg px-3 py-2 text-[13px] font-number text-foreground"
                  style={{
                    background: "oklch(0.10 0.02 240)",
                    border: "1px solid oklch(0.22 0.03 240 / 0.4)",
                  }}
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Data Management */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
            <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
              Quản lý dữ liệu
            </h3>
          </div>

          <div className="space-y-1">
            {assessed && (
              <ActionRow
                icon={<RotateCcw className="w-4 h-4" />}
                label="Làm lại đánh giá"
                description="Đánh giá lại thể trạng và nhận lộ trình mới"
                color="oklch(0.72 0.15 195)"
                onClick={() => setShowResetConfirm("assessment")}
              />
            )}
            <ActionRow
              icon={<Trash2 className="w-4 h-4" />}
              label="Xóa tiến trình tập luyện"
              description={`${progress.totalSessions} phiên, streak ${progress.longestStreak} ngày`}
              color="oklch(0.75 0.15 55)"
              onClick={() => setShowResetConfirm("progress")}
            />
            <ActionRow
              icon={<Trash2 className="w-4 h-4" />}
              label="Xóa tất cả dữ liệu"
              description="Đánh giá + tiến trình + cài đặt"
              color="oklch(0.65 0.18 20)"
              onClick={() => setShowResetConfirm("all")}
            />
          </div>
        </motion.div>
      </div>

      {/* About */}
      <div className="px-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="rounded-2xl p-4"
          style={{
            background: "oklch(0.13 0.025 240)",
            border: "1px solid oklch(0.22 0.03 240 / 0.5)",
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4" style={{ color: "oklch(0.72 0.15 195)" }} />
            <h3 className="text-[11px] font-medium text-muted-foreground font-display tracking-[0.15em] uppercase">
              Giới thiệu
            </h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-foreground">Phiên bản</span>
              <span className="text-[13px] font-number text-muted-foreground">2.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-foreground">Thương hiệu</span>
              <span className="text-[13px] text-muted-foreground">BIG MANZ</span>
            </div>

            <a
              href="https://bigmanz.vn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4" style={{ color: "oklch(0.65 0.18 20)" }} />
                <span className="text-[13px] text-foreground">Sản phẩm BIG MANZ</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
            </a>
          </div>

          <div
            className="mt-4 pt-3"
            style={{ borderTop: "1px solid oklch(0.22 0.03 240 / 0.3)" }}
          >
            <p className="text-[10px] text-muted-foreground/50 leading-relaxed text-center">
              DEPTH TRAINING by BIG MANZ
              <br />
              FOR THE BIG THINGS
              <br />
              Dữ liệu được lưu trữ cục bộ trên thiết bị của bạn.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div
            className="absolute inset-0"
            style={{ background: "oklch(0.05 0.02 240 / 0.8)", backdropFilter: "blur(8px)" }}
            onClick={() => setShowResetConfirm(null)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl p-5 w-full max-w-[320px]"
            style={{
              background: "oklch(0.14 0.025 240)",
              border: "1px solid oklch(0.22 0.03 240 / 0.5)",
              boxShadow: "0 20px 60px oklch(0 0 0 / 0.5)",
            }}
          >
            <div className="text-center mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{
                  background: "oklch(0.65 0.18 20 / 0.1)",
                  border: "1px solid oklch(0.65 0.18 20 / 0.2)",
                }}
              >
                <Trash2 className="w-5 h-5" style={{ color: "oklch(0.65 0.18 20)" }} />
              </div>
              <h3 className="text-foreground font-bold font-display text-base">
                {showResetConfirm === "assessment" && "Làm lại đánh giá?"}
                {showResetConfirm === "progress" && "Xóa tiến trình?"}
                {showResetConfirm === "all" && "Xóa tất cả dữ liệu?"}
              </h3>
              <p className="text-muted-foreground text-[12px] mt-2 leading-relaxed">
                {showResetConfirm === "assessment" && "Kết quả đánh giá hiện tại sẽ bị xóa. Bạn sẽ cần làm lại bài đánh giá."}
                {showResetConfirm === "progress" && `Toàn bộ ${progress.totalSessions} phiên tập, streak ${progress.longestStreak} ngày và thành tích sẽ bị xóa vĩnh viễn.`}
                {showResetConfirm === "all" && "Tất cả dữ liệu bao gồm đánh giá, tiến trình, thành tích và cài đặt sẽ bị xóa vĩnh viễn."}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowResetConfirm(null)}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-medium font-display"
                style={{
                  background: "oklch(0.18 0.02 240)",
                  color: "oklch(0.75 0.02 240)",
                }}
              >
                Hủy
              </button>
              <button
                onClick={() => handleReset(showResetConfirm)}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-medium font-display"
                style={{
                  background: "oklch(0.65 0.18 20 / 0.15)",
                  border: "1px solid oklch(0.65 0.18 20 / 0.3)",
                  color: "oklch(0.80 0.12 20)",
                }}
              >
                Xóa
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function ToggleRow({
  icon,
  label,
  description,
  enabled,
  onToggle,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button onClick={onToggle} className="w-full flex items-center gap-3 py-2">
      <div className="text-muted-foreground">{icon}</div>
      <div className="flex-1 text-left min-w-0">
        <p className="text-[13px] text-foreground font-medium">{label}</p>
        <p className="text-[10px] text-muted-foreground">{description}</p>
      </div>
      <div
        className="w-10 h-6 rounded-full relative transition-all duration-300 flex-shrink-0"
        style={{
          background: enabled ? "oklch(0.72 0.15 195 / 0.3)" : "oklch(0.20 0.02 240)",
          border: enabled ? "1px solid oklch(0.72 0.15 195 / 0.4)" : "1px solid oklch(0.25 0.02 240)",
        }}
      >
        <div
          className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
          style={{
            left: enabled ? "calc(100% - 22px)" : "2px",
            background: enabled ? "oklch(0.72 0.15 195)" : "oklch(0.40 0.02 240)",
          }}
        />
      </div>
    </button>
  );
}

function ActionRow({
  icon,
  label,
  description,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 py-2.5 rounded-lg active:scale-[0.99] transition-all"
    >
      <div style={{ color }}>{icon}</div>
      <div className="flex-1 text-left min-w-0">
        <p className="text-[13px] text-foreground font-medium">{label}</p>
        <p className="text-[10px] text-muted-foreground">{description}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
    </button>
  );
}
