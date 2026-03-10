CREATE TABLE `challenge_guides` (
	`id` int AUTO_INCREMENT NOT NULL,
	`challengeId` varchar(64) NOT NULL,
	`dayNumber` int NOT NULL,
	`titleVi` varchar(200) NOT NULL,
	`contentVi` text NOT NULL,
	`practiceSteps` json,
	`benefitsVi` text,
	`warningsVi` text,
	`motivationVi` text,
	`imageUrl` text,
	`videoUrl` text,
	`difficulty` int NOT NULL DEFAULT 1,
	CONSTRAINT `challenge_guides_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `habit_calendar` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(200) NOT NULL,
	`type` enum('challenge','routine','meditation','journal','custom') NOT NULL,
	`sourceId` varchar(64),
	`date` varchar(10) NOT NULL,
	`timeSlot` enum('morning','midday','evening','anytime') NOT NULL DEFAULT 'anytime',
	`completed` int NOT NULL DEFAULT 0,
	`note` text,
	`color` varchar(32) DEFAULT 'cyan',
	`recurrence` enum('none','daily','weekdays','weekends','weekly') NOT NULL DEFAULT 'none',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `habit_calendar_id` PRIMARY KEY(`id`)
);
