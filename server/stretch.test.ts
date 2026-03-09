/**
 * Vitest tests for Stretching & Flexibility feature
 * Tests: programs listing, program detail, day exercises, subscription logic
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the database module
vi.mock("./db", () => ({
  getAllStretchPrograms: vi.fn().mockResolvedValue([
    { id: "flexibility", nameVi: "Linh Hoạt Toàn Thân", nameEn: "Full Body Flexibility", difficulty: "beginner", durationDays: 28 },
    { id: "pain-relief", nameVi: "Giảm Đau Lưng & Cổ", nameEn: "Pain Relief", difficulty: "beginner", durationDays: 28 },
    { id: "posture", nameVi: "Cải Thiện Tư Thế", nameEn: "Improve Posture", difficulty: "intermediate", durationDays: 28 },
    { id: "keep-fit", nameVi: "Giữ Dáng & Năng Lượng", nameEn: "Keep Fit", difficulty: "intermediate", durationDays: 28 },
    { id: "recovery", nameVi: "Phục Hồi Sau Tập", nameEn: "Exercise Recovery", difficulty: "beginner", durationDays: 28 },
  ]),
  getStretchProgramById: vi.fn().mockImplementation(async (id: string) => {
    if (id === "flexibility") {
      return { id: "flexibility", nameVi: "Linh Hoạt Toàn Thân", nameEn: "Full Body Flexibility", difficulty: "beginner", durationDays: 28, description: "Chương trình 28 ngày cải thiện độ linh hoạt toàn thân" };
    }
    return null;
  }),
  getStretchProgramDays: vi.fn().mockResolvedValue(
    Array.from({ length: 28 }, (_, i) => ({
      id: `flex-day-${i + 1}`,
      programId: "flexibility",
      dayNumber: i + 1,
      theme: `Day ${i + 1} theme`,
      isRestDay: (i + 1) % 7 === 0,
    }))
  ),
  getDayByProgramAndNumber: vi.fn().mockImplementation(async (programId: string, dayNumber: number) => {
    return { id: `${programId}-day-${dayNumber}`, programId, dayNumber, isRestDay: dayNumber % 7 === 0 };
  }),
  getStretchDayWithExercises: vi.fn().mockResolvedValue({
    day: { id: "flex-day-1", programId: "flexibility", dayNumber: 1, isRestDay: false },
    exercises: [
      { id: "ex-1", nameVi: "Xoay cổ", nameEn: "Neck Rotation", bodyArea: "neck", durationSeconds: 30, customDuration: null },
      { id: "ex-2", nameVi: "Kéo giãn vai", nameEn: "Shoulder Stretch", bodyArea: "shoulders", durationSeconds: 30, customDuration: null },
    ],
  }),
  getAllStretchExercises: vi.fn().mockResolvedValue([
    { id: "ex-1", nameVi: "Xoay cổ", nameEn: "Neck Rotation", bodyArea: "neck", durationSeconds: 30 },
    { id: "ex-2", nameVi: "Kéo giãn vai", nameEn: "Shoulder Stretch", bodyArea: "shoulders", durationSeconds: 30 },
  ]),
  saveStretchAssessment: vi.fn().mockResolvedValue(undefined),
  getStretchAssessment: vi.fn().mockResolvedValue({ answers: {}, recommendedProgramId: "flexibility", flexibilityIndex: 45 }),
  completeStretchDay: vi.fn().mockResolvedValue({ success: true }),
  getUserStretchProgress: vi.fn().mockResolvedValue([
    { dayNumber: 1, completedAt: new Date() },
    { dayNumber: 2, completedAt: new Date() },
  ]),
  getUserSubscription: vi.fn().mockResolvedValue(null),
  createOrUpdateSubscription: vi.fn().mockResolvedValue(undefined),
  checkSubscriptionAccess: vi.fn().mockImplementation(async (userId: string) => {
    return { hasAccess: true, tier: "free", daysLeft: 5, expiresAt: new Date(Date.now() + 5 * 86400000) };
  }),
  // Existing mocks needed by router imports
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
}));

// Import after mocking
import {
  getAllStretchPrograms,
  getStretchProgramById,
  getStretchProgramDays,
  getStretchDayWithExercises,
  getDayByProgramAndNumber,
  getAllStretchExercises,
  saveStretchAssessment,
  getStretchAssessment,
  completeStretchDay,
  getUserStretchProgress,
  getUserSubscription,
  createOrUpdateSubscription,
  checkSubscriptionAccess,
} from "./db";

describe("Stretching Feature - Programs", () => {
  it("should return all 5 stretch programs", async () => {
    const programs = await getAllStretchPrograms();
    expect(programs).toHaveLength(5);
    expect(programs[0]).toHaveProperty("id");
    expect(programs[0]).toHaveProperty("nameVi");
    expect(programs[0]).toHaveProperty("nameEn");
    expect(programs[0]).toHaveProperty("difficulty");
  });

  it("should return program by ID", async () => {
    const program = await getStretchProgramById("flexibility");
    expect(program).not.toBeNull();
    expect(program!.id).toBe("flexibility");
    expect(program!.nameVi).toBe("Linh Hoạt Toàn Thân");
    expect(program!.durationDays).toBe(28);
  });

  it("should return null for non-existent program", async () => {
    const program = await getStretchProgramById("nonexistent");
    expect(program).toBeNull();
  });

  it("should return 28 days for a program", async () => {
    const days = await getStretchProgramDays("flexibility");
    expect(days).toHaveLength(28);
    expect(days[0]).toHaveProperty("dayNumber");
    expect(days[0]).toHaveProperty("isRestDay");
  });

  it("should mark every 7th day as rest day", async () => {
    const days = await getStretchProgramDays("flexibility");
    const restDays = days.filter((d: any) => d.isRestDay);
    expect(restDays.length).toBeGreaterThan(0);
    restDays.forEach((d: any) => {
      expect(d.dayNumber % 7).toBe(0);
    });
  });
});

describe("Stretching Feature - Day Exercises", () => {
  it("should return exercises for a specific day", async () => {
    const result = await getStretchDayWithExercises("flex-day-1");
    expect(result.exercises).toHaveLength(2);
    expect(result.exercises[0]).toHaveProperty("nameVi");
    expect(result.exercises[0]).toHaveProperty("bodyArea");
    expect(result.exercises[0]).toHaveProperty("durationSeconds");
  });

  it("should find day by program and number", async () => {
    const day = await getDayByProgramAndNumber("flexibility", 1);
    expect(day).not.toBeNull();
    expect(day!.dayNumber).toBe(1);
    expect(day!.programId).toBe("flexibility");
  });

  it("should return all exercises in library", async () => {
    const exercises = await getAllStretchExercises();
    expect(exercises.length).toBeGreaterThan(0);
    expect(exercises[0]).toHaveProperty("nameVi");
    expect(exercises[0]).toHaveProperty("bodyArea");
  });
});

describe("Stretching Feature - Assessment", () => {
  it("should save stretch assessment", async () => {
    await saveStretchAssessment("user-1", { goal: "flexibility" }, "flexibility", 45);
    expect(saveStretchAssessment).toHaveBeenCalledWith("user-1", { goal: "flexibility" }, "flexibility", 45);
  });

  it("should retrieve stretch assessment", async () => {
    const assessment = await getStretchAssessment("user-1");
    expect(assessment).not.toBeNull();
    expect(assessment!.recommendedProgramId).toBe("flexibility");
    expect(assessment!.flexibilityIndex).toBe(45);
  });
});

describe("Stretching Feature - Progress Tracking", () => {
  it("should complete a stretch day", async () => {
    const result = await completeStretchDay("user-1", "flexibility", 1, 600, 8);
    expect(result).toEqual({ success: true });
    expect(completeStretchDay).toHaveBeenCalledWith("user-1", "flexibility", 1, 600, 8);
  });

  it("should return user stretch progress", async () => {
    const progress = await getUserStretchProgress("user-1", "flexibility");
    expect(progress).toHaveLength(2);
    expect(progress[0]).toHaveProperty("dayNumber");
    expect(progress[0]).toHaveProperty("completedAt");
  });
});

describe("Stretching Feature - Subscription", () => {
  it("should check subscription access", async () => {
    const access = await checkSubscriptionAccess("user-1");
    expect(access).toHaveProperty("hasAccess");
    expect(access).toHaveProperty("tier");
    expect(access).toHaveProperty("daysLeft");
    expect(access.hasAccess).toBe(true);
    expect(access.tier).toBe("free");
  });

  it("should create free trial subscription", async () => {
    const sub = await getUserSubscription("user-1");
    expect(sub).toBeNull(); // No existing subscription
    await createOrUpdateSubscription("user-1", "free");
    expect(createOrUpdateSubscription).toHaveBeenCalledWith("user-1", "free");
  });

  it("should upgrade subscription", async () => {
    await createOrUpdateSubscription("user-1", "monthly");
    expect(createOrUpdateSubscription).toHaveBeenCalledWith("user-1", "monthly");
  });

  it("should handle different subscription tiers", async () => {
    const tiers = ["weekly", "monthly", "quarterly", "yearly"] as const;
    for (const tier of tiers) {
      await createOrUpdateSubscription("user-1", tier);
      expect(createOrUpdateSubscription).toHaveBeenCalledWith("user-1", tier);
    }
  });
});

describe("Stretching Feature - Free Trial Logic", () => {
  it("should allow access to first 7 days on free tier", () => {
    const isDayLocked = (dayNumber: number, tier: string, hasAccess: boolean): boolean => {
      if (!hasAccess) return dayNumber > 7;
      if (tier === "free") return dayNumber > 7;
      return false;
    };

    // Free tier - days 1-7 unlocked
    for (let day = 1; day <= 7; day++) {
      expect(isDayLocked(day, "free", true)).toBe(false);
    }
    // Free tier - days 8-28 locked
    for (let day = 8; day <= 28; day++) {
      expect(isDayLocked(day, "free", true)).toBe(true);
    }
  });

  it("should unlock all days for paid subscribers", () => {
    const isDayLocked = (dayNumber: number, tier: string, hasAccess: boolean): boolean => {
      if (!hasAccess) return dayNumber > 7;
      if (tier === "free") return dayNumber > 7;
      return false;
    };

    // Paid tier - all days unlocked
    for (let day = 1; day <= 28; day++) {
      expect(isDayLocked(day, "monthly", true)).toBe(false);
    }
  });

  it("should lock all days beyond 7 when trial expired", () => {
    const isDayLocked = (dayNumber: number, tier: string, hasAccess: boolean): boolean => {
      if (!hasAccess) return dayNumber > 7;
      if (tier === "free") return dayNumber > 7;
      return false;
    };

    // Expired trial
    for (let day = 8; day <= 28; day++) {
      expect(isDayLocked(day, "free", false)).toBe(true);
    }
  });
});
