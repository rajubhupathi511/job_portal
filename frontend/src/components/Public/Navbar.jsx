import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link as RouterLink, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/main" },
  { label: "Jobs", path: "/main/jobs" },
  { label: "About", path: "/main/about" },
  { label: "Contact", path: "/main/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(255, 255, 255, 0.97)",
        backdropFilter: "blur(16px)",
        color: "#0f172a",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 1px 20px rgba(15,23,42,0.06)",
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 } }}>
        <Toolbar disableGutters sx={{ minHeight: "70px !important", gap: 1 }}>

          {/* Logo */}
          <Box
            component={RouterLink}
            to="/main"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                color: "#ffffff",
                background: "linear-gradient(135deg, #0a66c2 0%, #1d4ed8 100%)",
                boxShadow: "0 8px 20px rgba(10,102,194,0.28)",
              }}
            >
              <WorkIcon sx={{ fontSize: 20 }} />
            </Box>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography
                fontWeight={950}
                fontSize={17}
                color="#0f172a"
                lineHeight={1.1}
              >
                Job Portal
              </Typography>
              <Typography variant="caption" color="#94a3b8" fontWeight={700} lineHeight={1}>
                Hire smarter. Work better.
              </Typography>
            </Box>
          </Box>

          {/* Nav links */}
          <Box
            sx={{
              ml: { md: 4 },
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 0.5,
              flex: 1,
            }}
          >
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === "/main" &&
                  (location.pathname === "/main/home" || location.pathname === "/main/"));

              return (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  disableRipple={false}
                  sx={{
                    color: isActive ? "#0a66c2" : "#475569",
                    bgcolor: isActive ? "#eff6ff" : "transparent",
                    fontWeight: 800,
                    fontSize: 14,
                    px: 1.75,
                    py: 0.9,
                    borderRadius: 2,
                    textTransform: "none",
                    letterSpacing: 0,
                    "&:hover": {
                      bgcolor: "#f1f5f9",
                      color: "#0a66c2",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          {/* Right actions */}
          <Box
            sx={{
              ml: "auto",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {/* Login */}
            <Button
              component={RouterLink}
              to="/main/login"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                color: "#0a66c2",
                fontWeight: 800,
                fontSize: 14,
                px: 2,
                py: 0.9,
                borderRadius: 2,
                textTransform: "none",
                border: "1.5px solid #bfdbfe",
                bgcolor: "transparent",
                "&:hover": {
                  bgcolor: "#eff6ff",
                  borderColor: "#0a66c2",
                },
              }}
            >
              Login
            </Button>

            {/* Register dropdown trigger */}
            <Button
              variant="contained"
              endIcon={
                <KeyboardArrowDownIcon
                  sx={{
                    transition: "transform 200ms ease",
                    transform: open ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              }
              onClick={handleOpen}
              sx={{
                background: "linear-gradient(135deg, #0a66c2 0%, #1d4ed8 100%)",
                color: "#ffffff",
                fontWeight: 900,
                fontSize: 14,
                px: 2.5,
                py: 1,
                borderRadius: 2,
                textTransform: "none",
                boxShadow: "0 8px 20px rgba(10,102,194,0.28)",
                "&:hover": {
                  background: "linear-gradient(135deg, #084f99 0%, #1e40af 100%)",
                  boxShadow: "0 12px 28px rgba(10,102,194,0.36)",
                },
              }}
            >
              Register
            </Button>

            {/* Dropdown menu */}
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              slotProps={{
                paper: {
                  elevation: 0,
                  sx: {
                    mt: 1,
                    minWidth: 220,
                    borderRadius: 3,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 16px 48px rgba(15,23,42,0.14)",
                    overflow: "visible",
                    "&::before": {
                      content: '""',
                      display: "block",
                      position: "absolute",
                      top: -6,
                      right: 20,
                      width: 12,
                      height: 12,
                      bgcolor: "background.paper",
                      transform: "rotate(45deg)",
                      borderTop: "1px solid #e2e8f0",
                      borderLeft: "1px solid #e2e8f0",
                    },
                  },
                },
              }}
            >
              <Box sx={{ px: 2, pt: 1.5, pb: 1 }}>
                <Typography fontSize={11} fontWeight={800} color="#94a3b8" letterSpacing={0.8} textTransform="uppercase">
                  Create Account
                </Typography>
              </Box>

              <MenuItem
                component={RouterLink}
                to="/main/user"
                onClick={handleClose}
                sx={{
                  mx: 1,
                  mb: 0.5,
                  borderRadius: 2,
                  py: 1.2,
                  gap: 1.5,
                  "&:hover": { bgcolor: "#eff6ff" },
                }}
              >
                <ListItemIcon sx={{ minWidth: "auto" }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 2,
                      bgcolor: "#eff6ff",
                      color: "#0a66c2",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <PersonAddIcon sx={{ fontSize: 18 }} />
                  </Box>
                </ListItemIcon>
                <Box>
                  <Typography fontWeight={900} color="#0f172a" fontSize={14}>
                    Job Seeker
                  </Typography>
                  <Typography fontSize={12} color="#64748b" fontWeight={600}>
                    Find & apply for jobs
                  </Typography>
                </Box>
              </MenuItem>

              <Divider sx={{ mx: 2, my: 0.5 }} />

              <MenuItem
                component={RouterLink}
                to="/main/recruiter-register"
                onClick={handleClose}
                sx={{
                  mx: 1,
                  mt: 0.5,
                  mb: 1,
                  borderRadius: 2,
                  py: 1.2,
                  gap: 1.5,
                  "&:hover": { bgcolor: "#fff7ed" },
                }}
              >
                <ListItemIcon sx={{ minWidth: "auto" }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: 2,
                      bgcolor: "#fff7ed",
                      color: "#ea580c",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <BusinessCenterIcon sx={{ fontSize: 18 }} />
                  </Box>
                </ListItemIcon>
                <Box>
                  <Typography fontWeight={900} color="#0f172a" fontSize={14}>
                    Recruiter
                  </Typography>
                  <Typography fontSize={12} color="#64748b" fontWeight={600}>
                    Post jobs & hire talent
                  </Typography>
                </Box>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
