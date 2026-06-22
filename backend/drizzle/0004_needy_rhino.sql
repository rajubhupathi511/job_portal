ALTER TABLE "users" ADD COLUMN "role" varchar(20) DEFAULT 'USER';--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "mother_name";