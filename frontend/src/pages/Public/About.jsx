import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Paper,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SecurityIcon from "@mui/icons-material/Security";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import VerifiedIcon from "@mui/icons-material/Verified";
import WorkIcon from "@mui/icons-material/Work";
import WorkOutlinedIcon from "@mui/icons-material/WorkOutlined";

const values = [
  {
    icon: <VerifiedIcon />,
    title: "Transparency",
    desc: "Every job listing and recruiter on our platform is verified before going live. No ghost listings, no spam — just real opportunities.",
    color: "#2563eb",
    bg: "#eff6ff",
  },
  {
    icon: <TrendingUpIcon />,
    title: "Speed & Simplicity",
    desc: "We believe hiring shouldn't be painful. Our platform is designed to get you from search to application in under 2 minutes.",
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
  {
    icon: <SecurityIcon />,
    title: "Trust & Safety",
    desc: "Your data is yours. We never sell your profile information and all recruiter accounts are manually approved by our team.",
    color: "#0f766e",
    bg: "#f0fdfa",
  },
];

const offers = [
  "Verified recruiter listings only — no fake jobs",
  "One-click apply using your saved profile",
  "Real-time application status tracking",
  "Smart filtering by role, location, and salary",
  "Resume upload and online profile management",
  "100% free for all job seekers, forever",
];

const stats = [
  { value: "12,000+", label: "Active Jobs", icon: <WorkIcon sx={{ color: "#2563eb", fontSize: 28 }} /> },
  { value: "4,200+", label: "Companies", icon: <BusinessIcon sx={{ color: "#7c3aed", fontSize: 28 }} /> },
  { value: "98%",    label: "Verified Recruiters", icon: <VerifiedIcon sx={{ color: "#0f766e", fontSize: 28 }} /> },
  { value: "1.5L+",  label: "Job Seekers", icon: <PeopleAltIcon sx={{ color: "#ea580c", fontSize: 28 }} /> },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: "#f8fafc" }}>

      {/* ── HERO ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 55%, #0a66c2 100%)",
          position: "relative",
          overflow: "hidden",
          py: { xs: 8, md: 11 },
        }}
      >
        <Box sx={{ position: "absolute", top: -60, right: -60, width: 340, height: 340, borderRadius: "50%", bgcolor: "rgba(10,102,194,0.15)", filter: "blur(60px)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -40, left: -40, width: 260, height: 260, borderRadius: "50%", bgcolor: "rgba(255,117,85,0.1)", filter: "blur(50px)", pointerEvents: "none" }} />

        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, position: "relative" }}>
          <Box sx={{ maxWidth: 720, mx: "auto", textAlign: "center" }}>
            <Chip
              icon={<WorkOutlinedIcon sx={{ color: "#60a5fa !important", fontSize: "18px !important" }} />}
              label="Built for India's workforce"
              sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "#bfdbfe", border: "1px solid rgba(255,255,255,0.18)", fontWeight: 800, mb: 3 }}
            />

            <Typography
              variant="h2"
              sx={{
                color: "#ffffff",
                fontWeight: 950,
                fontSize: { xs: 36, md: 52, lg: 60 },
                lineHeight: 1.1,
                mb: 2.5,
              }}
            >
              About{" "}
              <Box component="span" sx={{ color: "#60a5fa" }}>
                Job Portal
              </Box>
            </Typography>

            <Typography
              sx={{ color: "#94a3b8", fontSize: { xs: 16, md: 18 }, fontWeight: 600, lineHeight: 1.75, mb: 4 }}
            >
              We're building India's most trusted job marketplace — where job seekers find verified opportunities
              and recruiters connect with the right talent, faster.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, justifyContent: "center" }}>
              {["Founded 2024", "Hyderabad, India", "500+ Recruiters", "15+ Industries"].map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  sx={{ bgcolor: "rgba(255,255,255,0.1)", color: "#cbd5e1", border: "1px solid rgba(255,255,255,0.15)", fontWeight: 700 }}
                />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── STATS BAR ── */}
      <Box sx={{ bgcolor: "#ffffff", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 5 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(4,1fr)" },
              gap: 2,
              textAlign: "center",
            }}
          >
            {stats.map(({ value, label, icon }) => (
              <Box key={label} sx={{ py: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>{icon}</Box>
                <Typography variant="h4" fontWeight={950} color="#0f172a">{value}</Typography>
                <Typography color="#64748b" fontWeight={700}>{label}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── MISSION ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 9 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: 6,
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="overline" color="#0a66c2" fontWeight={900} letterSpacing={1.5}>
              Our Mission
            </Typography>
            <Typography variant="h3" fontWeight={950} color="#0f172a" mt={1} mb={2.5} lineHeight={1.2}>
              Connecting talent with opportunity — simply and fast
            </Typography>
            <Typography color="#475569" fontWeight={600} lineHeight={1.8} mb={3}>
              Job Portal was built with one goal: eliminate the friction in hiring. Too many great candidates never get
              discovered, and too many recruiters waste time on mismatched applications. We fix both problems in one place.
            </Typography>
            <Typography color="#475569" fontWeight={600} lineHeight={1.8} mb={4}>
              Whether you're a fresh graduate looking for your first role or a seasoned recruiter scaling a team — our
              platform is designed to make the process fast, clear, and human.
            </Typography>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/main/jobs")}
              sx={{
                bgcolor: "#0a66c2", fontWeight: 900, borderRadius: 2, px: 3, py: 1.2,
                textTransform: "none", boxShadow: "0 8px 20px rgba(10,102,194,0.28)",
                "&:hover": { bgcolor: "#084f99" },
              }}
            >
              Browse Jobs
            </Button>
          </Box>

          <Box sx={{ display: "grid", gap: 2 }}>
            {[
              {
                title: "For Job Seekers",
                text: "Create a free profile, upload your resume, and apply to verified openings from hundreds of companies — all in one place.",
                color: "#0a66c2",
                bg: "#eff6ff",
                icon: <WorkOutlinedIcon />,
              },
              {
                title: "For Recruiters",
                text: "Post job listings, review applicants, and manage your entire hiring pipeline from a clean, focused dashboard.",
                color: "#ea580c",
                bg: "#fff7ed",
                icon: <BusinessIcon />,
              },
              {
                title: "For Companies",
                text: "Build your employer brand, reach qualified talent pools, and cut your time-to-hire with our streamlined tools.",
                color: "#7c3aed",
                bg: "#f5f3ff",
                icon: <PeopleAltIcon />,
              },
            ].map(({ title, text, color, bg, icon }) => (
              <Paper
                key={title}
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  gap: 2,
                  alignItems: "flex-start",
                  transition: "all 160ms ease",
                  "&:hover": { boxShadow: "0 10px 30px rgba(15,23,42,0.08)", borderColor: "#bfdbfe" },
                }}
              >
                <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: bg, color, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  {icon}
                </Box>
                <Box>
                  <Typography fontWeight={900} color="#0f172a" mb={0.5}>{title}</Typography>
                  <Typography color="#64748b" fontWeight={600} fontSize={14} lineHeight={1.65}>{text}</Typography>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>

      {/* ── VALUES ── */}
      <Box sx={{ bgcolor: "#ffffff", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 8 }}>
          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="h4" fontWeight={950} color="#0f172a">Our Values</Typography>
            <Typography color="#64748b" fontWeight={600} mt={1}>
              The principles that guide every decision we make
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" },
              gap: 3,
            }}
          >
            {values.map(({ icon, title, desc, color, bg }) => (
              <Paper
                key={title}
                elevation={0}
                sx={{ p: 4, borderRadius: 4, border: "1px solid #e2e8f0", textAlign: "center" }}
              >
                <Box sx={{ width: 56, height: 56, borderRadius: 3, bgcolor: bg, color, display: "grid", placeItems: "center", mx: "auto", mb: 2.5, "& svg": { fontSize: 28 } }}>
                  {icon}
                </Box>
                <Typography variant="h6" fontWeight={950} color="#0f172a" mb={1.5}>{title}</Typography>
                <Typography color="#64748b" fontWeight={600} lineHeight={1.7}>{desc}</Typography>
              </Paper>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── WHAT WE OFFER ── */}
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 9 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
            gap: 6,
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="overline" color="#0a66c2" fontWeight={900} letterSpacing={1.5}>
              Platform Features
            </Typography>
            <Typography variant="h4" fontWeight={950} color="#0f172a" mt={1} mb={1.5}>
              Everything you need to get hired
            </Typography>
            <Typography color="#64748b" fontWeight={600} lineHeight={1.7} mb={4}>
              Job Portal packs the right features without the clutter — designed to keep the focus on what matters: the right match.
            </Typography>

            <Box sx={{ display: "grid", gap: 2 }}>
              {offers.map((offer) => (
                <Box key={offer} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <CheckCircleOutlinedIcon sx={{ color: "#0a66c2", fontSize: 22, flexShrink: 0 }} />
                  <Typography color="#334155" fontWeight={700}>{offer}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* CTA card */}
          <Box
            sx={{
              p: 5,
              borderRadius: 4,
              background: "linear-gradient(135deg, #0f172a 0%, #0a66c2 100%)",
              color: "#ffffff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box sx={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.06)" }} />
            <WorkIcon sx={{ fontSize: 44, mb: 2.5, opacity: 0.9 }} />
            <Typography variant="h5" fontWeight={950} mb={1.5}>
              Ready to find your next role?
            </Typography>
            <Typography sx={{ opacity: 0.8, fontWeight: 600, lineHeight: 1.7, mb: 4 }}>
              Join 1.5 lakh+ job seekers already using Job Portal to land better jobs, faster.
            </Typography>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.15)", mb: 3 }} />
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate("/main/user")}
                sx={{ bgcolor: "#ffffff", color: "#0a66c2", fontWeight: 950, borderRadius: 2, textTransform: "none", "&:hover": { bgcolor: "#f1f5f9" } }}
              >
                Register Free
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate("/main/jobs")}
                sx={{ borderColor: "rgba(255,255,255,0.4)", color: "#ffffff", fontWeight: 900, borderRadius: 2, textTransform: "none", "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }}
              >
                Browse Jobs
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>

    </Box>
  );
}
