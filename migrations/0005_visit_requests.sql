CREATE TABLE `visit_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`request_key` text NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`visit_date` text NOT NULL,
	`visit_time` text NOT NULL,
	`products` text NOT NULL,
	`status` text DEFAULT 'requested' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `visits_request_uq` ON `visit_requests` (`request_key`);--> statement-breakpoint
CREATE INDEX `visits_slot_idx` ON `visit_requests` (`visit_date`,`visit_time`,`status`);--> statement-breakpoint
CREATE INDEX `visits_status_idx` ON `visit_requests` (`status`,`visit_date`,`visit_time`);--> statement-breakpoint
CREATE INDEX `visits_phone_idx` ON `visit_requests` (`phone`,`visit_date`);