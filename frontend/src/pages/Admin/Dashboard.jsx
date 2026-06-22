import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import WorkIcon from "@mui/icons-material/Work";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Dashboard() {
  const [value1, setValue1] = useState({
    recus: 0,
    app_jobs: 0,
    create_jobs: 0,
    user: 0,
  });

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:3333/api/admin/getjobs");
      const result = await res.json();

      const res1 = await fetch(
        "http://localhost:3333/api/admin/all_applied_jobs"
      );
      const result1 = await res1.json();

      const res2 = await fetch(
        "http://localhost:3333/api/admin/get_recuriters"
      );
      const result2 = await res2.json();

      const res3 = await fetch(
        "http://localhost:3333/api/admin/users"
      );
      const result3 = await res3.json();

      setValue1({
        recus: result2.data.length,
        app_jobs: result1.data.length,
        create_jobs: result.data.length,
        user: result3.data.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const cards = [
    {
      title: "Total Users",
      count: value1.user,
      icon: <PeopleIcon />,
      color: "#2563eb",
      bg: "#eff6ff",
      border: "#bfdbfe",
      note: "Registered seekers",
    },
    {
      title: "Total Recruiters",
      count: value1.recus,
      icon: <BusinessIcon />,
      color: "#0f766e",
      bg: "#ecfdf5",
      border: "#a7f3d0",
      note: "Hiring partners",
    },
    {
      title: "Total Jobs",
      count: value1.create_jobs,
      icon: <WorkIcon />,
      color: "#9333ea",
      bg: "#faf5ff",
      border: "#e9d5ff",
      note: "Open opportunities",
    },
    {
      title: "Applied Jobs",
      count: value1.app_jobs,
      icon: <DescriptionIcon />,
      color: "#ea580c",
      bg: "#fff7ed",
      border: "#fed7aa",
      note: "Candidate activity",
    },
  ];

  const totalActivity =
    value1.user + value1.recus + value1.create_jobs + value1.app_jobs;

  const activityItems = cards.map((card) => ({
    ...card,
    percent: totalActivity
      ? Math.round((Number(card.count || 0) / totalActivity) * 100)
      : 0,
  }));

  return (
    <Box sx={{ width: "100%", maxWidth: "100%", minWidth: 0 }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={900} color="#0f172a">
            Dashboard
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5} fontWeight={600}>
            Overview of users, recruiters, jobs, and applications.
          </Typography>
        </Box>

        <Chip
          icon={<TrendingUpIcon />}
          label={`${totalActivity} total records`}
          sx={{
            bgcolor: "#eef2ff",
            color: "#3730a3",
            border: "1px solid #c7d2fe",
            fontWeight: 800,
            px: 0.5,
          }}
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2.5,
          width: "100%",
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.title}
            sx={{
              height: "100%",
              minWidth: 0,
              backgroundColor: "#ffffff",
              color: "#0f172a",
              borderRadius: 2,
              border: "1px solid #e2e8f0",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
              transition: "transform 180ms ease, box-shadow 180ms ease",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 20px 46px rgba(15, 23, 42, 0.11)",
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, lg: 3.25 } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  mb: 3,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight={800}
                    color="#0f172a"
                    noWrap
                  >
                    {card.title}
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#94a3b8">
                    {card.note}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    flexShrink: 0,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: card.bg,
                    color: card.color,
                    border: `1px solid ${card.border}`,
                  }}
                >
                  {card.icon}
                </Box>
              </Box>

              <Typography variant="h3" fontWeight={900} color="#111827">
                {card.count}
              </Typography>

              <Typography
                variant="body2"
                color="#94a3b8"
                fontWeight={800}
                mt={0.75}
              >
                Live admin metric
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1fr) minmax(0, 1.35fr)",
          },
          gap: 2.5,
          width: "100%",
          mt: 2.5,
          alignItems: "stretch",
        }}
      >
          <Card
            sx={{
              height: "100%",
              minWidth: 0,
              borderRadius: 2,
              border: "1px solid #e2e8f0",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={900} color="#0f172a">
                Activity Overview
              </Typography>
              <Typography variant="body2" color="#64748b" fontWeight={600} mt={0.5}>
                Current distribution across the admin records.
              </Typography>

              <Box sx={{ display: "grid", gap: 2.25, mt: 3 }}>
                {activityItems.map((item) => (
                  <Box key={item.title}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                        mb: 0.75,
                      }}
                    >
                      <Typography fontWeight={800} color="#334155">
                        {item.title}
                      </Typography>
                      <Typography fontWeight={900} color="#0f172a">
                        {item.percent}%
                      </Typography>
                    </Box>

                    <LinearProgress
                      variant="determinate"
                      value={item.percent}
                      sx={{
                        height: 9,
                        borderRadius: 999,
                        bgcolor: "#f1f5f9",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: 999,
                          bgcolor: item.color,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card
            sx={{
              height: "100%",
              minWidth: 0,
              borderRadius: 2,
              border: "1px solid #dbeafe",
              bgcolor: "#f8fbff",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={900} color="#0f172a">
                Admin Summary
              </Typography>
              <Typography color="#64748b" fontWeight={600} mt={0.75}>
                The portal currently has {value1.create_jobs} jobs managed by{" "}
                {value1.recus} recruiters, with {value1.app_jobs} applications
                from {value1.user} users.
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gap: 1.25,
                  mt: 3,
                }}
              >
                {activityItems.slice(0, 3).map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: "#ffffff",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <Typography fontWeight={800} color="#334155">
                      {item.title}
                    </Typography>
                    <Typography fontWeight={900} color={item.color}>
                      {item.count}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
      </Box>
    </Box>
  );
}

export default Dashboard;
