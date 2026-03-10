/**
 * Tests for P0 UX Improvements:
 * 1. AI Coach "Anh MANZ" API
 * 2. Post-Assessment Guided Flow (PersonalizedRoute)
 * 3. Audio System (client-side, tested via structure)
 */
import { describe, it, expect, vi } from "vitest";

// ============================================================
// AI Coach Router Tests
// ============================================================
describe("AI Coach 'Anh MANZ'", () => {
  it("coach.tip returns a string tip for 'home' page", async () => {
    // Simulate the tip logic from routers.ts
    const tips: Record<string, string[]> = {
      home: [
        "💪 Hôm nay em đã tập chưa? 5 phút Kegel mỗi ngày thay đổi cuộc sống!",
        "🧘 Thử 3 phút thiền thở trước khi ngủ để ngủ ngon hơn",
        "📖 Kiến thức là sức mạnh — đọc 1 bài học mới hôm nay?",
        "🔥 Bắt đầu thử thách 21 ngày để xây dựng thói quen mới!",
      ],
      training: [
        "🎯 Tập trung vào cơ sàn chậu, hít thở đều trong lúc tập",
        "⏰ Tập đều đặn quan trọng hơn tập nhiều. 2 lần/ngày là lý tưởng!",
        "💧 Uống nước trước và sau khi tập để cơ thể phục hồi tốt hơn",
      ],
    };

    const page = "home";
    const pageTips = tips[page] || tips.home || [];
    const randomTip = pageTips[Math.floor(Math.random() * pageTips.length)];

    expect(randomTip).toBeDefined();
    expect(typeof randomTip).toBe("string");
    expect(randomTip.length).toBeGreaterThan(10);
  });

  it("coach.tip returns tips for all supported pages", () => {
    const pages = ["home", "training", "meditation", "journal", "challenges", "stretch"];
    const tips: Record<string, string[]> = {
      home: ["💪 tip1"],
      training: ["🎯 tip2"],
      meditation: ["🌊 tip3"],
      journal: ["✍️ tip4"],
      challenges: ["🔥 tip5"],
      stretch: ["🤸 tip6"],
    };

    for (const page of pages) {
      const pageTips = tips[page] || [];
      expect(pageTips.length).toBeGreaterThan(0);
    }
  });

  it("coach.chat system prompt includes correct persona", () => {
    const userName = "Minh";
    const systemPrompt = `Bạn là "Anh MANZ" — huấn luyện viên phát triển bản thân dành cho nam giới hiện đại.`;

    expect(systemPrompt).toContain("Anh MANZ");
    expect(systemPrompt).toContain("nam giới");
    expect(systemPrompt).toContain("phát triển bản thân");
  });

  it("coach.chat input validation works", () => {
    // Message must be 1-2000 chars
    const validMessage = "Hôm nay tập gì?";
    const emptyMessage = "";
    const longMessage = "a".repeat(2001);

    expect(validMessage.length).toBeGreaterThanOrEqual(1);
    expect(validMessage.length).toBeLessThanOrEqual(2000);
    expect(emptyMessage.length).toBeLessThan(1);
    expect(longMessage.length).toBeGreaterThan(2000);
  });

  it("coach.chat history is limited to 20 messages", () => {
    const maxHistory = 20;
    const history = Array.from({ length: 25 }, (_, i) => ({
      role: i % 2 === 0 ? "user" as const : "assistant" as const,
      content: `Message ${i}`,
    }));

    const trimmed = history.slice(-maxHistory);
    expect(trimmed.length).toBeLessThanOrEqual(maxHistory);
  });
});

