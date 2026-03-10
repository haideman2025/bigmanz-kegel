import { eq, asc, and, sql, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, assessmentResults, userProgress, academyPillars, academyCourses, academyLessons, userLessonProgress, userAcademyStats, stretchPrograms, stretchExercises, stretchProgramDays, stretchDayExercises, userStretchAssessments, userStretchProgress, userSubscriptions, growthActivities, userXpLevels, badges, userBadges, growthLoops, dailyGoals, dailyGoalProgress, userStreaks, streakHistory, dailyPathNodes, weeklyLeagues, leagueMembers, celebrationEvents } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ========== ASSESSMENT ==========

export async function saveAssessment(userId: number, answers: unknown, recommendation: unknown) {
  const db = await getDb();
  if (!db) return;

  // Upsert: delete old + insert new
  await db.delete(assessmentResults).where(eq(assessmentResults.userId, userId));
  await db.insert(assessmentResults).values({
    userId,
    answers,
    recommendation,
  });
}

export async function getAssessment(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(assessmentResults)
    .where(eq(assessmentResults.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ========== USER PROGRESS ==========

export async function saveUserProgress(userId: number, progressData: unknown) {
  const db = await getDb();
  if (!db) return;

  const existing = await db
    .select()
    .from(userProgress)
    .where(eq(userProgress.userId, userId))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(userProgress)
      .set({ progressData })
      .where(eq(userProgress.userId, userId));
  } else {
    await db.insert(userProgress).values({ userId, progressData });
  }
}

export async function getUserProgress(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(userProgress)
    .where(eq(userProgress.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ========== DEPTH ACADEMY ==========

export async function getAllPillars() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(academyPillars).orderBy(asc(academyPillars.sortOrder));
}

export async function getCoursesByPillar(pillarId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(academyCourses).where(eq(academyCourses.pillarId, pillarId)).orderBy(asc(academyCourses.sortOrder));
}

export async function getAllCourses() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(academyCourses).orderBy(asc(academyCourses.sortOrder));
}

export async function getCourseById(courseId: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(academyCourses).where(eq(academyCourses.id, courseId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getLessonsByCourse(courseId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(academyLessons).where(eq(academyLessons.courseId, courseId)).orderBy(asc(academyLessons.dayNumber));
}

export async function getLessonById(lessonId: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(academyLessons).where(eq(academyLessons.id, lessonId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getUserLessonProgress(userId: number, courseId?: string) {
  const db = await getDb();
  if (!db) return [];
  if (courseId) {
    return db.select().from(userLessonProgress).where(and(eq(userLessonProgress.userId, userId), eq(userLessonProgress.courseId, courseId)));
  }
  return db.select().from(userLessonProgress).where(eq(userLessonProgress.userId, userId));
}

export async function completeLesson(userId: number, lessonId: string, courseId: string, xpEarned: number) {
  const db = await getDb();
  if (!db) return;

  // Check if already completed
  const existing = await db.select().from(userLessonProgress).where(
    and(eq(userLessonProgress.userId, userId), eq(userLessonProgress.lessonId, lessonId))
  ).limit(1);
  if (existing.length > 0) return { alreadyCompleted: true };

  // Record lesson completion
  await db.insert(userLessonProgress).values({ userId, lessonId, courseId, xpEarned });

  // Update academy stats
  const today = new Date().toISOString().slice(0, 10);
  const stats = await db.select().from(userAcademyStats).where(eq(userAcademyStats.userId, userId)).limit(1);

  if (stats.length === 0) {
    await db.insert(userAcademyStats).values({
      userId,
      totalXp: xpEarned,
      currentLevel: 1,
      lessonsCompleted: 1,
      coursesCompleted: 0,
      currentStreak: 1,
      longestStreak: 1,
      lastActivityDate: today,
    });
  } else {
    const s = stats[0];
    const newXp = s.totalXp + xpEarned;
    const newLevel = Math.floor(newXp / 200) + 1;
    const newLessons = s.lessonsCompleted + 1;

    // Streak logic
    let newStreak = s.currentStreak;
    if (s.lastActivityDate) {
      const lastDate = new Date(s.lastActivityDate);
      const todayDate = new Date(today);
      const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        newStreak = s.currentStreak + 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }
    const newLongest = Math.max(s.longestStreak, newStreak);

    // Check if course is completed
    const courseProgress = await db.select().from(userLessonProgress).where(
      and(eq(userLessonProgress.userId, userId), eq(userLessonProgress.courseId, courseId))
    );
    const course = await getCourseById(courseId);
    const newCoursesCompleted = (course && courseProgress.length >= course.totalLessons)
      ? s.coursesCompleted + 1
      : s.coursesCompleted;

    await db.update(userAcademyStats).set({
      totalXp: newXp,
      currentLevel: newLevel,
      lessonsCompleted: newLessons,
      coursesCompleted: newCoursesCompleted,
      currentStreak: newStreak,
      longestStreak: newLongest,
      lastActivityDate: today,
    }).where(eq(userAcademyStats.userId, userId));
  }

  return { alreadyCompleted: false };
}

// ========== ADMIN: USER MANAGEMENT ==========

export async function getAllUsersWithAssessments() {
  const db = await getDb();
  if (!db) return [];

  const allUsers = await db.select().from(users).orderBy(asc(users.id));
  const allAssessments = await db.select().from(assessmentResults).orderBy(asc(assessmentResults.userId));
  const allProgress = await db.select().from(userProgress).orderBy(asc(userProgress.userId));

  // Map assessments and progress by userId
  const assessmentMap = new Map<number, typeof allAssessments[0]>();
  for (const a of allAssessments) assessmentMap.set(a.userId, a);
  const progressMap = new Map<number, typeof allProgress[0]>();
  for (const p of allProgress) progressMap.set(p.userId, p);

  return allUsers.map(u => ({
    ...u,
    assessment: assessmentMap.get(u.id) ?? null,
    progress: progressMap.get(u.id) ?? null,
  }));
}

export async function getAdminDashboardStats() {
  const db = await getDb();
  if (!db) return { totalUsers: 0, totalAssessments: 0, totalWithProgress: 0 };

  const userCount = await db.select({ count: sql<number>`COUNT(*)` }).from(users);
  const assessmentCount = await db.select({ count: sql<number>`COUNT(*)` }).from(assessmentResults);
  const progressCount = await db.select({ count: sql<number>`COUNT(DISTINCT userId)` }).from(userProgress);

  return {
    totalUsers: userCount[0]?.count ?? 0,
    totalAssessments: assessmentCount[0]?.count ?? 0,
    totalWithProgress: progressCount[0]?.count ?? 0,
  };
}

export async function getAcademyStats(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(userAcademyStats).where(eq(userAcademyStats.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : { totalXp: 0, currentLevel: 1, lessonsCompleted: 0, coursesCompleted: 0, currentStreak: 0, longestStreak: 0, lastActivityDate: null };
}

// ========== STRETCHING & FLEXIBILITY ==========

export async function getAllStretchPrograms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(stretchPrograms).orderBy(asc(stretchPrograms.sortOrder));
}

export async function getStretchProgramById(programId: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(stretchPrograms).where(eq(stretchPrograms.id, programId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getStretchProgramDays(programId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(stretchProgramDays)
    .where(eq(stretchProgramDays.programId, programId))
    .orderBy(asc(stretchProgramDays.dayNumber));
}

export async function getStretchDayWithExercises(programDayId: number) {
  const db = await getDb();
  if (!db) return { day: null, exercises: [] };
  
  const dayResult = await db.select().from(stretchProgramDays).where(eq(stretchProgramDays.id, programDayId)).limit(1);
  const day = dayResult.length > 0 ? dayResult[0] : null;
  
  if (!day) return { day: null, exercises: [] };
  
  const dayExerciseLinks = await db.select().from(stretchDayExercises)
    .where(eq(stretchDayExercises.programDayId, programDayId))
    .orderBy(asc(stretchDayExercises.sortOrder));
  
  const exerciseDetails = [];
  for (const link of dayExerciseLinks) {
    const exResult = await db.select().from(stretchExercises).where(eq(stretchExercises.id, link.exerciseId)).limit(1);
    if (exResult.length > 0) {
      exerciseDetails.push({
        ...exResult[0],
        customDuration: link.customDuration,
        customReps: link.customReps,
        customSets: link.customSets,
        sortOrder: link.sortOrder,
      });
    }
  }
  
  return { day, exercises: exerciseDetails };
}

export async function getDayByProgramAndNumber(programId: string, dayNumber: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(stretchProgramDays)
    .where(and(eq(stretchProgramDays.programId, programId), eq(stretchProgramDays.dayNumber, dayNumber)))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getAllStretchExercises() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(stretchExercises).orderBy(asc(stretchExercises.bodyArea));
}

// User stretch assessment
export async function saveStretchAssessment(userId: number, answers: unknown, recommendedProgramId: string, flexibilityIndex: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(userStretchAssessments).where(eq(userStretchAssessments.userId, userId));
  await db.insert(userStretchAssessments).values({
    userId, answers, recommendedProgramId, flexibilityIndex,
  });
}

export async function getStretchAssessment(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(userStretchAssessments).where(eq(userStretchAssessments.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// User stretch progress
export async function completeStretchDay(userId: number, programId: string, dayNumber: number, durationSeconds: number, exercisesCompleted: number) {
  const db = await getDb();
  if (!db) return;
  
  // Check if already completed
  const existing = await db.select().from(userStretchProgress).where(
    and(
      eq(userStretchProgress.userId, userId),
      eq(userStretchProgress.programId, programId),
      eq(userStretchProgress.dayNumber, dayNumber)
    )
  ).limit(1);
  
  if (existing.length > 0) return { alreadyCompleted: true };
  
  await db.insert(userStretchProgress).values({
    userId, programId, dayNumber, durationSeconds, exercisesCompleted,
  });
  
  return { alreadyCompleted: false };
}

export async function getUserStretchProgress(userId: number, programId?: string) {
  const db = await getDb();
  if (!db) return [];
  if (programId) {
    return db.select().from(userStretchProgress).where(
      and(eq(userStretchProgress.userId, userId), eq(userStretchProgress.programId, programId))
    ).orderBy(asc(userStretchProgress.dayNumber));
  }
  return db.select().from(userStretchProgress).where(eq(userStretchProgress.userId, userId));
}

// Subscription management
export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(userSubscriptions).where(eq(userSubscriptions.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function createOrUpdateSubscription(userId: number, tier: 'free' | 'weekly' | 'monthly' | 'quarterly' | 'yearly') {
  const db = await getDb();
  if (!db) return;
  
  const now = new Date();
  const existing = await getUserSubscription(userId);
  
  if (tier === 'free') {
    const trialEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days
    if (existing) {
      await db.update(userSubscriptions).set({
        tier: 'free', status: 'active', trialStartDate: now, trialEndDate: trialEnd,
      }).where(eq(userSubscriptions.userId, userId));
    } else {
      await db.insert(userSubscriptions).values({
        userId, tier: 'free', status: 'active', trialStartDate: now, trialEndDate: trialEnd,
      });
    }
  } else {
    const durationMs = {
      weekly: 7 * 24 * 60 * 60 * 1000,
      monthly: 30 * 24 * 60 * 60 * 1000,
      quarterly: 90 * 24 * 60 * 60 * 1000,
      yearly: 365 * 24 * 60 * 60 * 1000,
    };
    const subEnd = new Date(now.getTime() + durationMs[tier]);
    if (existing) {
      await db.update(userSubscriptions).set({
        tier, status: 'active', subscriptionStartDate: now, subscriptionEndDate: subEnd,
      }).where(eq(userSubscriptions.userId, userId));
    } else {
      await db.insert(userSubscriptions).values({
        userId, tier, status: 'active', subscriptionStartDate: now, subscriptionEndDate: subEnd,
      });
    }
  }
}

export async function checkSubscriptionAccess(userId: number): Promise<{ hasAccess: boolean; tier: string; daysLeft: number; isTrialExpired: boolean }> {
  const sub = await getUserSubscription(userId);
  if (!sub) return { hasAccess: false, tier: 'none', daysLeft: 0, isTrialExpired: false };
  
  const now = new Date();
  
  if (sub.tier === 'free') {
    if (sub.trialEndDate && now < sub.trialEndDate) {
      const daysLeft = Math.ceil((sub.trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return { hasAccess: true, tier: 'free', daysLeft, isTrialExpired: false };
    }
    return { hasAccess: false, tier: 'free', daysLeft: 0, isTrialExpired: true };
  }
  
  if (sub.subscriptionEndDate && now < sub.subscriptionEndDate) {
    const daysLeft = Math.ceil((sub.subscriptionEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return { hasAccess: true, tier: sub.tier, daysLeft, isTrialExpired: false };
  }
  
  return { hasAccess: false, tier: sub.tier, daysLeft: 0, isTrialExpired: false };
}

// ========== MEDITATION & BREATHWORK ==========

import {
  meditationPrograms, meditationSessions, userMeditationProgress,
  journalEntries,
  routineTemplates, userRoutines, userRoutineLogs,
  challenges, userChallenges, userChallengeLogs,
  subscriptionTiers, userManzScore,
} from "../drizzle/schema";

export async function getAllMeditationPrograms() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(meditationPrograms).orderBy(asc(meditationPrograms.sortOrder));
}

export async function getMeditationProgramById(programId: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(meditationPrograms).where(eq(meditationPrograms.id, programId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getMeditationSessionsByProgram(programId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(meditationSessions)
    .where(eq(meditationSessions.programId, programId))
    .orderBy(asc(meditationSessions.dayNumber));
}

export async function getMeditationSessionById(sessionId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(meditationSessions).where(eq(meditationSessions.id, sessionId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function completeMeditationSession(
  userId: number, sessionId: number, programId: string,
  durationActual: number, moodBefore?: number, moodAfter?: number
) {
  const db = await getDb();
  if (!db) return;
  await db.insert(userMeditationProgress).values({
    userId, sessionId, programId, durationActual,
    moodBefore: moodBefore ?? null,
    moodAfter: moodAfter ?? null,
  });
  return { success: true };
}

export async function getUserMeditationProgress(userId: number, programId?: string) {
  const db = await getDb();
  if (!db) return [];
  if (programId) {
    return db.select().from(userMeditationProgress).where(
      and(eq(userMeditationProgress.userId, userId), eq(userMeditationProgress.programId, programId))
    ).orderBy(desc(userMeditationProgress.completedAt));
  }
  return db.select().from(userMeditationProgress)
    .where(eq(userMeditationProgress.userId, userId))
    .orderBy(desc(userMeditationProgress.completedAt));
}

// ========== JOURNALING ==========

export async function saveJournalEntry(
  userId: number, type: 'morning' | 'evening', date: string,
  data: {
    gratitude1?: string; gratitude2?: string; gratitude3?: string;
    todayGoal?: string; affirmation?: string;
    bestThing?: string; lesson?: string; improvement?: string;
    moodScore?: number; freeText?: string;
  }
) {
  const db = await getDb();
  if (!db) return;

  // Check if entry exists for this date+type
  const existing = await db.select().from(journalEntries).where(
    and(eq(journalEntries.userId, userId), eq(journalEntries.date, date), eq(journalEntries.type, type))
  ).limit(1);

  if (existing.length > 0) {
    await db.update(journalEntries).set({
      ...data,
    }).where(eq(journalEntries.id, existing[0].id));
    return { id: existing[0].id, updated: true };
  } else {
    const result = await db.insert(journalEntries).values({
      userId, type, date, ...data,
    });
    return { id: result[0].insertId, updated: false };
  }
}

export async function getJournalEntries(userId: number, limit = 30) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(journalEntries)
    .where(eq(journalEntries.userId, userId))
    .orderBy(desc(journalEntries.date))
    .limit(limit);
}

export async function getJournalEntryByDate(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(journalEntries)
    .where(and(eq(journalEntries.userId, userId), eq(journalEntries.date, date)));
}

// ========== ROUTINES ==========

export async function getAllRoutineTemplates() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(routineTemplates).orderBy(asc(routineTemplates.sortOrder));
}

export async function getUserRoutines(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userRoutines)
    .where(and(eq(userRoutines.userId, userId), eq(userRoutines.isActive, 1)));
}

export async function createUserRoutine(
  userId: number, templateId: string | null, nameVi: string,
  category: 'morning' | 'evening' | 'midday' | 'workout', activities: unknown
) {
  const db = await getDb();
  if (!db) return;
  const result = await db.insert(userRoutines).values({
    userId, templateId, nameVi, category, activities,
  });
  return { id: result[0].insertId };
}

export async function logRoutineCompletion(
  userId: number, routineId: number, date: string,
  completedActivities: unknown, completionRate: number
) {
  const db = await getDb();
  if (!db) return;

  const existing = await db.select().from(userRoutineLogs).where(
    and(eq(userRoutineLogs.userId, userId), eq(userRoutineLogs.routineId, routineId), eq(userRoutineLogs.date, date))
  ).limit(1);

  if (existing.length > 0) {
    await db.update(userRoutineLogs).set({
      completedActivities, completionRate, completedAt: new Date(),
    }).where(eq(userRoutineLogs.id, existing[0].id));
    return { updated: true };
  }

  await db.insert(userRoutineLogs).values({
    userId, routineId, date, completedActivities, completionRate, startedAt: new Date(),
  });
  return { updated: false };
}

export async function getRoutineLogs(userId: number, routineId?: number, limit = 30) {
  const db = await getDb();
  if (!db) return [];
  if (routineId) {
    return db.select().from(userRoutineLogs)
      .where(and(eq(userRoutineLogs.userId, userId), eq(userRoutineLogs.routineId, routineId)))
      .orderBy(desc(userRoutineLogs.date))
      .limit(limit);
  }
  return db.select().from(userRoutineLogs)
    .where(eq(userRoutineLogs.userId, userId))
    .orderBy(desc(userRoutineLogs.date))
    .limit(limit);
}

// ========== CHALLENGES ==========

export async function getAllChallenges() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(challenges).orderBy(asc(challenges.sortOrder));
}

export async function getChallengeById(challengeId: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(challenges).where(eq(challenges.id, challengeId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function joinChallenge(userId: number, challengeId: string) {
  const db = await getDb();
  if (!db) return;

  // Check if already active
  const existing = await db.select().from(userChallenges).where(
    and(eq(userChallenges.userId, userId), eq(userChallenges.challengeId, challengeId), eq(userChallenges.status, 'active'))
  ).limit(1);
  if (existing.length > 0) return { alreadyJoined: true, id: existing[0].id };

  const today = new Date().toISOString().slice(0, 10);
  const result = await db.insert(userChallenges).values({
    userId, challengeId, startDate: today, currentDay: 0, status: 'active', streakCount: 0,
  });
  return { alreadyJoined: false, id: result[0].insertId };
}

export async function getUserActiveChallenges(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userChallenges)
    .where(and(eq(userChallenges.userId, userId), eq(userChallenges.status, 'active')));
}

export async function checkInChallenge(userChallengeId: number, dayNumber: number, note?: string) {
  const db = await getDb();
  if (!db) return;

  // Check if already checked in for this day
  const existing = await db.select().from(userChallengeLogs).where(
    and(eq(userChallengeLogs.userChallengeId, userChallengeId), eq(userChallengeLogs.dayNumber, dayNumber))
  ).limit(1);
  if (existing.length > 0) return { alreadyCheckedIn: true };

  await db.insert(userChallengeLogs).values({
    userChallengeId, dayNumber, completed: 1, note, completedAt: new Date(),
  });

  // Update user challenge progress
  const uc = await db.select().from(userChallenges).where(eq(userChallenges.id, userChallengeId)).limit(1);
  if (uc.length > 0) {
    const challenge = await getChallengeById(uc[0].challengeId);
    const newDay = dayNumber;
    const newStreak = uc[0].streakCount + 1;
    const isComplete = challenge && newDay >= challenge.durationDays;

    await db.update(userChallenges).set({
      currentDay: newDay,
      streakCount: newStreak,
      status: isComplete ? 'completed' : 'active',
    }).where(eq(userChallenges.id, userChallengeId));
  }

  return { alreadyCheckedIn: false };
}

export async function getChallengeLogs(userChallengeId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userChallengeLogs)
    .where(eq(userChallengeLogs.userChallengeId, userChallengeId))
    .orderBy(asc(userChallengeLogs.dayNumber));
}

// ========== SUBSCRIPTION TIERS ==========

export async function getAllSubscriptionTiers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(subscriptionTiers).orderBy(asc(subscriptionTiers.sortOrder));
}

// ========== MANZ SCORE ==========

export async function updateManzScore(
  userId: number, bodyScore: number, mindScore: number,
  knowledgeScore: number, disciplineScore: number
) {
  const db = await getDb();
  if (!db) return;

  const totalScore = Math.round((bodyScore + mindScore + knowledgeScore + disciplineScore) / 4);
  const today = new Date().toISOString().slice(0, 10);

  const existing = await db.select().from(userManzScore).where(
    and(eq(userManzScore.userId, userId), eq(userManzScore.date, today))
  ).limit(1);

  if (existing.length > 0) {
    await db.update(userManzScore).set({
      totalScore, bodyScore, mindScore, knowledgeScore, disciplineScore,
    }).where(eq(userManzScore.id, existing[0].id));
  } else {
    await db.insert(userManzScore).values({
      userId, totalScore, bodyScore, mindScore, knowledgeScore, disciplineScore, date: today,
    });
  }
  return { totalScore, bodyScore, mindScore, knowledgeScore, disciplineScore, date: today };
}

export async function getManzScoreHistory(userId: number, limit = 30) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userManzScore)
    .where(eq(userManzScore.userId, userId))
    .orderBy(desc(userManzScore.date))
    .limit(limit);
}

// ========== CHALLENGE GUIDES ==========

import { challengeGuides, habitCalendar } from "../drizzle/schema";

export async function getChallengeGuides(challengeId: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(challengeGuides)
    .where(eq(challengeGuides.challengeId, challengeId))
    .orderBy(asc(challengeGuides.dayNumber));
}

export async function getChallengeGuideByDay(challengeId: string, dayNumber: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(challengeGuides)
    .where(and(eq(challengeGuides.challengeId, challengeId), eq(challengeGuides.dayNumber, dayNumber)))
    .limit(1);
  return result.length > 0 ? result[0] : null;
}

// ========== HABIT CALENDAR ==========

export async function getHabitCalendarEntries(userId: number, startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(habitCalendar)
    .where(and(
      eq(habitCalendar.userId, userId),
      sql`${habitCalendar.date} >= ${startDate}`,
      sql`${habitCalendar.date} <= ${endDate}`,
    ))
    .orderBy(asc(habitCalendar.date));
}

export async function getHabitCalendarByDate(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(habitCalendar)
    .where(and(eq(habitCalendar.userId, userId), eq(habitCalendar.date, date)))
    .orderBy(asc(habitCalendar.timeSlot));
}

export async function addHabitToCalendar(
  userId: number, title: string, type: 'challenge' | 'routine' | 'meditation' | 'journal' | 'custom',
  date: string, timeSlot: 'morning' | 'midday' | 'evening' | 'anytime',
  sourceId?: string, color?: string, recurrence?: 'none' | 'daily' | 'weekdays' | 'weekends' | 'weekly'
) {
  const db = await getDb();
  if (!db) return;
  const result = await db.insert(habitCalendar).values({
    userId, title, type, date, timeSlot,
    sourceId: sourceId ?? null,
    color: color ?? 'cyan',
    recurrence: recurrence ?? 'none',
  });
  return { id: result[0].insertId };
}

export async function addRecurringHabits(
  userId: number, title: string, type: 'challenge' | 'routine' | 'meditation' | 'journal' | 'custom',
  startDate: string, endDate: string, timeSlot: 'morning' | 'midday' | 'evening' | 'anytime',
  recurrence: 'daily' | 'weekdays' | 'weekends' | 'weekly',
  sourceId?: string, color?: string
) {
  const db = await getDb();
  if (!db) return;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const entries: Array<{
    userId: number; title: string; type: typeof type; date: string;
    timeSlot: typeof timeSlot; sourceId: string | null; color: string; recurrence: typeof recurrence;
  }> = [];

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay(); // 0=Sun, 6=Sat
    let include = false;
    if (recurrence === 'daily') include = true;
    else if (recurrence === 'weekdays') include = dayOfWeek >= 1 && dayOfWeek <= 5;
    else if (recurrence === 'weekends') include = dayOfWeek === 0 || dayOfWeek === 6;
    else if (recurrence === 'weekly') include = true; // add once per week on same day

    if (include) {
      entries.push({
        userId, title, type,
        date: d.toISOString().slice(0, 10),
        timeSlot,
        sourceId: sourceId ?? null,
        color: color ?? 'cyan',
        recurrence,
      });
    }
  }

  if (entries.length > 0) {
    // Insert in batches of 50
    for (let i = 0; i < entries.length; i += 50) {
      const batch = entries.slice(i, i + 50);
      await db.insert(habitCalendar).values(batch);
    }
  }

  return { count: entries.length };
}

export async function toggleHabitCompletion(habitId: number, userId: number) {
  const db = await getDb();
  if (!db) return;

  const existing = await db.select().from(habitCalendar)
    .where(and(eq(habitCalendar.id, habitId), eq(habitCalendar.userId, userId)))
    .limit(1);

  if (existing.length === 0) return { error: 'not_found' };

  const newCompleted = existing[0].completed === 1 ? 0 : 1;
  await db.update(habitCalendar).set({ completed: newCompleted })
    .where(eq(habitCalendar.id, habitId));

  return { completed: newCompleted };
}

export async function deleteHabitEntry(habitId: number, userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(habitCalendar)
    .where(and(eq(habitCalendar.id, habitId), eq(habitCalendar.userId, userId)));
  return { success: true };
}

export async function addChallengeToCalendar(
  userId: number, challengeId: string, challengeName: string, durationDays: number, color: string
) {
  const db = await getDb();
  if (!db) return;

  const today = new Date();
  const entries: Array<{
    userId: number; title: string; type: 'challenge'; date: string;
    timeSlot: 'morning'; sourceId: string; color: string; recurrence: 'none';
  }> = [];

  for (let i = 0; i < durationDays; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    entries.push({
      userId,
      title: `${challengeName} — Ngày ${i + 1}`,
      type: 'challenge',
      date: d.toISOString().slice(0, 10),
      timeSlot: 'morning',
      sourceId: challengeId,
      color,
      recurrence: 'none',
    });
  }

  // Insert in batches
  for (let i = 0; i < entries.length; i += 50) {
    const batch = entries.slice(i, i + 50);
    await db.insert(habitCalendar).values(batch);
  }

  return { count: entries.length };
}


// ============================================================
// UNIFIED GAMIFICATION ENGINE
// ============================================================

/** Calculate level from total XP: level = floor(sqrt(totalXP / 100)) + 1 */
function calculateLevel(totalXp: number): number {
  return Math.floor(Math.sqrt(totalXp / 100)) + 1;
}

/** XP required for next level */
function xpForLevel(level: number): number {
  return level * level * 100;
}

/** Log a growth activity and award XP */
export async function logGrowthActivity(
  userId: number,
  activityType: "kegel_session" | "meditation_session" | "stretch_session" | "journal_entry" | "challenge_checkin" | "routine_complete" | "lesson_complete" | "course_complete" | "assessment_complete" | "streak_milestone" | "loop_complete" | "daily_login",
  pillar: "body" | "mind" | "knowledge" | "discipline",
  xpEarned: number,
  sourceId?: string,
  metadata?: Record<string, unknown>
) {
  const db = await getDb();
  if (!db) return null;
  const today = new Date().toISOString().slice(0, 10);

  // Insert activity log
  await db.insert(growthActivities).values({
    userId, activityType, pillar, xpEarned,
    sourceId: sourceId || null,
    metadata: metadata || null,
    date: today,
  });

  // Update user XP & level
  const existing = await db.select().from(userXpLevels).where(eq(userXpLevels.userId, userId)).limit(1);

  if (existing.length === 0) {
    // Create new record
    const pillarXp = { bodyXp: 0, mindXp: 0, knowledgeXp: 0, disciplineXp: 0 };
    const pillarKey = `${pillar}Xp` as keyof typeof pillarXp;
    pillarXp[pillarKey] = xpEarned;
    const totalXp = xpEarned;
    const level = calculateLevel(totalXp);

    await db.insert(userXpLevels).values({
      userId, totalXp, level,
      ...pillarXp,
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: today,
    });
    return { totalXp, level, xpEarned, levelUp: level > 1, newLevel: level };
  }

  const current = existing[0];
  const newTotalXp = current.totalXp + xpEarned;
  const newLevel = calculateLevel(newTotalXp);
  const levelUp = newLevel > current.level;

  // Update streak
  let newStreak = current.currentStreak;
  let newLongest = current.longestStreak;
  if (current.lastActiveDate) {
    const lastDate = new Date(current.lastActiveDate);
    const todayDate = new Date(today);
    const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      newStreak = current.currentStreak + 1;
    } else if (diffDays > 1) {
      newStreak = 1;
    }
    // Same day = keep streak
  } else {
    newStreak = 1;
  }
  newLongest = Math.max(newLongest, newStreak);

  // Build pillar XP update
  const pillarField = `${pillar}Xp` as "bodyXp" | "mindXp" | "knowledgeXp" | "disciplineXp";
  const pillarUpdate: Record<string, unknown> = {
    totalXp: newTotalXp,
    level: newLevel,
    currentStreak: newStreak,
    longestStreak: newLongest,
    lastActiveDate: today,
  };
  pillarUpdate[pillarField] = (current as Record<string, unknown>)[pillarField] as number + xpEarned;

  await db.update(userXpLevels)
    .set(pillarUpdate)
    .where(eq(userXpLevels.userId, userId));

  return { totalXp: newTotalXp, level: newLevel, xpEarned, levelUp, newLevel: levelUp ? newLevel : undefined };
}

/** Get user's XP and level data */
export async function getUserXpLevel(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(userXpLevels).where(eq(userXpLevels.userId, userId)).limit(1);
  if (rows.length === 0) {
    return {
      totalXp: 0, level: 1,
      bodyXp: 0, mindXp: 0, knowledgeXp: 0, disciplineXp: 0,
      currentStreak: 0, longestStreak: 0,
      nextLevelXp: xpForLevel(2),
      xpProgress: 0,
    };
  }
  const r = rows[0];
  return {
    ...r,
    nextLevelXp: xpForLevel(r.level + 1),
    xpProgress: Math.round(((r.totalXp - xpForLevel(r.level)) / (xpForLevel(r.level + 1) - xpForLevel(r.level))) * 100),
  };
}

/** Get recent growth activities for a user */
export async function getGrowthActivities(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(growthActivities)
    .where(eq(growthActivities.userId, userId))
    .orderBy(desc(growthActivities.createdAt))
    .limit(limit);
}

/** Get daily activity summary for calendar display */
export async function getDailyActivitySummary(userId: number, startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select({
    date: growthActivities.date,
    totalXp: sql<number>`SUM(${growthActivities.xpEarned})`,
    activityCount: sql<number>`COUNT(*)`,
    pillars: sql<string>`GROUP_CONCAT(DISTINCT ${growthActivities.pillar})`,
    types: sql<string>`GROUP_CONCAT(DISTINCT ${growthActivities.activityType})`,
  }).from(growthActivities)
    .where(and(
      eq(growthActivities.userId, userId),
      sql`${growthActivities.date} >= ${startDate}`,
      sql`${growthActivities.date} <= ${endDate}`,
    ))
    .groupBy(growthActivities.date)
    .orderBy(asc(growthActivities.date));
}

/** Get activities for a specific date */
export async function getActivitiesByDate(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(growthActivities)
    .where(and(
      eq(growthActivities.userId, userId),
      eq(growthActivities.date, date),
    ))
    .orderBy(asc(growthActivities.createdAt));
}

/** Get all badges */
export async function getAllBadges() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(badges).orderBy(asc(badges.id));
}

/** Get user's unlocked badges */
export async function getUserBadges(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(userBadges)
    .where(eq(userBadges.userId, userId))
    .orderBy(desc(userBadges.unlockedAt));
}

/** Unlock a badge for user (idempotent) */
export async function unlockBadge(userId: number, badgeId: string) {
  const db = await getDb();
  if (!db) return null;
  // Check if already unlocked
  const existing = await db.select().from(userBadges)
    .where(and(eq(userBadges.userId, userId), eq(userBadges.badgeId, badgeId)))
    .limit(1);
  if (existing.length > 0) return { alreadyUnlocked: true };

  await db.insert(userBadges).values({ userId, badgeId });

  // Get badge details for XP reward
  const badgeRows = await db.select().from(badges).where(eq(badges.badgeId, badgeId)).limit(1);
  return { unlocked: true, badge: badgeRows[0] || null };
}

/** Check and unlock eligible badges for a user */
export async function checkAndUnlockBadges(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const allBadges = await getAllBadges();
  const userBadgeRows = await getUserBadges(userId);
  const unlockedIds = new Set(userBadgeRows.map(b => b.badgeId));
  const xpData = await getUserXpLevel(userId);
  if (!xpData) return [];

  const newlyUnlocked: Array<{ badgeId: string; titleVi: string; rarity: string; xpReward: number }> = [];

  for (const badge of allBadges) {
    if (unlockedIds.has(badge.badgeId)) continue;

    const req = badge.requirement as Record<string, unknown>;
    let shouldUnlock = false;

    switch (req.type) {
      case "streak":
        shouldUnlock = xpData.currentStreak >= (req.value as number);
        break;
      case "total_sessions": {
        const activities = await getGrowthActivities(userId, 1000);
        const sessionTypes = ["kegel_session", "meditation_session", "stretch_session"];
        const sessionCount = activities.filter(a => sessionTypes.includes(a.activityType)).length;
        shouldUnlock = sessionCount >= (req.value as number);
        break;
      }
      case "pillar_xp": {
        const pillarKey = `${req.pillar}Xp` as keyof typeof xpData;
        shouldUnlock = (xpData[pillarKey] as number) >= (req.value as number);
        break;
      }
      case "all_pillars_xp":
        shouldUnlock = xpData.bodyXp >= (req.value as number) &&
          xpData.mindXp >= (req.value as number) &&
          xpData.knowledgeXp >= (req.value as number) &&
          xpData.disciplineXp >= (req.value as number);
        break;
      case "level":
        shouldUnlock = xpData.level >= (req.value as number);
        break;
      // Other types can be checked contextually
    }

    if (shouldUnlock) {
      await unlockBadge(userId, badge.badgeId);
      newlyUnlocked.push({
        badgeId: badge.badgeId,
        titleVi: badge.titleVi,
        rarity: badge.rarity,
        xpReward: badge.xpReward,
      });
    }
  }

  return newlyUnlocked;
}

// ============================================================
// GROWTH LOOPS
// ============================================================

/** Get or create active growth loop for a pillar */
export async function getActiveGrowthLoop(userId: number, pillar: "body" | "mind" | "knowledge" | "discipline") {
  const db = await getDb();
  if (!db) return null;

  // Find active (non-complete) loop
  const active = await db.select().from(growthLoops)
    .where(and(
      eq(growthLoops.userId, userId),
      eq(growthLoops.pillar, pillar),
      sql`${growthLoops.phase} != 'complete'`,
    ))
    .orderBy(desc(growthLoops.id))
    .limit(1);

  if (active.length > 0) return active[0];

  // Count completed loops for this pillar
  const completed = await db.select({ count: sql<number>`COUNT(*)` })
    .from(growthLoops)
    .where(and(
      eq(growthLoops.userId, userId),
      eq(growthLoops.pillar, pillar),
      eq(growthLoops.phase, "complete"),
    ));

  const loopNumber = (completed[0]?.count || 0) + 1;

  // Create new loop
  await db.insert(growthLoops).values({
    userId, pillar, loopNumber, phase: "learn",
    learnProgress: 0, practiceProgress: 0, developProgress: 0,
  });

  const newLoop = await db.select().from(growthLoops)
    .where(and(eq(growthLoops.userId, userId), eq(growthLoops.pillar, pillar)))
    .orderBy(desc(growthLoops.id))
    .limit(1);

  return newLoop[0] || null;
}

/** Update growth loop progress */
export async function updateGrowthLoopProgress(
  userId: number,
  pillar: "body" | "mind" | "knowledge" | "discipline",
  phase: "learn" | "practice" | "develop",
  progressIncrement: number
) {
  const db = await getDb();
  if (!db) return null;

  const loop = await getActiveGrowthLoop(userId, pillar);
  if (!loop) return null;

  const progressField = `${phase}Progress` as "learnProgress" | "practiceProgress" | "developProgress";
  const currentProgress = loop[progressField];
  const newProgress = Math.min(100, currentProgress + progressIncrement);

  const updateData: Record<string, unknown> = {};
  updateData[progressField] = newProgress;

  // Auto-advance phase
  if (newProgress >= 100) {
    const phaseOrder = ["learn", "practice", "develop"];
    const currentIdx = phaseOrder.indexOf(phase);
    if (currentIdx < phaseOrder.length - 1) {
      updateData.phase = phaseOrder[currentIdx + 1];
    } else {
      // All phases complete → mark loop complete
      updateData.phase = "complete";
      updateData.completedAt = new Date();
    }
  }

  await db.update(growthLoops)
    .set(updateData)
    .where(eq(growthLoops.id, loop.id));

  const isComplete = updateData.phase === "complete";
  return { loopId: loop.id, phase: updateData.phase || loop.phase, newProgress, isComplete, loopNumber: loop.loopNumber };
}

/** Get all growth loops for a user */
export async function getUserGrowthLoops(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(growthLoops)
    .where(eq(growthLoops.userId, userId))
    .orderBy(desc(growthLoops.id));
}

/** Get unified daily summary for calendar (combines habits + activities) */
export async function getUnifiedDailySummary(userId: number, date: string) {
  const db = await getDb();
  if (!db) return { activities: [], habits: [], xpTotal: 0, pillarsActive: [] };

  const [activities, habits] = await Promise.all([
    getActivitiesByDate(userId, date),
    db.select().from(
      // Import habitCalendar inline
      (await import("../drizzle/schema")).habitCalendar
    ).where(and(
      eq((await import("../drizzle/schema")).habitCalendar.userId, userId),
      eq((await import("../drizzle/schema")).habitCalendar.date, date),
    )),
  ]);

  const xpTotal = activities.reduce((sum, a) => sum + a.xpEarned, 0);
  const pillarsActive = Array.from(new Set(activities.map(a => a.pillar)));

  return { activities, habits, xpTotal, pillarsActive };
}


// ============================================================
// DUOLINGO-STYLE ENGAGEMENT ENGINE
// ============================================================

// --- DAILY GOALS ---

export async function getDailyGoal(userId: number) {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(dailyGoals).where(eq(dailyGoals.userId, userId)).limit(1);
  return rows[0] || null;
}

export async function setDailyGoal(userId: number, goalMinutes: number, goalLabel: "casual" | "regular" | "serious" | "intense") {
  const db = await getDb();
  if (!db) return;
  const existing = await getDailyGoal(userId);
  if (existing) {
    await db.update(dailyGoals).set({ goalMinutes, goalLabel }).where(eq(dailyGoals.userId, userId));
  } else {
    await db.insert(dailyGoals).values({ userId, goalMinutes, goalLabel });
  }
}

export async function getDailyProgress(userId: number, date: string) {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(dailyGoalProgress)
    .where(and(eq(dailyGoalProgress.userId, userId), eq(dailyGoalProgress.date, date)))
    .limit(1);
  return rows[0] || null;
}

export async function addDailyMinutes(userId: number, date: string, minutes: number) {
  const db = await getDb();
  if (!db) return null;
  const goal = await getDailyGoal(userId);
  const goalMins = goal?.goalMinutes || 10;
  
  const existing = await getDailyProgress(userId, date);
  if (existing) {
    const newMinutes = existing.minutesCompleted + minutes;
    const newCount = existing.activitiesCount + 1;
    const goalMet = newMinutes >= goalMins;
    await db.update(dailyGoalProgress).set({
      minutesCompleted: newMinutes,
      activitiesCount: newCount,
      goalMet,
    }).where(eq(dailyGoalProgress.id, existing.id));
    
    // If goal just met, update streak
    if (goalMet && !existing.goalMet) {
      await updateStreak(userId, date);
      await createCelebration(userId, "daily_goal_met", { date, minutes: newMinutes });
    }
    return { minutesCompleted: newMinutes, goalMinutes: goalMins, goalMet, activitiesCount: newCount };
  } else {
    const goalMet = minutes >= goalMins;
    await db.insert(dailyGoalProgress).values({
      userId, date, minutesCompleted: minutes, goalMinutes: goalMins, goalMet, activitiesCount: 1,
    });
    if (goalMet) {
      await updateStreak(userId, date);
      await createCelebration(userId, "daily_goal_met", { date, minutes });
    }
    return { minutesCompleted: minutes, goalMinutes: goalMins, goalMet, activitiesCount: 1 };
  }
}

// --- ENHANCED STREAKS ---

export async function getUserStreak(userId: number) {
  const db = await getDb();
  if (!db) return { currentStreak: 0, bestStreak: 0, freezesAvailable: 1, totalActiveDays: 0, lastActiveDate: null };
  const rows = await db.select().from(userStreaks).where(eq(userStreaks.userId, userId)).limit(1);
  return rows[0] || { currentStreak: 0, bestStreak: 0, freezesAvailable: 1, totalActiveDays: 0, lastActiveDate: null };
}

export async function updateStreak(userId: number, date: string) {
  const db = await getDb();
  if (!db) return;
  
  const streak = await getUserStreak(userId);
  const lastDate = streak.lastActiveDate;
  
  // Calculate if this is consecutive
  let newStreak = 1;
  if (lastDate) {
    const last = new Date(lastDate);
    const current = new Date(date);
    const diffDays = Math.floor((current.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return; // Already counted today
    if (diffDays === 1) {
      newStreak = streak.currentStreak + 1;
    } else if (diffDays === 2 && streak.freezesAvailable > 0) {
      // Use a freeze for the missed day
      newStreak = streak.currentStreak + 1;
      await db.insert(streakHistory).values({ userId, date: getYesterday(date), status: "frozen", streakCount: streak.currentStreak });
      // Reduce freezes
      if ('id' in streak && streak.id) {
        await db.update(userStreaks).set({ freezesAvailable: streak.freezesAvailable - 1, freezesUsed: streak.freezesUsed + 1 }).where(eq(userStreaks.userId, userId));
      }
    }
    // else: streak broken, starts at 1
  }
  
  const newBest = Math.max(streak.bestStreak, newStreak);
  const newTotal = streak.totalActiveDays + 1;
  
  // Upsert streak
  if ('id' in streak && streak.id) {
    await db.update(userStreaks).set({
      currentStreak: newStreak,
      bestStreak: newBest,
      lastActiveDate: date,
      totalActiveDays: newTotal,
    }).where(eq(userStreaks.userId, userId));
  } else {
    await db.insert(userStreaks).values({
      userId, currentStreak: newStreak, bestStreak: newBest, lastActiveDate: date, totalActiveDays: 1,
    });
  }
  
  // Log streak history
  await db.insert(streakHistory).values({ userId, date, status: "completed", streakCount: newStreak });
  
  // Check streak milestones
  const milestones = [7, 30, 100, 365];
  for (const m of milestones) {
    if (newStreak === m) {
      await createCelebration(userId, `streak_${m}` as any, { streak: newStreak });
    }
  }
}

function getYesterday(dateStr: string): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export async function useStreakFreeze(userId: number) {
  const db = await getDb();
  if (!db) return false;
  const streak = await getUserStreak(userId);
  if (streak.freezesAvailable <= 0) return false;
  if ('id' in streak && streak.id) {
    await db.update(userStreaks).set({ freezesAvailable: streak.freezesAvailable - 1 }).where(eq(userStreaks.userId, userId));
  }
  return true;
}

export async function getStreakCalendar(userId: number, month: string) {
  const db = await getDb();
  if (!db) return [];
  // month format: YYYY-MM
  const rows = await db.select().from(streakHistory)
    .where(and(eq(streakHistory.userId, userId), sql`${streakHistory.date} LIKE ${month + '%'}`))
    .orderBy(asc(streakHistory.date));
  return rows;
}

// --- DAILY PATH ---

export async function getDailyPath(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(dailyPathNodes)
    .where(and(eq(dailyPathNodes.userId, userId), eq(dailyPathNodes.date, date)))
    .orderBy(asc(dailyPathNodes.nodeOrder));
}

export async function generateDailyPath(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  
  // Check if already generated
  const existing = await getDailyPath(userId, date);
  if (existing.length > 0) return existing;
  
  // Generate personalized path based on user's active programs
  const nodes: Array<{
    userId: number; date: string; nodeOrder: number;
    activityType: "kegel" | "meditation" | "journal" | "challenge" | "academy" | "stretch" | "routine" | "bonus";
    activityTitle: string; activityDescription: string; activityRoute: string;
    estimatedMinutes: number; xpReward: number;
    pillar: "body" | "mind" | "knowledge" | "discipline" | null;
    status: "locked" | "available" | "completed" | "skipped";
    isRequired: boolean;
  }> = [];
  
  let order = 1;
  
  // 1. Morning Journal (always)
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "journal",
    activityTitle: "Nhật ký buổi sáng",
    activityDescription: "Ghi lại lòng biết ơn và mục tiêu hôm nay",
    activityRoute: "/journal",
    estimatedMinutes: 5, xpReward: 20,
    pillar: "mind", status: "available", isRequired: true,
  });
  
  // 2. Kegel Training
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "kegel",
    activityTitle: "Kegel Training",
    activityDescription: "Phiên tập Kegel hôm nay",
    activityRoute: "/training",
    estimatedMinutes: 8, xpReward: 30,
    pillar: "body", status: "available", isRequired: true,
  });
  
  // 3. Meditation
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "meditation",
    activityTitle: "Thiền & Thở",
    activityDescription: "5 phút thiền tĩnh tâm",
    activityRoute: "/meditation",
    estimatedMinutes: 5, xpReward: 20,
    pillar: "mind", status: "available", isRequired: true,
  });
  
  // 4. Check active challenges
  const userChallengesRows = await db.select().from(
    (await import("../drizzle/schema")).userChallenges
  ).where(and(
    eq((await import("../drizzle/schema")).userChallenges.userId, userId),
    eq((await import("../drizzle/schema")).userChallenges.status, "active")
  ));
  
  if (userChallengesRows.length > 0) {
    nodes.push({
      userId, date, nodeOrder: order++,
      activityType: "challenge",
      activityTitle: "Thử thách hôm nay",
      activityDescription: `Check-in ${userChallengesRows.length} thử thách đang tham gia`,
      activityRoute: "/challenges",
      estimatedMinutes: 3, xpReward: 25,
      pillar: "discipline", status: "available", isRequired: true,
    });
  }
  
  // 5. Academy lesson (bonus)
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "academy",
    activityTitle: "Bài học hôm nay",
    activityDescription: "Học 1 bài trong DEPTH Academy",
    activityRoute: "/learn",
    estimatedMinutes: 10, xpReward: 50,
    pillar: "knowledge", status: "available", isRequired: false,
  });
  
  // 6. Stretching (bonus)
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "stretch",
    activityTitle: "Giãn cơ",
    activityDescription: "Phiên giãn cơ phục hồi",
    activityRoute: "/stretch",
    estimatedMinutes: 10, xpReward: 20,
    pillar: "body", status: "available", isRequired: false,
  });
  
  // 7. Evening Journal (bonus)
  nodes.push({
    userId, date, nodeOrder: order++,
    activityType: "journal",
    activityTitle: "Nhật ký buổi tối",
    activityDescription: "Nhìn lại ngày hôm nay và bài học rút ra",
    activityRoute: "/journal",
    estimatedMinutes: 5, xpReward: 20,
    pillar: "mind", status: "available", isRequired: false,
  });
  
  // Insert all nodes
  if (nodes.length > 0) {
    await db.insert(dailyPathNodes).values(nodes);
  }
  
  return getDailyPath(userId, date);
}

export async function completePathNode(userId: number, nodeId: number) {
  const db = await getDb();
  if (!db) return null;
  await db.update(dailyPathNodes).set({
    status: "completed",
    completedAt: new Date(),
  }).where(and(eq(dailyPathNodes.id, nodeId), eq(dailyPathNodes.userId, userId)));
  
  // Get the node to return XP info
  const rows = await db.select().from(dailyPathNodes).where(eq(dailyPathNodes.id, nodeId)).limit(1);
  return rows[0] || null;
}

// --- WEEKLY LEAGUES ---

export async function getOrCreateLeague(userId: number, weekStart: string) {
  const db = await getDb();
  if (!db) return null;
  
  // Check if user already in a league this week
  const existingMember = await db.select({
    leagueId: leagueMembers.leagueId,
    weeklyXp: leagueMembers.weeklyXp,
    rank: leagueMembers.rank,
    tier: weeklyLeagues.tier,
  }).from(leagueMembers)
    .innerJoin(weeklyLeagues, eq(leagueMembers.leagueId, weeklyLeagues.id))
    .where(and(eq(leagueMembers.userId, userId), eq(weeklyLeagues.weekStart, weekStart)))
    .limit(1);
  
  if (existingMember.length > 0) return existingMember[0];
  
  // Find a league with space
  const availableLeague = await db.select().from(weeklyLeagues)
    .where(eq(weeklyLeagues.weekStart, weekStart))
    .limit(1);
  
  let leagueId: number;
  if (availableLeague.length > 0) {
    // Check member count
    const memberCount = await db.select({ count: sql<number>`count(*)` }).from(leagueMembers)
      .where(eq(leagueMembers.leagueId, availableLeague[0].id));
    
    if (Number(memberCount[0]?.count || 0) < 30) {
      leagueId = availableLeague[0].id;
    } else {
      // Create new league group
      const result = await db.insert(weeklyLeagues).values({
        weekStart, leagueGroup: availableLeague[0].leagueGroup + 1, tier: "bronze",
      });
      leagueId = Number(result[0].insertId);
    }
  } else {
    // Create first league for this week
    const result = await db.insert(weeklyLeagues).values({
      weekStart, leagueGroup: 1, tier: "bronze",
    });
    leagueId = Number(result[0].insertId);
  }
  
  // Add user to league
  await db.insert(leagueMembers).values({ leagueId, userId, weeklyXp: 0 });
  
  return { leagueId, weeklyXp: 0, rank: null, tier: "bronze" as const };
}

export async function addLeagueXp(userId: number, weekStart: string, xp: number) {
  const db = await getDb();
  if (!db) return;
  
  const league = await getOrCreateLeague(userId, weekStart);
  if (!league) return;
  
  await db.update(leagueMembers).set({
    weeklyXp: sql`${leagueMembers.weeklyXp} + ${xp}`,
  }).where(and(eq(leagueMembers.userId, userId), eq(leagueMembers.leagueId, league.leagueId)));
}

export async function getLeagueLeaderboard(leagueId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select({
    userId: leagueMembers.userId,
    weeklyXp: leagueMembers.weeklyXp,
    rank: leagueMembers.rank,
    userName: users.name,
  }).from(leagueMembers)
    .leftJoin(users, eq(leagueMembers.userId, users.id))
    .where(eq(leagueMembers.leagueId, leagueId))
    .orderBy(desc(leagueMembers.weeklyXp))
    .limit(30);
}

// --- CELEBRATIONS ---

export async function createCelebration(userId: number, eventType: string, eventData: any) {
  const db = await getDb();
  if (!db) return;
  await db.insert(celebrationEvents).values({
    userId,
    eventType: eventType as any,
    eventData,
    shown: false,
  });
}

export async function getPendingCelebrations(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(celebrationEvents)
    .where(and(eq(celebrationEvents.userId, userId), eq(celebrationEvents.shown, false)))
    .orderBy(desc(celebrationEvents.createdAt))
    .limit(5);
}

export async function markCelebrationShown(celebrationId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(celebrationEvents).set({ shown: true }).where(eq(celebrationEvents.id, celebrationId));
}

// --- REACTIVATION ---

export async function checkReactivation(userId: number): Promise<{ needsReactivation: boolean; daysAway: number }> {
  const streak = await getUserStreak(userId);
  if (!streak.lastActiveDate) return { needsReactivation: false, daysAway: 0 };
  
  const last = new Date(streak.lastActiveDate);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
  
  return { needsReactivation: diffDays >= 3, daysAway: diffDays };
}
