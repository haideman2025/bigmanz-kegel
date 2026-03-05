import { int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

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