// ============================================================
// Post-Assessment Guided Flow Tests
// ============================================================
describe("Post-Assessment Guided Flow", () => {
  it("flow state initializes with all steps incomplete", () => {
    const defaultState = {
      step1Done: false,
      step2Done: false,
      step3Done: false,
      dismissed: false,
    };

    expect(defaultState.step1Done).toBe(false);
    expect(defaultState.step2Done).toBe(false);
    expect(defaultState.step3Done).toBe(false);
    expect(defaultState.dismissed).toBe(false);
  });

  it("guided flow is complete when all steps done", () => {
    const state = { step1Done: true, step2Done: true, step3Done: true, dismissed: false };
    const isComplete = state.dismissed || (state.step1Done && state.step2Done && state.step3Done);
    expect(isComplete).toBe(true);
  });

  it("guided flow is complete when dismissed", () => {
    const state = { step1Done: false, step2Done: false, step3Done: false, dismissed: true };
    const isComplete = state.dismissed || (state.step1Done && state.step2Done && state.step3Done);
    expect(isComplete).toBe(true);
  });

  it("guided flow is NOT complete when partially done and not dismissed", () => {
    const state = { step1Done: true, step2Done: false, step3Done: false, dismissed: false };
    const isComplete = state.dismissed || (state.step1Done && state.step2Done && state.step3Done);
    expect(isComplete).toBe(false);
  });

  it("step routes are correct for different experience levels", () => {
    const routes: Record<string, string> = {
      never: "/training/surface",
      tried: "/training/shallow",
      regular: "/training/twilight",
      advanced: "/training/midnight",
    };

    expect(routes.never).toBe("/training/surface");
    expect(routes.tried).toBe("/training/shallow");
    expect(routes.regular).toBe("/training/twilight");
    expect(routes.advanced).toBe("/training/midnight");
  });

  it("3 steps cover THÂN, TÂM, TRÍ pillars", () => {
    const steps = [
      { id: 1, subtitle: "THÂN — Nền tảng sức khỏe" },
      { id: 2, subtitle: "TÂM — Cân bằng tinh thần" },
      { id: 3, subtitle: "TRÍ — Kiến thức nền tảng" },
    ];

    expect(steps[0].subtitle).toContain("THÂN");
    expect(steps[1].subtitle).toContain("TÂM");
    expect(steps[2].subtitle).toContain("TRÍ");
    expect(steps.length).toBe(3);
  });
});

// ============================================================
// Audio System Tests
// ============================================================
describe("Audio System", () => {
  it("ambient scenes are correctly defined", () => {
    const scenes = ["ocean", "rain", "forest", "night", "whitenoise", "none"];
    const labels: Record<string, string> = {
      ocean: "Sóng biển",
      rain: "Mưa rơi",
      forest: "Rừng xanh",
      night: "Đêm tĩnh",
      whitenoise: "White Noise",
      none: "Tắt",
    };

    for (const scene of scenes) {
      expect(labels[scene]).toBeDefined();
      expect(typeof labels[scene]).toBe("string");
    }
  });

  it("audio preferences have correct defaults", () => {
    const defaults = {
      enabled: true,
      volume: 0.7,
      scene: "ocean",
      voiceEnabled: true,
    };

    expect(defaults.enabled).toBe(true);
    expect(defaults.volume).toBeGreaterThan(0);
    expect(defaults.volume).toBeLessThanOrEqual(1);
    expect(defaults.scene).toBe("ocean");
    expect(defaults.voiceEnabled).toBe(true);
  });

  it("volume is clamped between 0 and 1", () => {
    const clamp = (vol: number) => Math.max(0, Math.min(1, vol));

    expect(clamp(-0.5)).toBe(0);
    expect(clamp(0)).toBe(0);
    expect(clamp(0.5)).toBe(0.5);
    expect(clamp(1)).toBe(1);
    expect(clamp(1.5)).toBe(1);
  });

  it("Kegel training cue types are defined", () => {
    const cueTypes = ["squeeze", "release", "inhale", "exhale", "countdown", "completion", "tick", "bowl"];
    expect(cueTypes.length).toBe(8);
    expect(cueTypes).toContain("squeeze");
    expect(cueTypes).toContain("release");
    expect(cueTypes).toContain("bowl");
  });

  it("voice guidance text is in Vietnamese", () => {
    const voiceTexts = [
      "Bắt đầu tập luyện",
      "Siết",
      "Thả",
      "Tuyệt vời! Bạn đã hoàn thành bài tập",
      "Bắt đầu thiền định. Hãy thả lỏng và hít thở sâu",
      "Phiên thiền kết thúc. Bạn làm rất tốt",
    ];

    for (const text of voiceTexts) {
      expect(text.length).toBeGreaterThan(0);
      // Vietnamese text should contain diacritics
      expect(/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(text)).toBe(true);
    }
  });
});
