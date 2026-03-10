CREATE TABLE `challenges` (
	`id` varchar(64) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`category` enum('fitness','mindset','discipline','social','health') NOT NULL,
	`durationDays` int NOT NULL DEFAULT 21,
	`difficulty` enum('easy','medium','hard','extreme') NOT NULL,
	`dailyTask` text NOT NULL,
	`rules` text,
	`imageUrl` text,
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `challenges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `journal_entries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('morning','evening') NOT NULL,
	`date` varchar(10) NOT NULL,
	`gratitude1` text,
	`gratitude2` text,
	`gratitude3` text,
	`todayGoal` text,
	`affirmation` text,
	`bestThing` text,
	`lesson` text,
	`improvement` text,
	`moodScore` int,
	`freeText` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `journal_entries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `meditation_programs` (
	`id` varchar(64) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`category` enum('meditation','breathwork','sleep','focus','stress') NOT NULL,
	`durationDays` int NOT NULL DEFAULT 28,
	`difficulty` enum('beginner','intermediate','advanced') NOT NULL,
	`imageUrl` text,
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `meditation_programs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `meditation_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`programId` varchar(64) NOT NULL,
	`dayNumber` int NOT NULL,
	`titleVi` varchar(200) NOT NULL,
	`titleEn` varchar(200) NOT NULL,
	`durationSeconds` int NOT NULL DEFAULT 300,
	`guidanceVi` text NOT NULL,
	`technique` varchar(100),
	`imageUrl` text,
	CONSTRAINT `meditation_sessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `routine_templates` (
	`id` varchar(64) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`category` enum('morning','evening','midday','workout') NOT NULL,
	`targetAgeMin` int DEFAULT 18,
	`targetAgeMax` int DEFAULT 60,
	`durationMinutes` int NOT NULL DEFAULT 15,
	`activities` json NOT NULL,
	`imageUrl` text,
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `routine_templates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscription_tiers` (
	`id` varchar(32) NOT NULL,
	`nameVi` varchar(100) NOT NULL,
	`nameEn` varchar(100) NOT NULL,
	`description` text NOT NULL,
	`targetAgeMin` int NOT NULL,
	`targetAgeMax` int NOT NULL,
	`priceWeekly` int NOT NULL,
	`priceMonthly` int NOT NULL,
	`priceQuarterly` int NOT NULL,
	`priceYearly` int NOT NULL,
	`features` json NOT NULL,
	`color` varchar(32),
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `subscription_tiers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_challenge_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userChallengeId` int NOT NULL,
	`dayNumber` int NOT NULL,
	`completed` int NOT NULL DEFAULT 0,
	`note` text,
	`completedAt` timestamp,
	CONSTRAINT `user_challenge_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_challenges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`challengeId` varchar(64) NOT NULL,
	`startDate` varchar(10) NOT NULL,
	`currentDay` int NOT NULL DEFAULT 0,
	`status` enum('active','completed','abandoned') NOT NULL DEFAULT 'active',
	`streakCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_challenges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_manz_score` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalScore` int NOT NULL DEFAULT 0,
	`bodyScore` int NOT NULL DEFAULT 0,
	`mindScore` int NOT NULL DEFAULT 0,
	`knowledgeScore` int NOT NULL DEFAULT 0,
	`disciplineScore` int NOT NULL DEFAULT 0,
	`date` varchar(10) NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_manz_score_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_meditation_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sessionId` int NOT NULL,
	`programId` varchar(64) NOT NULL,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	`durationActual` int NOT NULL DEFAULT 0,
	`moodBefore` int,
	`moodAfter` int,
	CONSTRAINT `user_meditation_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_routine_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`routineId` int NOT NULL,
	`date` varchar(10) NOT NULL,
	`completedActivities` json,
	`completionRate` int NOT NULL DEFAULT 0,
	`startedAt` timestamp,
	`completedAt` timestamp,
	CONSTRAINT `user_routine_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_routines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`templateId` varchar(64),
	`nameVi` varchar(200) NOT NULL,
	`category` enum('morning','evening','midday','workout') NOT NULL,
	`activities` json NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_routines_id` PRIMARY KEY(`id`)
);
