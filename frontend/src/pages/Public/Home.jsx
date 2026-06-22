import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@emotion/react";

import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import BusinessIcon from "@mui/icons-material/Business";
import CampaignIcon from "@mui/icons-material/Campaign";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SchoolIcon from "@mui/icons-material/School";
import SearchIcon from "@mui/icons-material/Search";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import VerifiedIcon from "@mui/icons-material/Verified";
import WorkIcon from "@mui/icons-material/Work";

const floatA = keyframes`
  0%   { transform: translateY(0px) translateX(0px); }
  33%  { transform: translateY(-22px) translateX(12px); }
  66%  { transform: translateY(-10px) translateX(-8px); }
  100% { transform: translateY(0px) translateX(0px); }
`;

const floatB = keyframes`
  0%   { transform: translateY(0px) translateX(0px); }
  33%  { transform: translateY(16px) translateX(-14px); }
  66%  { transform: translateY(-14px) translateX(10px); }
  100% { transform: translateY(0px) translateX(0px); }
`;

const floatC = keyframes`
  0%   { transform: translateY(0px) translateX(0px); }
  25%  { transform: translateY(-18px) translateX(8px); }
  50%  { transform: translateY(-6px) translateX(-12px); }
  75%  { transform: translateY(12px) translateX(6px); }
  100% { transform: translateY(0px) translateX(0px); }
`;

const bgAnims = [floatA, floatB, floatC];

const bgItems = [
  { label: "Frontend Developer",  x: "5%",  y: "10%", dur: "9s",  delay: "0s"   },
  { label: "₹12–18 LPA",          x: "80%", y: "7%",  dur: "12s", delay: "1.5s" },
  { label: "React.js",             x: "88%", y: "38%", dur: "10s", delay: "0.5s" },
  { label: "Java Developer",       x: "2%",  y: "52%", dur: "13s", delay: "2s"   },
  { label: "Remote",               x: "74%", y: "62%", dur: "8s",  delay: "3s"   },
  { label: "Bengaluru",            x: "14%", y: "78%", dur: "11s", delay: "1s"   },
  { label: "Full Time",            x: "86%", y: "76%", dur: "9s",  delay: "4s"   },
  { label: "UI/UX Designer",       x: "44%", y: "4%",  dur: "14s", delay: "0.8s" },
  { label: "Python",               x: "54%", y: "83%", dur: "10s", delay: "5s"   },
  { label: "Data Analyst",         x: "28%", y: "70%", dur: "12s", delay: "2.5s" },
  { label: "AWS Cloud",            x: "66%", y: "22%", dur: "11s", delay: "1.8s" },
  { label: "Hyderabad",            x: "18%", y: "18%", dur: "8s",  delay: "6s"   },
  { label: "DevOps Engineer",      x: "76%", y: "88%", dur: "13s", delay: "3.5s" },
  { label: "₹8–12 LPA",           x: "6%",  y: "88%", dur: "9s",  delay: "4.5s" },
  { label: "Hybrid Work",          x: "38%", y: "91%", dur: "15s", delay: "0s"   },
  { label: "Product Manager",      x: "58%", y: "48%", dur: "11s", delay: "7s"   },
  { label: "Node.js",              x: "33%", y: "35%", dur: "10s", delay: "2s"   },
  { label: "Pune",                 x: "48%", y: "17%", dur: "8s",  delay: "5.5s" },
  { label: "SQL",                  x: "92%", y: "58%", dur: "9s",  delay: "3s"   },
  { label: "Contract",             x: "22%", y: "44%", dur: "12s", delay: "1s"   },
];

