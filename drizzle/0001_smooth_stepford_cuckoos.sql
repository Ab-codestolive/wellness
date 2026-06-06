CREATE TABLE `adminStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`date` varchar(10) NOT NULL,
	`totalActiveUsers` int NOT NULL DEFAULT 0,
	`totalSessionsCompleted` int NOT NULL DEFAULT 0,
	`averageMood` varchar(10),
	`moodDistribution` text,
	`topCategories` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `adminStats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `moodCheckIns` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`mood` int NOT NULL,
	`emoji` varchar(10),
	`notes` text,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `moodCheckIns_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sessionHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`sessionId` int NOT NULL,
	`completed` int NOT NULL DEFAULT 0,
	`completionPercentage` int NOT NULL DEFAULT 0,
	`rating` int,
	`feedback` text,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sessionHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userProfiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`language` enum('en','am') NOT NULL DEFAULT 'en',
	`preferredSessionLength` int NOT NULL DEFAULT 5,
	`wellnessGoals` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userProfiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `userProfiles_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `wellnessSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`topicId` int,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`duration` int NOT NULL,
	`moodContext` int,
	`isProactive` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `wellnessSessions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `wellnessTopics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`category` enum('stress','focus','sleep','relationships','burnout') NOT NULL,
	`keywords` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `wellnessTopics_id` PRIMARY KEY(`id`)
);
