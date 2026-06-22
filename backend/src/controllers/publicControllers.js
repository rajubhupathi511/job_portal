

const { db } = require("../services/db");
const { decryptJSON, encryptPayload, generateToken } = require("../services/encryption");
const { users, recruiters, contactUs } = require("../db/schema");
const { eq, and } = require("drizzle-orm");

exports.generateEncPayoad = async (req, res) => {
  try {
    const { data } = req.body;
    const encPayload = await encryptPayload(data);

    res.json({
      encPaylaod: encPayload
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: e.message
    });
  }
};



exports.createuser = async (req, res) => {
  try {
   


    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { name, fatherName, email, phoneNumber, dateOfBirth, address, password, resume } = decPayload || {};


//      const existingUser = await pool.query(
//       "SELECT * FROM users WHERE email = $1",
//       [email]
//     );

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    const result = await db
      .insert(users)
      .values({ name, fatherName, email, phoneNumber, dateOfBirth, address, password, resume })
      .returning();

    res.status(201).json({
      success: true,
      message: "User created successfully",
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

exports.createrecruiter = async (req, res) => {
  try {
    // const payload = req.body;
    // const decPayload = await decryptJSON(payload.data);


    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { recruiterName, email, phoneNumber, password, companyName, companyWebsite, companyLocation } = decPayload || {};

    const existingRecruiter = await db
      .select()
      .from(recruiters)
      .where(eq(recruiters.email, email));

    if (existingRecruiter.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    const result = await db
      .insert(recruiters)
      .values({ recruiterName, email, phoneNumber, password, companyName, companyWebsite, companyLocation })
      .returning();

    res.status(201).json({
      success: true,
      message: "Recruiter added successfully",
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

exports.createcontactus = async (req, res) => {
  try {
    const payload = req.body;
    const decPayload = payload.data ? await decryptJSON(payload.data) : payload;
    //const decPayload = await decryptJSON(payload.data);

    const { name, email, phoneNumber, description } = decPayload || {};

    const result = await db
      .insert(contactUs)
      .values({ name, email, phoneNumber, description })
      .returning();

    res.status(201).json({
      success: true,
      message: "Contact Us added successfully",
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

exports.recruiterlogin = async (req, res) => {
  try {
    // const payload = req.body;
    // const decPayload = await decryptJSON(payload.data);

    const payload = req.body;
   const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { email, password } = decPayload || {};

    const result = await db
      .select({
        recruiterId: recruiters.recruiterId,
        email: recruiters.email,
        status: recruiters.status
      })
      .from(recruiters)
      .where(
        and(
          eq(recruiters.email, email),
          eq(recruiters.password, password)
        )
      );

    if (result.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const recruiter = result[0];

    if (recruiter.status !== "APPROVED") {
      return res.status(403).json({
        success: false,
        message: "Recruiter account is not approved yet"
      });
    }

    const token = await generateToken({
      recruiterId: recruiter.recruiterId,
      email: recruiter.email,
      role: "Recruiter"
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      recruiter
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

exports.userlogin = async (req, res) => {
  try {
    const payload = req.body;
    const decPayload = payload.data ? await decryptJSON(payload.data) : payload;

    const { email, password } = decPayload || {};

    const result = await db
      .select({
        userId: users.userId,
        email: users.email,
        role: users.role
      })
      .from(users)
      .where(
        and(
          eq(users.email, email),
          eq(users.password, password)
        )
      );

    if (result.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const user = result[0];

    const token = await generateToken({
      userId: user.userId,
      email: user.email,
      role: user.role
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user
    });

  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};