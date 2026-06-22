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
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function Dashboard() {
  const [counts, setCounts] = useState({ rec_job: 0, rec_app_cand: 0 });

  const fetchData = async () => {
    try {
      const recruiterId = localStorage.getItem("recruiterId");

      const [res, res1] = await Promise.all([
        fetch(`http://localhost:3333/api/recruiter/recruiter_jobs?recruiterId=${recruiterId}`),
        fetch(`http://localhost:3333/api/recruiter/recruiters_applied_candidates?recruiterId=${recruiterId}`),
      ]);

      const [result, result1] = await Promise.all([res.json(), res1.json()]);

      setCounts({
        rec_job: result.data?.length || 0,
        rec_app_cand: result1.data?.length || 0,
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
      title: "Posted Jobs",
      count: counts.rec_job,
      icon: <WorkIcon />,
      color: "#2563eb",
      bg: "#eff6ff",
      border: "#bfdbfe",
      note: "Jobs you have posted",
    },
    {
      title: "Applied Candidates",
      count: counts.rec_app_cand,
      icon: <PeopleIcon />,
      color: "#16a34a",
      bg: "#f0fdf4",
      border: "#bbf7d0",
      note: "Candidates who applied",
    },
  ];

  const total = counts.rec_job + counts.rec_app_cand;

  const activityItems = cards.map((card) => ({
    ...card,
    percent: total ? Math.round((Number(card.count) / total) * 100) : 0,
  }));

  return (
    <Box sx={{ width: "100%", maxWidth: "100%", minWidth: 0 }}>
      {/* Header */}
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
            Recruiter Dashboard
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5} fontWeight={600}>
            Welcome back! Here is your recruitment overview.
          </Typography>
        </Box>

        <Chip
          icon={<TrendingUpIcon />}
          label={`${total} total records`}
          sx={{
            bgcolor: "#eef2ff",
            color: "#3730a3",
            border: "1px solid #c7d2fe",
            fontWeight: 800,
            px: 0.5,
          }}
        />
      </Box>

      {/* Stat Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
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
                  <Typography variant="subtitle1" fontWeight={800} color="#0f172a" noWrap>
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
              <Typography variant="body2" color="#94a3b8" fontWeight={800} mt={0.75}>
                Live metric
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Activity + Summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1fr) minmax(0, 1.35fr)" },
          gap: 2.5,
          width: "100%",
          mt: 2.5,
          alignItems: "stretch",
        }}
      >
        {/* Activity Overview */}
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
              Distribution across your recruitment records.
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

        {/* Recruiter Summary */}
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
              Recruiter Summary
            </Typography>
            <Typography color="#64748b" fontWeight={600} mt={0.75}>
              You have posted {counts.rec_job} job{counts.rec_job !== 1 ? "s" : ""} and
              received {counts.rec_app_cand} candidate application{counts.rec_app_cand !== 1 ? "s" : ""}.
            </Typography>

            <Box sx={{ display: "grid", gap: 1.25, mt: 3 }}>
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
