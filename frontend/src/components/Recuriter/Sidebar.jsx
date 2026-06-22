import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";

import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkIcon from "@mui/icons-material/Work";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const menuItems = [
  {
    text: "Dashboard",
    path: "/recruiter/dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Jobs",
    path: "/recruiter/jobs",
    icon: <WorkIcon />,
  },
  {
    text: "Candidates",
    path: "/recruiter/candidates",
    icon: <PeopleIcon />,
  },
  {
    text: "Profile",
    path: "/recruiter/profile",
    icon: <PersonIcon />,
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("recruiterToken");
    localStorage.removeItem("recruiter");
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
          bgcolor: "#071142",
          color: "#fff",
          border: "none",
          boxShadow: "8px 0 30px rgba(15, 23, 42, 0.12)",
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
          padding: "0 22px",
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
            background: "linear-gradient(135deg, #ffffff 0%, #8ec5ff 100%)",
          }}
        >
          RP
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
            Recruiter Panel
          </div>
        </div>
      </div>

      <List sx={{ mt: 2, px: 1.5, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  minHeight: 48,
                  px: 2,
                  mb: 0.75,
                  borderRadius: 2,
                  color: isActive ? "#0f172a" : "rgba(255, 255, 255, 0.82)",
                  backgroundColor: isActive ? "#ffffff" : "transparent",
                  transition: "all 180ms ease",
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
                    minWidth: 40,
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
            minHeight: 48,
            px: 2,
            mt: 1,
            borderRadius: 2,
            color: "rgba(255, 255, 255, 0.82)",
            transition: "all 180ms ease",
            "&:hover": {
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              color: "#f87171",
              transform: "translateX(3px)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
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