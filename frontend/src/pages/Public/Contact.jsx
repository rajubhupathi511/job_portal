import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SendIcon from "@mui/icons-material/Send";
import SubjectIcon from "@mui/icons-material/Subject";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    bgcolor: "#f8fafc",
    "&:hover fieldset": { borderColor: "#0a66c2" },
    "&.Mui-focused fieldset": { borderColor: "#0a66c2" },
    "&.Mui-focused": { bgcolor: "#ffffff" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#0a66c2" },
};

const contactInfo = [
  {
    icon: <EmailOutlinedIcon />,
    label: "Email Us",
    value: "support@jobportal.com",
    sub: "We reply within 24 hours",
    color: "#2563eb",
    bg: "#eff6ff",
  },
  {
    icon: <PhoneOutlinedIcon />,
    label: "Call Us",
    value: "+91 98765 43210",
    sub: "Mon–Fri, 9 AM – 6 PM",
    color: "#0f766e",
    bg: "#f0fdfa",
  },
  {
    icon: <LocationOnIcon />,
    label: "Office",
    value: "Hyderabad, Telangana",
    sub: "India — 500081",
    color: "#ea580c",
    bg: "#fff7ed",
  },
  {
    icon: <AccessTimeIcon />,
    label: "Working Hours",
    value: "Mon – Friday",
    sub: "9:00 AM – 6:00 PM IST",
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setSuccessMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setSuccessMsg("");
      setErrorMsg("");

      const res = await fetch("http://localhost:3333/api/create_conatct_us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        setSuccessMsg(result.message || "Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", phoneNumber: "", description: "" });
      } else {
        setErrorMsg(result.message || "Failed to submit. Please try again.");
      }
    } catch (err) {
      console.log(err);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#f8fafc" }}>

      {/* ── HERO HEADER ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #0a66c2 100%)",
          position: "relative",
          overflow: "hidden",
          py: { xs: 7, md: 9 },
          textAlign: "center",
        }}
      >
        <Box sx={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", bgcolor: "rgba(10,102,194,0.15)", filter: "blur(60px)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -40, left: -40, width: 240, height: 240, borderRadius: "50%", bgcolor: "rgba(255,117,85,0.1)", filter: "blur(50px)", pointerEvents: "none" }} />

        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, position: "relative" }}>
          <Typography
            variant="h3"
            sx={{ color: "#ffffff", fontWeight: 950, fontSize: { xs: 32, md: 46 }, mb: 1.5 }}
          >
            Get in{" "}
            <Box component="span" sx={{ color: "#60a5fa" }}>Touch</Box>
          </Typography>
          <Typography
            sx={{ color: "#94a3b8", fontWeight: 600, fontSize: { xs: 15, md: 17 }, maxWidth: 520, mx: "auto" }}
          >
            Have a question, a hiring requirement, or just want to say hello? We'd love to hear from you.
          </Typography>
        </Container>
      </Box>

      {/* ── MAIN CONTENT ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 7 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "380px 1fr" },
            gap: 4,
            alignItems: "start",
          }}
        >
          {/* ── LEFT: Contact info ── */}
          <Box>
            <Typography variant="h5" fontWeight={950} color="#0f172a" mb={0.5}>
              Contact Information
            </Typography>
            <Typography color="#64748b" fontWeight={600} mb={3}>
              Reach us through any channel below.
            </Typography>

            <Box sx={{ display: "grid", gap: 2 }}>
              {contactInfo.map(({ icon, label, value, sub, color, bg }) => (
                <Paper
                  key={label}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    transition: "all 160ms ease",
                    "&:hover": { boxShadow: "0 8px 24px rgba(15,23,42,0.08)", borderColor: "#bfdbfe" },
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: 2.5,
                      bgcolor: bg,
                      color,
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      "& svg": { fontSize: 22 },
                    }}
                  >
                    {icon}
                  </Box>
                  <Box>
                    <Typography fontSize={12} color="#94a3b8" fontWeight={800} textTransform="uppercase" letterSpacing={0.8}>
                      {label}
                    </Typography>
                    <Typography fontWeight={900} color="#0f172a" fontSize={15}>{value}</Typography>
                    <Typography color="#64748b" fontWeight={600} fontSize={13}>{sub}</Typography>
                  </Box>
                </Paper>
              ))}
            </Box>

          </Box>

          {/* ── RIGHT: Form ── */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              boxShadow: "0 20px 60px rgba(15,23,42,0.08)",
            }}
          >
            <Typography variant="h5" fontWeight={950} color="#0f172a" mb={0.5}>
              Send Us a Message
            </Typography>
            <Typography color="#64748b" fontWeight={600} mb={3.5}>
              Fill in the details below and we'll get back to you shortly.
            </Typography>

            {successMsg && (
              <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setSuccessMsg("")}>
                {successMsg}
              </Alert>
            )}

            {errorMsg && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setErrorMsg("")}>
                {errorMsg}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2.5 }}>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2.5 }}>
                <TextField
                  label="Full Name"
                  name="name"
                  fullWidth
                  required
                  value={formData.name}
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

                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  fullWidth
                  required
                  value={formData.email}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlinedIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldSx}
                />
              </Box>

              <TextField
                label="Phone Number"
                name="phoneNumber"
                fullWidth
                required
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

              <TextField
                label="Your Message"
                name="description"
                fullWidth
                required
                multiline
                minRows={5}
                value={formData.description}
                onChange={handleChange}
                inputProps={{ maxLength: 250 }}
                helperText={`${formData.description.length} / 250 characters`}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1.5 }}>
                      <SubjectIcon sx={{ color: "#94a3b8", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
                sx={fieldSx}
              />

              <Divider />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                endIcon={!loading && <SendIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 900,
                  fontSize: 15,
                  textTransform: "none",
                  background: loading
                    ? undefined
                    : "linear-gradient(90deg, #07133f 0%, #0a66c2 100%)",
                  boxShadow: "0 8px 24px rgba(10,102,194,0.28)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #0a1a55 0%, #0855a8 100%)",
                    boxShadow: "0 12px 30px rgba(10,102,194,0.38)",
                    transform: "translateY(-1px)",
                  },
                  transition: "all 200ms ease",
                }}
              >
                {loading ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CircularProgress size={18} sx={{ color: "white" }} />
                    Sending...
                  </Box>
                ) : (
                  "Send Message"
                )}
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>

    </Box>
  );
}
