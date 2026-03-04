import { Anchor } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <Anchor
        className="w-12 h-12 mb-6"
        style={{ color: "oklch(0.72 0.15 195 / 0.4)" }}
      />
      <h1
        className="text-5xl font-bold font-display mb-2"
        style={{ color: "oklch(0.72 0.15 195 / 0.6)" }}
      >
        404
      </h1>
      <p className="text-muted-foreground text-sm mb-8">
        Trang này không tồn tại hoặc đã bị xóa.
      </p>
      <button
        onClick={() => setLocation("/")}
        className="px-6 py-3 rounded-xl font-medium font-display text-sm transition-all active:scale-[0.97]"
        style={{
          background: "oklch(0.72 0.15 195 / 0.1)",
          border: "1px solid oklch(0.72 0.15 195 / 0.25)",
          color: "oklch(0.72 0.15 195)",
        }}
      >
        Về trang chủ
      </button>
    </div>
  );
}
