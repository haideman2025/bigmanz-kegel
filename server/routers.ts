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
  // New Phase 1 imports
  getAllMeditationPrograms, getMeditationProgramById, getMeditationSessionsByProgram,
  getMeditationSessionById, completeMeditationSession, getUserMeditationProgress,
  saveJournalEntry, getJournalEntries, getJournalEntryByDate,
  getAllRoutineTemplates, getUserRoutines, createUserRoutine, logRoutineCompletion, getRoutineLogs,
  getAllChallenges, getChallengeById, joinChallenge, getUserActiveChallenges,
  checkInChallenge, getChallengeLogs,
  getAllSubscriptionTiers,
  updateManzScore, getManzScoreHistory,
  // Challenge guides & habit calendar
  getChallengeGuides, getChallengeGuideByDay,
  getHabitCalendarEntries, getHabitCalendarByDate, addHabitToCalendar,
  addRecurringHabits, toggleHabitCompletion, deleteHabitEntry, addChallengeToCalendar,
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
    programs: publicProcedure.query(async () => {
      return getAllStretchPrograms();
    }),

    program: publicProcedure
      .input(z.object({ programId: z.string() }))
      .query(async ({ input }) => {
        const program = await getStretchProgramById(input.programId);
        const days = await getStretchProgramDays(input.programId);
        return { program, days };
      }),

    dayExercises: publicProcedure
      .input(z.object({ programId: z.string(), dayNumber: z.number() }))
      .query(async ({ input }) => {
        const day = await getDayByProgramAndNumber(input.programId, input.dayNumber);
        if (!day) return { day: null, exercises: [] };
        return getStretchDayWithExercises(day.id);
      }),

    exercises: publicProcedure.query(async () => {
      return getAllStretchExercises();
    }),

    saveAssessment: protectedProcedure
      .input(z.object({
        answers: z.any(),
        recommendedProgramId: z.string(),
        flexibilityIndex: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        await saveStretchAssessment(ctx.user.id, input.answers, input.recommendedProgramId, input.flexibilityIndex);
        const sub = await getUserSubscription(ctx.user.id);
        if (!sub) {
          await createOrUpdateSubscription(ctx.user.id, 'free');
        }
        return { success: true };
      }),

    getAssessment: protectedProcedure.query(async ({ ctx }) => {
      return getStretchAssessment(ctx.user.id);
    }),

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

    progress: protectedProcedure
      .input(z.object({ programId: z.string().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getUserStretchProgress(ctx.user.id, input?.programId);
      }),
  }),

  // ========== MEDITATION & BREATHWORK ==========
  meditation: router({
    // Get all meditation programs
    programs: publicProcedure.query(async () => {
      return getAllMeditationPrograms();
    }),

    // Get single program with sessions
    program: publicProcedure
      .input(z.object({ programId: z.string() }))
      .query(async ({ input }) => {
        const program = await getMeditationProgramById(input.programId);
        const sessions = await getMeditationSessionsByProgram(input.programId);
        return { program, sessions };
      }),

    // Get single session
    session: publicProcedure
      .input(z.object({ sessionId: z.number() }))
      .query(async ({ input }) => {
        return getMeditationSessionById(input.sessionId);
      }),

    // Complete a meditation session
    complete: protectedProcedure
      .input(z.object({
        sessionId: z.number(),
        programId: z.string(),
        durationActual: z.number(),
        moodBefore: z.number().optional(),
        moodAfter: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return completeMeditationSession(
          ctx.user.id, input.sessionId, input.programId,
          input.durationActual, input.moodBefore, input.moodAfter
        );
      }),

    // Get user meditation progress
    progress: protectedProcedure
      .input(z.object({ programId: z.string().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getUserMeditationProgress(ctx.user.id, input?.programId);
      }),
  }),

  // ========== JOURNALING ==========
  journal: router({
    // Save a journal entry (morning or evening)
    save: protectedProcedure
      .input(z.object({
        type: z.enum(['morning', 'evening']),
        date: z.string(),
        gratitude1: z.string().optional(),
        gratitude2: z.string().optional(),
        gratitude3: z.string().optional(),
        todayGoal: z.string().optional(),
        affirmation: z.string().optional(),
        bestThing: z.string().optional(),
        lesson: z.string().optional(),
        improvement: z.string().optional(),
        moodScore: z.number().optional(),
        freeText: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { type, date, ...data } = input;
        return saveJournalEntry(ctx.user.id, type, date, data);
      }),

    // Get journal entries (recent)
    list: protectedProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getJournalEntries(ctx.user.id, input?.limit ?? 30);
      }),

    // Get entries for a specific date
    byDate: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ ctx, input }) => {
        return getJournalEntryByDate(ctx.user.id, input.date);
      }),
  }),

  // ========== ROUTINES ==========
  routines: router({
    // Get all routine templates
    templates: publicProcedure.query(async () => {
      return getAllRoutineTemplates();
    }),

    // Get user's active routines
    myRoutines: protectedProcedure.query(async ({ ctx }) => {
      return getUserRoutines(ctx.user.id);
    }),

    // Create a routine from template or custom
    create: protectedProcedure
      .input(z.object({
        templateId: z.string().nullable(),
        nameVi: z.string(),
        category: z.enum(['morning', 'evening', 'midday', 'workout']),
        activities: z.any(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createUserRoutine(ctx.user.id, input.templateId, input.nameVi, input.category, input.activities);
      }),

    // Log routine completion
    logCompletion: protectedProcedure
      .input(z.object({
        routineId: z.number(),
        date: z.string(),
        completedActivities: z.any(),
        completionRate: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        return logRoutineCompletion(ctx.user.id, input.routineId, input.date, input.completedActivities, input.completionRate);
      }),

    // Get routine logs
    logs: protectedProcedure
      .input(z.object({ routineId: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getRoutineLogs(ctx.user.id, input?.routineId);
      }),
  }),

  // ========== 21-DAY CHALLENGES ==========
  challenges: router({
    // Get all available challenges
    list: publicProcedure.query(async () => {
      return getAllChallenges();
    }),

    // Get challenge details
    detail: publicProcedure
      .input(z.object({ challengeId: z.string() }))
      .query(async ({ input }) => {
        return getChallengeById(input.challengeId);
      }),

    // Join a challenge
    join: protectedProcedure
      .input(z.object({ challengeId: z.string() }))
      .mutation(async ({ ctx, input }) => {
        return joinChallenge(ctx.user.id, input.challengeId);
      }),

    // Get user's active challenges
    active: protectedProcedure.query(async ({ ctx }) => {
      return getUserActiveChallenges(ctx.user.id);
    }),

    // Check in for a challenge day
    checkIn: protectedProcedure
      .input(z.object({
        userChallengeId: z.number(),
        dayNumber: z.number(),
        note: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return checkInChallenge(input.userChallengeId, input.dayNumber, input.note);
      }),

    // Get challenge logs
    logs: protectedProcedure
      .input(z.object({ userChallengeId: z.number() }))
      .query(async ({ input }) => {
        return getChallengeLogs(input.userChallengeId);
      }),

    // Get all guides for a challenge (overview + daily)
    guides: publicProcedure
      .input(z.object({ challengeId: z.string() }))
      .query(async ({ input }) => {
        return getChallengeGuides(input.challengeId);
      }),

    // Get single guide for a specific day
    guideByDay: publicProcedure
      .input(z.object({ challengeId: z.string(), dayNumber: z.number() }))
      .query(async ({ input }) => {
        return getChallengeGuideByDay(input.challengeId, input.dayNumber);
      }),

    // Add challenge to calendar when joining
    addToCalendar: protectedProcedure
      .input(z.object({
        challengeId: z.string(),
        challengeName: z.string(),
        durationDays: z.number(),
        color: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return addChallengeToCalendar(
          ctx.user.id, input.challengeId, input.challengeName,
          input.durationDays, input.color ?? 'red'
        );
      }),
  }),

  // ========== SUBSCRIPTION ==========
  subscription: router({
    status: protectedProcedure.query(async ({ ctx }) => {
      return checkSubscriptionAccess(ctx.user.id);
    }),

    startTrial: protectedProcedure.mutation(async ({ ctx }) => {
      const existing = await getUserSubscription(ctx.user.id);
      if (existing) return { success: false, message: 'Bạn đã có gói đăng ký' };
      await createOrUpdateSubscription(ctx.user.id, 'free');
      return { success: true, message: 'Đã kích hoạt 7 ngày dùng thử miễn phí!' };
    }),

    upgrade: protectedProcedure
      .input(z.object({
        tier: z.enum(['weekly', 'monthly', 'quarterly', 'yearly']),
      }))
      .mutation(async ({ ctx, input }) => {
        await createOrUpdateSubscription(ctx.user.id, input.tier);
        return { success: true, message: `Đã nâng cấp lên gói ${input.tier}` };
      }),

    // Get age-based subscription tiers
    tiers: publicProcedure.query(async () => {
      return getAllSubscriptionTiers();
    }),
  }),

  // ========== MANZ SCORE ==========
  manzScore: router({
    // Update MANZ score
    update: protectedProcedure
      .input(z.object({
        bodyScore: z.number(),
        mindScore: z.number(),
        knowledgeScore: z.number(),
        disciplineScore: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        return updateManzScore(ctx.user.id, input.bodyScore, input.mindScore, input.knowledgeScore, input.disciplineScore);
      }),

    // Get score history
    history: protectedProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getManzScoreHistory(ctx.user.id, input?.limit ?? 30);
      }),
  }),

  // ========== HABIT CALENDAR ==========
  calendar: router({
    // Get entries for a date range
    entries: protectedProcedure
      .input(z.object({ startDate: z.string(), endDate: z.string() }))
      .query(async ({ ctx, input }) => {
        return getHabitCalendarEntries(ctx.user.id, input.startDate, input.endDate);
      }),

    // Get entries for a specific date
    byDate: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ ctx, input }) => {
        return getHabitCalendarByDate(ctx.user.id, input.date);
      }),

    // Add a single habit entry
    add: protectedProcedure
      .input(z.object({
        title: z.string(),
        type: z.enum(['challenge', 'routine', 'meditation', 'journal', 'custom']),
        date: z.string(),
        timeSlot: z.enum(['morning', 'midday', 'evening', 'anytime']),
        sourceId: z.string().optional(),
        color: z.string().optional(),
        recurrence: z.enum(['none', 'daily', 'weekdays', 'weekends', 'weekly']).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return addHabitToCalendar(
          ctx.user.id, input.title, input.type, input.date, input.timeSlot,
          input.sourceId, input.color, input.recurrence
        );
      }),

    // Add recurring habits
    addRecurring: protectedProcedure
      .input(z.object({
        title: z.string(),
        type: z.enum(['challenge', 'routine', 'meditation', 'journal', 'custom']),
        startDate: z.string(),
        endDate: z.string(),
        timeSlot: z.enum(['morning', 'midday', 'evening', 'anytime']),
        recurrence: z.enum(['daily', 'weekdays', 'weekends', 'weekly']),
        sourceId: z.string().optional(),
        color: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return addRecurringHabits(
          ctx.user.id, input.title, input.type, input.startDate, input.endDate,
          input.timeSlot, input.recurrence, input.sourceId, input.color
        );
      }),

    // Toggle completion status
    toggle: protectedProcedure
      .input(z.object({ habitId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return toggleHabitCompletion(input.habitId, ctx.user.id);
      }),

    // Delete a habit entry
    delete: protectedProcedure
      .input(z.object({ habitId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return deleteHabitEntry(input.habitId, ctx.user.id);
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
