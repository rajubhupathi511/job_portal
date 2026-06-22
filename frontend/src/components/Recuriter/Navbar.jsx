import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";

import AccountCircle from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        bgcolor: "#ffffff",
        color: "#0f172a",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
      }}
    >
      <Toolbar sx={{ minHeight: "72px !important", px: { xs: 2.5, md: 4 } }}>
        <Box>
          <Typography variant="h5" fontWeight={800} color="#111827">
        
          </Typography>
          <Typography variant="body2" color="#64748b" fontWeight={600}>
            
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton
          color="inherit"
          onClick={() => navigate("/recruiter/profile")}
          sx={{ color: "#334155", bgcolor: "#f8fafc", "&:hover": { bgcolor: "#eef2ff", color: "#6366f1" } }}
        >
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
