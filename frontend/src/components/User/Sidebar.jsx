import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";

import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkIcon from "@mui/icons-material/Work";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

import { useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const menuItems = [
  {
    text: "Dashboard",
    path: "/user/dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Jobs",
    path: "/user/jobs",
    icon: <WorkIcon />,
  },
  {
    text: "Applications",
    path: "/user/applications",
    icon: <AssignmentIcon />,
  },
  {
    text: "Profile",
    path: "/user/profile",
    icon: <PersonIcon />,
  },
];

export default function UserSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");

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
      <Box
        sx={{
          height: "72px",
          display: "flex",
          alignItems: "center",
          px: "22px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Box
          sx={{
            width: "38px",
            height: "38px",
            borderRadius: "8px",
            display: "grid",
            placeItems: "center",
            mr: "12px",
            color: "#071142",
            fontSize: "20px",
            fontWeight: 800,
            background: "linear-gradient(135deg, #ffffff 0%, #8ec5ff 100%)",
          }}
        >
          UP
        </Box>

        <Box>
          <Box
            sx={{
              fontSize: "19px",
              fontWeight: 800,
              letterSpacing: 0,
            }}
          >
            Job Portal
          </Box>

          <Box
            sx={{
              color: "rgba(255, 255, 255, 0.58)",
              fontSize: "12px",
              mt: "2px",
            }}
          >
            User Panel
          </Box>
        </Box>
      </Box>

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

      <Box
        sx={{
          px: 1.5,
          pb: 2,
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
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
            primaryTypographyProps={{
              fontSize: 15,
              fontWeight: 600,
            }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}