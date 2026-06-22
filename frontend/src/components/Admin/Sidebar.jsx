import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";

import DashboardIcon from "@mui/icons-material/Dashboard";
import BusinessIcon from "@mui/icons-material/Business";
import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";
import DescriptionIcon from "@mui/icons-material/Description";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import LogoutIcon from "@mui/icons-material/Logout";

import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const menuItems = [
  {
    text: "Dashboard",
    path: "/admin/dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Recruiters",
    path: "/admin/recruiters",
    icon: <BusinessIcon />,
  },
  {
    text: "Jobs",
    path: "/admin/jobs",
    icon: <WorkIcon />,
  },
  {
    text: "Users",
    path: "/admin/users",
    icon: <PeopleIcon />,
  },
  {
    text: "Applications",
    path: "/admin/appliedjobs",
    icon: <DescriptionIcon />,
  },
  {
    text: "Contact Us",
    path: "/admin/contactus",
    icon: <ContactMailIcon />,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userRole");
    navigate("/main/login");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          bgcolor: "#07133f",
          color: "#fff",
          border: "none",
          boxShadow: "10px 0 32px rgba(15, 23, 42, 0.14)",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <div
        style={{
          height: "72px",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "8px",
            display: "grid",
            placeItems: "center",
            marginRight: "12px",
            color: "#071142",
            fontSize: "20px",
            fontWeight: 800,
            background: "linear-gradient(135deg, #ffffff 0%, #b8d9ff 100%)",
            boxShadow: "0 10px 24px rgba(37, 99, 235, 0.22)",
          }}
        >
          JP
        </div>
        <div>
          <div
            style={{
              fontSize: "19px",
              fontWeight: 800,
              letterSpacing: 0,
            }}
          >
            Job Portal
          </div>
          <div
            style={{
              color: "rgba(255, 255, 255, 0.58)",
              fontSize: "12px",
              marginTop: "2px",
            }}
          >
            Admin Panel
          </div>
        </div>
      </div>

      <List sx={{ mt: 2.5, px: 1.5, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.75 }}>
            <ListItemButton
              onClick={() => navigate(item.path)}
              sx={{
                minHeight: 52,
                px: 2,
                borderRadius: 2,
                color: isActive ? "#0f172a" : "rgba(255, 255, 255, 0.82)",
                backgroundColor: isActive ? "#ffffff" : "transparent",
                boxShadow: isActive
                  ? "0 12px 28px rgba(15, 23, 42, 0.18)"
                  : "none",
                transition: "background-color 180ms ease, transform 180ms ease, color 180ms ease",
                "&::before": {
                  content: '""',
                  width: 4,
                  height: 24,
                  borderRadius: 999,
                  bgcolor: isActive ? "#2563eb" : "transparent",
                  mr: 1.5,
                },
                "&:hover": {
                  backgroundColor: isActive
                    ? "#ffffff"
                    : "rgba(255, 255, 255, 0.08)",
                  color: isActive ? "#0f172a" : "#ffffff",
                  transform: "translateX(3px)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? "#2563eb" : "inherit",
                  minWidth: 38,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: 15,
                  fontWeight: isActive ? 700 : 600,
                }}
              />
            </ListItemButton>
          </ListItem>
          );
        })}
      </List>

      <Box sx={{ px: 1.5, pb: 2, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            minHeight: 52,
            px: 2,
            mt: 1,
            borderRadius: 2,
            color: "rgba(255, 255, 255, 0.82)",
            transition: "background-color 180ms ease, transform 180ms ease, color 180ms ease",
            "&:hover": {
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              color: "#f87171",
              transform: "translateX(3px)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: 38 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{ fontSize: 15, fontWeight: 600 }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}
