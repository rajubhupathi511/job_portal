
const { db } = require("../services/db");
const { users, recruiters, createJobs, appliedJobs, contactUs } = require("../db/schema");
const { decryptJSON } = require("../services/encryption");
const { eq } = require("drizzle-orm");

exports.getusers = async (req, res) => {
  try {

     //const result =await pool.query("select * from users")
    const result = await db.select().from(users).where(eq(users.role, "USER"));

    res.json({
      success: true,
      data: result
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.getrecruiters = async (req, res) => {
  try {

    const result = await db.select().from(recruiters);

    res.json({
      success: true,
      data: result
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.updaterecuriter = async (req, res) => {
  try {
    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;
   // const decPayload = await decryptJSON(payload.data);

    const { recruiterId, status } = decPayload || {};

//         const result=await pool.query('update recruiters SET status=$1 where recruiter_id=$2 ',[status,recruiter_id])

    if (!recruiterId || !status) {
      return res.status(400).json({
        success: false,
        message: "Recruiter ID and status are required"
      });
    }

    const result = await db
      .update(recruiters)
      .set({ status })
      .where(eq(recruiters.recruiterId, Number(recruiterId)))
      .returning();

    res.status(200).json({
      success: true,
      message: "Status updated successfully",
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

exports.getJobs = async (req, res) => {
  try {
    const result = await db.select().from(createJobs);

    res.json({
      success: true,
      data: result
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.getpendingapproval = async (req, res) => {
  try {

//         const result = await pool.query("select  * from recruiters where status=$1",["PENDING_APPROVAL"])

    const result = await db
      .select()
      .from(recruiters)
      .where(eq(recruiters.status, "PENDING_APPROVAL"));

    res.json({
      success: true,
      data: result
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.getappliedjobs = async (req, res) => {
  try {
    const result = await db.select().from(appliedJobs);

    res.json({
      success: true,
      data: result
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

exports.getcontactus = async (req, res) => {
  try {
    const result = await db.select().from(contactUs);

    res.json({
      success: true,
      data: result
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

//        const result= await pool.query('delete from create_jobs where job_id=$1',[job_id]);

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


exports.updatejob = async (req, res) => {
  try {
    // const payload = req.body;
    // const decPayload = await decryptJSON(payload.data);


    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { jobId, jobTitle, companyName, position, description, qualification, experience, salary, jobType, address, recruiterId } = decPayload || {};

//         const result = await pool.query(`UPDATE create_jobs SET job_title=$1,company_name=$2,position=$3,description=$4,qualification=$5,experience=$6,salary=$7,job_type=$8,address=$9,recruiter_id=$10 WHERE job_id=$11 `,
//     [
//         job_title,
//         company_name,
//         position,
//         description,
//         qualification,
//         experience,
//         salary,
//         job_type,
//         address,
//         recruiter_id,
//         job_id
//     ]
// );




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



exports.deleteuser = async (req, res) => {
  try {
    const { userId } = req.query;

    const result = await db
      .delete(users)
      .where(eq(users.userId, Number(userId)))
      .returning();

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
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

// DELETE /api/admin/delete_recruiter_by_id?recruiterId=<id>
exports.deleterecruiter = async (req, res) => {
  try {
    const { recruiterId } = req.query;

    const result = await db
      .delete(recruiters)
      .where(eq(recruiters.recruiterId, Number(recruiterId)))
      .returning();

    res.status(200).json({
      success: true,
      message: "Recruiter deleted successfully",
      recruiter: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};

// DELETE /api/admin/delete_contact_by_id?contactId=<id>
exports.deletecontact = async (req, res) => {
  try {
    const { contactId } = req.query;

    const result = await db
      .delete(contactUs)
      .where(eq(contactUs.contactId, Number(contactId)))
      .returning();

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully",
      contact: result[0]
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};
