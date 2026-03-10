import { boolean, int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Assessment results — stores quiz answers and generated recommendation per user.
 */
export const assessmentResults = mysqlTable("assessment_results", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  answers: json("answers").notNull(),
  recommendation: json("recommendation"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AssessmentResult = typeof assessmentResults.$inferSelect;
export type InsertAssessmentResult = typeof assessmentResults.$inferInsert;

/**
 * User progress — syncs training progress from client to server.
 * Stores the full progress object as JSON for simplicity.
 */
export const userProgress = mysqlTable("user_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  progressData: json("progressData").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProgressRow = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

// ========== DEPTH ACADEMY ==========

/**
 * Academy pillars — the 5 core learning pillars.
 */
export const academyPillars = mysqlTable("academy_pillars", {
  id: varchar("id", { length: 32 }).primaryKey(), // e.g. "body", "mind", "knowledge", "energy", "lifestyle"
  nameVi: varchar("nameVi", { length: 100 }).notNull(),
  nameEn: varchar("nameEn", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 32 }).notNull(), // lucide icon name
  description: text("description").notNull(),
  color: varchar("color", { length: 64 }).notNull(), // oklch color
  sortOrder: int("sortOrder").notNull().default(0),
});

export type AcademyPillar = typeof academyPillars.$inferSelect;

/**
 * Academy courses — each pillar has multiple courses.
 */
export const academyCourses = mysqlTable("academy_courses", {
  id: varchar("id", { length: 64 }).primaryKey(), // e.g. "body-kegel-basic"
  pillarId: varchar("pillarId", { length: 32 }).notNull(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  description: text("description").notNull(),
  durationDays: int("durationDays").notNull(),
  totalLessons: int("totalLessons").notNull(),
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced"]).notNull(),
  xpReward: int("xpReward").notNull().default(100),
  sortOrder: int("sortOrder").notNull().default(0),
  expertSource: text("expertSource"), // which experts inspired this course
  imageUrl: text("imageUrl"), // CDN URL for course cover image
});

export type AcademyCourse = typeof academyCourses.$inferSelect;

/**
 * Academy lessons — individual learning units within courses.
 */
export const academyLessons = mysqlTable("academy_lessons", {
  id: varchar("id", { length: 96 }).primaryKey(), // e.g. "body-kegel-basic-1"
  courseId: varchar("courseId", { length: 64 }).notNull(),
  dayNumber: int("dayNumber").notNull(),
  titleVi: varchar("titleVi", { length: 200 }).notNull(),
  titleEn: varchar("titleEn", { length: 200 }).notNull(),
  contentVi: text("contentVi").notNull(), // markdown content
  readTimeMinutes: int("readTimeMinutes").notNull().default(5),
  xpReward: int("xpReward").notNull().default(50),
  exerciseType: mysqlEnum("exerciseType", ["read", "practice", "reflect", "challenge"]).default("read"),
  practiceInstructions: text("practiceInstructions"), // optional practice steps
  imageUrl: text("imageUrl"), // CDN URL for lesson hero image
});

export type AcademyLesson = typeof academyLessons.$inferSelect;

/**
 * User lesson progress — tracks which lessons a user has completed.
 */
export const userLessonProgress = mysqlTable("user_lesson_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  lessonId: varchar("lessonId", { length: 96 }).notNull(),
  courseId: varchar("courseId", { length: 64 }).notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
  xpEarned: int("xpEarned").notNull().default(0),
});

export type UserLessonProgress = typeof userLessonProgress.$inferSelect;

/**
 * User academy stats — XP, level, streaks for the learning system.
 */
export const userAcademyStats = mysqlTable("user_academy_stats", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  totalXp: int("totalXp").notNull().default(0),
  currentLevel: int("currentLevel").notNull().default(1),
  lessonsCompleted: int("lessonsCompleted").notNull().default(0),
  coursesCompleted: int("coursesCompleted").notNull().default(0),
  currentStreak: int("currentStreak").notNull().default(0),
  longestStreak: int("longestStreak").notNull().default(0),
  lastActivityDate: varchar("lastActivityDate", { length: 10 }), // YYYY-MM-DD
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});  

export type UserAcademyStats = typeof userAcademyStats.$inferSelect;

// ========== STRETCHING & FLEXIBILITY ==========

/**
 * Stretching programs — 5 goal-based programs (flex, pain relief, posture, keep fit, recovery).
 */
export const stretchPrograms = mysqlTable("stretch_programs", {
  id: varchar("id", { length: 64 }).primaryKey(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  description: text("description").notNull(),
  goal: varchar("goal", { length: 64 }).notNull(), // flexibility, pain_relief, posture, keep_fit, recovery
  focusAreas: json("focusAreas").notNull(), // ["shoulders", "back", "legs"]
  durationDays: int("durationDays").notNull().default(28),
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced"]).notNull(),
  imageUrl: text("imageUrl"),
  sortOrder: int("sortOrder").notNull().default(0),
});

export type StretchProgram = typeof stretchPrograms.$inferSelect;

/**
 * Stretching exercises — library of 50+ individual stretching exercises.
 */
export const stretchExercises = mysqlTable("stretch_exercises", {
  id: varchar("id", { length: 96 }).primaryKey(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  descriptionVi: text("descriptionVi").notNull(),
  bodyArea: varchar("bodyArea", { length: 32 }).notNull(), // neck, shoulders, chest, upper_back, lower_back, hips, legs, full_body
  difficulty: int("difficulty").notNull().default(1), // 1-3
  durationSeconds: int("durationSeconds").notNull().default(30),
  reps: int("reps"), // null = hold-based, number = rep-based
  sets: int("sets").notNull().default(1),
  tipsVi: text("tipsVi"), // form cues in Vietnamese
  imageUrl: text("imageUrl"), // illustration
  equipmentNeeded: varchar("equipmentNeeded", { length: 100 }).default("none"),
});

export type StretchExercise = typeof stretchExercises.$inferSelect;

/**
 * Program days — maps exercises to each day of a 28-day program.
 */
export const stretchProgramDays = mysqlTable("stretch_program_days", {
  id: int("id").autoincrement().primaryKey(),
  programId: varchar("programId", { length: 64 }).notNull(),
  dayNumber: int("dayNumber").notNull(), // 1-28
  theme: varchar("theme", { length: 200 }),
  totalDurationMinutes: int("totalDurationMinutes").notNull().default(10),
  isRestDay: int("isRestDay").notNull().default(0), // 0 or 1
});

export type StretchProgramDay = typeof stretchProgramDays.$inferSelect;

/**
 * Day exercises — junction table linking exercises to program days with order.
 */
export const stretchDayExercises = mysqlTable("stretch_day_exercises", {
  id: int("id").autoincrement().primaryKey(),
  programDayId: int("programDayId").notNull(),
  exerciseId: varchar("exerciseId", { length: 96 }).notNull(),
  sortOrder: int("sortOrder").notNull().default(0),
  customDuration: int("customDuration"), // override exercise default if needed
  customReps: int("customReps"),
  customSets: int("customSets"),
});

export type StretchDayExercise = typeof stretchDayExercises.$inferSelect;

/**
 * User stretch assessments — stores flexibility quiz answers per user.
 */
export const userStretchAssessments = mysqlTable("user_stretch_assessments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  answers: json("answers").notNull(), // full quiz answers object
  recommendedProgramId: varchar("recommendedProgramId", { length: 64 }),
  flexibilityIndex: int("flexibilityIndex").notNull().default(35), // 0-100
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserStretchAssessment = typeof userStretchAssessments.$inferSelect;

/**
 * User stretch progress — tracks daily completion of stretching sessions.
 */
export const userStretchProgress = mysqlTable("user_stretch_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  programId: varchar("programId", { length: 64 }).notNull(),
  dayNumber: int("dayNumber").notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
  durationSeconds: int("durationSeconds").notNull().default(0),
  exercisesCompleted: int("exercisesCompleted").notNull().default(0),
});

export type UserStretchProgressRow = typeof userStretchProgress.$inferSelect;

/**
 * User subscriptions — manages free trial and paid subscription tiers.
 * Shared across Kegel + Stretching features.
 */
export const userSubscriptions = mysqlTable("user_subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tier: mysqlEnum("tier", ["free", "weekly", "monthly", "quarterly", "yearly"]).default("free").notNull(),
  status: mysqlEnum("status", ["active", "expired", "cancelled"]).default("active").notNull(),
  trialStartDate: timestamp("trialStartDate"),
  trialEndDate: timestamp("trialEndDate"),
  subscriptionStartDate: timestamp("subscriptionStartDate"),
  subscriptionEndDate: timestamp("subscriptionEndDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserSubscription = typeof userSubscriptions.$inferSelect;

// ========== MEDITATION & BREATHWORK ==========

/**
 * Meditation programs — guided meditation & breathwork programs.
 */
export const meditationPrograms = mysqlTable("meditation_programs", {
  id: varchar("id", { length: 64 }).primaryKey(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: mysqlEnum("category", ["meditation", "breathwork", "sleep", "focus", "stress"]).notNull(),
  durationDays: int("durationDays").notNull().default(28),
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced"]).notNull(),
  imageUrl: text("imageUrl"),
  sortOrder: int("sortOrder").notNull().default(0),
});

export type MeditationProgram = typeof meditationPrograms.$inferSelect;

/**
 * Meditation sessions — individual sessions within a program.
 */
export const meditationSessions = mysqlTable("meditation_sessions", {
  id: int("id").autoincrement().primaryKey(),
  programId: varchar("programId", { length: 64 }).notNull(),
  dayNumber: int("dayNumber").notNull(),
  titleVi: varchar("titleVi", { length: 200 }).notNull(),
  titleEn: varchar("titleEn", { length: 200 }).notNull(),
  durationSeconds: int("durationSeconds").notNull().default(300),
  guidanceVi: text("guidanceVi").notNull(), // step-by-step guidance text
  technique: varchar("technique", { length: 100 }), // e.g. "box_breathing", "body_scan"
  imageUrl: text("imageUrl"),
});

export type MeditationSession = typeof meditationSessions.$inferSelect;

/**
 * User meditation progress — tracks completed meditation sessions.
 */
export const userMeditationProgress = mysqlTable("user_meditation_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  sessionId: int("sessionId").notNull(),
  programId: varchar("programId", { length: 64 }).notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
  durationActual: int("durationActual").notNull().default(0),
  moodBefore: int("moodBefore"), // 1-5
  moodAfter: int("moodAfter"), // 1-5
});

export type UserMeditationProgressRow = typeof userMeditationProgress.$inferSelect;

// ========== JOURNALING ==========

/**
 * Journal entries — morning & evening reflections.
 */
export const journalEntries = mysqlTable("journal_entries", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["morning", "evening"]).notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  gratitude1: text("gratitude1"),
  gratitude2: text("gratitude2"),
  gratitude3: text("gratitude3"),
  todayGoal: text("todayGoal"),
  affirmation: text("affirmation"),
  bestThing: text("bestThing"),
  lesson: text("lesson"),
  improvement: text("improvement"),
  moodScore: int("moodScore"), // 1-5
  freeText: text("freeText"), // optional free-form notes
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type JournalEntry = typeof journalEntries.$inferSelect;

// ========== DAILY ROUTINES ==========

/**
 * Routine templates — pre-built morning/evening routines.
 */
export const routineTemplates = mysqlTable("routine_templates", {
  id: varchar("id", { length: 64 }).primaryKey(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: mysqlEnum("category", ["morning", "evening", "midday", "workout"]).notNull(),
  targetAgeMin: int("targetAgeMin").default(18),
  targetAgeMax: int("targetAgeMax").default(60),
  durationMinutes: int("durationMinutes").notNull().default(15),
  activities: json("activities").notNull(), // [{name, duration, icon, description}]
  imageUrl: text("imageUrl"),
  sortOrder: int("sortOrder").notNull().default(0),
});

export type RoutineTemplate = typeof routineTemplates.$inferSelect;

/**
 * User routines — user's active routines (from template or custom).
 */
export const userRoutines = mysqlTable("user_routines", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  templateId: varchar("templateId", { length: 64 }),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  category: mysqlEnum("category", ["morning", "evening", "midday", "workout"]).notNull(),
  activities: json("activities").notNull(),
  isActive: int("isActive").notNull().default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserRoutine = typeof userRoutines.$inferSelect;

/**
 * User routine logs — daily completion records.
 */
export const userRoutineLogs = mysqlTable("user_routine_logs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  routineId: int("routineId").notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  completedActivities: json("completedActivities"), // which activities were done
  completionRate: int("completionRate").notNull().default(0), // 0-100%
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
});

export type UserRoutineLog = typeof userRoutineLogs.$inferSelect;

// ========== 21-DAY CHALLENGES ==========

/**
 * Challenges — pre-built 21-day challenges.
 */
export const challenges = mysqlTable("challenges", {
  id: varchar("id", { length: 64 }).primaryKey(),
  nameVi: varchar("nameVi", { length: 200 }).notNull(),
  nameEn: varchar("nameEn", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: mysqlEnum("category", ["fitness", "mindset", "discipline", "social", "health"]).notNull(),
  durationDays: int("durationDays").notNull().default(21),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard", "extreme"]).notNull(),
  dailyTask: text("dailyTask").notNull(), // what to do each day
  rules: text("rules"), // challenge rules
  imageUrl: text("imageUrl"),
  sortOrder: int("sortOrder").notNull().default(0),
});

export type Challenge = typeof challenges.$inferSelect;

/**
 * User challenges — tracks user participation in challenges.
 */
export const userChallenges = mysqlTable("user_challenges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  challengeId: varchar("challengeId", { length: 64 }).notNull(),
  startDate: varchar("startDate", { length: 10 }).notNull(),
  currentDay: int("currentDay").notNull().default(0),
  status: mysqlEnum("status", ["active", "completed", "abandoned"]).default("active").notNull(),
  streakCount: int("streakCount").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserChallenge = typeof userChallenges.$inferSelect;

/**
 * User challenge logs — daily check-in for challenges.
 */
export const userChallengeLogs = mysqlTable("user_challenge_logs", {
  id: int("id").autoincrement().primaryKey(),
  userChallengeId: int("userChallengeId").notNull(),
  dayNumber: int("dayNumber").notNull(),
  completed: int("completed").notNull().default(0), // 0 or 1
  note: text("note"),
  completedAt: timestamp("completedAt"),
});

export type UserChallengeLog = typeof userChallengeLogs.$inferSelect;

// ========== SUBSCRIPTION TIERS (Age-Based) ==========

/**
 * Subscription tiers — age-based pricing plans.
 */
export const subscriptionTiers = mysqlTable("subscription_tiers", {
  id: varchar("id", { length: 32 }).primaryKey(), // starter, growth, prime, legacy
  nameVi: varchar("nameVi", { length: 100 }).notNull(),
  nameEn: varchar("nameEn", { length: 100 }).notNull(),
  description: text("description").notNull(),
  targetAgeMin: int("targetAgeMin").notNull(),
  targetAgeMax: int("targetAgeMax").notNull(),
  priceWeekly: int("priceWeekly").notNull(), // VND
  priceMonthly: int("priceMonthly").notNull(),
  priceQuarterly: int("priceQuarterly").notNull(),
  priceYearly: int("priceYearly").notNull(),
  features: json("features").notNull(), // list of included features
  color: varchar("color", { length: 32 }),
  sortOrder: int("sortOrder").notNull().default(0),
});

export type SubscriptionTier = typeof subscriptionTiers.$inferSelect;

// ========== MANZ SCORE ==========

/**
 * User MANZ score — composite self-development score.
 */
export const userManzScore = mysqlTable("user_manz_score", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  totalScore: int("totalScore").notNull().default(0), // 0-100
  bodyScore: int("bodyScore").notNull().default(0), // 0-100
  mindScore: int("mindScore").notNull().default(0), // 0-100
  knowledgeScore: int("knowledgeScore").notNull().default(0), // 0-100
  disciplineScore: int("disciplineScore").notNull().default(0), // 0-100
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserManzScore = typeof userManzScore.$inferSelect;

// ========== CHALLENGE GUIDES ==========

/**
 * Challenge guides — detailed day-by-day practice guides for each challenge.
 * Each challenge has an overview article + 21 daily guides with images.
 */
export const challengeGuides = mysqlTable("challenge_guides", {
  id: int("id").autoincrement().primaryKey(),
  challengeId: varchar("challengeId", { length: 64 }).notNull(),
  dayNumber: int("dayNumber").notNull(), // 0 = overview, 1-21 = daily guides
  titleVi: varchar("titleVi", { length: 200 }).notNull(),
  contentVi: text("contentVi").notNull(), // markdown content
  practiceSteps: json("practiceSteps"), // [{step, instruction, duration, tip}]
  benefitsVi: text("benefitsVi"), // benefits explanation
  warningsVi: text("warningsVi"), // safety warnings
  motivationVi: text("motivationVi"), // motivational quote or message
  imageUrl: text("imageUrl"), // illustration image
  videoUrl: text("videoUrl"), // optional video guide
  difficulty: int("difficulty").notNull().default(1), // 1-5 progressive difficulty
});

export type ChallengeGuide = typeof challengeGuides.$inferSelect;

// ========== HABIT CALENDAR ==========

/**
 * Habit calendar entries — user's scheduled habits on specific dates.
 * Supports recurring habits and one-time events.
 */
export const habitCalendar = mysqlTable("habit_calendar", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  type: mysqlEnum("type", ["challenge", "routine", "meditation", "journal", "custom"]).notNull(),
  sourceId: varchar("sourceId", { length: 64 }), // challengeId, routineId, etc.
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  timeSlot: mysqlEnum("timeSlot", ["morning", "midday", "evening", "anytime"]).default("anytime").notNull(),
  completed: int("completed").notNull().default(0), // 0 or 1
  note: text("note"),
  color: varchar("color", { length: 32 }).default("cyan"),
  recurrence: mysqlEnum("recurrence", ["none", "daily", "weekdays", "weekends", "weekly"]).default("none").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type HabitCalendarEntry = typeof habitCalendar.$inferSelect;

// ========== UNIFIED GAMIFICATION SYSTEM ==========

/**
 * Growth activities — log every XP-earning action across the app.
 * Central event log for the gamification engine.
 */
export const growthActivities = mysqlTable("growth_activities", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  activityType: mysqlEnum("activityType", [
    "kegel_session", "meditation_session", "stretch_session",
    "journal_entry", "challenge_checkin", "routine_complete",
    "lesson_complete", "course_complete", "assessment_complete",
    "streak_milestone", "loop_complete", "daily_login",
  ]).notNull(),
  sourceId: varchar("sourceId", { length: 128 }), // programId, lessonId, challengeId, etc.
  xpEarned: int("xpEarned").notNull().default(0),
  pillar: mysqlEnum("pillar", ["body", "mind", "knowledge", "discipline"]).notNull(),
  metadata: json("metadata"), // { duration, score, level, etc. }
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type GrowthActivity = typeof growthActivities.$inferSelect;

/**
 * User XP & Level — unified progression system.
 * Level formula: level = floor(sqrt(totalXP / 100)) + 1
 */
export const userXpLevels = mysqlTable("user_xp_levels", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  totalXp: int("totalXp").notNull().default(0),
  level: int("level").notNull().default(1),
  bodyXp: int("bodyXp").notNull().default(0),
  mindXp: int("mindXp").notNull().default(0),
  knowledgeXp: int("knowledgeXp").notNull().default(0),
  disciplineXp: int("disciplineXp").notNull().default(0),
  currentStreak: int("currentStreak").notNull().default(0),
  longestStreak: int("longestStreak").notNull().default(0),
  lastActiveDate: varchar("lastActiveDate", { length: 10 }), // YYYY-MM-DD
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type UserXpLevel = typeof userXpLevels.$inferSelect;

/**
 * Badges — unlockable achievements with categories.
 */
export const badges = mysqlTable("badges", {
  id: int("id").autoincrement().primaryKey(),
  badgeId: varchar("badgeId", { length: 64 }).notNull(),
  titleVi: varchar("titleVi", { length: 100 }).notNull(),
  descriptionVi: varchar("descriptionVi", { length: 255 }).notNull(),
  icon: varchar("icon", { length: 32 }).notNull(), // lucide icon name
  color: varchar("color", { length: 32 }).notNull(),
  category: mysqlEnum("category", ["streak", "sessions", "pillar", "challenge", "loop", "special"]).notNull(),
  requirement: json("requirement").notNull(), // { type: "streak", value: 7 }
  xpReward: int("xpReward").notNull().default(50),
  rarity: mysqlEnum("rarity", ["common", "rare", "epic", "legendary"]).notNull().default("common"),
});
export type Badge = typeof badges.$inferSelect;

/**
 * User badges — tracks which badges a user has unlocked.
 */
export const userBadges = mysqlTable("user_badges", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  badgeId: varchar("badgeId", { length: 64 }).notNull(),
  unlockedAt: timestamp("unlockedAt").defaultNow().notNull(),
});
export type UserBadge = typeof userBadges.$inferSelect;

/**
 * Growth loops — tracks Learn→Practice→Develop→Repeat cycles.
 * Each loop represents a complete growth cycle in one pillar.
 */
export const growthLoops = mysqlTable("growth_loops", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  pillar: mysqlEnum("pillar", ["body", "mind", "knowledge", "discipline"]).notNull(),
  loopNumber: int("loopNumber").notNull().default(1), // which iteration
  phase: mysqlEnum("phase", ["learn", "practice", "develop", "complete"]).notNull().default("learn"),
  learnProgress: int("learnProgress").notNull().default(0), // 0-100
  practiceProgress: int("practiceProgress").notNull().default(0), // 0-100
  developProgress: int("developProgress").notNull().default(0), // 0-100
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  xpEarned: int("xpEarned").notNull().default(0),
});
export type GrowthLoop = typeof growthLoops.$inferSelect;


// ============================================================
// DUOLINGO-STYLE ENGAGEMENT SYSTEM
// ============================================================

/**
 * Daily goals — user picks a daily commitment level.
 * Completing the goal maintains the streak.
 */
export const dailyGoals = mysqlTable("daily_goals", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  goalMinutes: int("goalMinutes").notNull().default(10), // 5, 10, 15, 20
  goalLabel: mysqlEnum("goalLabel", ["casual", "regular", "serious", "intense"]).notNull().default("regular"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type DailyGoal = typeof dailyGoals.$inferSelect;

/**
 * Daily goal progress — tracks minutes spent each day.
 */
export const dailyGoalProgress = mysqlTable("daily_goal_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  minutesCompleted: int("minutesCompleted").notNull().default(0),
  goalMinutes: int("goalMinutes").notNull().default(10),
  goalMet: boolean("goalMet").notNull().default(false),
  activitiesCount: int("activitiesCount").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type DailyGoalProgress = typeof dailyGoalProgress.$inferSelect;

/**
 * Enhanced user streaks — Duolingo-style with freeze, best streak, etc.
 */
export const userStreaks = mysqlTable("user_streaks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  currentStreak: int("currentStreak").notNull().default(0),
  bestStreak: int("bestStreak").notNull().default(0),
  lastActiveDate: varchar("lastActiveDate", { length: 10 }), // YYYY-MM-DD
  freezesAvailable: int("freezesAvailable").notNull().default(1), // free freezes
  freezesUsed: int("freezesUsed").notNull().default(0),
  totalActiveDays: int("totalActiveDays").notNull().default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});
export type UserStreak = typeof userStreaks.$inferSelect;

/**
 * Streak history — tracks each day's streak status for calendar view.
 */
export const streakHistory = mysqlTable("streak_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  status: mysqlEnum("status", ["completed", "frozen", "missed"]).notNull(),
  streakCount: int("streakCount").notNull().default(0), // streak on that day
});
export type StreakHistory = typeof streakHistory.$inferSelect;

/**
 * Daily path nodes — personalized daily activity list for each user.
 * Generated each day based on user's active programs and goals.
 */
export const dailyPathNodes = mysqlTable("daily_path_nodes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD
  nodeOrder: int("nodeOrder").notNull(), // position in the path
  activityType: mysqlEnum("activityType", [
    "kegel", "meditation", "journal", "challenge", "academy", "stretch", "routine", "bonus"
  ]).notNull(),
  activityTitle: varchar("activityTitle", { length: 200 }).notNull(),
  activityDescription: varchar("activityDescription", { length: 500 }),
  activityRoute: varchar("activityRoute", { length: 200 }).notNull(), // where to navigate
  estimatedMinutes: int("estimatedMinutes").notNull().default(5),
  xpReward: int("xpReward").notNull().default(10),
  pillar: mysqlEnum("pillar", ["body", "mind", "knowledge", "discipline"]),
  status: mysqlEnum("status", ["locked", "available", "completed", "skipped"]).notNull().default("available"),
  completedAt: timestamp("completedAt"),
  isRequired: boolean("isRequired").notNull().default(true), // required for daily goal
});
export type DailyPathNode = typeof dailyPathNodes.$inferSelect;

/**
 * Weekly leagues — Duolingo-style competitive leaderboard.
 * Users are auto-assigned to a league of ~30 people.
 */
export const weeklyLeagues = mysqlTable("weekly_leagues", {
  id: int("id").autoincrement().primaryKey(),
  weekStart: varchar("weekStart", { length: 10 }).notNull(), // Monday YYYY-MM-DD
  leagueGroup: int("leagueGroup").notNull(), // group number within the week
  tier: mysqlEnum("tier", ["bronze", "silver", "gold", "platinum", "diamond"]).notNull().default("bronze"),
  maxMembers: int("maxMembers").notNull().default(30),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type WeeklyLeague = typeof weeklyLeagues.$inferSelect;

/**
 * League members — links users to their weekly league.
 */
export const leagueMembers = mysqlTable("league_members", {
  id: int("id").autoincrement().primaryKey(),
  leagueId: int("leagueId").notNull(),
  userId: int("userId").notNull(),
  weeklyXp: int("weeklyXp").notNull().default(0),
  rank: int("rank"), // calculated rank within league
  previousTier: mysqlEnum("previousTier", ["bronze", "silver", "gold", "platinum", "diamond"]),
  promoted: boolean("promoted").default(false),
  demoted: boolean("demoted").default(false),
});
export type LeagueMember = typeof leagueMembers.$inferSelect;

/**
 * Celebration events — tracks milestone celebrations to show once.
 */
export const celebrationEvents = mysqlTable("celebration_events", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  eventType: mysqlEnum("eventType", [
    "streak_7", "streak_30", "streak_100", "streak_365",
    "level_up", "badge_unlock", "league_promote",
    "first_kegel", "first_meditation", "first_journal",
    "daily_goal_met", "weekly_champion"
  ]).notNull(),
  eventData: json("eventData"), // extra data (level number, badge name, etc.)
  shown: boolean("shown").notNull().default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type CelebrationEvent = typeof celebrationEvents.$inferSelect;
