import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Avatar,
  Chip,
} from "@mui/material";

import SaveIcon from "@mui/icons-material/Save";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LockIcon from "@mui/icons-material/Lock";
import LanguageIcon from "@mui/icons-material/Language";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BadgeIcon from "@mui/icons-material/Badge";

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

function LabeledField({ icon, label, children }) {
  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.5 }}>
        <Box sx={{ color: "#64748b", display: "flex", alignItems: "center" }}>
          {icon}
        </Box>
        <Typography
          variant="caption"
          fontWeight={700}
          color="#64748b"
          sx={{ letterSpacing: 0.4, textTransform: "uppercase", fontSize: "0.7rem" }}
        >
          {label}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

function RecruiterProfile() {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    recruiterName: "",
    email: "",
    phoneNumber: "",
    password: "",
    companyName: "",
    companyWebsite: "",
    companyLocation: "",
  });

  const [showEditForm, setShowEditForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchRecruiterProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const recruiterId = localStorage.getItem("recruiterId");
      if (!recruiterId) {
        setError("Recruiter ID not found. Please login again.");
        return;
      }

      const res = await fetch(
        `http://localhost:3333/api/recruiter/recruiter_profile?recruiterId=${recruiterId}`
      );
      const result = await res.json();

      if (res.ok && result.success) {
        const recruiterData = result.data?.[0];
        if (recruiterData) {
          setProfile(recruiterData);
          setFormData({
            recruiterName: recruiterData.recruiterName || "",
            email: recruiterData.email || "",
            phoneNumber: recruiterData.phoneNumber || "",
            password: recruiterData.password || "",
            companyName: recruiterData.companyName || "",
            companyWebsite: recruiterData.companyWebsite || "",
            companyLocation: recruiterData.companyLocation || "",
          });
        } else {
          setError("Recruiter profile not found.");
        }
      } else {
        setError(result.message || "Failed to fetch recruiter profile");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching recruiter profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiterProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setMessage("");
    setError("");
  };

  const handleEditClick = () => {
    setShowEditForm(true);
    setMessage("");
    setError("");
  };

  const handleCancel = () => {
    setShowEditForm(false);
    setMessage("");
    setError("");
    if (profile) {
      setFormData({
        recruiterName: profile.recruiterName || "",
        email: profile.email || "",
        phoneNumber: profile.phoneNumber || "",
        password: profile.password || "",
        companyName: profile.companyName || "",
        companyWebsite: profile.companyWebsite || "",
        companyLocation: profile.companyLocation || "",
      });
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdateLoading(true);
      setMessage("");
      setError("");

      const recruiterId = localStorage.getItem("recruiterId");
      if (!recruiterId) {
        setError("Recruiter ID not found. Please login again.");
        return;
      }

      const res = await fetch("http://localhost:3333/api/recruiter/update_recruiter", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recruiterId: Number(recruiterId),
          ...formData,
        }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setMessage("Recruiter profile updated successfully!");
        setShowEditForm(false);
        fetchRecruiterProfile();
      } else {
        setError(result.message || "Failed to update recruiter profile");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while updating recruiter profile");
    } finally {
      setUpdateLoading(false);
    }
  };

  const initials = profile?.recruiterName
    ? profile.recruiterName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "R";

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
            View and update your recruiter profile information.
          </Typography>
        </Box>

        {!showEditForm && profile && (
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={handleEditClick}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              borderColor: "#6366f1",
              color: "#6366f1",
              "&:hover": { background: "#f0f0ff", borderColor: "#4f46e5" },
            }}
          >
            Edit Profile
          </Button>
        )}
      </Box>

      {message && (
        <Alert
          severity="success"
          icon={<CheckCircleIcon fontSize="inherit" />}
          sx={{ mb: 2, borderRadius: 2, fontWeight: 600, background: "#f0fdf4", color: "#166534" }}
        >
          {message}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontWeight: 600 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CircularProgress sx={{ color: "#6366f1" }} />
        </Box>
      ) : (
        <>
          {/* Hero Banner — always visible */}
          {profile && (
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
                <Box sx={{ position: "absolute", top: 12, right: 20 }}>
                  <Chip
                    label="Recruiter"
                    size="small"
                    sx={{
                      background: "rgba(255,255,255,0.15)",
                      color: "#a5f3fc",
                      fontWeight: 700,
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 900, color: "#ffffff" }}>
                  {profile.recruiterName || "Recruiter Name"}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.75)", mt: 0.3, fontWeight: 500 }}>
                  {profile.companyName || "Company"}
                  {profile.companyLocation ? ` · ${profile.companyLocation}` : ""}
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
                  {profile.email && (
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
                        {profile.email}
                      </Typography>
                    </Box>
                  )}
                  {profile.phoneNumber && (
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
                        {profile.phoneNumber}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Paper>
          )}

          {/* View Mode — info cards */}
          {!showEditForm && profile && (
            <>
              {/* Personal Info */}
              <Paper sx={sectionStyle("linear-gradient(90deg, #6366f1, #8b5cf6)")}>
                <SectionHeader
                  icon={<PersonIcon fontSize="small" />}
                  title="Personal Information"
                  subtitle="Your account details"
                  color="#6366f1"
                />
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
                  {[
                    { label: "Full Name", value: profile.recruiterName, icon: <BadgeIcon sx={{ fontSize: 14 }} /> },
                    { label: "Email Address", value: profile.email, icon: <EmailIcon sx={{ fontSize: 14 }} /> },
                    { label: "Phone Number", value: profile.phoneNumber, icon: <PhoneIcon sx={{ fontSize: 14 }} /> },
                  ].map(({ label, value, icon }) => (
                    <Box
                      key={label}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mb: 0.5 }}>
                        <Box sx={{ color: "#94a3b8" }}>{icon}</Box>
                        <Typography variant="caption" fontWeight={700} color="#64748b" sx={{ textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: 0.4 }}>
                          {label}
                        </Typography>
                      </Box>
                      <Typography fontWeight={800} color="#0f172a" sx={{ wordBreak: "break-word" }}>
                        {value || "—"}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>

              {/* Company Info */}
              <Paper sx={sectionStyle("linear-gradient(90deg, #0ea5e9, #06b6d4)")}>
                <SectionHeader
                  icon={<BusinessIcon fontSize="small" />}
                  title="Company Information"
                  subtitle="Details about your company"
                  color="#0ea5e9"
                />
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
                  {[
                    { label: "Company Name", value: profile.companyName, icon: <BusinessIcon sx={{ fontSize: 14 }} /> },
                    { label: "Company Website", value: profile.companyWebsite, icon: <LanguageIcon sx={{ fontSize: 14 }} /> },
                    { label: "Company Location", value: profile.companyLocation, icon: <LocationOnIcon sx={{ fontSize: 14 }} /> },
                  ].map(({ label, value, icon }) => (
                    <Box
                      key={label}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mb: 0.5 }}>
                        <Box sx={{ color: "#94a3b8" }}>{icon}</Box>
                        <Typography variant="caption" fontWeight={700} color="#64748b" sx={{ textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: 0.4 }}>
                          {label}
                        </Typography>
                      </Box>
                      <Typography fontWeight={800} color="#0f172a" sx={{ wordBreak: "break-word" }}>
                        {value || "—"}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </>
          )}

          {/* Edit Form */}
          {showEditForm && (
            <Box component="form" onSubmit={handleUpdate}>
              {/* Personal Details Edit */}
              <Paper sx={sectionStyle("linear-gradient(90deg, #6366f1, #8b5cf6)")}>
                <SectionHeader
                  icon={<PersonIcon fontSize="small" />}
                  title="Personal Information"
                  subtitle="Update your account details"
                  color="#6366f1"
                />
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
                  <LabeledField icon={<BadgeIcon sx={{ fontSize: 14 }} />} label="Full Name">
                    <TextField name="recruiterName" value={formData.recruiterName} onChange={handleChange} fullWidth placeholder="Enter your name" size="small" sx={inputSx} required />
                  </LabeledField>

                  <LabeledField icon={<EmailIcon sx={{ fontSize: 14 }} />} label="Email Address">
                    <TextField name="email" type="email" value={formData.email} onChange={handleChange} fullWidth placeholder="you@example.com" size="small" sx={inputSx} required />
                  </LabeledField>

                  <LabeledField icon={<PhoneIcon sx={{ fontSize: 14 }} />} label="Phone Number">
                    <TextField name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} fullWidth placeholder="+91 XXXXX XXXXX" size="small" sx={inputSx} required />
                  </LabeledField>

                  <LabeledField icon={<LockIcon sx={{ fontSize: 14 }} />} label="Password">
                    <TextField name="password" type="password" value={formData.password} onChange={handleChange} fullWidth placeholder="Update password" size="small" sx={inputSx} required />
                  </LabeledField>
                </Box>
              </Paper>

              {/* Company Details Edit */}
              <Paper sx={sectionStyle("linear-gradient(90deg, #0ea5e9, #06b6d4)")}>
                <SectionHeader
                  icon={<BusinessIcon fontSize="small" />}
                  title="Company Information"
                  subtitle="Update your company details"
                  color="#0ea5e9"
                />
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
                  <LabeledField icon={<BusinessIcon sx={{ fontSize: 14 }} />} label="Company Name">
                    <TextField name="companyName" value={formData.companyName} onChange={handleChange} fullWidth placeholder="e.g. Tech Solutions Pvt Ltd" size="small" sx={inputSx} required />
                  </LabeledField>

                  <LabeledField icon={<LanguageIcon sx={{ fontSize: 14 }} />} label="Company Website">
                    <TextField name="companyWebsite" value={formData.companyWebsite} onChange={handleChange} fullWidth placeholder="https://yourcompany.com" size="small" sx={inputSx} required />
                  </LabeledField>

                  <LabeledField icon={<LocationOnIcon sx={{ fontSize: 14 }} />} label="Company Location">
                    <TextField name="companyLocation" value={formData.companyLocation} onChange={handleChange} fullWidth placeholder="City, State" size="small" sx={inputSx} required />
                  </LabeledField>
                </Box>
              </Paper>

              {/* Action Buttons */}
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mb: 2 }}>
                <Button
                  type="button"
                  variant="outlined"
                  startIcon={<CloseIcon />}
                  onClick={handleCancel}
                  sx={{
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 2.5,
                    px: 3,
                    py: 1.2,
                    borderColor: "#cbd5e1",
                    color: "#475569",
                    "&:hover": { borderColor: "#94a3b8", background: "#f8fafc" },
                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  startIcon={updateLoading ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                  disabled={updateLoading}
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
                    "&:disabled": { background: "#c7d2fe", color: "#fff" },
                  }}
                >
                  {updateLoading ? "Saving..." : "Save Changes"}
                </Button>
              </Box>
            </Box>
          )}
        </>
      )}
    </Box>
  );
}

export default RecruiterProfile;
