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
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { JobPortalLogo } from "../../components/Public/JobPortalLogo";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    bgcolor: "#f8fafc",
    "&:hover fieldset": { borderColor: "#ff7555" },
    "&.Mui-focused fieldset": { borderColor: "#ff7555" },
    "&.Mui-focused": { bgcolor: "white" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#ff7555" },
};

const RecruiterRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    recruiterName: "",
    email: "",
    phoneNumber: "",
    password: "",
    companyName: "",
    companyWebsite: "",
    companyLocation: "",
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

      const response = await fetch("http://localhost:3333/api/create_recruiter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setAlertMsg({ type: "success", text: result.message || "Registration submitted! Awaiting admin approval." });
        setFormData({ recruiterName: "", email: "", phoneNumber: "", password: "", companyName: "", companyWebsite: "", companyLocation: "" });
        setTimeout(() => navigate("/main/login"), 1800);
      } else {
        setAlertMsg({ type: "error", text: result.message || "Registration failed" });
      }
    } catch (error) {
      console.error("Recruiter registration error:", error);
      setAlertMsg({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        background: "linear-gradient(160deg, #fff8f6 0%, #f8fafc 50%, #f0f4ff 100%)",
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
            background: "linear-gradient(135deg, #7f1d1d 0%, #ff7555 100%)",
            px: { xs: 3, md: 5 },
            py: { xs: 3.5, md: 4.5 },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box sx={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.05)", pointerEvents: "none" }} />
          <Box sx={{ position: "absolute", bottom: -30, left: -30, width: 120, height: 120, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
          <JobPortalLogo size={38} dark gradientId="jp-grad-recruiter-reg" />
          <Typography variant="h5" sx={{ color: "white", fontWeight: 900, mt: 3, lineHeight: 1.2 }}>
            Recruiter Registration
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14, mt: 0.5 }}>
            Post jobs and find the right talent after admin approval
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
            {/* Recruiter Info Section */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
              <Box sx={{ width: 4, height: 22, bgcolor: "#ff7555", borderRadius: 999 }} />
              <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>
                Your Information
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="recruiterName"
                  value={formData.recruiterName}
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
            </Grid>

            {/* Company Info Section */}
            <Divider sx={{ my: 4 }} />

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
              <Box sx={{ width: 4, height: 22, bgcolor: "#ff7555", borderRadius: 999 }} />
              <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>
                Company Information
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Company Name"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BusinessOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Company Website"
                  name="companyWebsite"
                  value={formData.companyWebsite}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LanguageOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Company Location"
                  name="companyLocation"
                  value={formData.companyLocation}
                  onChange={handleChange}
                  placeholder="e.g. Hyderabad, India"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Grid>
            </Grid>

            {/* Info note */}
            <Box sx={{
              mt: 3, p: 2, borderRadius: 2,
              bgcolor: "#fff8f6", border: "1px solid #ffe0d6",
              display: "flex", alignItems: "flex-start", gap: 1.5,
            }}>
              <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#ff7555", mt: 0.8, flexShrink: 0 }} />
              <Typography sx={{ color: "#9a4b38", fontSize: 13, lineHeight: 1.6 }}>
                Your account will be reviewed by an admin before activation. You'll be able to log in once approved.
              </Typography>
            </Box>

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
                background: loading ? undefined : "linear-gradient(90deg, #c0392b 0%, #ff7555 100%)",
                boxShadow: "0 8px 24px rgba(255, 117, 85, 0.30)",
                "&:hover": {
                  background: "linear-gradient(90deg, #a93226 0%, #e8633e 100%)",
                  boxShadow: "0 12px 30px rgba(255, 117, 85, 0.40)",
                  transform: "translateY(-1px)",
                },
                transition: "all 200ms ease",
              }}
            >
              {loading ? "Submitting..." : "Register as Recruiter"}
            </Button>

            <Typography sx={{ textAlign: "center", color: "#64748b", fontWeight: 500, mt: 3, fontSize: 14 }}>
              Already have an account?{" "}
              <Box
                component="span"
                onClick={() => navigate("/main/login")}
                sx={{ color: "#ff7555", fontWeight: 700, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}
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

export default RecruiterRegister;
