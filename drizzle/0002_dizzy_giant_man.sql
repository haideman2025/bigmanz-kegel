CREATE TABLE `academy_courses` (
	`id` varchar(64) NOT NULL,
	`pillarId` varchar(32) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`durationDays` int NOT NULL,
	`totalLessons` int NOT NULL,
	`difficulty` enum('beginner','intermediate','advanced') NOT NULL,
	`xpReward` int NOT NULL DEFAULT 100,
	`sortOrder` int NOT NULL DEFAULT 0,
	`expertSource` text,
	CONSTRAINT `academy_courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `academy_lessons` (
	`id` varchar(96) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`dayNumber` int NOT NULL,
	`titleVi` varchar(200) NOT NULL,
	`titleEn` varchar(200) NOT NULL,
	`contentVi` text NOT NULL,
	`readTimeMinutes` int NOT NULL DEFAULT 5,
	`xpReward` int NOT NULL DEFAULT 50,
	`exerciseType` enum('read','practice','reflect','challenge') DEFAULT 'read',
	`practiceInstructions` text,
	CONSTRAINT `academy_lessons_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `academy_pillars` (
	`id` varchar(32) NOT NULL,
	`nameVi` varchar(100) NOT NULL,
	`nameEn` varchar(100) NOT NULL,
	`icon` varchar(32) NOT NULL,
	`description` text NOT NULL,
	`color` varchar(64) NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `academy_pillars_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_academy_stats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalXp` int NOT NULL DEFAULT 0,
	`currentLevel` int NOT NULL DEFAULT 1,
	`lessonsCompleted` int NOT NULL DEFAULT 0,
	`coursesCompleted` int NOT NULL DEFAULT 0,
	`currentStreak` int NOT NULL DEFAULT 0,
	`longestStreak` int NOT NULL DEFAULT 0,
	`lastActivityDate` varchar(10),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_academy_stats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_lesson_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`lessonId` varchar(96) NOT NULL,
	`courseId` varchar(64) NOT NULL,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	`xpEarned` int NOT NULL DEFAULT 0,
	CONSTRAINT `user_lesson_progress_id` PRIMARY KEY(`id`)
);
