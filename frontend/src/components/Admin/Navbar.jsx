import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";

import AccountCircle from "@mui/icons-material/AccountCircle";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const drawerWidth = 240;

const iconButtonSx = {
  color: "#334155",
  bgcolor: "#f8fafc",
  border: "1px solid #e2e8f0",
  "&:hover": {
    bgcolor: "#eef2ff",
    color: "#2563eb",
  },
};

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        bgcolor: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(12px)",
        color: "#0f172a",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 12px 28px rgba(15, 23, 42, 0.05)",
      }}
    >
      <Toolbar sx={{ minHeight: "72px !important", px: { xs: 2.5, md: 4 } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              color: "#2563eb",
              bgcolor: "#eff6ff",
            }}
          >
          </Box>

        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Chip
          label="Live"
          size="small"
          sx={{
            mr: 1.5,
            display: { xs: "none", sm: "inline-flex" },
            bgcolor: "#ecfdf5",
            color: "#047857",
            border: "1px solid #a7f3d0",
            fontWeight: 800,
          }}
        />

        <IconButton color="inherit" sx={iconButtonSx}>
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
