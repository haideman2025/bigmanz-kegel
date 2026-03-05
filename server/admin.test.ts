import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./db")>();
  return {
    ...actual,
    getAllUsersWithAssessments: vi.fn().mockResolvedValue([
      {
        id: 1,
        openId: "owner-123",
        name: "Admin User",
        email: "admin@example.com",
        role: "admin",
        loginMethod: "manus",
        createdAt: new Date("2026-03-01"),
        updatedAt: new Date("2026-03-05"),
        lastSignedIn: new Date("2026-03-05"),
        assessment: {
          id: 1,
          userId: 1,
          answers: { ageRange: "26-35", primaryGoal: "improve_control", stressLevel: "moderate" },
          recommendation: null,
          createdAt: new Date("2026-03-01"),
          updatedAt: new Date("2026-03-01"),
        },
        progress: {
          id: 1,
          userId: 1,
          progressData: { currentLevel: 2, totalSessions: 5, currentStreak: 3 },
          updatedAt: new Date("2026-03-05"),
        },
      },
      {
        id: 2,
        openId: "user-456",
        name: "Regular User",
        email: "user@example.com",
        role: "user",
        loginMethod: "manus",
        createdAt: new Date("2026-03-03"),
        updatedAt: new Date("2026-03-04"),
        lastSignedIn: new Date("2026-03-04"),
        assessment: null,
        progress: null,
      },
    ]),
    getAdminDashboardStats: vi.fn().mockResolvedValue({
      totalUsers: 10,
      totalAssessments: 7,
      totalWithProgress: 5,
    }),
    saveAssessment: vi.fn().mockResolvedValue(undefined),
    getAssessment: vi.fn().mockResolvedValue(null),
  };
});

function createAdminContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "admin-123",
      email: "admin@example.com",
      name: "Admin",
      loginMethod: "manus",
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => {} } as unknown as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  return {
    user: {
      id: 2,
      openId: "user-456",
      email: "user@example.com",
      name: "Regular User",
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

describe("admin.stats", () => {
  it("returns dashboard stats for admin users", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const stats = await caller.admin.stats();
    expect(stats.totalUsers).toBe(10);
    expect(stats.totalAssessments).toBe(7);
    expect(stats.totalWithProgress).toBe(5);
  });

  it("rejects non-admin users", async () => {
    const caller = appRouter.createCaller(createUserContext());
    await expect(caller.admin.stats()).rejects.toThrow("Admin access required");
  });
});

describe("admin.users", () => {
  it("returns all users with assessment data for admin", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const users = await caller.admin.users();
    expect(users).toHaveLength(2);
    
    // First user has assessment and progress
    expect(users[0].name).toBe("Admin User");
    expect(users[0].assessment).not.toBeNull();
    expect(users[0].assessment?.answers).toHaveProperty("ageRange", "26-35");
    expect(users[0].progress).not.toBeNull();
    
    // Second user has no assessment or progress
    expect(users[1].name).toBe("Regular User");
    expect(users[1].assessment).toBeNull();
    expect(users[1].progress).toBeNull();
  });

  it("rejects non-admin users", async () => {
    const caller = appRouter.createCaller(createUserContext());
    await expect(caller.admin.users()).rejects.toThrow("Admin access required");
  });
});

describe("assessment.save (sync flow)", () => {
  it("saves assessment data for authenticated user", async () => {
    const caller = appRouter.createCaller(createUserContext());
    const result = await caller.assessment.save({
      answers: { ageRange: "18-25", primaryGoal: "improve_stamina" },
      recommendation: null,
    });
    expect(result.success).toBe(true);
  });
});
