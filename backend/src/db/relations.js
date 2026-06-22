import { relations } from "drizzle-orm/relations";
import { users, qualifications, experience, recruiters, createJobs, appliedJobs } from "./schema";

export const qualificationsRelations = relations(qualifications, ({one}) => ({
	user: one(users, {
		fields: [qualifications.userId],
		references: [users.userId]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	qualifications: many(qualifications),
	experiences: many(experience),
	appliedJobs: many(appliedJobs),
}));

export const experienceRelations = relations(experience, ({one}) => ({
	user: one(users, {
		fields: [experience.userId],
		references: [users.userId]
	}),
}));

export const createJobsRelations = relations(createJobs, ({one, many}) => ({
	recruiter: one(recruiters, {
		fields: [createJobs.recruiterId],
		references: [recruiters.recruiterId]
	}),
	appliedJobs: many(appliedJobs),
}));

export const recruitersRelations = relations(recruiters, ({many}) => ({
	createJobs: many(createJobs),
	appliedJobs: many(appliedJobs),
}));

export const appliedJobsRelations = relations(appliedJobs, ({one}) => ({
	user: one(users, {
		fields: [appliedJobs.userId],
		references: [users.userId]
	}),
	createJob: one(createJobs, {
		fields: [appliedJobs.jobId],
		references: [createJobs.jobId]
	}),
	recruiter: one(recruiters, {
		fields: [appliedJobs.reviewedByRecruiterId],
		references: [recruiters.recruiterId]
	}),
}));