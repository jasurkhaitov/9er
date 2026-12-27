CREATE TABLE "login_codes" (
	"telegram_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text,
	"code_hash" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	CONSTRAINT "login_codes_code_hash_unique" UNIQUE("code_hash")
);
--> statement-breakpoint
DROP TABLE "login_attempts" CASCADE;