import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  InputAdornment,
  IconButton,
  Alert,
  Divider,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { JobPortalLogo } from "../../components/Public/JobPortalLogo";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    bgcolor: "#f8fafc",
    "&:hover fieldset": { borderColor: "#0a66c2" },
    "&.Mui-focused fieldset": { borderColor: "#0a66c2" },
    "&.Mui-focused": { bgcolor: "white" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#0a66c2" },
};

const UserRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    fatherName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    address: "",
    password: "",
    resume: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [alertMsg, setAlertMsg] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setAlertMsg({ type: "", text: "" });

      const response = await fetch("http://localhost:3333/api/create_user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setAlertMsg({ type: "success", text: result.message || "Registered successfully! Redirecting..." });
        setFormData({ name: "", fatherName: "", email: "", phoneNumber: "", dateOfBirth: "", address: "", password: "", resume: "" });
        setTimeout(() => navigate("/main/login"), 1500);
      } else {
        setAlertMsg({ type: "error", text: result.message || "Registration failed" });
      }
    } catch (error) {
      console.error("User registration error:", error);
      setAlertMsg({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        background: "linear-gradient(160deg, #f0f4ff 0%, #f8fafc 50%, #fff5f3 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 1.5, sm: 3 },
        py: { xs: 4, md: 6 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 860,
          borderRadius: { xs: 3, md: 4 },
          border: "1px solid #e2e8f0",
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)",
          overflow: "hidden",
        }}
      >
        {/* Header accent */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #07133f 0%, #0a66c2 100%)",
            px: { xs: 3, md: 5 },
            py: { xs: 3.5, md: 4.5 },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box sx={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.05)", pointerEvents: "none" }} />
          <Box sx={{ position: "absolute", bottom: -30, left: -30, width: 120, height: 120, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
          <JobPortalLogo size={38} dark gradientId="jp-grad-user-reg" />
          <Typography variant="h5" sx={{ color: "white", fontWeight: 900, mt: 3, lineHeight: 1.2 }}>
            Create Your Account
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.65)", fontSize: 14, mt: 0.5 }}>
            Join thousands of job seekers — it's completely free
          </Typography>
        </Box>

        {/* Form body */}
        <Box sx={{ p: { xs: 3, md: 5 } }}>
          {alertMsg.text && (
            <Alert
              severity={alertMsg.type}
              sx={{ mb: 3, borderRadius: 2 }}
              onClose={() => setAlertMsg({ type: "", text: "" })}
            >
              {alertMsg.text}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            {/* Personal Information */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
              <Box sx={{ width: 4, height: 22, bgcolor: "#0a66c2", borderRadius: 999 }} />
              <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>
                Personal Information
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Father Name"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  inputProps={{ maxLength: 15 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography sx={{ fontSize: 12, color: "#64748b", fontWeight: 600, mb: 0.75, ml: 0.5 }}>
                    Date of Birth
                  </Typography>
                  <TextField
                    fullWidth
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    sx={{
                      ...fieldSx,
                      "& .MuiOutlinedInput-input": { py: 1.45 },
                    }}
                  />
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                          {showPassword
                            ? <VisibilityOff sx={{ color: "#94a3b8", fontSize: 20 }} />
                            : <Visibility sx={{ color: "#94a3b8", fontSize: 20 }} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  inputProps={{ maxLength: 100 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1.5 }}>
                        <HomeOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Resume Link or File Name"
                  name="resume"
                  value={formData.resume}
                  onChange={handleChange}
                  placeholder="https://your-resume-link.com or resume.pdf"
                  inputProps={{ maxLength: 225 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachFileOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.6,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                background: loading ? undefined : "linear-gradient(90deg, #07133f 0%, #0a66c2 100%)",
                boxShadow: "0 8px 24px rgba(10, 102, 194, 0.30)",
                "&:hover": {
                  background: "linear-gradient(90deg, #0a1a55 0%, #0855a8 100%)",
                  boxShadow: "0 12px 30px rgba(10, 102, 194, 0.40)",
                  transform: "translateY(-1px)",
                },
                transition: "all 200ms ease",
              }}
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>

            <Typography sx={{ textAlign: "center", color: "#64748b", fontWeight: 500, mt: 3, fontSize: 14 }}>
              Already have an account?{" "}
              <Box
                component="span"
                onClick={() => navigate("/main/login")}
                sx={{ color: "#0a66c2", fontWeight: 700, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
              >
                Sign in here
              </Box>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default UserRegister;
