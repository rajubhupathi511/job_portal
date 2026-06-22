// const {pool} = require("../services/db");
// const { decryptJSON } = require("../services/encryption");

// exports.applyjob = async (req, res) => {

//     try{


//         const payload=req.body;
//           const decpayload= await decryptJSON(payload.data)
//     const { job_title, job_type,company_name,phone_number, resume,user_id,job_id,reviewed_by_recruiter_id } = decpayload
//     const result = await pool.query(`INSERT INTO applied_jobs (job_title, job_type,company_name,phone_number, resume,user_id,job_id,reviewed_by_recruiter_id) VALUES ($1, $2, $3, $4,$5,$6,$7,$8)`, 
//         [job_title, job_type,company_name,phone_number, resume,user_id,job_id,reviewed_by_recruiter_id]
//     )
//     console.log(result)
//     res.send("job applied successfully")
// }catch(e){
//     console.log('e',e)
// }

// }


// // exports.updateprofile = async (req, res) => {

// //     try{

// //        const{ user_id, name, father_name, email, phone_number, date_of_birth,address, password, resume,skills, education,specification,certifications,job_title,recent_company_name,exp_years,employment_type,is_working,start_date,end_date,location,location_type,description}=req.body;
// //       const result = await pool.query(`UPDATE users SET name=$1,father_name=$2,email=$3,phone_number=$4,date_of_birth=$5,address=$6,password=$7,resume=$8 WHERE user_id=$9 `,[name, father_name, email, phone_number, date_of_birth,address, password, resume,user_id]);
       
// //       const qualification_result=await pool.query(`update qualifications SET skills=$1,user_id=$2,education=$3,specification=$4,certifications=$5 WHERE qualification_id=$6`,[skills,user_id,education,specification,certifications,qualification_id]);

// //       const experience_result=await pool.query(`update experience SET job_title=$1,recent_company_name=$2,exp_years=$3,user_id=$4,employment_type=$5,is_working=$6,start_date=$7,end_date=$8,location=$9,location_type=$10,description=$11 WHERE qualification_id=$12`,[job_title, recent_company_name, exp_years, user_id, employment_type, is_working, start_date, end_date, location, location_type, description, qualification_id]);

// //         res.status(201).json({
// //       message: "profile upadted successfully",
// //       user: result.rows[0]
// //     });
// //     }
// //     catch(e){
// //         console.log('e',e);
// //     }

// // }


// exports.updateprofile = async (req, res) => {
//   try {



//       const payload=req.body;
//           const decpayload= await decryptJSON(payload.data)
//     const {
//       user_id,
//       name,
//       father_name,
//       email,
//       phone_number,
//       date_of_birth,
//       address,
//       password,
//       resume,

//       skills,
//       education,
//       specification,
//       certifications,

//       job_title,
//       recent_company_name,
//       exp_years,
//       employment_type,
//       is_working,
//       start_date,
//       end_date,
//       location,
//       location_type,
//       description
//     } = decpayload;

//     await pool.query("BEGIN");

//     // Update user
//     const userResult = await pool.query(
//       `UPDATE users
//        SET name=$1,
//            father_name=$2,
//            email=$3,
//            phone_number=$4,
//            date_of_birth=$5,
//            address=$6,
//            password=$7,
//            resume=$8
//        WHERE user_id=$9
//        RETURNING *`,
//       [
//         name,
//         father_name,
//         email,
//         phone_number,
//         date_of_birth,
//         address,
//         password,
//         resume,
//         user_id
//       ]
//     );

//     // Qualification exists?
//     const qualificationCheck = await pool.query(
//       "SELECT * FROM qualifications WHERE user_id=$1",
//       [user_id]
//     );

//     let qualificationResult;

//     if (qualificationCheck.rows.length > 0) {
//       qualificationResult = await pool.query(
//         `UPDATE qualifications
//          SET skills=$1,
//              education=$2,
//              specification=$3,
//              certifications=$4
//          WHERE user_id=$5
//          RETURNING *`,
//         [
//           skills,
//           education,
//           specification,
//           certifications,
//           user_id
//         ]
//       );
//     } else {
//       qualificationResult = await pool.query(
//         `INSERT INTO qualifications
//          (skills, user_id, education, specification, certifications)
//          VALUES ($1,$2,$3,$4,$5)
//          RETURNING *`,
//         [
//           skills,
//           user_id,
//           education,
//           specification,
//           certifications
//         ]
//       );
//     }