const categories = [
  { title: "Software & IT", jobs: "2,480 jobs", icon: <CodeIcon />, color: "#2563eb", bg: "#eff6ff" },
  { title: "Design & UX", jobs: "740 jobs", icon: <DesignServicesIcon />, color: "#7c3aed", bg: "#f5f3ff" },
  { title: "Marketing", jobs: "1,120 jobs", icon: <CampaignIcon />, color: "#ea580c", bg: "#fff7ed" },
  { title: "Customer Support", jobs: "920 jobs", icon: <SupportAgentIcon />, color: "#0f766e", bg: "#f0fdfa" },
  { title: "Finance & Banking", jobs: "680 jobs", icon: <AccountBalanceIcon />, color: "#b45309", bg: "#fffbeb" },
  { title: "Healthcare", jobs: "530 jobs", icon: <HealthAndSafetyIcon />, color: "#be185d", bg: "#fdf2f8" },
  { title: "Education", jobs: "410 jobs", icon: <SchoolIcon />, color: "#0369a1", bg: "#f0f9ff" },
  { title: "Business Ops", jobs: "870 jobs", icon: <BusinessCenterIcon />, color: "#4f46e5", bg: "#eef2ff" },
];

const featuredJobs = [
  { role: "Frontend Developer", company: "Tech Solutions Pvt Ltd", location: "Hyderabad", type: "Full Time", salary: "₹8–12 LPA" },
  { role: "Java Developer", company: "Infosys", location: "Bengaluru", type: "Hybrid", salary: "₹10–16 LPA" },
  { role: "UI/UX Designer", company: "Creative Studio", location: "Remote", type: "Contract", salary: "₹6–9 LPA" },
  { role: "Data Analyst", company: "Analytics Corp", location: "Mumbai", type: "Full Time", salary: "₹9–14 LPA" },
  { role: "DevOps Engineer", company: "CloudBase", location: "Pune", type: "Full Time", salary: "₹12–20 LPA" },
];

const steps = [
  { step: "01", title: "Create Your Profile", desc: "Sign up and fill in your skills, experience, and upload your resume in minutes." },
  { step: "02", title: "Search & Explore Jobs", desc: "Browse thousands of verified openings filtered by role, location, and salary." },
  { step: "03", title: "Apply with One Click", desc: "Submit your application directly from your profile — no re-typing needed." },
  { step: "04", title: "Get Hired", desc: "Hear back from recruiters, schedule interviews, and land your dream job." },
];

const topCompanies = [
  "Infosys", "TCS", "Wipro", "HCL Technologies", "Tech Mahindra", "Accenture",
  "Cognizant", "Capgemini", "IBM India", "Oracle India",
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer at Infosys",
    text: "Found my current job within 2 weeks of signing up. The search filters are amazing and the process was super smooth.",
  },
  {
    name: "Rahul Mehta",
    role: "UI Designer at Creative Studio",
    text: "The portal is clean and easy to use. I applied to 5 jobs and got 3 interview calls — highly recommend!",
  },
  {
    name: "Ananya Reddy",
    role: "HR Manager at Tech Solutions",
    text: "As a recruiter, managing candidates here is effortless. We filled 12 positions in a month through this platform.",
  },
];

