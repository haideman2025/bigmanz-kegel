import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { saveAssessment, getAssessment, saveUserProgress, getUserProgress } from "./db";
import { z } from "zod";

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
});

export type AppRouter = typeof appRouter;