//     // Experience exists?
//     const experienceCheck = await pool.query(
//       "SELECT * FROM experience WHERE user_id=$1",
//       [user_id]
//     );

//     let experienceResult;

//     if (experienceCheck.rows.length > 0) {
//       experienceResult = await pool.query(
//         `UPDATE experience
//          SET job_title=$1,
//              recent_company_name=$2,
//              exp_years=$3,
//              employment_type=$4,
//              is_working=$5,
//              start_date=$6,
//              end_date=$7,
//              location=$8,
//              location_type=$9,
//              description=$10
//          WHERE user_id=$11
//          RETURNING *`,
//         [
//           job_title,
//           recent_company_name,
//           exp_years,
//           employment_type,
//           is_working,
//           start_date,
//           end_date,
//           location,
//           location_type,
//           description,
//           user_id
//         ]
//       );
//     } else {
//       experienceResult = await pool.query(
//         `INSERT INTO experience
//          (job_title, recent_company_name, exp_years, user_id, employment_type, is_working, start_date, end_date, location, location_type, description)
//          VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
//          RETURNING *`,
//         [
//           job_title,
//           recent_company_name,
//           exp_years,
//           user_id,
//           employment_type,
//           is_working,
//           start_date,
//           end_date,
//           location,
//           location_type,
//           description
//         ]
//       );
//     }

//     await pool.query("COMMIT");

//     res.status(200).json({
//       message: "Profile updated successfully",
//       user: userResult.rows[0],
//       qualification: qualificationResult.rows[0],
//       experience: experienceResult.rows[0]
//     });

//   } catch (e) {
//     await pool.query("ROLLBACK");

//     console.error(e);

//     res.status(500).json({
//       message: "Internal Server Error",
//       error: e.message
//     });
//   }
// };



// exports.getalljobs = async (req, res) => {

//     try{
//         const result = await pool.query("select  * from create_jobs");
//         console.log(result.rows)
//         res.json({ success: true, data : result.rows})
//     } catch(e) {
//         console.log('e',e)
//     }
// }


// exports.searchjobs = async (req, res) => {
//     try {
//         const { job_title, company_name, position } = req.query;

//         const result = await pool.query(
//             `SELECT * FROM create_jobs
//              WHERE job_title ILIKE COALESCE($1, job_title)
//              AND company_name ILIKE COALESCE($2, company_name)
//              AND position ILIKE COALESCE($3, position)`,
//             [
//                 job_title ? `%${job_title}%` : null,
//                 company_name ? `%${company_name}%` : null,
//                 position ? `%${position}%` : null
//             ]
//         );

//         res.json({
//             success: true,
//             data: result.rows
//         });

//     } catch (e) {
//         console.log(e);
//         res.status(500).json({
//             success: false
//         });
//     }
// };


// exports.searchjobsbyid = async (req, res) => {
//     try {
//         const { job_id } = req.query;
         
//         const result= await pool.query(`select * from create_jobs where job_id=$1`,[job_id]);

//          res.status(201).json({
    
//       user: result.rows[0]
//     });

//     }catch(e)
//     {
//         console.log('e',e)
//     }
// }

// exports.viewprofilebyid = async (req, res) => {
//     try {
//         const { user_id } = req.query;
         
//         const result= await pool.query(`select * from users where user_id=$1`,[user_id]);

//          res.status(201).json({
    
//       user: result.rows
//     });

//     }catch(e)
//     {
//         console.log('e',e)
//     }
// }


// exports.viewappliedjobsbyid = async (req, res) => {
//     try {
//         const { user_id } = req.query;
         
//         const result= await pool.query(`select * from applied_jobs where user_id=$1`,[user_id]);

//          res.status(201).json({
    
//       user: result.rows

//     });

//     }catch(e)
//     {
//         console.log('e',e)
//     }
// }



const { db } = require("../services/db");
const { decryptJSON } = require("../services/encryption");
const { users, qualifications, experience, createJobs, appliedJobs } = require("../db/schema");
const { eq, and, ilike } = require("drizzle-orm");