const typeColors = {
  "Full Time": { bg: "#ecfdf5", color: "#047857" },
  "Hybrid": { bg: "#fff7ed", color: "#c2410c" },
  "Contract": { bg: "#f5f3ff", color: "#6d28d9" },
  "Part Time": { bg: "#fdf2f8", color: "#be185d" },
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: "#f8fafc" }}>

      {/* ── HERO ── */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #0a66c2 100%)",
          pt: { xs: 8, md: 10 },
          pb: { xs: 8, md: 12 },
        }}
      >
        {/* decorative blobs */}
        <Box sx={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", bgcolor: "rgba(10,102,194,0.18)", filter: "blur(60px)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -60, left: -60, width: 320, height: 320, borderRadius: "50%", bgcolor: "rgba(255,117,85,0.12)", filter: "blur(50px)", pointerEvents: "none" }} />

        {/* Floating animated job labels */}
        {bgItems.map((item, i) => (
          <Box
            key={item.label}
            sx={{
              position: "absolute",
              left: item.x,
              top: item.y,
              pointerEvents: "none",
              userSelect: "none",
              zIndex: 0,
              willChange: "transform",
              opacity: 0.2,
              animation: `${bgAnims[i % 3]} ${item.dur} ${item.delay} ease-in-out infinite`,
            }}
          >
            <Box
              sx={{
                px: 1.75,
                py: 0.6,
                borderRadius: 99,
                border: "1px solid rgba(255,255,255,0.28)",
                bgcolor: "rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.9)",
                fontSize: 12,
                fontWeight: 700,
                whiteSpace: "nowrap",
                letterSpacing: 0.3,
              }}
            >
              {item.label}
            </Box>
          </Box>
        ))}

        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, position: "relative", zIndex: 1 }}>
          <Box sx={{ textAlign: "center", maxWidth: 860, mx: "auto" }}>
            <Chip
              icon={<TrendingUpIcon sx={{ color: "#60a5fa !important" }} />}
              label="India's trusted hiring marketplace"
              sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "#bfdbfe", border: "1px solid rgba(255,255,255,0.18)", fontWeight: 800, mb: 3 }}
            />

            <Typography
              variant="h1"
              sx={{
                color: "#ffffff",
                fontSize: { xs: 38, sm: 52, md: 66, lg: 76 },
                fontWeight: 950,
                lineHeight: 1.05,
                letterSpacing: -1,
                mb: 2.5,
              }}
            >
              Find the Right Job.{" "}
              <Box component="span" sx={{ color: "#60a5fa" }}>
                Faster.
              </Box>
            </Typography>

            <Typography
              sx={{ color: "#94a3b8", fontSize: { xs: 16, md: 19 }, fontWeight: 600, lineHeight: 1.7, mb: 5, maxWidth: 640, mx: "auto" }}
            >
              Search thousands of verified openings across India's top companies. Apply in seconds, get hired faster.
            </Typography>

            {/* Search box */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, md: 2 },
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 0.7fr auto" },
                gap: 1.5,
                borderRadius: 3,
                border: "1px solid rgba(255,255,255,0.15)",
                bgcolor: "rgba(255,255,255,0.97)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.3)",
                maxWidth: 720,
                mx: "auto",
              }}
            >
              <TextField
                placeholder="Job title, keyword, or company"
                fullWidth
                size="medium"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#0a66c2" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                placeholder="City or remote"
                fullWidth
                size="medium"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOnIcon sx={{ color: "#ff7555" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <Button
                variant="contained"
                onClick={() => navigate("/main/jobs")}
                sx={{
                  minHeight: 56,
                  px: 3.5,
                  borderRadius: 2,
                  bgcolor: "#0a66c2",
                  fontWeight: 950,
                  fontSize: 15,
                  whiteSpace: "nowrap",
                  boxShadow: "0 12px 28px rgba(10,102,194,0.35)",
                  "&:hover": { bgcolor: "#084f99" },
                }}
              >
                Search Jobs
              </Button>
            </Paper>

            <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1, mt: 3 }}>
              {["React Developer", "Java", "Data Analyst", "Remote", "Bengaluru", "Python"].map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  onClick={() => navigate("/main/jobs")}
                  sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "#cbd5e1", border: "1px solid rgba(255,255,255,0.15)", fontWeight: 700, cursor: "pointer", "&:hover": { bgcolor: "rgba(255,255,255,0.18)" } }}
                />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── STATS BAR ── */}
      <Box sx={{ bgcolor: "#ffffff", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 4 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(4,1fr)" },
              gap: 2,
              textAlign: "center",
            }}
          >
            {[
              { value: "12,000+", label: "Active Jobs", icon: <WorkIcon sx={{ color: "#0a66c2" }} /> },
              { value: "4,200+", label: "Companies", icon: <BusinessIcon sx={{ color: "#7c3aed" }} /> },
              { value: "98%", label: "Verified Recruiters", icon: <VerifiedIcon sx={{ color: "#0f766e" }} /> },
              { value: "1.5L+", label: "Job Seekers", icon: <PeopleAltIcon sx={{ color: "#ea580c" }} /> },
            ].map(({ value, label, icon }) => (
              <Box key={label} sx={{ py: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>{icon}</Box>
                <Typography variant="h4" fontWeight={950} color="#0f172a">{value}</Typography>
                <Typography color="#64748b" fontWeight={700}>{label}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── JOB CATEGORIES ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography variant="h4" fontWeight={950} color="#0f172a">
            Explore by Category
          </Typography>
          <Typography color="#64748b" fontWeight={600} mt={1}>
            Find your perfect fit across the most in-demand sectors
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2,1fr)", sm: "repeat(4,1fr)", lg: "repeat(8,1fr)" },
            gap: 2,
          }}
        >
          {categories.map((cat) => (
            <Paper
              key={cat.title}
              onClick={() => navigate("/main/jobs")}
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: "1px solid #e2e8f0",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 180ms ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 16px 40px rgba(15,23,42,0.12)",
                  borderColor: cat.color,
                },
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  bgcolor: cat.bg,
                  color: cat.color,
                  display: "grid",
                  placeItems: "center",
                  mx: "auto",
                  mb: 1.5,
                }}
              >
                {cat.icon}
              </Box>
              <Typography fontWeight={900} color="#0f172a" fontSize={13}>
                {cat.title}
              </Typography>
              <Typography color="#64748b" fontWeight={700} fontSize={12} mt={0.3}>
                {cat.jobs}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* ── FEATURED JOBS ── */}
      <Box sx={{ bgcolor: "#ffffff", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 5, flexWrap: "wrap", gap: 2 }}>
            <Box>
              <Typography variant="h4" fontWeight={950} color="#0f172a">
                Featured Openings
              </Typography>
              <Typography color="#64748b" fontWeight={600} mt={0.5}>
                Hand-picked jobs from top verified recruiters
              </Typography>
            </Box>
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/main/jobs")}
              sx={{ fontWeight: 900, borderRadius: 2, borderColor: "#bfdbfe", color: "#0a66c2", textTransform: "none" }}
            >
              View All Jobs
            </Button>
          </Box>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2,1fr)", lg: "repeat(3,1fr)" }, gap: 2.5 }}>
            {featuredJobs.map((job) => {
              const tc = typeColors[job.type] || { bg: "#f1f5f9", color: "#475569" };
              return (
                <Paper
                  key={`${job.role}-${job.company}`}
                  onClick={() => navigate("/main/login")}
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    cursor: "pointer",
                    transition: "all 180ms ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 20px 50px rgba(15,23,42,0.12)",
                      borderColor: "#bfdbfe",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2.5,
                        bgcolor: "#eff6ff",
                        color: "#2563eb",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <WorkIcon />
                    </Box>
                    <Chip label={job.type} size="small" sx={{ bgcolor: tc.bg, color: tc.color, fontWeight: 900 }} />
                  </Box>

                  <Typography variant="h6" fontWeight={950} color="#0f172a" mb={0.5}>
                    {job.role}
                  </Typography>
                  <Typography color="#475569" fontWeight={700} mb={1.5}>
                    {job.company}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "#64748b" }}>
                      <LocationOnIcon sx={{ fontSize: 16 }} />
                      <Typography fontSize={13} fontWeight={700}>{job.location}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "#64748b" }}>
                      <TrendingUpIcon sx={{ fontSize: 16 }} />
                      <Typography fontSize={13} fontWeight={700}>{job.salary}</Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ fontWeight: 900, borderRadius: 2, textTransform: "none", borderColor: "#bfdbfe", color: "#0a66c2" }}
                  >
                    View & Apply
                  </Button>
                </Paper>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* ── HOW IT WORKS ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h4" fontWeight={950} color="#0f172a">
            How It Works
          </Typography>
          <Typography color="#64748b" fontWeight={600} mt={1}>
            Get hired in four simple steps
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", lg: "repeat(4,1fr)" },
            gap: 3,
          }}
        >
          {steps.map((s, idx) => (
            <Box key={s.step} sx={{ textAlign: "center", position: "relative" }}>
              {/* connector line */}
              {idx < steps.length - 1 && (
                <Box
                  sx={{
                    display: { xs: "none", lg: "block" },
                    position: "absolute",
                    top: 28,
                    left: "calc(50% + 36px)",
                    width: "calc(100% - 72px)",
                    height: 2,
                    bgcolor: "#e2e8f0",
                    zIndex: 0,
                  }}
                />
              )}
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  bgcolor: "#0a66c2",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  mx: "auto",
                  mb: 2.5,
                  fontSize: 18,
                  fontWeight: 950,
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 12px 28px rgba(10,102,194,0.28)",
                }}
              >
                {s.step}
              </Box>
              <Typography variant="h6" fontWeight={950} color="#0f172a" mb={1}>
                {s.title}
              </Typography>
              <Typography color="#64748b" fontWeight={600} lineHeight={1.6}>
                {s.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* ── TOP COMPANIES ── */}
      <Box sx={{ bgcolor: "#ffffff", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 7 }}>
          <Typography variant="h5" fontWeight={950} color="#0f172a" textAlign="center" mb={1}>
            Trusted by India's Top Companies
          </Typography>
          <Typography color="#64748b" fontWeight={600} textAlign="center" mb={4}>
            Jobs from companies you know and trust
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
            {topCompanies.map((company) => (
              <Paper
                key={company}
                elevation={0}
                sx={{
                  px: 3,
                  py: 1.5,
                  borderRadius: 3,
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  transition: "all 160ms ease",
                  "&:hover": { borderColor: "#bfdbfe", boxShadow: "0 8px 24px rgba(15,23,42,0.08)" },
                }}
              >
                <BusinessIcon sx={{ fontSize: 18, color: "#0a66c2" }} />
                <Typography fontWeight={800} color="#0f172a" fontSize={14}>{company}</Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── WHY CHOOSE US ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography variant="h4" fontWeight={950} color="#0f172a">
            Why Job Portal?
          </Typography>
          <Typography color="#64748b" fontWeight={600} mt={1}>
            Everything you need to hire or get hired — all in one place
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2,1fr)", lg: "repeat(3,1fr)" },
            gap: 2.5,
          }}
        >
          {[
            { title: "Verified Recruiters Only", desc: "Every recruiter on our platform is manually verified before posting any job.", color: "#0a66c2", bg: "#eff6ff" },
            { title: "Instant Applications", desc: "Apply to any job with your saved profile in a single click — no forms to fill.", color: "#7c3aed", bg: "#f5f3ff" },
            { title: "Smart Job Matching", desc: "Our filters surface the most relevant roles based on your title and location.", color: "#0f766e", bg: "#f0fdfa" },
            { title: "Resume Builder", desc: "Upload and manage your resume directly from your profile for every application.", color: "#ea580c", bg: "#fff7ed" },
            { title: "Real-Time Updates", desc: "Get notified the moment a recruiter reviews or responds to your application.", color: "#be185d", bg: "#fdf2f8" },
            { title: "Zero Cost for Job Seekers", desc: "Creating a profile and applying to jobs is completely free — always.", color: "#0369a1", bg: "#f0f9ff" },
          ].map(({ title, desc, color, bg }) => (
            <Paper
              key={title}
              elevation={0}
              sx={{ p: 3, borderRadius: 4, border: "1px solid #e2e8f0", bgcolor: "#ffffff" }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  bgcolor: bg,
                  color,
                  display: "grid",
                  placeItems: "center",
                  mb: 2,
                }}
              >
                <CheckCircleOutlineIcon />
              </Box>
              <Typography variant="h6" fontWeight={950} color="#0f172a" mb={0.75}>
                {title}
              </Typography>
              <Typography color="#64748b" fontWeight={600} lineHeight={1.65}>
                {desc}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      {/* ── TESTIMONIALS ── */}
      <Box sx={{ bgcolor: "#0f172a", py: 9 }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 } }}>
          <Typography variant="h4" fontWeight={950} color="#ffffff" textAlign="center" mb={1}>
            What Our Users Say
          </Typography>
          <Typography color="#64748b" fontWeight={600} textAlign="center" mb={5}>
            Real stories from job seekers and recruiters
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" },
              gap: 3,
            }}
          >
            {testimonials.map((t) => (
              <Paper
                key={t.name}
                elevation={0}
                sx={{
                  p: 3.5,
                  borderRadius: 4,
                  bgcolor: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Typography color="#94a3b8" fontWeight={600} lineHeight={1.7} mb={3} fontSize={15}>
                  "{t.text}"
                </Typography>
                <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 2.5 }} />
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      bgcolor: "#0a66c2",
                      color: "#fff",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 900,
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {t.name[0]}
                  </Box>
                  <Box>
                    <Typography fontWeight={900} color="#ffffff">
                      {t.name}
                    </Typography>
                    <Typography color="#64748b" fontWeight={700} fontSize={13}>
                      {t.role}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── DUAL CTA ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 3,
          }}
        >
          {/* Job Seeker CTA */}
          <Box
            sx={{
              p: 5,
              borderRadius: 4,
              background: "linear-gradient(135deg, #0a66c2 0%, #1d4ed8 100%)",
              color: "#ffffff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box sx={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.07)" }} />
            <WorkIcon sx={{ fontSize: 40, mb: 2, opacity: 0.9 }} />
            <Typography variant="h5" fontWeight={950} mb={1}>
              Looking for a Job?
            </Typography>
            <Typography sx={{ opacity: 0.85, fontWeight: 600, mb: 3, lineHeight: 1.65 }}>
              Create your free profile and start applying to thousands of verified openings right now.
            </Typography>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/main/user")}
              sx={{ bgcolor: "#ffffff", color: "#0a66c2", fontWeight: 950, borderRadius: 2, px: 3, "&:hover": { bgcolor: "#f1f5f9" } }}
            >
              Register as Job Seeker
            </Button>
          </Box>

          {/* Recruiter CTA */}
          <Box
            sx={{
              p: 5,
              borderRadius: 4,
              background: "linear-gradient(135deg, #ea580c 0%, #ff7555 100%)",
              color: "#ffffff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box sx={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.07)" }} />
            <BusinessCenterIcon sx={{ fontSize: 40, mb: 2, opacity: 0.9 }} />
            <Typography variant="h5" fontWeight={950} mb={1}>
              Hiring for Your Company?
            </Typography>
            <Typography sx={{ opacity: 0.85, fontWeight: 600, mb: 3, lineHeight: 1.65 }}>
              Post jobs, browse resumes, and connect with the right candidates — fast and effortlessly.
            </Typography>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/main/recruiter-register")}
              sx={{ bgcolor: "#ffffff", color: "#ea580c", fontWeight: 950, borderRadius: 2, px: 3, "&:hover": { bgcolor: "#fff7ed" } }}
            >
              Register as Recruiter
            </Button>
          </Box>
        </Box>
      </Container>

      {/* ── FOR WHO ── */}
      <Box sx={{ bgcolor: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 7 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" },
              gap: 2.5,
            }}
          >
            {[
              { title: "For Job Seekers", text: "Build your profile, upload your resume, and apply to verified openings from top companies across India.", icon: <WorkIcon sx={{ color: "#0a66c2" }} /> },
              { title: "For Recruiters", text: "Post openings, review applicants, and manage your hiring pipeline — all from one clean dashboard.", icon: <BusinessCenterIcon sx={{ color: "#ea580c" }} /> },
              { title: "For Companies", text: "Showcase your employer brand, reach relevant talent pools, and fill positions faster than ever.", icon: <BusinessIcon sx={{ color: "#7c3aed" }} /> },
            ].map(({ title, text, icon }) => (
              <Card key={title} elevation={0} sx={{ borderRadius: 4, border: "1px solid #e2e8f0" }}>
                <CardContent sx={{ p: 3.5 }}>
                  <Box sx={{ mb: 2 }}>{icon}</Box>
                  <Typography variant="h6" fontWeight={950} color="#0f172a" mb={1}>
                    {title}
                  </Typography>
                  <Typography color="#64748b" fontWeight={600} lineHeight={1.65}>
                    {text}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

    </Box>
  );
}
