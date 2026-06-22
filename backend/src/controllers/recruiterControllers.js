
const { db } = require("../services/db");
const { decryptJSON } = require("../services/encryption");
const { createJobs, recruiters, appliedJobs, users } = require("../db/schema");
const { eq } = require("drizzle-orm");

exports.createJob = async (req, res) => {

  try {
    //const payload = req.body;
    //const decPayload = await decryptJSON(payload.data);


    const payload = req.body;
    
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;
   

    const { jobTitle, companyName, position, description, qualification, experience, salary, jobType, address, recruiterId } = decPayload || {};

    const result = await db
      .insert(createJobs)
      .values({ jobTitle, companyName, position, description, qualification, experience, salary, jobType, address, recruiterId })
      .returning();

    res.status(201).json({
      success: true,
      message: "Job successfully created",
      data: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.updatejob = async (req, res) => {
  try {
    const payload = req.body;
    
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;
    // const decPayload = await decryptJSON(payload.data);

    const { jobId, jobTitle, companyName, position, description, qualification, experience, salary, jobType, address, recruiterId } = decPayload || {};

    const result = await db
      .update(createJobs)
      .set({ jobTitle, companyName, position, description, qualification, experience, salary, jobType, address, recruiterId })
      .where(eq(createJobs.jobId, jobId))
      .returning();

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      user: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.deletejob = async (req, res) => {
  try {
    const { jobId } = req.query;

    const result = await db
      .delete(createJobs)
      .where(eq(createJobs.jobId, Number(jobId)))
      .returning();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
      user: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.updaterecruiter = async (req, res) => {
  try {
    // const payload = req.body;
    // const decPayload = await decryptJSON(payload.data);

    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { recruiterId, recruiterName, email, phoneNumber, password, companyName, companyWebsite, companyLocation } = decPayload || {};

    const result = await db
      .update(recruiters)
      .set({ recruiterName, email, phoneNumber, password, companyName, companyWebsite, companyLocation })
      .where(eq(recruiters.recruiterId, recruiterId))
      .returning();

    res.status(200).json({
      success: true,
      message: "Recruiter updated successfully",
      user: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.getrecruiterjobs = async (req, res) => {
  try {
    const { recruiterId } = req.query;

    const result = await db
      .select()
      .from(createJobs)
      .where(eq(createJobs.recruiterId, Number(recruiterId)));

    res.json({
      success: true,
      data: result
    });

  } catch (e) {
    console.log(e);
  }
};

exports.getrecruiterprofile = async (req, res) => {
  try {
    const { recruiterId } = req.query;

    const result = await db
      .select()
      .from(recruiters)
      .where(eq(recruiters.recruiterId, Number(recruiterId)));

    res.json({
      success: true,
      data: result
    });

  } catch (e) {
    console.log(e);
  }
};

exports.getrecruiterapplications = async (req, res) => {
  try {
    const { reviewedByRecruiterId } = req.query;

    const result = await db
      .select()
      .from(appliedJobs)
      .where(eq(appliedJobs.reviewedByRecruiterId, Number(reviewedByRecruiterId)));

    res.json({
      success: true,
      data: result
    });

  } catch (e) {
    console.log(e);
  }
};

// exports.getAppliedCandidatesByRecruiter = async (req, res) => {
//   try {
//     const { recruiterId } = req.query;

//     const jobs = await db
//       .select()
//       .from(createJobs)
//       .where(eq(createJobs.recruiterId, Number(recruiterId)));

//     const appliedCandidates = [];

//     for (const job of jobs) {
//       const applications = await db
//         .select()
//         .from(appliedJobs)
//         .where(eq(appliedJobs.jobId, job.jobId));

//       for (const application of applications) {
//         const user = await db
//           .select()
//           .from(users)
//           .where(eq(users.userId, application.userId));

//         appliedCandidates.push({
//           user: user[0]
//         });
//       }
//     }

//     res.status(200).json({
//       success: true,
//       message: "Applied candidates fetched successfully",
//       data: appliedCandidates
//     });

//   } catch (e) {
//     console.log(e);
//     res.status(500).json({
//       success: false,
//       message: e.message
//     });
//   }
// };






exports.getAppliedCandidatesByRecruiter = async (req, res) => {
  try {
    const { recruiterId } = req.query;

    if (!recruiterId) {
      return res.status(400).json({
        success: false,
        message: "recruiterId is required",
      });
    }

    const appliedCandidates = await db
      .select({
        // application details from applied_jobs table
        applicationId: appliedJobs.applicationId,
        applicationJobTitle: appliedJobs.jobTitle,
        applicationJobType: appliedJobs.jobType,
        applicationCompanyName: appliedJobs.companyName,
        appliedDate: appliedJobs.appliedDate,
        applicationStatus: appliedJobs.applicationStatus,
        resume: appliedJobs.resume,
        appliedPhoneNumber: appliedJobs.phoneNumber,

        // job details from create_jobs table
        jobId: createJobs.jobId,
        jobTitle: createJobs.jobTitle,
        jobType: createJobs.jobType,
        companyName: createJobs.companyName,
        position: createJobs.position,
        salary: createJobs.salary,
        address: createJobs.address,

        // user details from users table
        userId: users.userId,
        name: users.name,
        fatherName: users.fatherName,
        email: users.email,
        phoneNumber: users.phoneNumber,
        dateOfBirth: users.dateOfBirth,
        userAddress: users.address,
        userResume: users.resume,
        role: users.role,
      })
      .from(appliedJobs)
      .innerJoin(users, eq(appliedJobs.userId, users.userId))
      .innerJoin(createJobs, eq(appliedJobs.jobId, createJobs.jobId))
      .where(eq(createJobs.recruiterId, Number(recruiterId)));

    res.status(200).json({
      success: true,
      message: "Applied candidates fetched successfully",
      data: appliedCandidates,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};


exports.updatejobstatus = async (req, res) => {
  try {
    const payload = req.body;
  //  const decPayload = await decryptJSON(payload.data);
      const decPayload = payload.data ? await decryptJSON(payload.data) : payload

    const { applicationId, applicationStatus } = decPayload || {};

    const result = await db
      .update(appliedJobs)
      .set({ applicationStatus })
      .where(eq(appliedJobs.applicationId, applicationId))
      .returning();

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      user: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};