exports.applyjob = async (req, res) => {
  try {
    // const payload = req.body;
    // const decPayload = await decryptJSON(payload.data);


    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { jobTitle, jobType, companyName, phoneNumber, resume, userId, jobId, reviewedByRecruiterId } = decPayload || {};

    const result = await db
      .insert(appliedJobs)
      .values({ jobTitle, jobType, companyName, phoneNumber, resume, userId, jobId, reviewedByRecruiterId })
      .returning();

    res.status(201).json({
      success: true,
      message: "Job applied successfully",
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

// exports.updateprofile = async (req, res) => {
//   try {
//     const payload = req.body;
//     //const decPayload = await decryptJSON(payload.data);
//    const decPayload = payload.data ? await decryptJSON(payload.data) : payload;


//     const {
//       userId,
//       name,
//       fatherName,
//       email,
//       phoneNumber,
//       dateOfBirth,
//       address,
//       password,
//       resume,
//       skills,
//       education,
//       specification,
//       certifications,
//       jobTitle,
//       recentCompanyName,
//       expYears,
//       employmentType,
//       isWorking,
//       startDate,
//       endDate,
//       location,
//       locationType,
//       description
//     } = decPayload || {};

//     const userResult = await db
//       .update(users)
//       .set({ name, fatherName, email, phoneNumber, dateOfBirth, address, password, resume })
//       .where(eq(users.userId, userId))
//       .returning();

//     const qualificationCheck = await db
//       .select()
//       .from(qualifications)
//       .where(eq(qualifications.userId, userId));

//     let qualificationResult;

//     if (qualificationCheck.length > 0) {
//       qualificationResult = await db
//         .update(qualifications)
//         .set({ skills, education, specification, certifications })
//         .where(eq(qualifications.userId, userId))
//         .returning();
//     } else {
//       qualificationResult = await db
//         .insert(qualifications)
//         .values({ skills, userId, education, specification, certifications })
//         .returning();
//     }

//     const experienceCheck = await db
//       .select()
//       .from(experience)
//       .where(eq(experience.userId, userId));

//     let experienceResult;

//     if (experienceCheck.length > 0) {
//       experienceResult = await db
//         .update(experience)
//         .set({ jobTitle, recentCompanyName, expYears, employmentType, isWorking, startDate, endDate, location, locationType, description })
//         .where(eq(experience.userId, userId))
//         .returning();
//     } else {
//       experienceResult = await db
//         .insert(experience)
//         .values({ jobTitle, recentCompanyName, expYears, userId, employmentType, isWorking, startDate, endDate, location, locationType, description })
//         .returning();
//     }

//     res.status(200).json({
//       success: true,
//       message: "Profile updated successfully",
//       user: userResult[0],
//       qualification: qualificationResult[0],
//       experience: experienceResult[0]
//     });

//   } catch (e) {
//     console.log(e);

//     res.status(500).json({
//       success: false,
//       message: e.message
//     });
//   }
// };


exports.updateprofile = async (req, res) => {
  try {
    const payload = req.body;
    const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const {
      userId,
      name,
      fatherName,
      email,
      phoneNumber,
      dateOfBirth,
      address,
      password,
      resume,
      skills,
      education,
      specification,
      certifications,
      jobTitle,
      recentCompanyName,
      expYears,
      employmentType,
      isWorking,
      startDate,
      endDate,
      location,
      locationType,
      description,
    } = decPayload || {};

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required",
      });
    }

    const userIdNumber = Number(userId);

    const convertSkillsToArray = (value) => {
      if (Array.isArray(value)) {
        return value;
      }

      if (typeof value === "string") {
        return value
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item !== "");
      }

      return [];
    };

    const cleanDate = (value) => {
      if (value === "" || value === undefined || value === null) {
        return null;
      }

      return value;
    };

    const cleanNumber = (value) => {
      if (value === "" || value === undefined || value === null) {
        return null;
      }

      return Number(value);
    };

    const cleanString = (value) => {
      if (Array.isArray(value)) {
        return value.join(", ");
      }

      if (value === undefined || value === null) {
        return "";
      }

      return value;
    };

    const normalizedSkills = convertSkillsToArray(skills);

    const normalizedCertifications = cleanString(certifications);

    const normalizedIsWorking =
      typeof isWorking === "boolean" ? String(isWorking) : cleanString(isWorking);

    const userResult = await db
      .update(users)
      .set({
        name: cleanString(name),
        fatherName: cleanString(fatherName),
        email: cleanString(email),
        phoneNumber: cleanString(phoneNumber),
        dateOfBirth: cleanDate(dateOfBirth),
        address: cleanString(address),
        password: cleanString(password),
        resume: cleanString(resume),
      })
      .where(eq(users.userId, userIdNumber))
      .returning();

    if (userResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const qualificationCheck = await db
      .select()
      .from(qualifications)
      .where(eq(qualifications.userId, userIdNumber));

    let qualificationResult;

    if (qualificationCheck.length > 0) {
      qualificationResult = await db
        .update(qualifications)
        .set({
          skills: normalizedSkills,
          education: cleanString(education),
          specification: cleanString(specification),
          certifications: normalizedCertifications,
        })
        .where(eq(qualifications.userId, userIdNumber))
        .returning();
    } else {
      qualificationResult = await db
        .insert(qualifications)
        .values({
          skills: normalizedSkills,
          userId: userIdNumber,
          education: cleanString(education),
          specification: cleanString(specification),
          certifications: normalizedCertifications,
        })
        .returning();
    }

    const experienceCheck = await db
      .select()
      .from(experience)
      .where(eq(experience.userId, userIdNumber));

    let experienceResult;

    if (experienceCheck.length > 0) {
      experienceResult = await db
        .update(experience)
        .set({
          jobTitle: cleanString(jobTitle),
          recentCompanyName: cleanString(recentCompanyName),
          expYears: cleanNumber(expYears),
          employmentType: cleanString(employmentType),
          isWorking: normalizedIsWorking,
          startDate: cleanDate(startDate),
          endDate: cleanDate(endDate),
          location: cleanString(location),
          locationType: cleanString(locationType),
          description: cleanString(description),
        })
        .where(eq(experience.userId, userIdNumber))
        .returning();
    } else {
      experienceResult = await db
        .insert(experience)
        .values({
          jobTitle: cleanString(jobTitle),
          recentCompanyName: cleanString(recentCompanyName),
          expYears: cleanNumber(expYears),
          userId: userIdNumber,
          employmentType: cleanString(employmentType),
          isWorking: normalizedIsWorking,
          startDate: cleanDate(startDate),
          endDate: cleanDate(endDate),
          location: cleanString(location),
          locationType: cleanString(locationType),
          description: cleanString(description),
        })
        .returning();
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: userResult[0],
      qualification: qualificationResult[0],
      experience: experienceResult[0],
    });
  } catch (e) {
    console.log(e);

    res.status(500).json({
      success: false,
      message: e.message,
    });
  }
};

