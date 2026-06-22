import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  MenuItem,
  Avatar,
  Divider,
  Chip,
} from "@mui/material";

import SaveIcon from "@mui/icons-material/Save";
import RefreshIcon from "@mui/icons-material/Refresh";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import BadgeIcon from "@mui/icons-material/Badge";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import CakeIcon from "@mui/icons-material/Cake";
import HomeIcon from "@mui/icons-material/Home";
import LinkIcon from "@mui/icons-material/Link";
import LockIcon from "@mui/icons-material/Lock";
import BuildIcon from "@mui/icons-material/Build";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import VerifiedIcon from "@mui/icons-material/Verified";
import TuneIcon from "@mui/icons-material/Tune";
import BusinessIcon from "@mui/icons-material/Business";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DescriptionIcon from "@mui/icons-material/Description";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const sectionStyle = (gradient) => ({
  p: 3,
  borderRadius: 3,
  border: "1px solid #e2e8f0",
  boxShadow: "0 4px 20px rgba(15,23,42,0.06)",
  mb: 3,
  background: "#fff",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: gradient,
  },
});

const fieldIconBox = {
  display: "flex",
  alignItems: "center",
  gap: 0.8,
  mb: 0.5,
};

function LabeledField({ icon, label, children }) {
  return (
    <Box>
      <Box sx={fieldIconBox}>
        <Box sx={{ color: "#64748b", display: "flex", alignItems: "center" }}>
          {icon}
        </Box>
        <Typography variant="caption" fontWeight={700} color="#64748b" sx={{ letterSpacing: 0.4, textTransform: "uppercase", fontSize: "0.7rem" }}>
          {label}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

function SectionHeader({ icon, title, color, subtitle }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          flexShrink: 0,
          boxShadow: `0 4px 12px ${color}55`,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="h6" fontWeight={800} color="#0f172a" lineHeight={1.2}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="#94a3b8" fontWeight={500}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    background: "#f8fafc",
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#6366f1" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#6366f1",
      borderWidth: "2px",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#6366f1" },
};

function Profile() {
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    fatherName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    address: "",
    password: "",
    resume: "",
    skills: "",
    education: "",
    specification: "",
    certifications: "",
    jobTitle: "",
    recentCompanyName: "",
    expYears: "",
    employmentType: "",
    isWorking: "false",
    startDate: "",
    endDate: "",
    location: "",
    locationType: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccessMsg("");

      const userId = localStorage.getItem("userId");
      if (!userId) {
        setError("User ID not found. Please login again.");
        return;
      }

      const res = await fetch(
        `http://localhost:3333/api/user/view_by_id?userId=${userId}`,
        { cache: "no-store" }
      );
      const result = await res.json();
      const user = Array.isArray(result?.user) ? result.user[0] : result?.user;

      if (user) {
        setFormData((prev) => ({
          ...prev,
          userId: user.userId || userId,
          name: user.name || "",
          fatherName: user.fatherName || "",
          email: user.email || "",
          phoneNumber: user.phoneNumber || "",
          dateOfBirth: user.dateOfBirth || "",
          address: user.address || "",
          password: user.password || "",
          resume: user.resume || "",
        }));
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      setSuccessMsg("");

      const userId = localStorage.getItem("userId");
      if (!userId) {
        setError("User ID not found. Please login again.");
        return;
      }

      const payload = {
        ...formData,
        userId: Number(userId),
        expYears: formData.expYears ? Number(formData.expYears) : null,
        isWorking: formData.isWorking === "true",
        dateOfBirth: formData.dateOfBirth || null,
        startDate: formData.startDate || null,
        endDate: formData.endDate || null,
      };

      const res = await fetch("http://localhost:3333/api/user/profile_update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccessMsg(result.message || "Profile updated successfully");
        if (result.user) {
          localStorage.setItem("user", JSON.stringify(result.user));
          localStorage.setItem("userId", result.user.userId);
        }
      } else {
        setError(result.message || "Failed to update profile");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while updating profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = formData.name
    ? formData.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <Box sx={{ maxWidth: 900, mx: "auto" }}>
      {/* Page Header */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={900} color="#0f172a">
            My Profile
          </Typography>
          <Typography color="#64748b" fontWeight={500} mt={0.5}>
            Manage your personal information, qualifications & experience.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchProfile}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2,
            borderColor: "#cbd5e1",
            color: "#475569",
            "&:hover": { borderColor: "#6366f1", color: "#6366f1", background: "#f0f0ff" },
          }}
        >
          Refresh
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontWeight: 600 }}>
          {error}
        </Alert>
      )}
      {successMsg && (
        <Alert
          severity="success"
          icon={<CheckCircleIcon fontSize="inherit" />}
          sx={{ mb: 2, borderRadius: 2, fontWeight: 600, background: "#f0fdf4", color: "#166534" }}
        >
          {successMsg}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CircularProgress sx={{ color: "#6366f1" }} />
        </Box>
      ) : (
        <Box component="form" onSubmit={handleSubmit}>
          {/* Profile Hero Banner */}
          <Paper
            sx={{
              mb: 3,
              borderRadius: 3,
              overflow: "hidden",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(15,23,42,0.06)",
            }}
          >
            <Box
              sx={{
                background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #6366f1 100%)",
                px: 4,
                pt: 4,
                pb: 7,
                position: "relative",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 12,
                  right: 20,
                  display: "flex",
                  gap: 1,
                }}
              >
                <Chip
                  label="Active"
                  size="small"
                  sx={{
                    background: "rgba(255,255,255,0.15)",
                    color: "#a5f3fc",
                    fontWeight: 700,
                    border: "1px solid rgba(255,255,255,0.2)",
                    backdropFilter: "blur(4px)",
                  }}
                />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, color: "#ffffff" }}>
                {formData.name || "Your Name"}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.75)", mt: 0.3, fontWeight: 500 }}>
                {formData.jobTitle || "Job Seeker"} {formData.recentCompanyName ? `@ ${formData.recentCompanyName}` : ""}
              </Typography>
            </Box>
            <Box sx={{ px: 4, pb: 3, display: "flex", alignItems: "flex-end", gap: 3, mt: "-44px", flexWrap: "wrap" }}>
              <Avatar
                sx={{
                  width: 88,
                  height: 88,
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  fontSize: "2rem",
                  fontWeight: 900,
                  border: "4px solid #fff",
                  boxShadow: "0 4px 20px rgba(99,102,241,0.35)",
                  flexShrink: 0,
                }}
              >
                {initials}
              </Avatar>
              <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 0.5 }}>
                {formData.email && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      px: 1.8,
                      py: 0.7,
                      borderRadius: 99,
                      background: "#eef2ff",
                      border: "1px solid #c7d2fe",
                    }}
                  >
                    <EmailIcon sx={{ fontSize: 15, color: "#6366f1" }} />
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#3730a3" }}>
                      {formData.email}
                    </Typography>
                  </Box>
                )}
                {formData.phoneNumber && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      px: 1.8,
                      py: 0.7,
                      borderRadius: 99,
                      background: "#f0fdf4",
                      border: "1px solid #bbf7d0",
                    }}
                  >
                    <PhoneIcon sx={{ fontSize: 15, color: "#16a34a" }} />
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#166534" }}>
                      {formData.phoneNumber}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </Paper>

          {/* Personal Details */}
          <Paper sx={sectionStyle("linear-gradient(90deg, #6366f1, #8b5cf6)")}>
            <SectionHeader
              icon={<PersonIcon fontSize="small" />}
              title="Personal Details"
              subtitle="Basic information about you"
              color="#6366f1"
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 2.5,
              }}
            >
              <LabeledField icon={<BadgeIcon sx={{ fontSize: 14 }} />} label="Full Name">
                <TextField name="name" value={formData.name} onChange={handleChange} fullWidth placeholder="Enter your full name" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<BadgeIcon sx={{ fontSize: 14 }} />} label="Father's Name">
                <TextField name="fatherName" value={formData.fatherName} onChange={handleChange} fullWidth placeholder="Enter father's name" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<EmailIcon sx={{ fontSize: 14 }} />} label="Email Address">
                <TextField name="email" value={formData.email} onChange={handleChange} fullWidth placeholder="you@example.com" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<PhoneIcon sx={{ fontSize: 14 }} />} label="Phone Number">
                <TextField name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} fullWidth placeholder="+91 XXXXX XXXXX" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<CakeIcon sx={{ fontSize: 14 }} />} label="Date of Birth">
                <TextField name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} fullWidth size="small" InputLabelProps={{ shrink: true }} sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<LinkIcon sx={{ fontSize: 14 }} />} label="Resume / Portfolio URL">
                <TextField name="resume" value={formData.resume} onChange={handleChange} fullWidth placeholder="https://your-resume.com" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<LockIcon sx={{ fontSize: 14 }} />} label="Password">
                <TextField name="password" type="password" value={formData.password} onChange={handleChange} fullWidth placeholder="Update password" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<HomeIcon sx={{ fontSize: 14 }} />} label="Address">
                <TextField name="address" value={formData.address} onChange={handleChange} fullWidth placeholder="Your full address" size="small" multiline minRows={2} sx={inputSx} />
              </LabeledField>
            </Box>
          </Paper>

          {/* Qualification Details */}
          <Paper sx={sectionStyle("linear-gradient(90deg, #0ea5e9, #06b6d4)")}>
            <SectionHeader
              icon={<SchoolIcon fontSize="small" />}
              title="Qualification Details"
              subtitle="Your education and skills"
              color="#0ea5e9"
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 2.5,
              }}
            >
              <LabeledField icon={<BuildIcon sx={{ fontSize: 14 }} />} label="Skills">
                <TextField name="skills" value={formData.skills} onChange={handleChange} fullWidth placeholder="e.g. React, Node.js, Python" size="small" sx={{ ...inputSx, "& .MuiOutlinedInput-root": { ...inputSx["& .MuiOutlinedInput-root"], "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9", borderWidth: "2px" } }, "& .MuiInputLabel-root.Mui-focused": { color: "#0ea5e9" } }} />
              </LabeledField>

              <LabeledField icon={<MenuBookIcon sx={{ fontSize: 14 }} />} label="Education">
                <TextField name="education" value={formData.education} onChange={handleChange} fullWidth placeholder="e.g. B.Tech Computer Science" size="small" sx={{ ...inputSx, "& .MuiOutlinedInput-root": { ...inputSx["& .MuiOutlinedInput-root"], "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9", borderWidth: "2px" } }, "& .MuiInputLabel-root.Mui-focused": { color: "#0ea5e9" } }} />
              </LabeledField>

              <LabeledField icon={<TuneIcon sx={{ fontSize: 14 }} />} label="Specialization">
                <TextField name="specification" value={formData.specification} onChange={handleChange} fullWidth placeholder="e.g. Full Stack Development" size="small" sx={{ ...inputSx, "& .MuiOutlinedInput-root": { ...inputSx["& .MuiOutlinedInput-root"], "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9", borderWidth: "2px" } }, "& .MuiInputLabel-root.Mui-focused": { color: "#0ea5e9" } }} />
              </LabeledField>

              <LabeledField icon={<VerifiedIcon sx={{ fontSize: 14 }} />} label="Certifications">
                <TextField name="certifications" value={formData.certifications} onChange={handleChange} fullWidth placeholder="e.g. AWS Certified, Google Cloud" size="small" sx={{ ...inputSx, "& .MuiOutlinedInput-root": { ...inputSx["& .MuiOutlinedInput-root"], "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0ea5e9", borderWidth: "2px" } }, "& .MuiInputLabel-root.Mui-focused": { color: "#0ea5e9" } }} />
              </LabeledField>
            </Box>
          </Paper>

          {/* Experience Details */}
          <Paper sx={sectionStyle("linear-gradient(90deg, #f59e0b, #f97316)")}>
            <SectionHeader
              icon={<WorkIcon fontSize="small" />}
              title="Experience Details"
              subtitle="Your professional background"
              color="#f59e0b"
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 2.5,
              }}
            >
              <LabeledField icon={<WorkIcon sx={{ fontSize: 14 }} />} label="Job Title">
                <TextField name="jobTitle" value={formData.jobTitle} onChange={handleChange} fullWidth placeholder="e.g. Software Engineer" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<BusinessIcon sx={{ fontSize: 14 }} />} label="Recent Company Name">
                <TextField name="recentCompanyName" value={formData.recentCompanyName} onChange={handleChange} fullWidth placeholder="e.g. Google, TCS, Infosys" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<AccessTimeIcon sx={{ fontSize: 14 }} />} label="Experience (Years)">
                <TextField name="expYears" type="number" value={formData.expYears} onChange={handleChange} fullWidth placeholder="e.g. 3" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<BadgeIcon sx={{ fontSize: 14 }} />} label="Employment Type">
                <TextField name="employmentType" value={formData.employmentType} onChange={handleChange} fullWidth placeholder="e.g. Full-time, Part-time" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<CheckCircleIcon sx={{ fontSize: 14 }} />} label="Currently Working?">
                <TextField
                  select
                  name="isWorking"
                  value={formData.isWorking}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                  sx={inputSx}
                >
                  <MenuItem value="true">Yes, currently employed</MenuItem>
                  <MenuItem value="false">No, not working currently</MenuItem>
                </TextField>
              </LabeledField>

              <LabeledField icon={<LocationOnIcon sx={{ fontSize: 14 }} />} label="Location Type">
                <TextField name="locationType" value={formData.locationType} onChange={handleChange} fullWidth placeholder="e.g. Remote, On-site, Hybrid" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<CalendarTodayIcon sx={{ fontSize: 14 }} />} label="Start Date">
                <TextField name="startDate" type="date" value={formData.startDate} onChange={handleChange} fullWidth size="small" InputLabelProps={{ shrink: true }} sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<CalendarTodayIcon sx={{ fontSize: 14 }} />} label="End Date">
                <TextField name="endDate" type="date" value={formData.endDate} onChange={handleChange} fullWidth size="small" InputLabelProps={{ shrink: true }} sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<LocationOnIcon sx={{ fontSize: 14 }} />} label="Location">
                <TextField name="location" value={formData.location} onChange={handleChange} fullWidth placeholder="City, State" size="small" sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<DescriptionIcon sx={{ fontSize: 14 }} />} label="Description">
                <TextField name="description" value={formData.description} onChange={handleChange} fullWidth placeholder="Brief description of your role..." size="small" multiline minRows={3} sx={inputSx} />
              </LabeledField>
            </Box>
          </Paper>

          {/* Save Button */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 1,
              mb: 2,
            }}
          >
            <Button
              type="submit"
              variant="contained"
              startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
              disabled={saving}
              sx={{
                textTransform: "none",
                fontWeight: 800,
                borderRadius: 2.5,
                px: 4,
                py: 1.3,
                fontSize: "0.95rem",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
                "&:hover": {
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  boxShadow: "0 6px 20px rgba(99,102,241,0.45)",
                },
                "&:disabled": {
                  background: "#c7d2fe",
                  color: "#fff",
                },
              }}
            >
              {saving ? "Saving..." : "Update Profile"}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default Profile;
