CREATE TABLE `badges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`badgeId` varchar(64) NOT NULL,
	`titleVi` varchar(100) NOT NULL,
	`descriptionVi` varchar(255) NOT NULL,
	`icon` varchar(32) NOT NULL,
	`color` varchar(32) NOT NULL,
	`category` enum('streak','sessions','pillar','challenge','loop','special') NOT NULL,
	`requirement` json NOT NULL,
	`xpReward` int NOT NULL DEFAULT 50,
	`rarity` enum('common','rare','epic','legendary') NOT NULL DEFAULT 'common',
	CONSTRAINT `badges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `growth_activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`activityType` enum('kegel_session','meditation_session','stretch_session','journal_entry','challenge_checkin','routine_complete','lesson_complete','course_complete','assessment_complete','streak_milestone','loop_complete','daily_login') NOT NULL,
	`sourceId` varchar(128),
	`xpEarned` int NOT NULL DEFAULT 0,
	`pillar` enum('body','mind','knowledge','discipline') NOT NULL,
	`metadata` json,
	`date` varchar(10) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `growth_activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `growth_loops` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`pillar` enum('body','mind','knowledge','discipline') NOT NULL,
	`loopNumber` int NOT NULL DEFAULT 1,
	`phase` enum('learn','practice','develop','complete') NOT NULL DEFAULT 'learn',
	`learnProgress` int NOT NULL DEFAULT 0,
	`practiceProgress` int NOT NULL DEFAULT 0,
	`developProgress` int NOT NULL DEFAULT 0,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	`xpEarned` int NOT NULL DEFAULT 0,
	CONSTRAINT `growth_loops_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_badges` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`badgeId` varchar(64) NOT NULL,
	`unlockedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_badges_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_xp_levels` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`totalXp` int NOT NULL DEFAULT 0,
	`level` int NOT NULL DEFAULT 1,
	`bodyXp` int NOT NULL DEFAULT 0,
	`mindXp` int NOT NULL DEFAULT 0,
	`knowledgeXp` int NOT NULL DEFAULT 0,
	`disciplineXp` int NOT NULL DEFAULT 0,
	`currentStreak` int NOT NULL DEFAULT 0,
	`longestStreak` int NOT NULL DEFAULT 0,
	`lastActiveDate` varchar(10),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_xp_levels_id` PRIMARY KEY(`id`)
);
