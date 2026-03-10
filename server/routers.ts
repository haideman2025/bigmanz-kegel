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
  // Gamification engine
  logGrowthActivity, getUserXpLevel, getGrowthActivities, getDailyActivitySummary,
  getActivitiesByDate, getAllBadges, getUserBadges, checkAndUnlockBadges,
  getActiveGrowthLoop, updateGrowthLoopProgress, getUserGrowthLoops,
  getUnifiedDailySummary,
  // Duolingo-style engagement
  getDailyGoal, setDailyGoal, getDailyProgress, addDailyMinutes,
  getUserStreak, useStreakFreeze, getStreakCalendar,
  getDailyPath, generateDailyPath, completePathNode,
  getOrCreateLeague, addLeagueXp, getLeagueLeaderboard,
  getPendingCelebrations, markCelebrationShown, checkReactivation,
} from "./db";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";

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

  // ========== AI COACH "ANH MANZ" ==========
  coach: router({
    chat: protectedProcedure
      .input(z.object({
        message: z.string().min(1).max(2000),
        context: z.object({
          currentPage: z.string().optional(),
          recentActivity: z.string().optional(),
          assessmentData: z.string().optional(),
          progressSummary: z.string().optional(),
        }).optional(),
        history: z.array(z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string(),
        })).max(20).optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const userName = ctx.user.name || "bạn";
        
        const systemPrompt = `Bạn là "Anh MANZ" — huấn luyện viên phát triển bản thân dành cho nam giới hiện đại. Bạn là một người anh lớn đáng tin cậy, am hiểu sâu về sức khỏe nam giới, thiền định, thể dục, và phát triển bản thân.

Phải tuân thủ:
- Xưng "anh" và gọi người dùng là "em" hoặc tên của họ
- Giọng điệu: ấm áp, động viên, thực tế, không giáo điều
- Trả lời ngắn gọn (tối đa 150 từ), dùng emoji phù hợp
- Luôn kết thúc bằng 1 lời khuyên hành động cụ thể hoặc câu hỏi mở
- Nếu hỏi về sức khỏe nghiêm trọng, khuyên gặp bác sĩ
- Không bao giờ đưa ra lời khuyên y tế thay thế bác sĩ

Chuyên môn của bạn:
1. THÂN: Bài tập Kegel, giãn cơ, thể lực, sức khỏe sinh lý nam
2. TÂM: Thiền định, hơi thở, quản lý stress, nhật ký
3. TRÍ: Kiến thức sức khỏe, thói quen tốt, phát triển bản thân
4. KỶ LUẬT: Thử thách 21 ngày, routine hàng ngày, lịch thói quen

Tên người dùng: ${userName}
${input.context?.assessmentData ? `Dữ liệu đánh giá: ${input.context.assessmentData}` : ""}
${input.context?.progressSummary ? `Tiến trình: ${input.context.progressSummary}` : ""}
${input.context?.currentPage ? `Trang hiện tại: ${input.context.currentPage}` : ""}
${input.context?.recentActivity ? `Hoạt động gần đây: ${input.context.recentActivity}` : ""}`;

        const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
          { role: "system", content: systemPrompt },
        ];

        // Add conversation history
        if (input.history) {
          for (const msg of input.history) {
            messages.push({ role: msg.role, content: msg.content });
          }
        }

        messages.push({ role: "user", content: input.message });

        try {
          const result = await invokeLLM({ messages });
          const reply = typeof result.choices[0]?.message?.content === "string"
            ? result.choices[0].message.content
            : "Anh chưa hiểu ý em lắm, em nói rõ hơn được không? 😊";
          return { reply };
        } catch (error) {
          console.error("Coach LLM error:", error);
          return {
            reply: "Anh đang bận chút, em thử hỏi lại sau nhé! 🙏"
          };
        }
      }),

    // Quick contextual tips based on page
    tip: protectedProcedure
      .input(z.object({
        page: z.string(),
        context: z.string().optional(),
      }))
      .query(async ({ input }) => {
        const tips: Record<string, string[]> = {
          home: [
            "💪 Hôm nay em đã tập chưa? 5 phút Kegel mỗi ngày thay đổi cuộc sống!",
            "🧘 Thử 3 phút thiền thở trước khi ngủ để ngủ ngon hơn",
            "📖 Kiến thức là sức mạnh — đọc 1 bài học mới hôm nay?",
            "🔥 Bắt đầu thử thách 21 ngày để xây dựng thói quen mới!",
          ],
          training: [
            "🎯 Tập trung vào cơ sàn chậu, hít thở đều trong lúc tập",
            "⏰ Tập đều đặn quan trọng hơn tập nhiều. 2 lần/ngày là lý tưởng!",
            "💧 Uống nước trước và sau khi tập để cơ thể phục hồi tốt hơn",
          ],
          meditation: [
            "🌊 Chọn âm thanh nền phù hợp giúp thiền sâu hơn",
            "🧘 Không cần cố gắng 'không nghĩ gì' — chỉ cần quan sát suy nghĩ",
            "✨ 3 phút thiền mỗi ngày tốt hơn 30 phút 1 lần/tuần",
          ],
          journal: [
            "✍️ Viết 3 điều biết ơn mỗi sáng giúp tăng hạnh phúc 25%",
            "🌙 Nhật ký buổi tối giúp não xử lý cảm xúc và ngủ ngon hơn",
          ],
          challenges: [
            "🔥 21 ngày đủ để hình thành 1 thói quen mới",
            "🏆 Streak là chìa khóa — đừng bỏ lỡ ngày nào!",
          ],
          stretch: [
            "🤸 Giãn cơ sau tập Kegel giúp phục hồi nhanh hơn",
            "💡 Giữ mỗi tư thế 15-30 giây, không nảy người",
          ],
        };

        const pageTips = tips[input.page] || tips.home || [];
        const randomTip = pageTips[Math.floor(Math.random() * pageTips.length)];
        return { tip: randomTip };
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

  // ========== GAMIFICATION ENGINE ==========
  gamification: router({
    // Get user XP, level, streaks
    xpLevel: protectedProcedure.query(async ({ ctx }) => {
      return getUserXpLevel(ctx.user.id);
    }),

    // Log activity and earn XP
    logActivity: protectedProcedure
      .input(z.object({
        activityType: z.enum([
          'kegel_session', 'meditation_session', 'stretch_session',
          'journal_entry', 'challenge_checkin', 'routine_complete',
          'lesson_complete', 'course_complete', 'assessment_complete',
          'streak_milestone', 'loop_complete', 'daily_login',
        ]),
        pillar: z.enum(['body', 'mind', 'knowledge', 'discipline']),
        xpEarned: z.number().min(1).max(500),
        sourceId: z.string().optional(),
        metadata: z.record(z.string(), z.unknown()).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await logGrowthActivity(
          ctx.user.id, input.activityType, input.pillar, input.xpEarned,
          input.sourceId, input.metadata as Record<string, unknown> | undefined
        );
        // Check for new badges
        const newBadges = await checkAndUnlockBadges(ctx.user.id);
        return { ...result, newBadges };
      }),

    // Get recent activities
    activities: protectedProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        return getGrowthActivities(ctx.user.id, input?.limit ?? 50);
      }),

    // Get daily summary for calendar
    dailySummary: protectedProcedure
      .input(z.object({ startDate: z.string(), endDate: z.string() }))
      .query(async ({ ctx, input }) => {
        return getDailyActivitySummary(ctx.user.id, input.startDate, input.endDate);
      }),

    // Get unified daily view (activities + habits)
    dayDetail: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ ctx, input }) => {
        return getUnifiedDailySummary(ctx.user.id, input.date);
      }),

    // Get all badges (catalog)
    allBadges: publicProcedure.query(async () => {
      return getAllBadges();
    }),

    // Get user's unlocked badges
    myBadges: protectedProcedure.query(async ({ ctx }) => {
      return getUserBadges(ctx.user.id);
    }),

    // Check and unlock eligible badges
    checkBadges: protectedProcedure.mutation(async ({ ctx }) => {
      return checkAndUnlockBadges(ctx.user.id);
    }),

    // Get active growth loop for a pillar
    growthLoop: protectedProcedure
      .input(z.object({ pillar: z.enum(['body', 'mind', 'knowledge', 'discipline']) }))
      .query(async ({ ctx, input }) => {
        return getActiveGrowthLoop(ctx.user.id, input.pillar);
      }),

    // Update growth loop progress
    updateLoop: protectedProcedure
      .input(z.object({
        pillar: z.enum(['body', 'mind', 'knowledge', 'discipline']),
        phase: z.enum(['learn', 'practice', 'develop']),
        progressIncrement: z.number().min(1).max(100),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await updateGrowthLoopProgress(
          ctx.user.id, input.pillar, input.phase, input.progressIncrement
        );
        if (result?.isComplete) {
          // Award XP for loop completion
          await logGrowthActivity(ctx.user.id, 'loop_complete', input.pillar, 200, `loop_${result.loopNumber}`);
          await checkAndUnlockBadges(ctx.user.id);
        }
        return result;
      }),

    // Get all user growth loops
    allLoops: protectedProcedure.query(async ({ ctx }) => {
      return getUserGrowthLoops(ctx.user.id);
    }),
   }),

  // ============================================================
  // DUOLINGO-STYLE ENGAGEMENT SYSTEM
  // ============================================================

  // --- Daily Goals ---
  dailyGoal: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const goal = await getDailyGoal(ctx.user.id);
      return goal || { goalMinutes: 10, goalLabel: 'regular' as const };
    }),
    set: protectedProcedure
      .input(z.object({
        goalMinutes: z.number().min(5).max(20),
        goalLabel: z.enum(['casual', 'regular', 'serious', 'intense']),
      }))
      .mutation(async ({ ctx, input }) => {
        await setDailyGoal(ctx.user.id, input.goalMinutes, input.goalLabel);
        return { success: true };
      }),
    progress: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ ctx, input }) => {
        const progress = await getDailyProgress(ctx.user.id, input.date);
        const goal = await getDailyGoal(ctx.user.id);
        return {
          minutesCompleted: progress?.minutesCompleted || 0,
          goalMinutes: goal?.goalMinutes || 10,
          goalMet: progress?.goalMet || false,
          activitiesCount: progress?.activitiesCount || 0,
        };
      }),
    addMinutes: protectedProcedure
      .input(z.object({ date: z.string(), minutes: z.number().min(1) }))
      .mutation(async ({ ctx, input }) => {
        return addDailyMinutes(ctx.user.id, input.date, input.minutes);
      }),
  }),

  // --- Enhanced Streaks ---
  streak: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return getUserStreak(ctx.user.id);
    }),
    calendar: protectedProcedure
      .input(z.object({ month: z.string() })) // YYYY-MM
      .query(async ({ ctx, input }) => {
        return getStreakCalendar(ctx.user.id, input.month);
      }),
    useFreeze: protectedProcedure.mutation(async ({ ctx }) => {
      const success = await useStreakFreeze(ctx.user.id);
      return { success };
    }),
    reactivation: protectedProcedure.query(async ({ ctx }) => {
      return checkReactivation(ctx.user.id);
    }),
  }),

  // --- Daily Path ---
  dailyPath: router({
    get: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ ctx, input }) => {
        return generateDailyPath(ctx.user.id, input.date);
      }),
    completeNode: protectedProcedure
      .input(z.object({ nodeId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const node = await completePathNode(ctx.user.id, input.nodeId);
        if (node) {
          // Add minutes to daily goal
          await addDailyMinutes(ctx.user.id, node.date, node.estimatedMinutes);
          // Add XP to league
          const today = new Date();
          const monday = new Date(today);
          monday.setDate(today.getDate() - today.getDay() + 1);
          const weekStart = monday.toISOString().split('T')[0];
          await addLeagueXp(ctx.user.id, weekStart, node.xpReward);
        }
        return node;
      }),
  }),

  // --- Weekly Leagues ---
  league: router({
    current: protectedProcedure.query(async ({ ctx }) => {
      const today = new Date();
      const monday = new Date(today);
      monday.setDate(today.getDate() - today.getDay() + 1);
      const weekStart = monday.toISOString().split('T')[0];
      return getOrCreateLeague(ctx.user.id, weekStart);
    }),
    leaderboard: protectedProcedure
      .input(z.object({ leagueId: z.number() }))
      .query(async ({ ctx, input }) => {
        return getLeagueLeaderboard(input.leagueId);
      }),
  }),

  // --- Celebrations ---
  celebrations: router({
    pending: protectedProcedure.query(async ({ ctx }) => {
      return getPendingCelebrations(ctx.user.id);
    }),
    markShown: protectedProcedure
      .input(z.object({ celebrationId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await markCelebrationShown(input.celebrationId);
        return { success: true };
      }),
  }),
});
export type AppRouter = typeof appRouter;
