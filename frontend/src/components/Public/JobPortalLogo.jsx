import { Box, Typography } from "@mui/material";

export function JobPortalLogoIcon({ size = 44, gradientId = "jp-gradient" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#071432" />
          <stop offset="100%" stopColor="#1565c0" />
        </linearGradient>
      </defs>

      {/* Badge background */}
      <rect width="44" height="44" rx="11" fill={`url(#${gradientId})`} />

      {/* Briefcase body */}
      <rect
        x="7" y="19" width="30" height="19" rx="3"
        fill="rgba(255,255,255,0.12)"
        stroke="white"
        strokeWidth="1.8"
      />

      {/* Briefcase handle */}
      <path
        d="M14 19 V16.5 C14 12.5 30 12.5 30 16.5 V19"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Center horizontal divider */}
      <line
        x1="7" y1="25" x2="37" y2="25"
        stroke="white"
        strokeOpacity="0.3"
        strokeWidth="1.4"
      />

      {/* Center latch / clasp */}
      <rect
        x="18" y="22" width="8" height="6" rx="1.5"
        fill="white"
        fillOpacity="0.95"
      />

      {/* Upward arrow — shaft */}
      <line
        x1="22" y1="36" x2="22" y2="29"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Upward arrow — head */}
      <path
        d="M19 31.5 L22 29 L25 31.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function JobPortalLogo({ size = 44, dark = false, gradientId = "jp-gradient" }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      <JobPortalLogoIcon size={size} gradientId={gradientId} />
      <Box>
        <Typography
          fontWeight={950}
          sx={{
            fontSize: size * 0.44,
            color: dark ? "#ffffff" : "#0f172a",
            lineHeight: 1.1,
          }}
        >
          Job Portal
        </Typography>
        <Typography
          sx={{
            fontSize: size * 0.27,
            color: dark ? "rgba(255,255,255,0.58)" : "#94a3b8",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          Hire smarter. Work better.
        </Typography>
      </Box>
    </Box>
  );
}
