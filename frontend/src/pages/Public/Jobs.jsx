import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Chip,
  Divider,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [searchData, setSearchData] = useState({
    jobTitle: "",
    companyName: "",
    position: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getArrayData = (result) => {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    if (Array.isArray(result?.user)) return result.user;
    if (Array.isArray(result?.jobs)) return result.jobs;
    return [];
  };

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("http://localhost:3333/api/user/get_all_jobs", {
        cache: "no-store",
      });
      const result = await res.json();
      setJobs(getArrayData(result));
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams();
      if (searchData.jobTitle.trim()) params.append("jobTitle", searchData.jobTitle.trim());
      if (searchData.companyName.trim()) params.append("companyName", searchData.companyName.trim());
      if (searchData.position.trim()) params.append("position", searchData.position.trim());
      const res = await fetch(
        `http://localhost:3333/api/user/search_jobs?${params.toString()}`,
        { cache: "no-store" }
      );
      const result = await res.json();
      setJobs(getArrayData(result));
    } catch (err) {
      console.log(err);
      setError("Something went wrong while searching jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "70vh" }}>
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4, lg: 5 }, py: 6 }}>
        <Typography variant="h4" fontWeight={900} color="#0f172a">
          Browse Jobs
        </Typography>

        <Typography color="#64748b" fontWeight={600} mt={0.5} mb={3}>
          Explore current openings. Sign in to view full details and apply.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <Paper
          sx={{
            p: 2.5,
            mb: 3,
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            boxShadow: "0 14px 36px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1.3fr 1.3fr 1.3fr auto auto",
              },
              gap: 2,
              alignItems: "center",
            }}
          >
            <TextField
              label="Search by job title"
              size="small"
              value={searchData.jobTitle}
              onChange={(e) =>
                setSearchData({ ...searchData, jobTitle: e.target.value })
              }
            />

            <TextField
              label="Search by company"
              size="small"
              value={searchData.companyName}
              onChange={(e) =>
                setSearchData({ ...searchData, companyName: e.target.value })
              }
            />

            <TextField
              label="Search by position"
              size="small"
              value={searchData.position}
              onChange={(e) =>
                setSearchData({ ...searchData, position: e.target.value })
              }
            />

            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              onClick={handleSearch}
              sx={{ textTransform: "none", fontWeight: 900, borderRadius: 2, height: 40 }}
            >
              Search
            </Button>

            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={() => {
                setSearchData({ jobTitle: "", companyName: "", position: "" });
                fetchJobs();
              }}
              sx={{ textTransform: "none", fontWeight: 900, borderRadius: 2, height: 40 }}
            >
              Reset
            </Button>
          </Box>
        </Paper>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.7fr) minmax(300px, 0.9fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Box>
            <Typography fontWeight={900} color="#0f172a" mb={2}>
              Available Jobs ({jobs.length})
            </Typography>

            {loading ? (
              <Box
                sx={{
                  height: 280,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CircularProgress />
              </Box>
            ) : jobs.length > 0 ? (
              <Box sx={{ display: "grid", gap: 2.5 }}>
                {jobs.map((job) => (
                  <Paper
                    key={job.jobId}
                    onClick={() => navigate("/main/login")}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
                      cursor: "pointer",
                      transition: "all 180ms ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 20px 46px rgba(15, 23, 42, 0.12)",
                        borderColor: "#bfdbfe",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h6" fontWeight={900} color="#0f172a" mb={0.5}>
                          {job.jobTitle || "-"}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            color: "#475569",
                            fontWeight: 700,
                            mb: 1.5,
                          }}
                        >
                          <BusinessIcon sx={{ fontSize: 18 }} />
                          <Typography fontWeight={700}>
                            {job.companyName || "-"}
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: 3,
                          bgcolor: "#eff6ff",
                          color: "#2563eb",
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                        }}
                      >
                        <WorkOutlineIcon />
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 2 }}>
                      <Chip
                        icon={<WorkOutlineIcon />}
                        label={job.position || "Position not added"}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />

                      <Chip
                        label={job.experience || "Experience not added"}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />

                      <Chip
                        icon={<CurrencyRupeeIcon />}
                        label={job.salary ? `${job.salary}` : "Salary not added"}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />

                      <Chip
                        icon={<LocationOnIcon />}
                        label={job.address || "Location not added"}
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>

                    <Typography
                      color="#475569"
                      fontWeight={600}
                      sx={{
                        mb: 1.5,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {job.description || "No description added"}
                    </Typography>

                    <Typography color="#64748b" fontWeight={700} mb={2}>
                      Qualification: {job.qualification || "-"}
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Chip
                        label={job.jobType || "Job Type"}
                        color="primary"
                        size="small"
                        sx={{ fontWeight: 800 }}
                      />

                      <Button
                        variant="text"
                        endIcon={<VisibilityIcon />}
                        sx={{ textTransform: "none", fontWeight: 900 }}
                      >
                        View Details
                      </Button>
                    </Box>
                  </Paper>
                ))}
              </Box>
            ) : (
              <Paper
                sx={{
                  p: 5,
                  textAlign: "center",
                  borderRadius: 4,
                  border: "1px solid #e2e8f0",
                }}
              >
                <Typography fontWeight={900} color="#0f172a">
                  No jobs found
                </Typography>
              </Paper>
            )}
          </Box>

          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
              position: { lg: "sticky" },
              top: { lg: 90 },
            }}
          >
            <Typography variant="h6" fontWeight={900} color="#0f172a" mb={2}>
              Job Search Tips
            </Typography>

            <Typography color="#64748b" fontWeight={600} mb={2}>
              Use filters to find jobs based on your role, company, or position.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              <Chip label="Java Developer" />
              <Chip label="React" />
              <Chip label="Full Time" />
              <Chip label="Hyderabad" />
              <Chip label="Remote" />
            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Typography fontWeight={900} color="#0f172a">
              Total Jobs
            </Typography>

            <Typography variant="h4" fontWeight={900} color="#2563eb">
              {jobs.length}
            </Typography>

            <Divider sx={{ my: 2.5 }} />

            <Typography color="#64748b" fontWeight={600} mb={1.5}>
              Sign in to apply for jobs and track your applications.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/main/login")}
              sx={{ textTransform: "none", fontWeight: 900, borderRadius: 2 }}
            >
              Login to Apply
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
