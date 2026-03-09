CREATE TABLE `stretch_day_exercises` (
	`id` int AUTO_INCREMENT NOT NULL,
	`programDayId` int NOT NULL,
	`exerciseId` varchar(96) NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`customDuration` int,
	`customReps` int,
	`customSets` int,
	CONSTRAINT `stretch_day_exercises_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stretch_exercises` (
	`id` varchar(96) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`descriptionVi` text NOT NULL,
	`bodyArea` varchar(32) NOT NULL,
	`difficulty` int NOT NULL DEFAULT 1,
	`durationSeconds` int NOT NULL DEFAULT 30,
	`reps` int,
	`sets` int NOT NULL DEFAULT 1,
	`tipsVi` text,
	`imageUrl` text,
	`equipmentNeeded` varchar(100) DEFAULT 'none',
	CONSTRAINT `stretch_exercises_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stretch_program_days` (
	`id` int AUTO_INCREMENT NOT NULL,
	`programId` varchar(64) NOT NULL,
	`dayNumber` int NOT NULL,
	`theme` varchar(200),
	`totalDurationMinutes` int NOT NULL DEFAULT 10,
	`isRestDay` int NOT NULL DEFAULT 0,
	CONSTRAINT `stretch_program_days_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stretch_programs` (
	`id` varchar(64) NOT NULL,
	`nameVi` varchar(200) NOT NULL,
	`nameEn` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`goal` varchar(64) NOT NULL,
	`focusAreas` json NOT NULL,
	`durationDays` int NOT NULL DEFAULT 28,
	`difficulty` enum('beginner','intermediate','advanced') NOT NULL,
	`imageUrl` text,
	`sortOrder` int NOT NULL DEFAULT 0,
	CONSTRAINT `stretch_programs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_stretch_assessments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`answers` json NOT NULL,
	`recommendedProgramId` varchar(64),
	`flexibilityIndex` int NOT NULL DEFAULT 35,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_stretch_assessments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_stretch_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`programId` varchar(64) NOT NULL,
	`dayNumber` int NOT NULL,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	`durationSeconds` int NOT NULL DEFAULT 0,
	`exercisesCompleted` int NOT NULL DEFAULT 0,
	CONSTRAINT `user_stretch_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_subscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`tier` enum('free','weekly','monthly','quarterly','yearly') NOT NULL DEFAULT 'free',
	`status` enum('active','expired','cancelled') NOT NULL DEFAULT 'active',
	`trialStartDate` timestamp,
	`trialEndDate` timestamp,
	`subscriptionStartDate` timestamp,
	`subscriptionEndDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_subscriptions_id` PRIMARY KEY(`id`)
);
