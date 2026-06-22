import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Chip,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { JobPortalLogo } from "../../components/Public/JobPortalLogo";

import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <WorkOutlineIcon sx={{ fontSize: 20 }} />,
    text: "Access thousands of job listings",
  },
  {
    icon: <PeopleOutlineIcon sx={{ fontSize: 20 }} />,
    text: "Connect with top recruiters",
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 20 }} />,
    text: "Track your applications easily",
  },
];

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMsg("");

      const payload = {
        email: formData.email,
        password: formData.password,
      };

      // Recruiter Login Check
      const recruiterRes = await fetch(
        "http://localhost:3333/api/login_check_recruiter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const recruiterResult = await recruiterRes.json();

      if (recruiterRes.ok && recruiterResult.success) {
        localStorage.removeItem("userToken");
        localStorage.removeItem("user");
        localStorage.removeItem("userId");
        localStorage.removeItem("userRole");

        localStorage.setItem("recruiterToken", recruiterResult.token);
        localStorage.setItem(
          "recruiter",
          JSON.stringify(recruiterResult.recruiter)
        );
        localStorage.setItem(
          "recruiterId",
          recruiterResult.recruiter.recruiterId
        );

        alert(recruiterResult.message || "Login successful");
        navigate("/recruiter/dashboard");
        return;
      }

      // User / Admin Login Check
      const userRes = await fetch("http://localhost:3333/api/login_check_user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const userResult = await userRes.json();

      if (userRes.ok && userResult.success) {
        const loggedInUser = userResult.user;

        localStorage.removeItem("recruiterToken");
        localStorage.removeItem("recruiter");
        localStorage.removeItem("recruiterId");

        localStorage.setItem("userToken", userResult.token);
        localStorage.setItem("user", JSON.stringify(loggedInUser));
        localStorage.setItem("userId", loggedInUser.userId);
        localStorage.setItem("userRole", loggedInUser.role);

        if (loggedInUser.role === "ADMIN") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }

        return;
      }

      setErrorMsg(
        userResult.message ||
          recruiterResult.message ||
          "Invalid email or password"
      );
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 76px)",
        display: "flex",
      }}
    >
      {/* Left branding panel */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          width: { md: "42%", lg: "45%" },
          background:
            "linear-gradient(145deg, #07133f 0%, #0a2a7a 55%, #0a66c2 100%)",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          px: { md: 5, lg: 7 },
          py: 6,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration circles */}
        <Box
          sx={{
            position: "absolute",
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            top: -80,
            right: -80,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            bottom: 60,
            left: -60,
          }}
        />

        {/* Logo */}
        <Box sx={{ mb: 6 }}>
          <JobPortalLogo size={44} dark gradientId="jp-grad-login-panel" />
        </Box>

        <Typography
          variant="h3"
          sx={{
            color: "white",
            fontWeight: 900,
            lineHeight: 1.2,
            mb: 2,
          }}
        >
          Hire smarter.
          <br />
          Work better.
        </Typography>

        <Typography
          sx={{
            color: "rgba(255,255,255,0.65)",
            fontSize: 16,
            mb: 5,
            lineHeight: 1.7,
          }}
        >
          Your all-in-one platform to connect talent
          <br />
          with opportunity.
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
          }}
        >
          {features.map((f, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "8px",
                  bgcolor: "rgba(255,255,255,0.12)",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  flexShrink: 0,
                }}
              >
                {f.icon}
              </Box>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  fontWeight: 500,
                  fontSize: 15,
                }}
              >
                {f.text}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: 6,
            pt: 4,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            width: "100%",
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 13,
            }}
          >
            Trusted by 500+ companies and 10,000+ job seekers
          </Typography>
        </Box>
      </Box>

      {/* Right form panel */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#f8fafc",
          px: { xs: 2, sm: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 420,
          }}
        >
          {/* Mobile logo */}
          <Box sx={{ display: { xs: "block", md: "none" }, mb: 4 }}>
            <JobPortalLogo size={38} gradientId="jp-grad-login-mobile" />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              color: "#0f172a",
              mb: 0.5,
            }}
          >
            Welcome
          </Typography>

          <Typography
            sx={{
              color: "#64748b",
              fontWeight: 500,
              mb: 4,
            }}
          >
            Sign in to your account to continue
          </Typography>

          {errorMsg && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 2,
                fontSize: 14,
              }}
              onClose={() => setErrorMsg("")}
            >
              {errorMsg}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <TextField
              label="Email address"
              name="email"
              type="email"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon
                      sx={{
                        color: "#94a3b8",
                        fontSize: 20,
                      }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: "white",
                  "&:hover fieldset": {
                    borderColor: "#0a66c2",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#0a66c2",
                  },
                },
              }}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              fullWidth
              value={formData.password}
              onChange={handleChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon
                      sx={{
                        color: "#94a3b8",
                        fontSize: 20,
                      }}
                    />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? (
                        <VisibilityOff
                          sx={{
                            color: "#94a3b8",
                            fontSize: 20,
                          }}
                        />
                      ) : (
                        <Visibility
                          sx={{
                            color: "#94a3b8",
                            fontSize: 20,
                          }}
                        />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: "white",
                  "&:hover fieldset": {
                    borderColor: "#0a66c2",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#0a66c2",
                  },
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                background: loading
                  ? undefined
                  : "linear-gradient(90deg, #07133f 0%, #0a66c2 100%)",
                boxShadow: "0 8px 24px rgba(10, 102, 194, 0.35)",
                "&:hover": {
                  background: "linear-gradient(90deg, #0a1a55 0%, #0855a8 100%)",
                  boxShadow: "0 12px 28px rgba(10, 102, 194, 0.45)",
                  transform: "translateY(-1px)",
                },
                transition: "all 200ms ease",
              }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Chip
              label="Don't have an account?"
              size="small"
              sx={{
                color: "#94a3b8",
                fontSize: 12,
                bgcolor: "#f1f5f9",
              }}
            />
          </Divider>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate("/main/user")}
              sx={{
                py: 1.25,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 14,
                textTransform: "none",
                borderColor: "#0a66c2",
                color: "#0a66c2",
                "&:hover": {
                  bgcolor: "#eff6ff",
                  borderColor: "#0a66c2",
                },
              }}
            >
              Register as Job Seeker
            </Button>

            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate("/main/recruiter-register")}
              sx={{
                py: 1.25,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 14,
                textTransform: "none",
                borderColor: "#ff7555",
                color: "#ff7555",
                "&:hover": {
                  bgcolor: "#fff5f3",
                  borderColor: "#ff7555",
                },
              }}
            >
              Register as Recruiter
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}