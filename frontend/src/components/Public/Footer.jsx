import { Box, Typography, Container, Button } from "@mui/material";

const footerLinks = ["Privacy", "Terms", "Support", "Contact"];

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0f172a",
        color: "#e2e8f0",
        py: 4,
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 2,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={900} color="#ffffff">
              Job Portal
            </Typography>
            <Typography variant="body2" color="#94a3b8" fontWeight={600}>
              © {new Date().getFullYear()} Job Portal. All rights reserved.
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {footerLinks.map((link) => (
              <Button
                key={link}
                sx={{
                  color: "#cbd5e1",
                  fontWeight: 800,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                {link}
              </Button>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
