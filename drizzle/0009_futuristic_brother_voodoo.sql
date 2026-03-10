CREATE TABLE `celebration_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`eventType` enum('streak_7','streak_30','streak_100','streak_365','level_up','badge_unlock','league_promote','first_kegel','first_meditation','first_journal','daily_goal_met','weekly_champion') NOT NULL,
	`eventData` json,
	`shown` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `celebration_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `daily_goal_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`date` varchar(10) NOT NULL,
	`minutesCompleted` int NOT NULL DEFAULT 0,
	`goalMinutes` int NOT NULL DEFAULT 10,
	`goalMet` boolean NOT NULL DEFAULT false,
	`activitiesCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `daily_goal_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `daily_goals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`goalMinutes` int NOT NULL DEFAULT 10,
	`goalLabel` enum('casual','regular','serious','intense') NOT NULL DEFAULT 'regular',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `daily_goals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `daily_path_nodes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`date` varchar(10) NOT NULL,
	`nodeOrder` int NOT NULL,
	`activityType` enum('kegel','meditation','journal','challenge','academy','stretch','routine','bonus') NOT NULL,
	`activityTitle` varchar(200) NOT NULL,
	`activityDescription` varchar(500),
	`activityRoute` varchar(200) NOT NULL,
	`estimatedMinutes` int NOT NULL DEFAULT 5,
	`xpReward` int NOT NULL DEFAULT 10,
	`pillar` enum('body','mind','knowledge','discipline'),
	`status` enum('locked','available','completed','skipped') NOT NULL DEFAULT 'available',
	`completedAt` timestamp,
	`isRequired` boolean NOT NULL DEFAULT true,
	CONSTRAINT `daily_path_nodes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `league_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leagueId` int NOT NULL,
	`userId` int NOT NULL,
	`weeklyXp` int NOT NULL DEFAULT 0,
	`rank` int,
	`previousTier` enum('bronze','silver','gold','platinum','diamond'),
	`promoted` boolean DEFAULT false,
	`demoted` boolean DEFAULT false,
	CONSTRAINT `league_members_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `streak_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`date` varchar(10) NOT NULL,
	`status` enum('completed','frozen','missed') NOT NULL,
	`streakCount` int NOT NULL DEFAULT 0,
	CONSTRAINT `streak_history_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_streaks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`currentStreak` int NOT NULL DEFAULT 0,
	`bestStreak` int NOT NULL DEFAULT 0,
	`lastActiveDate` varchar(10),
	`freezesAvailable` int NOT NULL DEFAULT 1,
	`freezesUsed` int NOT NULL DEFAULT 0,
	`totalActiveDays` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_streaks_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_streaks_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `weekly_leagues` (
	`id` int AUTO_INCREMENT NOT NULL,
	`weekStart` varchar(10) NOT NULL,
	`leagueGroup` int NOT NULL,
	`tier` enum('bronze','silver','gold','platinum','diamond') NOT NULL DEFAULT 'bronze',
	`maxMembers` int NOT NULL DEFAULT 30,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `weekly_leagues_id` PRIMARY KEY(`id`)
);
