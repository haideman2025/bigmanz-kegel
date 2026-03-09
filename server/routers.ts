import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  saveAssessment, getAssessment, saveUserProgress, getUserProgress,
  getAllPillars, getCoursesByPillar, getAllCourses, getCourseById,
  getLessonsByCourse, getLessonById, getUserLessonProgress,
  completeLesson, getAcademyStats,
  getAllUsersWithAssessments, getAdminDashboardStats,
  getAllStretchPrograms, getStretchProgramById, getStretchProgramDays,
  getStretchDayWithExercises, getDayByProgramAndNumber, getAllStretchExercises,
  saveStretchAssessment, getStretchAssessment,
  completeStretchDay, getUserStretchProgress,
  getUserSubscription, createOrUpdateSubscription, checkSubscriptionAccess,
} from "./db";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

// Admin-only procedure: requires user.role === 'admin'
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Assessment: save and load quiz results
  assessment: router({
    save: protectedProcedure
      .input(z.object({
        answers: z.any(),
        recommendation: z.any(),
      }))
      .mutation(async ({ ctx, input }) => {
        await saveAssessment(ctx.user.id, input.answers, input.recommendation);
        return { success: true };
      }),

    get: protectedProcedure.query(async ({ ctx }) => {
      const result = await getAssessment(ctx.user.id);
      return result;
    }),
  }),

  // Progress: sync training progress to server
  progress: router({
    save: protectedProcedure
      .input(z.object({
        progressData: z.any(),
      }))
      .mutation(async ({ ctx, input }) => {
        await saveUserProgress(ctx.user.id, input.progressData);
        return { success: true };
      }),

    get: protectedProcedure.query(async ({ ctx }) => {
      const result = await getUserProgress(ctx.user.id);
      return result?.progressData ?? null;
    }),
  }),

  // ========== DEPTH ACADEMY ==========
  academy: router({
    pillars: publicProcedure.query(async () => {
      return getAllPillars();
    }),

    courses: publicProcedure
      .input(z.object({ pillarId: z.string().optional() }).optional())
      .query(async ({ input }) => {
        if (input?.pillarId) {
          return getCoursesByPillar(input.pillarId);
        }
        return getAllCourses();
      }),

    course: publicProcedure
      .input(z.object({ courseId: z.string() }))
      .query(async ({ input }) => {
        const course = await getCourseById(input.courseId);
        const lessons = await getLessonsByCourse(input.courseId);
        return { course, lessons };
      }),

    lesson: publicProcedure
      .input(z.object({ lessonId: z.string() }))
      .query(async ({ input }) => {
        return getLessonById(input.lessonId);
      }),

    userProgress: protectedProcedure
      .input(z.object({ courseId: z.string().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getUserLessonProgress(ctx.user.id, input?.courseId);
      }),

    completeLesson: protectedProcedure
      .input(z.object({
        lessonId: z.string(),
        courseId: z.string(),
        xpEarned: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await completeLesson(ctx.user.id, input.lessonId, input.courseId, input.xpEarned);
        return result ?? { alreadyCompleted: false };
      }),

    stats: protectedProcedure.query(async ({ ctx }) => {
      return getAcademyStats(ctx.user.id);
    }),
  }),

  // ========== STRETCHING & FLEXIBILITY ==========
  stretch: router({
    // Get all programs
    programs: publicProcedure.query(async () => {
      return getAllStretchPrograms();
    }),

    // Get single program with days overview
    program: publicProcedure
      .input(z.object({ programId: z.string() }))
      .query(async ({ input }) => {
        const program = await getStretchProgramById(input.programId);
        const days = await getStretchProgramDays(input.programId);
        return { program, days };
      }),

    // Get day exercises for a specific program day
    dayExercises: publicProcedure
      .input(z.object({ programId: z.string(), dayNumber: z.number() }))
      .query(async ({ input }) => {
        const day = await getDayByProgramAndNumber(input.programId, input.dayNumber);
        if (!day) return { day: null, exercises: [] };
        return getStretchDayWithExercises(day.id);
      }),

    // Get all exercises (library)
    exercises: publicProcedure.query(async () => {
      return getAllStretchExercises();
    }),

    // Save stretch assessment
    saveAssessment: protectedProcedure
      .input(z.object({
        answers: z.any(),
        recommendedProgramId: z.string(),
        flexibilityIndex: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await saveStretchAssessment(ctx.user.id, input.answers, input.recommendedProgramId, input.flexibilityIndex);
        // Auto-start free trial if no subscription exists
        const sub = await getUserSubscription(ctx.user.id);
        if (!sub) {
          await createOrUpdateSubscription(ctx.user.id, 'free');
        }
        return { success: true };
      }),

    // Get stretch assessment
    getAssessment: protectedProcedure.query(async ({ ctx }) => {
      return getStretchAssessment(ctx.user.id);
    }),

    // Complete a stretch day
    completeDay: protectedProcedure
      .input(z.object({
        programId: z.string(),
        dayNumber: z.number(),
        durationSeconds: z.number(),
        exercisesCompleted: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        return completeStretchDay(ctx.user.id, input.programId, input.dayNumber, input.durationSeconds, input.exercisesCompleted);
      }),

    // Get user stretch progress
    progress: protectedProcedure
      .input(z.object({ programId: z.string().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getUserStretchProgress(ctx.user.id, input?.programId);
      }),
  }),

  // ========== SUBSCRIPTION ==========
  subscription: router({
    // Get current subscription status
    status: protectedProcedure.query(async ({ ctx }) => {
      return checkSubscriptionAccess(ctx.user.id);
    }),

    // Start free trial
    startTrial: protectedProcedure.mutation(async ({ ctx }) => {
      const existing = await getUserSubscription(ctx.user.id);
      if (existing) return { success: false, message: 'Bạn đã có gói đăng ký' };
      await createOrUpdateSubscription(ctx.user.id, 'free');
      return { success: true, message: 'Đã kích hoạt 7 ngày dùng thử miễn phí!' };
    }),

    // Upgrade subscription (placeholder for Stripe integration)
    upgrade: protectedProcedure
      .input(z.object({
        tier: z.enum(['weekly', 'monthly', 'quarterly', 'yearly']),
      }))
      .mutation(async ({ ctx, input }) => {
        await createOrUpdateSubscription(ctx.user.id, input.tier);
        return { success: true, message: `Đã nâng cấp lên gói ${input.tier}` };
      }),
  }),

  // ========== ADMIN DASHBOARD ==========
  admin: router({
    stats: adminProcedure.query(async () => {
      return getAdminDashboardStats();
    }),

    users: adminProcedure.query(async () => {
      return getAllUsersWithAssessments();
    }),
  }),
});

export type AppRouter = typeof appRouter;
