import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createAuthContext(userId = 1): TrpcContext {
  return {
    user: {
      id: userId,
      openId: "test-user-openid",
      email: "test@bigmanz.vn",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

function createUnauthContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("assessment router", () => {
  it("should reject unauthenticated access to assessment.get", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.assessment.get()).rejects.toThrow();
  });

  it("should reject unauthenticated access to assessment.save", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.assessment.save({
        answers: { ageRange: "26-35" },
        recommendation: { startLevel: 1 },
      })
    ).rejects.toThrow();
  });
});

describe("progress router", () => {
  it("should reject unauthenticated access to progress.get", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.progress.get()).rejects.toThrow();
  });

  it("should reject unauthenticated access to progress.save", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.progress.save({
        progressData: { totalSessions: 5 },
      })
    ).rejects.toThrow();
  });
});
