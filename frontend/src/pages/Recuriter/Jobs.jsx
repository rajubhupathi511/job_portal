import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  MenuItem,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  CircularProgress,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import {
  adminHeadCellSx,
  adminBodyCellSx,
  adminPaperSx,
  adminTableContainerSx,
  adminPaginationSx,
  adminRowSx,
  sharedTableSx,
} from "../Admin/adminTableStyles";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import WorkIcon from "@mui/icons-material/Work";
import BusinessIcon from "@mui/icons-material/Business";
import BadgeIcon from "@mui/icons-material/Badge";
import SchoolIcon from "@mui/icons-material/School";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CategoryIcon from "@mui/icons-material/Category";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DescriptionIcon from "@mui/icons-material/Description";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    background: "#f8fafc",
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#6366f1" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#6366f1",
      borderWidth: "2px",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#6366f1" },
};

function LabeledField({ icon, label, children }) {
  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mb: 0.5 }}>
        <Box sx={{ color: "#64748b", display: "flex", alignItems: "center" }}>
          {icon}
        </Box>
        <Typography
          variant="caption"
          fontWeight={700}
          color="#64748b"
          sx={{ letterSpacing: 0.4, textTransform: "uppercase", fontSize: "0.7rem" }}
        >
          {label}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

const jobTypes = ["Full Time", "Part Time", "Internship", "Contract", "Remote", "Hybrid"];

