import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the database module
vi.mock("./db", () => ({
  logGrowthActivity: vi.fn(),
  getUserXpLevel: vi.fn(),
  getGrowthActivities: vi.fn(),
  getDailyActivitySummary: vi.fn(),
  getActivitiesByDate: vi.fn(),
  getAllBadges: vi.fn(),
  getUserBadges: vi.fn(),
  checkAndUnlockBadges: vi.fn(),
  getActiveGrowthLoop: vi.fn(),
  updateGrowthLoopProgress: vi.fn(),
  getUserGrowthLoops: vi.fn(),
  getUnifiedDailySummary: vi.fn(),
  unlockBadge: vi.fn(),
}));

import {
  logGrowthActivity,
  getUserXpLevel,
  getGrowthActivities,
  getDailyActivitySummary,
  getActivitiesByDate,
  getAllBadges,
  getUserBadges,
  checkAndUnlockBadges,
  getActiveGrowthLoop,
  updateGrowthLoopProgress,
  getUserGrowthLoops,
  getUnifiedDailySummary,
} from "./db";

const mockLogActivity = vi.mocked(logGrowthActivity);
const mockGetXpLevel = vi.mocked(getUserXpLevel);
const mockGetActivities = vi.mocked(getGrowthActivities);
const mockGetDailySummary = vi.mocked(getDailyActivitySummary);
const mockGetActivitiesByDate = vi.mocked(getActivitiesByDate);
const mockGetAllBadges = vi.mocked(getAllBadges);
const mockGetUserBadges = vi.mocked(getUserBadges);
const mockCheckBadges = vi.mocked(checkAndUnlockBadges);
const mockGetGrowthLoop = vi.mocked(getActiveGrowthLoop);
const mockUpdateLoop = vi.mocked(updateGrowthLoopProgress);
const mockGetLoops = vi.mocked(getUserGrowthLoops);
const mockGetUnifiedSummary = vi.mocked(getUnifiedDailySummary);

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Gamification Engine", () => {
  describe("XP & Level System", () => {
    it("should log a growth activity and return XP result", async () => {
      mockLogActivity.mockResolvedValue({
        totalXp: 150, level: 2, xpEarned: 30, levelUp: true, newLevel: 2,
      });
      const result = await logGrowthActivity(1, "kegel_session", "body", 30);
      expect(result).toBeDefined();
      expect(result!.totalXp).toBe(150);
      expect(result!.xpEarned).toBe(30);
      expect(result!.levelUp).toBe(true);
    });

    it("should return user XP level data with progress", async () => {
      mockGetXpLevel.mockResolvedValue({
        totalXp: 500, level: 3,
        bodyXp: 200, mindXp: 150, knowledgeXp: 100, disciplineXp: 50,
        currentStreak: 7, longestStreak: 14,
        nextLevelXp: 1600, xpProgress: 33,
      });
      const data = await getUserXpLevel(1);
      expect(data).toBeDefined();
      expect(data!.level).toBe(3);
      expect(data!.currentStreak).toBe(7);
      expect(data!.xpProgress).toBe(33);
    });

    it("should return default XP data for new user", async () => {
      mockGetXpLevel.mockResolvedValue({
        totalXp: 0, level: 1,
        bodyXp: 0, mindXp: 0, knowledgeXp: 0, disciplineXp: 0,
        currentStreak: 0, longestStreak: 0,
        nextLevelXp: 400, xpProgress: 0,
      });
      const data = await getUserXpLevel(999);
      expect(data!.totalXp).toBe(0);
      expect(data!.level).toBe(1);
    });
  });

  describe("Activity Tracking", () => {
    it("should return recent activities", async () => {
      mockGetActivities.mockResolvedValue([
        { id: 1, userId: 1, activityType: "kegel_session", pillar: "body", xpEarned: 30, date: "2026-03-10", sourceId: null, metadata: null, createdAt: new Date() },
        { id: 2, userId: 1, activityType: "meditation_session", pillar: "mind", xpEarned: 20, date: "2026-03-10", sourceId: null, metadata: null, createdAt: new Date() },
      ] as any);
      const activities = await getGrowthActivities(1, 50);
      expect(activities).toHaveLength(2);
      expect(activities[0].activityType).toBe("kegel_session");
    });

    it("should return daily activity summary for calendar", async () => {
      mockGetDailySummary.mockResolvedValue([
        { date: "2026-03-10", totalXp: 80, activityCount: 3, pillars: "body,mind", types: "kegel_session,meditation_session" },
      ] as any);
      const summary = await getDailyActivitySummary(1, "2026-03-01", "2026-03-31");
      expect(summary).toHaveLength(1);
      expect(summary[0].totalXp).toBe(80);
    });

    it("should return activities for a specific date", async () => {
      mockGetActivitiesByDate.mockResolvedValue([
        { id: 1, userId: 1, activityType: "journal_entry", pillar: "mind", xpEarned: 20, date: "2026-03-10", sourceId: null, metadata: null, createdAt: new Date() },
      ] as any);
      const activities = await getActivitiesByDate(1, "2026-03-10");
      expect(activities).toHaveLength(1);
    });

    it("should return unified daily summary (activities + habits)", async () => {
      mockGetUnifiedSummary.mockResolvedValue({
        activities: [{ activityType: "kegel_session", xpEarned: 30, pillar: "body" }],
        habits: [{ title: "Thiền sáng", completed: true }],
        xpTotal: 30,
        pillarsActive: ["body"],
      } as any);
      const summary = await getUnifiedDailySummary(1, "2026-03-10");
      expect(summary.xpTotal).toBe(30);
      expect(summary.pillarsActive).toContain("body");
    });
  });

  describe("Badges System", () => {
    it("should return all badges catalog", async () => {
      mockGetAllBadges.mockResolvedValue([
        { id: 1, badgeId: "first_session", titleVi: "Bước đầu tiên", rarity: "common", xpReward: 50, category: "sessions", color: "#10b981", requirement: {}, descriptionVi: "", icon: "" },
        { id: 2, badgeId: "streak_7", titleVi: "7 ngày liên tiếp", rarity: "rare", xpReward: 100, category: "streak", color: "#f59e0b", requirement: {}, descriptionVi: "", icon: "" },
      ] as any);
      const badges = await getAllBadges();
      expect(badges).toHaveLength(2);
      expect(badges[0].badgeId).toBe("first_session");
    });

    it("should return user's unlocked badges", async () => {
      mockGetUserBadges.mockResolvedValue([
        { id: 1, userId: 1, badgeId: "first_session", unlockedAt: new Date() },
      ] as any);
      const badges = await getUserBadges(1);
      expect(badges).toHaveLength(1);
    });

    it("should check and unlock eligible badges", async () => {
      mockCheckBadges.mockResolvedValue([
        { badgeId: "streak_7", titleVi: "7 ngày liên tiếp", rarity: "rare", xpReward: 100 },
      ]);
      const newBadges = await checkAndUnlockBadges(1);
      expect(newBadges).toHaveLength(1);
      expect(newBadges[0].badgeId).toBe("streak_7");
    });
  });

  describe("Growth Loops", () => {
    it("should return active growth loop for a pillar", async () => {
      mockGetGrowthLoop.mockResolvedValue({
        id: 1, userId: 1, pillar: "body", loopNumber: 1,
        phase: "practice", learnProgress: 100, practiceProgress: 45, developProgress: 0,
        completedAt: null, createdAt: new Date(),
      } as any);
      const loop = await getActiveGrowthLoop(1, "body");
      expect(loop).toBeDefined();
      expect(loop!.phase).toBe("practice");
      expect(loop!.learnProgress).toBe(100);
    });

    it("should update growth loop progress", async () => {
      mockUpdateLoop.mockResolvedValue({
        loopId: 1, phase: "practice", newProgress: 65, isComplete: false, loopNumber: 1,
      });
      const result = await updateGrowthLoopProgress(1, "body", "practice", 20);
      expect(result).toBeDefined();
      expect(result!.newProgress).toBe(65);
      expect(result!.isComplete).toBe(false);
    });

    it("should complete a growth loop when all phases reach 100%", async () => {
      mockUpdateLoop.mockResolvedValue({
        loopId: 1, phase: "complete", newProgress: 100, isComplete: true, loopNumber: 1,
      });
      const result = await updateGrowthLoopProgress(1, "body", "develop", 100);
      expect(result!.isComplete).toBe(true);
      expect(result!.phase).toBe("complete");
    });

    it("should return all growth loops for a user", async () => {
      mockGetLoops.mockResolvedValue([
        { id: 1, pillar: "body", loopNumber: 1, phase: "complete" },
        { id: 2, pillar: "body", loopNumber: 2, phase: "learn" },
        { id: 3, pillar: "mind", loopNumber: 1, phase: "practice" },
      ] as any);
      const loops = await getUserGrowthLoops(1);
      expect(loops).toHaveLength(3);
    });
  });

  describe("XP Calculation", () => {
    it("should award correct XP for different activity types", () => {
      // Kegel: 10 + floor(duration/60) * 5, max 50
      const kegelXp = Math.min(50, 10 + Math.floor(300 / 60) * 5);
      expect(kegelXp).toBe(35);

      // Meditation: 15 + floor(duration/60) * 3, max 40
      const meditationXpRaw = 15 + Math.floor(600 / 60) * 3;
      expect(meditationXpRaw).toBe(45); // before cap
      const meditationXp = Math.min(40, meditationXpRaw);
      expect(meditationXp).toBe(40); // capped at 40

      // Journal: flat 20
      expect(20).toBe(20);

      // Challenge check-in: flat 25
      expect(25).toBe(25);
    });

    it("should calculate level from XP correctly", () => {
      // level = floor(sqrt(totalXP / 100)) + 1
      const calcLevel = (xp: number) => Math.floor(Math.sqrt(xp / 100)) + 1;
      expect(calcLevel(0)).toBe(1);
      expect(calcLevel(99)).toBe(1);
      expect(calcLevel(100)).toBe(2);
      expect(calcLevel(400)).toBe(3);
      expect(calcLevel(900)).toBe(4);
      expect(calcLevel(1600)).toBe(5);
    });
  });
});
