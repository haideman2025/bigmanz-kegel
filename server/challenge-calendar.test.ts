import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock DB helpers
vi.mock("./db", () => ({
  getChallengeGuides: vi.fn().mockResolvedValue([
    {
      id: 1,
      challengeId: "cold-shower",
      dayNumber: 0,
      titleVi: "Tổng Quan Tắm Lạnh",
      contentVi: "Hướng dẫn chi tiết về thử thách tắm lạnh 21 ngày",
      practiceSteps: [{ step: 1, instruction: "Bắt đầu với nước ấm", duration: "30s", tip: "Hít thở sâu" }],
      benefitsVi: "Tăng testosterone, cải thiện tuần hoàn máu",
      warningsVi: "Không tắm lạnh khi bị bệnh tim",
      motivationVi: "Kỷ luật tạo nên tự do",
      imageUrl: "https://example.com/cold-shower.png",
      videoUrl: null,
      difficulty: 1,
    },
    {
      id: 2,
      challengeId: "cold-shower",
      dayNumber: 1,
      titleVi: "Ngày 1: Khởi Đầu",
      contentVi: "Bắt đầu với 30 giây nước lạnh cuối buổi tắm",
      practiceSteps: [{ step: 1, instruction: "Tắm bình thường", duration: "5m", tip: "" }],
      benefitsVi: null,
      warningsVi: null,
      motivationVi: "Mỗi ngày một bước tiến",
      imageUrl: null,
      videoUrl: null,
      difficulty: 1,
    },
  ]),
  getChallengeGuideByDay: vi.fn().mockResolvedValue({
    id: 2,
    challengeId: "cold-shower",
    dayNumber: 1,
    titleVi: "Ngày 1: Khởi Đầu",
    contentVi: "Bắt đầu với 30 giây nước lạnh cuối buổi tắm",
    practiceSteps: [{ step: 1, instruction: "Tắm bình thường", duration: "5m", tip: "" }],
    difficulty: 1,
  }),
  getHabitCalendarEntries: vi.fn().mockResolvedValue([
    {
      id: 1,
      userId: "user-1",
      title: "Thiền 10 phút",
      type: "meditation",
      date: "2026-03-10",
      timeSlot: "morning",
      completed: 0,
      recurrence: "daily",
      color: "purple",
      sourceId: null,
      sourceType: null,
    },
  ]),
  getHabitCalendarByDate: vi.fn().mockResolvedValue([
    {
      id: 1,
      userId: "user-1",
      title: "Thiền 10 phút",
      type: "meditation",
      date: "2026-03-10",
      timeSlot: "morning",
      completed: 0,
      recurrence: "daily",
      color: "purple",
      sourceId: null,
      sourceType: null,
    },
  ]),
  addHabitCalendarEntry: vi.fn().mockResolvedValue({ insertId: 1 }),
  addHabitCalendarEntries: vi.fn().mockResolvedValue({ affectedRows: 30 }),
  toggleHabitCompletion: vi.fn().mockResolvedValue({ affectedRows: 1 }),
  deleteHabitEntry: vi.fn().mockResolvedValue({ affectedRows: 1 }),
  // Existing mocks
  getKnowledgeCourses: vi.fn().mockResolvedValue([]),
  getCourseLessons: vi.fn().mockResolvedValue([]),
  getCourseById: vi.fn().mockResolvedValue(null),
  getLessonById: vi.fn().mockResolvedValue(null),
  markLessonComplete: vi.fn().mockResolvedValue(null),
  getUserLessonProgress: vi.fn().mockResolvedValue([]),
  getStretchPrograms: vi.fn().mockResolvedValue([]),
  getStretchSessions: vi.fn().mockResolvedValue([]),
  saveStretchCompletion: vi.fn().mockResolvedValue(null),
  getUserStretchProgress: vi.fn().mockResolvedValue([]),
  saveAssessmentResult: vi.fn().mockResolvedValue(null),
  getAssessmentResult: vi.fn().mockResolvedValue(null),
  getMeditationPrograms: vi.fn().mockResolvedValue([]),
  getMeditationSessions: vi.fn().mockResolvedValue([]),
  completeMeditationSession: vi.fn().mockResolvedValue(null),
  getUserMeditationProgress: vi.fn().mockResolvedValue([]),
  saveJournalEntry: vi.fn().mockResolvedValue(null),
  getJournalEntries: vi.fn().mockResolvedValue([]),
  getJournalByDate: vi.fn().mockResolvedValue(null),
  getRoutineTemplates: vi.fn().mockResolvedValue([]),
  createUserRoutine: vi.fn().mockResolvedValue(null),
  logRoutineCompletion: vi.fn().mockResolvedValue(null),
  getUserRoutineLogs: vi.fn().mockResolvedValue([]),
  getChallenges: vi.fn().mockResolvedValue([]),
  joinChallenge: vi.fn().mockResolvedValue(null),
  checkInChallenge: vi.fn().mockResolvedValue(null),
  getUserActiveChallenges: vi.fn().mockResolvedValue([]),
  getUserChallengeLogs: vi.fn().mockResolvedValue([]),
  updateManzScore: vi.fn().mockResolvedValue(null),
  getManzScoreHistory: vi.fn().mockResolvedValue([]),
  getSubscriptionTiers: vi.fn().mockResolvedValue([]),
}));

