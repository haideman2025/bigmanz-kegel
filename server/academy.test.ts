import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./db")>();
  return {
    ...actual,
    getAllPillars: vi.fn().mockResolvedValue([
      { id: "p1", nameVi: "THÂN", nameEn: "BODY", icon: "Dumbbell", color: "oklch(0.72 0.15 195)", description: "Sức khỏe thể chất", sortOrder: 1 },
      { id: "p2", nameVi: "TÂM", nameEn: "MIND", icon: "Brain", color: "oklch(0.65 0.18 20)", description: "Tâm lý & cảm xúc", sortOrder: 2 },
    ]),
    getAllCourses: vi.fn().mockResolvedValue([
      { id: "c1", pillarId: "p1", nameVi: "Kegel Cơ Bản", description: "Khóa học Kegel", difficulty: "beginner", durationDays: 14, totalLessons: 5, xpReward: 200, sortOrder: 1, expertSource: "Dr. Kegel" },
      { id: "c2", pillarId: "p2", nameVi: "Tâm Lý Tình Dục", description: "Khóa tâm lý", difficulty: "intermediate", durationDays: 21, totalLessons: 7, xpReward: 350, sortOrder: 2, expertSource: "Esther Perel" },
    ]),
    getCoursesByPillar: vi.fn().mockImplementation(async (pillarId: string) => {
      if (pillarId === "p1") return [{ id: "c1", pillarId: "p1", nameVi: "Kegel Cơ Bản", description: "Khóa học Kegel", difficulty: "beginner", durationDays: 14, totalLessons: 5, xpReward: 200, sortOrder: 1 }];
      return [];
    }),
    getCourseById: vi.fn().mockImplementation(async (courseId: string) => {
      if (courseId === "c1") return { id: "c1", pillarId: "p1", nameVi: "Kegel Cơ Bản", description: "Khóa học Kegel", difficulty: "beginner", durationDays: 14, totalLessons: 5, xpReward: 200, sortOrder: 1 };
      return null;
    }),
    getLessonsByCourse: vi.fn().mockResolvedValue([
      { id: "l1", courseId: "c1", dayNumber: 1, titleVi: "Bài 1", contentVi: "Nội dung", exerciseType: "read", readTimeMinutes: 5, xpReward: 50, practiceInstructions: "Tập thở" },
      { id: "l2", courseId: "c1", dayNumber: 2, titleVi: "Bài 2", contentVi: "Nội dung 2", exerciseType: "practice", readTimeMinutes: 8, xpReward: 60, practiceInstructions: null },
    ]),
    getLessonById: vi.fn().mockImplementation(async (lessonId: string) => {
      if (lessonId === "l1") return { id: "l1", courseId: "c1", dayNumber: 1, titleVi: "Bài 1", contentVi: "Nội dung", exerciseType: "read", readTimeMinutes: 5, xpReward: 50, practiceInstructions: "Tập thở" };
      return null;
    }),
    getUserLessonProgress: vi.fn().mockResolvedValue([
      { userId: 1, lessonId: "l1", courseId: "c1", xpEarned: 50, completedAt: new Date() },
    ]),
    completeLesson: vi.fn().mockResolvedValue({ alreadyCompleted: false }),
    getAcademyStats: vi.fn().mockResolvedValue({
      totalXp: 150,
      currentLevel: 1,
      lessonsCompleted: 3,
      coursesCompleted: 0,
      currentStreak: 2,
      longestStreak: 5,
      lastActivityDate: "2026-03-05",
    }),
  };
});

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

function createAuthContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user-123",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

describe("academy.pillars", () => {
  it("returns all pillars (public)", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const pillars = await caller.academy.pillars();
    expect(pillars).toHaveLength(2);
    expect(pillars[0].nameVi).toBe("THÂN");
    expect(pillars[1].nameEn).toBe("MIND");
  });
});

describe("academy.courses", () => {
  it("returns all courses when no pillarId provided", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const courses = await caller.academy.courses();
    expect(courses).toHaveLength(2);
    expect(courses[0].nameVi).toBe("Kegel Cơ Bản");
  });

  it("returns filtered courses when pillarId provided", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const courses = await caller.academy.courses({ pillarId: "p1" });
    expect(courses).toHaveLength(1);
    expect(courses[0].pillarId).toBe("p1");
  });
});

describe("academy.course", () => {
  it("returns course with its lessons", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.academy.course({ courseId: "c1" });
    expect(result.course).not.toBeNull();
    expect(result.course?.nameVi).toBe("Kegel Cơ Bản");
    expect(result.lessons).toHaveLength(2);
    expect(result.lessons[0].dayNumber).toBe(1);
  });
});

describe("academy.lesson", () => {
  it("returns a single lesson by id", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const lesson = await caller.academy.lesson({ lessonId: "l1" });
    expect(lesson).not.toBeNull();
    expect(lesson?.titleVi).toBe("Bài 1");
    expect(lesson?.exerciseType).toBe("read");
  });

  it("returns null for non-existent lesson", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const lesson = await caller.academy.lesson({ lessonId: "nonexistent" });
    expect(lesson).toBeNull();
  });
});

describe("academy.userProgress (protected)", () => {
  it("returns user lesson progress", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const progress = await caller.academy.userProgress();
    expect(progress).toHaveLength(1);
    expect(progress[0].lessonId).toBe("l1");
  });
});

describe("academy.completeLesson (protected)", () => {
  it("completes a lesson and returns result", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const result = await caller.academy.completeLesson({
      lessonId: "l2",
      courseId: "c1",
      xpEarned: 60,
    });
    expect(result.alreadyCompleted).toBe(false);
  });
});

describe("academy.stats (protected)", () => {
  it("returns user academy stats", async () => {
    const caller = appRouter.createCaller(createAuthContext());
    const stats = await caller.academy.stats();
    expect(stats).not.toBeNull();
    expect(stats?.totalXp).toBe(150);
    expect(stats?.currentLevel).toBe(1);
    expect(stats?.currentStreak).toBe(2);
    expect(stats?.lessonsCompleted).toBe(3);
  });
});
