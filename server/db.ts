import { eq, asc, and, sql, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, assessmentResults, userProgress, academyPillars, academyCourses, academyLessons, userLessonProgress, userAcademyStats, stretchPrograms, stretchExercises, stretchProgramDays, stretchDayExercises, userStretchAssessments, userStretchProgress, userSubscriptions } from "../drizzle/schema";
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
