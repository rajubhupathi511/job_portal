-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "users" (
	"user_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100),
	"father_name" varchar(100),
	"email" varchar(100) NOT NULL,
	"phone_number" varchar(15),
	"date_of_birth" date,
	"address" varchar(100),
	"password" varchar(255),
	"resume" varchar(225),
	CONSTRAINT "users_email_key" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "qualifications" (
	"qualification_id" serial PRIMARY KEY NOT NULL,
	"skills" text[],
	"user_id" integer NOT NULL,
	"education" varchar(100),
	"specification" varchar(100),
	"certifications" varchar(200)
);
--> statement-breakpoint
CREATE TABLE "experience" (
	"experience_id" serial PRIMARY KEY NOT NULL,
	"job_title" varchar(100),
	"recent_company_name" varchar(100),
	"exp_years" integer,
	"user_id" integer NOT NULL,
	"employment_type" varchar(100),
	"is_working" varchar(100),
	"start_date" date,
	"end_date" date,
	"location" varchar(100),
	"location_type" varchar(100),
	"description" varchar(200)
);
--> statement-breakpoint
CREATE TABLE "recruiters" (
	"recruiter_id" serial PRIMARY KEY NOT NULL,
	"recruiter_name" varchar(100),
	"email" varchar(100) NOT NULL,
	"phone_number" varchar(15),
	"password" varchar(255),
	"company_name" varchar(150),
	"company_website" varchar(200),
	"company_location" varchar(100),
	"status" varchar(30) DEFAULT 'PENDING_APPROVAL',
	"created_at" timestamp DEFAULT CURRENT_TIMESTAMP,
	"approved_at" timestamp,
	CONSTRAINT "recruiters_email_key" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "create_jobs" (
	"job_id" serial PRIMARY KEY NOT NULL,
	"job_title" varchar(100),
	"company_name" varchar(100),
	"position" varchar(100),
	"description" varchar(300),
	"qualification" varchar(100),
	"experience" varchar(100),
	"created_date" date DEFAULT CURRENT_DATE,
	"salary" integer,
	"job_type" varchar(100),
	"address" varchar(300),
	"recruiter_id" integer
);
--> statement-breakpoint
CREATE TABLE "applied_jobs" (
	"application_id" serial PRIMARY KEY NOT NULL,
	"job_title" varchar(100),
	"job_type" varchar(100),
	"company_name" varchar(100),
	"applied_date" date DEFAULT CURRENT_DATE,
	"phone_number" varchar(100),
	"resume" varchar(300),
	"user_id" integer NOT NULL,
	"job_id" integer NOT NULL,
	"application_status" varchar(50) DEFAULT 'APPLIED',
	"reviewed_by_recruiter_id" integer
);
--> statement-breakpoint
CREATE TABLE "contact_us" (
	"contact_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100),
	"email" varchar(100),
	"phone_number" varchar(20),
	"description" varchar(250),
	"created_at" timestamp DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
ALTER TABLE "qualifications" ADD CONSTRAINT "fk_qualification_user" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "experience" ADD CONSTRAINT "fk_experience_user" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "create_jobs" ADD CONSTRAINT "fk_job_recruiter" FOREIGN KEY ("recruiter_id") REFERENCES "public"."recruiters"("recruiter_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applied_jobs" ADD CONSTRAINT "fk_applied_user" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applied_jobs" ADD CONSTRAINT "fk_applied_job" FOREIGN KEY ("job_id") REFERENCES "public"."create_jobs"("job_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "applied_jobs" ADD CONSTRAINT "fk_application_reviewer" FOREIGN KEY ("reviewed_by_recruiter_id") REFERENCES "public"."recruiters"("recruiter_id") ON DELETE no action ON UPDATE no action;
*/