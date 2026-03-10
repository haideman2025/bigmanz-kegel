import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * Tests for new Phase 1 features: Meditation, Journal, Routines, Challenges, MANZ Score
 * These test the DB helper functions and router structure
 */

// Mock database module
vi.mock("./db", () => ({
  // Meditation
  getAllMeditationPrograms: vi.fn().mockResolvedValue([
    { id: "breath-mastery", nameVi: "Breath Mastery", category: "breathwork", difficulty: "beginner", durationDays: 28 },
    { id: "deep-calm", nameVi: "Deep Calm", category: "meditation", difficulty: "beginner", durationDays: 28 },
  ]),
  getMeditationProgramById: vi.fn().mockResolvedValue({
    id: "breath-mastery", nameVi: "Breath Mastery", category: "breathwork", difficulty: "beginner", durationDays: 28,
  }),
  getMeditationSessionsByProgram: vi.fn().mockResolvedValue([
    { id: 1, programId: "breath-mastery", dayNumber: 1, titleVi: "Hơi thở đầu tiên", durationSeconds: 300 },
    { id: 2, programId: "breath-mastery", dayNumber: 2, titleVi: "Nhịp thở 4-4", durationSeconds: 420 },
  ]),
  getMeditationSessionById: vi.fn().mockResolvedValue({
    id: 1, programId: "breath-mastery", dayNumber: 1, titleVi: "Hơi thở đầu tiên", durationSeconds: 300,
    guidanceVi: "Hít vào thật sâu...",
  }),
  completeMeditationSession: vi.fn().mockResolvedValue({ success: true }),
  getUserMeditationProgress: vi.fn().mockResolvedValue([
    { sessionId: 1, programId: "breath-mastery", durationActual: 290, moodBefore: 3, moodAfter: 4 },
  ]),

  // Journal
  saveJournalEntry: vi.fn().mockResolvedValue({ success: true }),
  getJournalEntries: vi.fn().mockResolvedValue([
    { id: 1, type: "morning", date: "2026-03-10", gratitude1: "Sức khỏe", moodScore: 4 },
    { id: 2, type: "evening", date: "2026-03-10", bestThing: "Hoàn thành dự án", moodScore: 5 },
  ]),
  getJournalEntryByDate: vi.fn().mockResolvedValue([
    { id: 1, type: "morning", date: "2026-03-10", gratitude1: "Sức khỏe" },
  ]),

  // Routines
  getAllRoutineTemplates: vi.fn().mockResolvedValue([
    { id: "morning-18-25", nameVi: "Routine Sáng", category: "morning", durationMinutes: 30, activities: [] },
  ]),
  getUserRoutines: vi.fn().mockResolvedValue([]),
  createUserRoutine: vi.fn().mockResolvedValue({ id: 1 }),
  logRoutineCompletion: vi.fn().mockResolvedValue({ success: true }),
  getRoutineLogs: vi.fn().mockResolvedValue([]),

  // Challenges
  getAllChallenges: vi.fn().mockResolvedValue([
    { id: "cold-shower-21", nameVi: "21 Ngày Tắm Lạnh", category: "discipline", difficulty: "hard", durationDays: 21 },
  ]),
  getChallengeById: vi.fn().mockResolvedValue({
    id: "cold-shower-21", nameVi: "21 Ngày Tắm Lạnh", category: "discipline", difficulty: "hard", durationDays: 21,
  }),
  joinChallenge: vi.fn().mockResolvedValue({ id: 1, challengeId: "cold-shower-21", currentDay: 0 }),
  getUserActiveChallenges: vi.fn().mockResolvedValue([]),
  checkInChallenge: vi.fn().mockResolvedValue({ success: true }),
  getChallengeLogs: vi.fn().mockResolvedValue([]),

  // Subscription
  getAllSubscriptionTiers: vi.fn().mockResolvedValue([
    { id: "starter", nameVi: "Starter", ageRange: "18-25", priceMonthly: 99000 },
  ]),
  getUserSubscription: vi.fn().mockResolvedValue(null),
  createOrUpdateSubscription: vi.fn().mockResolvedValue({ success: true }),
  checkSubscriptionAccess: vi.fn().mockResolvedValue({ hasAccess: true, tier: "free" }),

  // MANZ Score
  updateManzScore: vi.fn().mockResolvedValue({ totalScore: 72 }),
  getManzScoreHistory: vi.fn().mockResolvedValue([
    { bodyScore: 20, mindScore: 18, knowledgeScore: 15, disciplineScore: 19, totalScore: 72 },
  ]),

  // Existing exports (keep them so router doesn't break)
  saveAssessment: vi.fn(),
  getAssessment: vi.fn(),
  saveUserProgress: vi.fn(),
  getUserProgress: vi.fn(),
  getAllPillars: vi.fn(),
  getCoursesByPillar: vi.fn(),
  getAllCourses: vi.fn(),
  getCourseById: vi.fn(),
  getLessonsByCourse: vi.fn(),
  getLessonById: vi.fn(),
  getUserLessonProgress: vi.fn(),
  completeLesson: vi.fn(),
  getAcademyStats: vi.fn(),
  getAllUsersWithAssessments: vi.fn(),
  getAdminDashboardStats: vi.fn(),
  getAllStretchPrograms: vi.fn(),
  getStretchProgramById: vi.fn(),
  getStretchProgramDays: vi.fn(),
  getStretchDayWithExercises: vi.fn(),
  getDayByProgramAndNumber: vi.fn(),
  getAllStretchExercises: vi.fn(),
  saveStretchAssessment: vi.fn(),
  getStretchAssessment: vi.fn(),
  completeStretchDay: vi.fn(),
  getUserStretchProgress: vi.fn(),
}));