const jobTypeColors = {
  "Full Time":   { bg: "#eff6ff", color: "#1d4ed8", border: "#bfdbfe" },
  "Part Time":   { bg: "#fef3c7", color: "#b45309", border: "#fde68a" },
  "Internship":  { bg: "#ecfdf5", color: "#047857", border: "#a7f3d0" },
  "Contract":    { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff" },
  "Remote":      { bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" },
  "Hybrid":      { bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
};

function Jobs() {
  const initialFormData = {
    jobTitle: "",
    companyName: "",
    position: "",
    description: "",
    qualification: "",
    experience: "",
    salary: "",
    jobType: "",
    address: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const recruiterId = localStorage.getItem("recruiterId");
      if (!recruiterId) { setError("Recruiter ID not found. Please login again."); return; }

      const res = await fetch(`http://localhost:3333/api/recruiter/recruiter_jobs?recruiterId=${recruiterId}`);
      const result = await res.json();
      if (res.ok && result.success) setJobs(result.data || []);
      else setError(result.message || "Failed to fetch jobs");
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setIsEditMode(false);
    setSelectedJobId(null);
  };

  const handleClear = () => { resetForm(); setMessage(""); setError(""); };

  const handleCreateButtonClick = () => {
    resetForm();
    setShowForm(!showForm);
    setMessage("");
    setError("");
  };

  const handleEdit = (job) => {
    setShowForm(true);
    setIsEditMode(true);
    setSelectedJobId(job.jobId);
    setMessage("");
    setError("");
    setFormData({
      jobTitle: job.jobTitle || "",
      companyName: job.companyName || "",
      position: job.position || "",
      description: job.description || "",
      qualification: job.qualification || "",
      experience: job.experience || "",
      salary: job.salary || "",
      jobType: job.jobType || "",
      address: job.address || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEditMode) await handleUpdateJob();
    else await handleCreateJob();
  };

  const handleCreateJob = async () => {
    try {
      setMessage(""); setError("");
      const recruiterId = localStorage.getItem("recruiterId");
      if (!recruiterId) { setError("Recruiter ID not found. Please login again."); return; }

      const res = await fetch("http://localhost:3333/api/recruiter/create_job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, salary: Number(formData.salary), recruiterId: Number(recruiterId) }),
      });
      const result = await res.json();
      if (res.ok && result.success) { setMessage("Job created successfully!"); resetForm(); setShowForm(false); fetchJobs(); }
      else setError(result.message || "Job creation failed");
    } catch (err) { console.log(err); setError("Something went wrong while creating job"); }
  };

  const handleUpdateJob = async () => {
    try {
      setMessage(""); setError("");
      const recruiterId = localStorage.getItem("recruiterId");
      if (!recruiterId) { setError("Recruiter ID not found. Please login again."); return; }
      if (!selectedJobId) { setError("Job ID not found for update."); return; }

      const res = await fetch("http://localhost:3333/api/recruiter/update_job", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: Number(selectedJobId), ...formData, salary: Number(formData.salary), recruiterId: Number(recruiterId) }),
      });
      const result = await res.json();
      if (res.ok && result.success) { setMessage("Job updated successfully!"); resetForm(); setShowForm(false); fetchJobs(); }
      else setError(result.message || "Job update failed");
    } catch (err) { console.log(err); setError("Something went wrong while updating job"); }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      setMessage(""); setError(""); setDeleteLoading(true);
      const res = await fetch(`http://localhost:3333/api/recruiter/delete_job?jobId=${jobId}`, { method: "DELETE" });
      const result = await res.json();
      if (res.ok && result.success) { setMessage("Job deleted successfully!"); fetchJobs(); }
      else setError(result.message || "Failed to delete job");
    } catch (err) { console.log(err); setError("Something went wrong while deleting job"); }
    finally { setDeleteLoading(false); }
  };

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: { xs: "flex-start", md: "center" }, flexDirection: { xs: "column", md: "row" }, gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={900} color="#0f172a">Jobs</Typography>
          <Typography color="#64748b" fontWeight={500} mt={0.5}>Manage all jobs posted by you.</Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={showForm ? <CloseIcon /> : <AddIcon />}
          onClick={handleCreateButtonClick}
          sx={{
            textTransform: "none",
            fontWeight: 800,
            borderRadius: 2.5,
            px: 3,
            py: 1.2,
            background: showForm
              ? "linear-gradient(135deg, #ef4444, #dc2626)"
              : "linear-gradient(135deg, #6366f1, #8b5cf6)",
            boxShadow: showForm
              ? "0 4px 14px rgba(239,68,68,0.3)"
              : "0 4px 14px rgba(99,102,241,0.35)",
            "&:hover": {
              background: showForm
                ? "linear-gradient(135deg, #dc2626, #b91c1c)"
                : "linear-gradient(135deg, #4f46e5, #7c3aed)",
            },
          }}
        >
          {showForm ? "Close Form" : "Create Job"}
        </Button>
      </Box>

      {message && (
        <Alert severity="success" icon={<CheckCircleIcon fontSize="inherit" />}
          sx={{ mb: 2, borderRadius: 2, fontWeight: 600, background: "#f0fdf4", color: "#166534" }}
          onClose={() => setMessage("")}>
          {message}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2, fontWeight: 600 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {/* Create / Edit Form */}
      {showForm && (
        <Paper
          component="form"
          onSubmit={handleSubmit}
          sx={{
            mb: 3,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 24px rgba(15,23,42,0.08)",
            overflow: "hidden",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: "4px",
              background: isEditMode
                ? "linear-gradient(90deg, #f59e0b, #f97316)"
                : "linear-gradient(90deg, #6366f1, #8b5cf6)",
            },
          }}
        >
          {/* Form Header */}
          <Box
            sx={{
              px: 3.5,
              pt: 3.5,
              pb: 2.5,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              borderBottom: "1px solid #f1f5f9",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                background: isEditMode ? "#f59e0b" : "#6366f1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                boxShadow: isEditMode
                  ? "0 4px 12px rgba(245,158,11,0.4)"
                  : "0 4px 12px rgba(99,102,241,0.4)",
              }}
            >
              {isEditMode ? <EditIcon fontSize="small" /> : <AddIcon fontSize="small" />}
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={800} color="#0f172a" lineHeight={1.2}>
                {isEditMode ? "Update Job Posting" : "Create New Job"}
              </Typography>
              <Typography variant="caption" color="#94a3b8" fontWeight={500}>
                {isEditMode ? "Edit the details below and save changes" : "Fill in the details to post a new job"}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ p: 3.5 }}>
            {/* Row 1 — Title, Company, Position, Qualification */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 2.5,
                mb: 2.5,
              }}
            >
              <LabeledField icon={<WorkIcon sx={{ fontSize: 14 }} />} label="Job Title">
                <TextField name="jobTitle" value={formData.jobTitle} onChange={handleChange} fullWidth size="small" placeholder="e.g. Senior React Developer" required sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<BusinessIcon sx={{ fontSize: 14 }} />} label="Company Name">
                <TextField name="companyName" value={formData.companyName} onChange={handleChange} fullWidth size="small" placeholder="e.g. Tech Solutions Pvt Ltd" required sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<BadgeIcon sx={{ fontSize: 14 }} />} label="Position">
                <TextField name="position" value={formData.position} onChange={handleChange} fullWidth size="small" placeholder="e.g. Frontend Engineer" required sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<SchoolIcon sx={{ fontSize: 14 }} />} label="Qualification">
                <TextField name="qualification" value={formData.qualification} onChange={handleChange} fullWidth size="small" placeholder="e.g. B.Tech / B.E." required sx={inputSx} />
              </LabeledField>
            </Box>

            {/* Row 2 — Experience, Salary, Job Type, Address */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 2.5,
                mb: 2.5,
              }}
            >
              <LabeledField icon={<AccessTimeIcon sx={{ fontSize: 14 }} />} label="Experience Required">
                <TextField name="experience" value={formData.experience} onChange={handleChange} fullWidth size="small" placeholder="e.g. 2-4 years" required sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<AttachMoneyIcon sx={{ fontSize: 14 }} />} label="Salary (₹)">
                <TextField name="salary" type="number" value={formData.salary} onChange={handleChange} fullWidth size="small" placeholder="e.g. 600000" required sx={inputSx} />
              </LabeledField>

              <LabeledField icon={<CategoryIcon sx={{ fontSize: 14 }} />} label="Job Type">
                <TextField select name="jobType" value={formData.jobType} onChange={handleChange} fullWidth size="small" required sx={inputSx}>
                  {jobTypes.map((type) => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </TextField>
              </LabeledField>

              <LabeledField icon={<LocationOnIcon sx={{ fontSize: 14 }} />} label="Work Location">
                <TextField name="address" value={formData.address} onChange={handleChange} fullWidth size="small" placeholder="e.g. Hyderabad, Telangana" required sx={inputSx} />
              </LabeledField>
            </Box>

            {/* Description */}
            <Box sx={{ mb: 3 }}>
              <LabeledField icon={<DescriptionIcon sx={{ fontSize: 14 }} />} label="Job Description">
                <TextField
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  rows={4}
                  size="small"
                  placeholder="Describe the role, responsibilities, and requirements..."
                  required
                  sx={inputSx}
                />
              </LabeledField>
            </Box>

            {/* Buttons */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
              <Button
                type="button"
                variant="outlined"
                onClick={handleClear}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  px: 3,
                  py: 1.1,
                  borderColor: "#cbd5e1",
                  color: "#475569",
                  "&:hover": { borderColor: "#94a3b8", background: "#f8fafc" },
                }}
              >
                Clear
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={isEditMode ? <SaveIcon /> : <AddIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 800,
                  borderRadius: 2.5,
                  px: 4,
                  py: 1.2,
                  fontSize: "0.95rem",
                  background: isEditMode
                    ? "linear-gradient(135deg, #f59e0b, #f97316)"
                    : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  boxShadow: isEditMode
                    ? "0 4px 16px rgba(245,158,11,0.35)"
                    : "0 4px 16px rgba(99,102,241,0.35)",
                  "&:hover": {
                    background: isEditMode
                      ? "linear-gradient(135deg, #d97706, #ea580c)"
                      : "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  },
                }}
              >
                {isEditMode ? "Save Changes" : "Post Job"}
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Jobs Table */}
      <Paper sx={adminPaperSx}>
        {loading ? (
          <Box sx={{ height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
            <CircularProgress sx={{ color: "#6366f1" }} />
            <Typography color="#64748b" fontWeight={700}>Loading jobs...</Typography>
          </Box>
        ) : (
          <>
            <TableContainer sx={adminTableContainerSx}>
              <Table stickyHeader sx={sharedTableSx}>
                <TableHead>
                  <TableRow>
                    {["SNO", "Job ID", "Title", "Company Name", "Position", "Description", "Qualification", "Experience", "Salary", "Job Type", "Address", "Created Date", "Action"].map((h) => (
                      <TableCell key={h} sx={{ ...adminHeadCellSx, minWidth: 130 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {jobs.length > 0 ? (
                    jobs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((job, index) => (
                      <TableRow hover key={job.jobId} sx={adminRowSx}>
                        <TableCell sx={adminBodyCellSx}>{page * rowsPerPage + index + 1}</TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.jobId}</TableCell>
                        <TableCell sx={{ ...adminBodyCellSx, fontWeight: 700, color: "#0f172a" }}>{job.jobTitle}</TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.companyName}</TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.position}</TableCell>
                        <TableCell sx={{ ...adminBodyCellSx, maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={job.description}>
                          {job.description}
                        </TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.qualification}</TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.experience}</TableCell>
                        <TableCell sx={{ ...adminBodyCellSx, fontWeight: 700, color: "#16a34a" }}>
                          {job.salary ? `₹${Number(job.salary).toLocaleString()}` : "—"}
                        </TableCell>
                        <TableCell sx={adminBodyCellSx}>
                          {job.jobType ? (
                            <Chip
                              label={job.jobType}
                              size="small"
                              sx={{
                                ...(jobTypeColors[job.jobType] || { bg: "#f1f5f9", color: "#475569", border: "#e2e8f0" }),
                                bgcolor: (jobTypeColors[job.jobType] || {}).bg,
                                border: "1px solid",
                                borderColor: (jobTypeColors[job.jobType] || {}).border,
                                fontWeight: 700,
                                fontSize: "0.72rem",
                              }}
                            />
                          ) : "—"}
                        </TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.address}</TableCell>
                        <TableCell sx={adminBodyCellSx}>{job.createdDate}</TableCell>
                        <TableCell sx={adminBodyCellSx}>
                          <Box sx={{ display: "flex", gap: 0.5 }}>
                            <Tooltip title="Edit Job">
                              <IconButton size="small" onClick={() => handleEdit(job)}
                                sx={{ color: "#6366f1", "&:hover": { bgcolor: "#eef2ff" } }}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Job">
                              <IconButton size="small" onClick={() => handleDelete(job.jobId)} disabled={deleteLoading}
                                sx={{ color: "#ef4444", "&:hover": { bgcolor: "#fef2f2" } }}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={13} align="center" sx={{ py: 8 }}>
                        <WorkIcon sx={{ fontSize: 40, color: "#cbd5e1", mb: 1, display: "block", mx: "auto" }} />
                        <Typography variant="h6" fontWeight={800} color="#0f172a">No jobs found</Typography>
                        <Typography color="#64748b" mt={0.5}>Click "Create Job" to post your first job.</Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25, 50]}
              component="div"
              count={jobs.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={(e, newPage) => setPage(newPage)}
              onRowsPerPageChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
              sx={adminPaginationSx}
            />
          </>
        )}
      </Paper>
    </Box>
  );
}

export default Jobs;
