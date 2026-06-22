import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
} from "@mui/material";

import WorkIcon from "@mui/icons-material/Work";
import DescriptionIcon from "@mui/icons-material/Description";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Dashboard() {
  const [value1, setValue1] = useState({
    all_jobs: 0,
    app_jobs: 0,
  });

  const getCount = (result) => {
    if (Array.isArray(result)) return result.length;
    if (Array.isArray(result?.data)) return result.data.length;
    if (Array.isArray(result?.jobs)) return result.jobs.length;
    if (Array.isArray(result?.appliedJobs)) return result.appliedJobs.length;
    if (Array.isArray(result?.applications)) return result.applications.length;
    if (Array.isArray(result?.user)) return result.user.length;
    return 0;
  };

  const fetchData = async () => {
    try {
      const userId = localStorage.getItem("userId");

      console.log("userId from localStorage:", userId);

      let allJobsCount = 0;
      let appliedJobsCount = 0;

      const res = await fetch("http://localhost:3333/api/user/get_all_jobs", {
        cache: "no-store",
      });

      const result = await res.json();

      console.log("All jobs API result:", result);

      allJobsCount = getCount(result);

      if (userId) {
        const res1 = await fetch(
          `http://localhost:3333/api/user/get_applied_jobs?userId=${userId}`,
          {
            cache: "no-store",
          }
        );

        const result1 = await res1.json();

        console.log("Applied jobs API result:", result1);

        appliedJobsCount = getCount(result1);
      } else {
        console.log("userId not found. Applied jobs count will be 0.");
      }

      console.log("All Jobs Count:", allJobsCount);
      console.log("Applied Jobs Count:", appliedJobsCount);

      setValue1({
        all_jobs: allJobsCount,
        app_jobs: appliedJobsCount,
      });
    } catch (err) {
      console.log("Dashboard count error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const cards = [
    {
      title: "All Jobs",
      count: value1.all_jobs,
      icon: <WorkIcon />,
      color: "#2563eb",
      bg: "#eff6ff",
      border: "#bfdbfe",
      note: "Available opportunities",
    },
    {
      title: "Applications",
      count: value1.app_jobs,
      icon: <DescriptionIcon />,
      color: "#ea580c",
      bg: "#fff7ed",
      border: "#fed7aa",
      note: "Jobs you applied",
    },
  ];

  const totalActivity = value1.all_jobs + value1.app_jobs;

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
            Overview of all jobs and your applied jobs.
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
                Live user metric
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
              Current distribution across your job records.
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
              User Summary
            </Typography>

            <Typography color="#64748b" fontWeight={600} mt={0.75}>
              The portal currently has {value1.all_jobs} jobs available. You
              have applied for {value1.app_jobs} jobs.
            </Typography>

            <Box
              sx={{
                display: "grid",
                gap: 1.25,
                mt: 3,
              }}
            >
              {activityItems.map((item) => (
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