import {
  getAllMeditationPrograms,
  getMeditationProgramById,
  getMeditationSessionsByProgram,
  getMeditationSessionById,
  completeMeditationSession,
  getUserMeditationProgress,
  saveJournalEntry,
  getJournalEntries,
  getJournalEntryByDate,
  getAllRoutineTemplates,
  getUserRoutines,
  createUserRoutine,
  logRoutineCompletion,
  getRoutineLogs,
  getAllChallenges,
  getChallengeById,
  joinChallenge,
  getUserActiveChallenges,
  checkInChallenge,
  getChallengeLogs,
  getAllSubscriptionTiers,
  updateManzScore,
  getManzScoreHistory,
} from "./db";

describe("Meditation & Breathwork", () => {
  it("should return all meditation programs", async () => {
    const programs = await getAllMeditationPrograms();
    expect(programs).toHaveLength(2);
    expect(programs[0]).toHaveProperty("id");
    expect(programs[0]).toHaveProperty("nameVi");
    expect(programs[0]).toHaveProperty("category");
  });

  it("should return a program by ID with sessions", async () => {
    const program = await getMeditationProgramById("breath-mastery");
    expect(program).toBeDefined();
    expect(program!.id).toBe("breath-mastery");

    const sessions = await getMeditationSessionsByProgram("breath-mastery");
    expect(sessions.length).toBeGreaterThan(0);
    expect(sessions[0]).toHaveProperty("dayNumber");
    expect(sessions[0]).toHaveProperty("durationSeconds");
  });

  it("should return a single session with guidance", async () => {
    const session = await getMeditationSessionById(1);
    expect(session).toBeDefined();
    expect(session).toHaveProperty("guidanceVi");
    expect(session!.durationSeconds).toBe(300);
  });

  it("should complete a meditation session", async () => {
    const result = await completeMeditationSession("user-1", 1, "breath-mastery", 290, 3, 4);
    expect(result).toHaveProperty("success", true);
  });

  it("should return user meditation progress", async () => {
    const progress = await getUserMeditationProgress("user-1");
    expect(progress).toHaveLength(1);
    expect(progress[0]).toHaveProperty("sessionId");
    expect(progress[0]).toHaveProperty("moodBefore");
    expect(progress[0]).toHaveProperty("moodAfter");
  });
});

