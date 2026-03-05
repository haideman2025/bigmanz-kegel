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
