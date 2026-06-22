import { pgTable, unique, serial, varchar, date, foreignKey, text, integer, timestamp } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	userId: serial("user_id").primaryKey().notNull(),
	name: varchar({ length: 100 }),
	fatherName: varchar("father_name", { length: 100 }),
	email: varchar({ length: 100 }).notNull(),
	phoneNumber: varchar("phone_number", { length: 15 }),
	dateOfBirth: date("date_of_birth"),
	address: varchar({ length: 100 }),
	password: varchar({ length: 255 }),
	resume: varchar({ length: 225 }),
	role: varchar({ length: 20 }).default('USER'),
}, (table) => [
	unique("users_email_key").on(table.email),
]);

export const qualifications = pgTable("qualifications", {
	qualificationId: serial("qualification_id").primaryKey().notNull(),
	skills: text().array(),
	userId: integer("user_id").notNull(),
	education: varchar({ length: 100 }),
	specification: varchar({ length: 100 }),
	certifications: varchar({ length: 200 }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.userId],
			name: "fk_qualification_user"
		}).onDelete("cascade"),
]);

export const experience = pgTable("experience", {
	experienceId: serial("experience_id").primaryKey().notNull(),
	jobTitle: varchar("job_title", { length: 100 }),
	recentCompanyName: varchar("recent_company_name", { length: 100 }),
	expYears: integer("exp_years"),
	userId: integer("user_id").notNull(),
	employmentType: varchar("employment_type", { length: 100 }),
	isWorking: varchar("is_working", { length: 100 }),
	startDate: date("start_date"),
	endDate: date("end_date"),
	location: varchar({ length: 100 }),
	locationType: varchar("location_type", { length: 100 }),
	description: varchar({ length: 200 }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.userId],
			name: "fk_experience_user"
		}).onDelete("cascade"),
]);

export const recruiters = pgTable("recruiters", {
	recruiterId: serial("recruiter_id").primaryKey().notNull(),
	recruiterName: varchar("recruiter_name", { length: 100 }),
	email: varchar({ length: 100 }).notNull(),
	phoneNumber: varchar("phone_number", { length: 15 }),
	password: varchar({ length: 255 }),
	companyName: varchar("company_name", { length: 150 }),
	companyWebsite: varchar("company_website", { length: 200 }),
	companyLocation: varchar("company_location", { length: 100 }),
	status: varchar({ length: 30 }).default('PENDING_APPROVAL'),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
	approvedAt: timestamp("approved_at", { mode: 'string' }),
}, (table) => [
	unique("recruiters_email_key").on(table.email),
]);

export const createJobs = pgTable("create_jobs", {
	jobId: serial("job_id").primaryKey().notNull(),
	jobTitle: varchar("job_title", { length: 100 }),
	companyName: varchar("company_name", { length: 100 }),
	position: varchar({ length: 100 }),
	description: varchar({ length: 300 }),
	qualification: varchar({ length: 100 }),
	experience: varchar({ length: 100 }),
	createdDate: date("created_date").default(sql`CURRENT_DATE`),
	salary: integer(),
	jobType: varchar("job_type", { length: 100 }),
	address: varchar({ length: 300 }),
	recruiterId: integer("recruiter_id"),
}, (table) => [
	foreignKey({
			columns: [table.recruiterId],
			foreignColumns: [recruiters.recruiterId],
			name: "fk_job_recruiter"
		}).onDelete("cascade"),
]);

export const appliedJobs = pgTable("applied_jobs", {
	applicationId: serial("application_id").primaryKey().notNull(),
	jobTitle: varchar("job_title", { length: 100 }),
	jobType: varchar("job_type", { length: 100 }),
	companyName: varchar("company_name", { length: 100 }),
	appliedDate: date("applied_date").default(sql`CURRENT_DATE`),
	phoneNumber: varchar("phone_number", { length: 100 }),
	resume: varchar({ length: 300 }),
	userId: integer("user_id").notNull(),
	jobId: integer("job_id").notNull(),
	applicationStatus: varchar("application_status", { length: 50 }).default('APPLIED'),
	reviewedByRecruiterId: integer("reviewed_by_recruiter_id"),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.userId],
			name: "fk_applied_user"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.jobId],
			foreignColumns: [createJobs.jobId],
			name: "fk_applied_job"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.reviewedByRecruiterId],
			foreignColumns: [recruiters.recruiterId],
			name: "fk_application_reviewer"
		}),
]);

export const contactUs = pgTable("contact_us", {
	contactId: serial("contact_id").primaryKey().notNull(),
	name: varchar({ length: 100 }),
	email: varchar({ length: 100 }),
	phoneNumber: varchar("phone_number", { length: 20 }),
	description: varchar({ length: 250 }),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
});