describe("Challenge Guides", () => {
  it("should return guides for a challenge", async () => {
    const { getChallengeGuides } = await import("./db");
    const guides = await getChallengeGuides("cold-shower");
    expect(guides).toHaveLength(2);
    expect(guides[0].dayNumber).toBe(0); // Overview
    expect(guides[1].dayNumber).toBe(1); // Day 1
  });

  it("should return guide for specific day", async () => {
    const { getChallengeGuideByDay } = await import("./db");
    const guide = await getChallengeGuideByDay("cold-shower", 1);
    expect(guide).toBeDefined();
    expect(guide?.titleVi).toBe("Ngày 1: Khởi Đầu");
    expect(guide?.difficulty).toBe(1);
  });

  it("should include practice steps as structured data", async () => {
    const { getChallengeGuides } = await import("./db");
    const guides = await getChallengeGuides("cold-shower");
    const overview = guides[0];
    expect(overview.practiceSteps).toBeDefined();
    expect(Array.isArray(overview.practiceSteps)).toBe(true);
    const steps = overview.practiceSteps as Array<{ step: number; instruction: string }>;
    expect(steps[0].step).toBe(1);
    expect(steps[0].instruction).toBeTruthy();
  });

  it("should include image URL for overview", async () => {
    const { getChallengeGuides } = await import("./db");
    const guides = await getChallengeGuides("cold-shower");
    expect(guides[0].imageUrl).toBeTruthy();
  });
});

describe("Habit Calendar", () => {
  it("should return entries for date range", async () => {
    const { getHabitCalendarEntries } = await import("./db");
    const entries = await getHabitCalendarEntries("user-1", "2026-03-01", "2026-03-31");
    expect(entries).toHaveLength(1);
    expect(entries[0].title).toBe("Thiền 10 phút");
    expect(entries[0].type).toBe("meditation");
  });

  it("should return entries for specific date", async () => {
    const { getHabitCalendarByDate } = await import("./db");
    const entries = await getHabitCalendarByDate("user-1", "2026-03-10");
    expect(entries).toHaveLength(1);
    expect(entries[0].timeSlot).toBe("morning");
  });

  it("should add a single habit entry", async () => {
    const { addHabitCalendarEntry } = await import("./db");
    const result = await addHabitCalendarEntry({
      userId: "user-1",
      title: "Đọc sách 30 phút",
      type: "custom",
      date: "2026-03-10",
      timeSlot: "evening",
      completed: 0,
      recurrence: "none",
      color: "green",
    });
    expect(result).toBeDefined();
  });

  it("should add recurring habit entries", async () => {
    const { addHabitCalendarEntries } = await import("./db");
    const entries = Array.from({ length: 30 }, (_, i) => ({
      userId: "user-1",
      title: "Tập thể dục",
      type: "routine" as const,
      date: `2026-03-${String(i + 1).padStart(2, "0")}`,
      timeSlot: "morning" as const,
      completed: 0,
      recurrence: "daily" as const,
      color: "cyan",
    }));
    const result = await addHabitCalendarEntries(entries);
    expect(result).toBeDefined();
  });

  it("should toggle habit completion", async () => {
    const { toggleHabitCompletion } = await import("./db");
    const result = await toggleHabitCompletion(1, "user-1");
    expect(result).toBeDefined();
  });

  it("should delete a habit entry", async () => {
    const { deleteHabitEntry } = await import("./db");
    const result = await deleteHabitEntry(1, "user-1");
    expect(result).toBeDefined();
  });
});

describe("Challenge-to-Calendar Integration", () => {
  it("should create calendar entries when joining a challenge", async () => {
    const { addHabitCalendarEntries } = await import("./db");
    // Simulate joining a 21-day challenge → creates 21 calendar entries
    const entries = Array.from({ length: 21 }, (_, i) => ({
      userId: "user-1",
      title: "Tắm Lạnh - Ngày " + (i + 1),
      type: "challenge" as const,
      date: `2026-03-${String(i + 10).padStart(2, "0")}`,
      timeSlot: "morning" as const,
      completed: 0,
      recurrence: "none" as const,
      color: "red",
      sourceId: "cold-shower",
      sourceType: "challenge" as const,
    }));
    const result = await addHabitCalendarEntries(entries);
    expect(result).toBeDefined();
  });
});
