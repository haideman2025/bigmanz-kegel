/**
 * DESIGN: Deep Current — Men's Health Platform
 * Bottom navigation with 5 tabs: Home, Body, Mind, Challenges, Learn
 * Body = Kegel + Stretching (via Home quick links)
 * Mind = Meditation + Journal + Routines (via Mind hub)
 */
import { useLocation, Link } from "wouter";
import { Home, Dumbbell, Brain, Flame, CalendarDays } from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "Trang chủ" },
  { path: "/programs", icon: Dumbbell, label: "Thân" },
  { path: "/meditation", icon: Brain, label: "Tâm" },
  { path: "/challenges", icon: Flame, label: "Thử thách" },
  { path: "/calendar", icon: CalendarDays, label: "Lịch" },
];

export default function BottomNav() {
  const [location] = useLocation();

  // Hide nav during training, assessment, sessions, and settings
  const hiddenPaths = [
    "/training", "/assessment", "/settings", "/academy/lesson",
    "/stretch/session", "/stretch/assessment", "/stretch/upgrade",
    "/meditation/session",
  ];
  if (hiddenPaths.some(p => location.startsWith(p))) return null;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-[480px]">
      <div>
        <div className="flex items-center justify-around bg-[oklch(0.08_0.02_240/0.9)] backdrop-blur-xl border-t border-[oklch(0.72_0.15_195/0.15)] px-1 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? location === "/"
                : location.startsWith(item.path);
            const Icon = item.icon;

            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "text-cyan-glow"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="relative">
                    <Icon
                      className={`w-4.5 h-4.5 transition-all duration-300 ${
                        isActive ? "drop-shadow-[0_0_8px_oklch(0.72_0.15_195/0.6)]" : ""
                      }`}
                    />
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-glow shadow-[0_0_6px_oklch(0.72_0.15_195)]" />
                    )}
                  </div>
                  <span
                    className={`text-[9px] font-medium transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
