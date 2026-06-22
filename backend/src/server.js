require('dotenv').config();
const express = require("express");
const cors = require("cors")
const { SignJWT, jwtVerify, importPKCS8, importSPKI } = require("jose");

const { getPrivateKey, getPublicKey, generateToken, verifyToken } = require("./services/encryption");

const app = express();


app.use(cors({
  origin: ["http://localhost:5173"]
}))


app.use(express.json())



const recruiterRoutes = require("./routes/recruiterRoutes")
const publicRoutes = require("./routes/publicRoutes")
const adminRoutes=require("./routes/adminRoutes")
const userRoutes=require("./routes/userRoutes")

app.use("/api/recruiter", recruiterRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api", publicRoutes)
app.use('/api/user',userRoutes)


// ================= TEST TOKEN ROUTES =================

app.post("/generate-token", async (req, res) => {
  try {
    const token = await generateToken(req.body);

    res.status(200).json({
      success: true,
      token
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Token generation failed",
      error: error.message
    });
  }
});

app.post("/verify-token", async (req, res) => {
  try {
    const { token } = req.body;

    const payload = await verifyToken(token);

    res.status(200).json({
      success: true,
      payload
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token",
      error: error.message
    });
  }
});


const PORT = 3333
app.listen(PORT, () => {
    console.log(`lisiten port ${PORT}`)
})



