import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Chip,
  Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlined";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccessMsg("");

      const res = await fetch(
        `http://localhost:3333/api/user/get_job_by_id?jobId=${jobId}`,
        {
          cache: "no-store",
        }
      );

      const result = await res.json();

      console.log("Job details result:", result);

      setJob(result.user || result.data || null);
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching job details");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyJob = async () => {
    try {
      setError("");
      setSuccessMsg("");

      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("User ID not found. Please login again.");
        return;
      }

      if (!job) {
        setError("Job details not found");
        return;
      }

      setApplying(true);

      const profileRes = await fetch(
        `http://localhost:3333/api/user/view_by_id?userId=${userId}`,
        {
          cache: "no-store",
        }
      );

      const profileResult = await profileRes.json();

      console.log("Profile result:", profileResult);

      const userProfile = Array.isArray(profileResult?.user)
        ? profileResult.user[0]
        : profileResult?.user;

      const payload = {
        jobTitle: job.jobTitle,
        jobType: job.jobType,
        companyName: job.companyName,
        phoneNumber: userProfile?.phoneNumber || "",
        resume: userProfile?.resume || "",
        userId: Number(userId),
        jobId: job.jobId,
        reviewedByRecruiterId: job.recruiterId,
      };

      console.log("Apply payload:", payload);

      const res = await fetch("http://localhost:3333/api/user/apply_job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      console.log("Apply result:", result);

      if (res.ok && result.success) {
        setSuccessMsg(result.message || "Job applied successfully");
      } else {
        setError(result.message || "Failed to apply job");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while applying job");
    } finally {
      setApplying(false);
    }
  };

  useEffect(() => {
    fetchJobDetails();
  }, [jobId]);

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/user/jobs")}
        sx={{
          textTransform: "none",
          fontWeight: 900,
          mb: 2,
        }}
      >
        Back to Jobs
      </Button>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {successMsg && (
        <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
          {successMsg}
        </Alert>
      )}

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
      ) : job ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.7fr) minmax(300px, 0.8fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 2,
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h4" fontWeight={900} color="#0f172a">
                  {job.jobTitle || "-"}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: 1,
                    color: "#475569",
                  }}
                >
                  <BusinessIcon sx={{ fontSize: 20 }} />
                  <Typography fontWeight={800}>
                    {job.companyName || "-"}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: 58,
                  height: 58,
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

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mb: 3 }}>
              <Chip
                label={job.position || "Position not added"}
                sx={{ fontWeight: 800 }}
              />

              <Chip
                label={job.jobType || "Job Type"}
                color="primary"
                sx={{ fontWeight: 800 }}
              />

              <Chip
                icon={<CurrencyRupeeIcon />}
                label={job.salary ? `${job.salary}` : "Salary not added"}
                sx={{ fontWeight: 800 }}
              />

              <Chip
                icon={<LocationOnIcon />}
                label={job.address || "Location not added"}
                sx={{ fontWeight: 800 }}
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" fontWeight={900} color="#0f172a" mb={1}>
              Job Description
            </Typography>

            <Typography color="#475569" fontWeight={600} lineHeight={1.8} mb={3}>
              {job.description || "No description added"}
            </Typography>

            <Typography variant="h6" fontWeight={900} color="#0f172a" mb={1}>
              Required Qualification
            </Typography>

            <Typography color="#475569" fontWeight={600} mb={3}>
              {job.qualification || "-"}
            </Typography>

            <Typography variant="h6" fontWeight={900} color="#0f172a" mb={1}>
              Experience
            </Typography>

            <Typography color="#475569" fontWeight={600} mb={3}>
              {job.experience || "-"}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <DetailItem label="Job ID" value={job.jobId} />
              <DetailItem label="Recruiter ID" value={job.recruiterId} />
              <DetailItem label="Created Date" value={job.createdDate} />
              <DetailItem label="Address" value={job.address} />
            </Box>
          </Paper>

          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              border: "1px solid #dbeafe",
              bgcolor: "#f8fbff",
              boxShadow: "0 14px 36px rgba(15, 23, 42, 0.07)",
              position: { lg: "sticky" },
              top: { lg: 90 },
            }}
          >
            <Typography variant="h6" fontWeight={900} color="#0f172a">
              Apply for this job
            </Typography>

            <Typography color="#64748b" fontWeight={600} mt={1} mb={3}>
              Your phone number and resume will be taken from your profile.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              endIcon={<SendIcon />}
              disabled={applying}
              onClick={handleApplyJob}
              sx={{
                textTransform: "none",
                fontWeight: 900,
                borderRadius: 2,
                py: 1.2,
              }}
            >
              {applying ? "Applying..." : "Apply Now"}
            </Button>

            <Divider sx={{ my: 3 }} />

            <Typography fontWeight={900} color="#0f172a" mb={1}>
              Quick Details
            </Typography>

            <DetailItem label="Company" value={job.companyName} />
            <DetailItem label="Type" value={job.jobType} />
            <DetailItem label="Salary" value={job.salary} />
            <DetailItem label="Location" value={job.address} />
          </Paper>
        </Box>
      ) : (
        <Paper sx={{ p: 5, textAlign: "center", borderRadius: 4 }}>
          <Typography fontWeight={900}>Job not found</Typography>
        </Paper>
      )}
    </Box>
  );
}

function DetailItem({ label, value }) {
  return (
    <Box
      sx={{
        p: 1.5,
        borderRadius: 2,
        bgcolor: "#ffffff",
        border: "1px solid #e2e8f0",
        mb: 1,
      }}
    >
      <Typography fontSize={13} color="#94a3b8" fontWeight={800}>
        {label}
      </Typography>

      <Typography color="#0f172a" fontWeight={900}>
        {value || "-"}
      </Typography>
    </Box>
  );
}

export default JobDetails;