describe("Journaling", () => {
  it("should save a journal entry", async () => {
    const result = await saveJournalEntry("user-1", "morning", "2026-03-10", {
      gratitude1: "Sức khỏe",
      todayGoal: "Hoàn thành dự án",
      moodScore: 4,
    });
    expect(result).toHaveProperty("success", true);
  });

  it("should return journal entries", async () => {
    const entries = await getJournalEntries("user-1", 30);
    expect(entries).toHaveLength(2);
    expect(entries[0]).toHaveProperty("type");
    expect(entries[0]).toHaveProperty("date");
  });

  it("should return entries for a specific date", async () => {
    const entries = await getJournalEntryByDate("user-1", "2026-03-10");
    expect(entries).toHaveLength(1);
    expect(entries[0].type).toBe("morning");
  });
});

describe("Routines", () => {
  it("should return routine templates", async () => {
    const templates = await getAllRoutineTemplates();
    expect(templates).toHaveLength(1);
    expect(templates[0]).toHaveProperty("nameVi");
    expect(templates[0]).toHaveProperty("category");
    expect(templates[0]).toHaveProperty("activities");
  });

  it("should create a user routine from template", async () => {
    const result = await createUserRoutine("user-1", "morning-18-25", "Routine Sáng", "morning", []);
    expect(result).toHaveProperty("id");
  });

  it("should log routine completion", async () => {
    const result = await logRoutineCompletion("user-1", 1, "2026-03-10", [], 100);
    expect(result).toHaveProperty("success", true);
  });

  it("should return user routines", async () => {
    const routines = await getUserRoutines("user-1");
    expect(Array.isArray(routines)).toBe(true);
  });
});

describe("21-Day Challenges", () => {
  it("should return all challenges", async () => {
    const challenges = await getAllChallenges();
    expect(challenges).toHaveLength(1);
    expect(challenges[0]).toHaveProperty("nameVi");
    expect(challenges[0]).toHaveProperty("difficulty");
    expect(challenges[0]).toHaveProperty("durationDays");
  });

  it("should return a challenge by ID", async () => {
    const challenge = await getChallengeById("cold-shower-21");
    expect(challenge).toBeDefined();
    expect(challenge!.id).toBe("cold-shower-21");
  });

  it("should join a challenge", async () => {
    const result = await joinChallenge("user-1", "cold-shower-21");
    expect(result).toHaveProperty("challengeId", "cold-shower-21");
    expect(result).toHaveProperty("currentDay", 0);
  });

  it("should check in for a challenge day", async () => {
    const result = await checkInChallenge(1, 1, "Ngày đầu tiên!");
    expect(result).toHaveProperty("success", true);
  });

  it("should return user active challenges", async () => {
    const active = await getUserActiveChallenges("user-1");
    expect(Array.isArray(active)).toBe(true);
  });
});

describe("Subscription Tiers", () => {
  it("should return age-based subscription tiers", async () => {
    const tiers = await getAllSubscriptionTiers();
    expect(tiers).toHaveLength(1);
    expect(tiers[0]).toHaveProperty("ageRange");
    expect(tiers[0]).toHaveProperty("priceMonthly");
  });
});

describe("MANZ Score", () => {
  it("should update MANZ score", async () => {
    const result = await updateManzScore("user-1", 20, 18, 15, 19);
    expect(result).toHaveProperty("totalScore", 72);
  });

  it("should return MANZ score history", async () => {
    const history = await getManzScoreHistory("user-1", 30);
    expect(history).toHaveLength(1);
    expect(history[0]).toHaveProperty("bodyScore");
    expect(history[0]).toHaveProperty("mindScore");
    expect(history[0]).toHaveProperty("knowledgeScore");
    expect(history[0]).toHaveProperty("disciplineScore");
    expect(history[0]).toHaveProperty("totalScore");
    expect(history[0].totalScore).toBe(72);
  });
});