exports.getalljobs = async (req, res) => {
  try {
    const result = await db.select().from(createJobs);

    res.json({
      success: true,
      data: result
    });

  } catch (e) {
    console.log(e);
  }
};

exports.searchjobs = async (req, res) => {
  try {
    const { jobTitle, companyName, position } = req.query;

    let conditions = [];

    if (jobTitle) conditions.push(ilike(createJobs.jobTitle, `%${jobTitle}%`));
    if (companyName) conditions.push(ilike(createJobs.companyName, `%${companyName}%`));
    if (position) conditions.push(ilike(createJobs.position, `%${position}%`));

    const result = conditions.length
      ? await db.select().from(createJobs).where(and(...conditions))
      : await db.select().from(createJobs);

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

exports.searchjobsbyid = async (req, res) => {
  try {
    const { jobId } = req.query;

    const result = await db
      .select()
      .from(createJobs)
      .where(eq(createJobs.jobId, Number(jobId)));

    res.status(200).json({
      user: result[0]
    });

  } catch (e) {
    console.log(e);
  }
};

exports.viewprofilebyid = async (req, res) => {
  try {
    const { userId } = req.query;

    const result = await db
      .select()
      .from(users)
      .where(eq(users.userId, Number(userId)));

    res.status(200).json({
      user: result
    });

  } catch (e) {
    console.log(e);
  }
};

exports.viewappliedjobsbyid = async (req, res) => {
  try {
    const { userId } = req.query;

    const result = await db
      .select()
      .from(appliedJobs)
      .where(eq(appliedJobs.userId, Number(userId)));

    res.status(200).json({
      user: result
    });

  } catch (e) {
    console.log(e);
  }
};



