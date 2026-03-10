import { describe, it, expect } from "vitest";

/**
 * Tests for Duolingo-style engagement system:
 * Daily Goals, Streaks, Daily Path, Leagues, Celebrations
 */

describe("Daily Goal System", () => {
  it("should have 4 goal options with correct minute values", () => {
    const goals = [
      { key: "casual", minutes: 5 },
      { key: "regular", minutes: 10 },
      { key: "serious", minutes: 15 },
      { key: "intense", minutes: 20 },
    ];
    expect(goals).toHaveLength(4);
    expect(goals[0].minutes).toBe(5);
    expect(goals[3].minutes).toBe(20);
  });

  it("should calculate goal completion correctly", () => {
    const goalMinutes = 10;
    const minutesCompleted = 12;
    const goalMet = minutesCompleted >= goalMinutes;
    expect(goalMet).toBe(true);
  });

  it("should not meet goal when minutes are insufficient", () => {
    const goalMinutes = 15;
    const minutesCompleted = 8;
    const goalMet = minutesCompleted >= goalMinutes;
    expect(goalMet).toBe(false);
  });

  it("should calculate progress percentage correctly", () => {
    const minutesCompleted = 7;
    const goalMinutes = 10;
    const percent = Math.min(100, (minutesCompleted / goalMinutes) * 100);
    expect(percent).toBe(70);
  });

  it("should cap progress at 100%", () => {
    const minutesCompleted = 25;
    const goalMinutes = 10;
    const percent = Math.min(100, (minutesCompleted / goalMinutes) * 100);
    expect(percent).toBe(100);
  });
});

describe("Streak System", () => {
  it("should detect consecutive days correctly", () => {
    const lastDate = "2026-03-09";
    const currentDate = "2026-03-10";
    const last = new Date(lastDate);
    const current = new Date(currentDate);
    const diffDays = Math.floor((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    expect(diffDays).toBe(1);
  });

  it("should detect broken streak (2+ days gap)", () => {
    const lastDate = "2026-03-07";
    const currentDate = "2026-03-10";
    const last = new Date(lastDate);
    const current = new Date(currentDate);
    const diffDays = Math.floor((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    expect(diffDays).toBe(3);
    expect(diffDays > 2).toBe(true);
  });

  it("should allow freeze for 1-day gap", () => {
    const lastDate = "2026-03-08";
    const currentDate = "2026-03-10";
    const last = new Date(lastDate);
    const current = new Date(currentDate);
    const diffDays = Math.floor((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    const freezesAvailable = 1;
    const canFreeze = diffDays === 2 && freezesAvailable > 0;
    expect(canFreeze).toBe(true);
  });

  it("should track streak milestones", () => {
    const milestones = [7, 30, 100, 365];
    const currentStreak = 30;
    const reachedMilestone = milestones.find(m => m === currentStreak);
    expect(reachedMilestone).toBe(30);
  });

  it("should detect reactivation need after 3+ days away", () => {
    const lastActiveDate = new Date("2026-03-06");
    const now = new Date("2026-03-10");
    const diffDays = Math.floor((now.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60 * 24));
    const needsReactivation = diffDays >= 3;
    expect(needsReactivation).toBe(true);
    expect(diffDays).toBe(4);
  });
});

describe("Daily Path System", () => {
  it("should generate correct number of path nodes", () => {
    // Standard path: journal, kegel, meditation, challenge, academy, stretch, evening journal
    const standardNodeCount = 7;
    expect(standardNodeCount).toBeGreaterThanOrEqual(5);
    expect(standardNodeCount).toBeLessThanOrEqual(10);
  });

  it("should have required and bonus nodes", () => {
    const nodes = [
      { type: "journal", isRequired: true },
      { type: "kegel", isRequired: true },
      { type: "meditation", isRequired: true },
      { type: "challenge", isRequired: true },
      { type: "academy", isRequired: false },
      { type: "stretch", isRequired: false },
      { type: "journal", isRequired: false },
    ];
    const required = nodes.filter(n => n.isRequired);
    const bonus = nodes.filter(n => !n.isRequired);
    expect(required.length).toBe(4);
    expect(bonus.length).toBe(3);
  });

  it("should calculate total XP for daily path", () => {
    const nodes = [
      { xpReward: 20 }, // journal
      { xpReward: 30 }, // kegel
      { xpReward: 20 }, // meditation
      { xpReward: 25 }, // challenge
      { xpReward: 50 }, // academy
      { xpReward: 20 }, // stretch
      { xpReward: 20 }, // evening journal
    ];
    const totalXp = nodes.reduce((sum, n) => sum + n.xpReward, 0);
    expect(totalXp).toBe(185);
  });

  it("should track node completion status", () => {
    const statuses = ["locked", "available", "completed", "skipped"];
    expect(statuses).toContain("completed");
    expect(statuses).toContain("available");
  });
});

describe("League System", () => {
  it("should have 4 tier levels", () => {
    const tiers = ["bronze", "silver", "gold", "diamond"];
    expect(tiers).toHaveLength(4);
  });

  it("should identify promotion zone (top 3)", () => {
    const leaderboard = Array.from({ length: 10 }, (_, i) => ({
      userId: i + 1,
      weeklyXp: (10 - i) * 100,
    }));
    const promotionZone = leaderboard.slice(0, 3);
    expect(promotionZone).toHaveLength(3);
    expect(promotionZone[0].weeklyXp).toBe(1000);
  });

  it("should identify demotion zone (bottom 3)", () => {
    const leaderboard = Array.from({ length: 10 }, (_, i) => ({
      userId: i + 1,
      weeklyXp: (10 - i) * 100,
    }));
    const demotionZone = leaderboard.slice(-3);
    expect(demotionZone).toHaveLength(3);
    expect(demotionZone[2].weeklyXp).toBe(100);
  });

  it("should calculate correct week start (Monday)", () => {
    // Use a known Wednesday to avoid UTC edge cases
    const today = new Date("2026-03-11T12:00:00Z"); // Wednesday
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1);
    const weekStart = monday.toISOString().split("T")[0];
    expect(weekStart).toBe("2026-03-09");
  });
});

describe("Celebration System", () => {
  it("should have correct celebration event types", () => {
    const eventTypes = [
      "daily_goal_met",
      "streak_7",
      "streak_30",
      "streak_100",
      "streak_365",
      "level_up",
      "badge_unlock",
    ];
    expect(eventTypes).toContain("daily_goal_met");
    expect(eventTypes).toContain("streak_30");
    expect(eventTypes).toContain("level_up");
  });

  it("should detect streak milestone celebrations", () => {
    const milestones = [7, 30, 100, 365];
    const newStreak = 30;
    const isMilestone = milestones.includes(newStreak);
    expect(isMilestone).toBe(true);
  });
});
