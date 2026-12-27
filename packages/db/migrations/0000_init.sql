CREATE TYPE "public"."question_type" AS ENUM('task1-academic', 'task1-general', 'task2');--> statement-breakpoint
CREATE TYPE "public"."result_type" AS ENUM('detailed', 'score');--> statement-breakpoint
CREATE TABLE "daily_usage" (
	"subject" text NOT NULL,
	"day" date NOT NULL,
	"checks" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "daily_usage_subject_day_pk" PRIMARY KEY("subject","day")
);
--> statement-breakpoint
CREATE TABLE "essay_results" (
	"essay_id" uuid PRIMARY KEY NOT NULL,
	"overall" numeric(2, 1) NOT NULL,
	"task_response" numeric(2, 1) NOT NULL,
	"coherence" numeric(2, 1) NOT NULL,
	"vocabulary" numeric(2, 1) NOT NULL,
	"grammar" numeric(2, 1) NOT NULL,
	"feedback" jsonb,
	"model" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bands_in_range" CHECK (least("essay_results"."overall", "essay_results"."task_response", "essay_results"."coherence", "essay_results"."vocabulary", "essay_results"."grammar") >= 0 and greatest("essay_results"."overall", "essay_results"."task_response", "essay_results"."coherence", "essay_results"."vocabulary", "essay_results"."grammar") <= 9)
);
--> statement-breakpoint
CREATE TABLE "essays" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"question_type" "question_type" NOT NULL,
	"result_type" "result_type" NOT NULL,
	"question" text DEFAULT '' NOT NULL,
	"essay" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "essay_results" ADD CONSTRAINT "essay_results_essay_id_essays_id_fk" FOREIGN KEY ("essay_id") REFERENCES "public"."essays"("id") ON DELETE cascade ON UPDATE no action;