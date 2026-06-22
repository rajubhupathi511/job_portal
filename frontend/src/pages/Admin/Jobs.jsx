import * as React from "react";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import WorkIcon from "@mui/icons-material/Work";

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
} from "@mui/material";
import {
  adminActionCellSx,
  adminBodyCellSx,
  adminHeaderSx,
  adminHeadCellSx,
  adminIndexCellSx,
  adminPageSx,
  adminPaginationSx,
  adminPaperSx,
  adminRowSx,
  adminTableContainerSx,
  adminTableSx,
} from "./adminTableStyles";

const columns = [
  { id: "sno", label: "SNO", width: 72, align: "center" },
  { id: "jobId", label: "Job ID", width: 96, align: "center" },
  { id: "jobTitle", label: "Title", width: 180 },
  { id: "companyName", label: "Company Name", width: 180 },
  { id: "position", label: "Position", width: 150 },
  { id: "description", label: "Description", width: 260 },
  { id: "qualification", label: "Qualification", width: 180 },
  { id: "experience", label: "Experience", width: 140 },
  { id: "salary", label: "Salary", width: 120 },
  { id: "jobType", label: "Job Type", width: 130 },
  { id: "address", label: "Address", width: 220 },
  { id: "recruiterId", label: "Recruiter Id", width: 130, align: "center" },
  { id: "update", label: "Update", width: 96, align: "center" },
  { id: "delete", label: "Delete", width: 96, align: "center" },
];

const minTableWidth = columns.reduce((total, column) => total + column.width, 0);

export default function Jobs() {
  const [rows, setRows] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [editOpen, setEditOpen] = React.useState(false);

  const [editFormData, setEditFormData] = React.useState({
    jobId: "",
    jobTitle: "",
    companyName: "",
    position: "",
    description: "",
    qualification: "",
    experience: "",
    salary: "",
    jobType: "",
    address: "",
    recruiterId: "",
  });

  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:3333/api/admin/getjobs");
      const result = await res.json();

      if (!res.ok || result.success === false) {
        throw new Error(result.message || "Unable to load jobs");
      }

      setRows(result.data || []);
    } catch (error) {
      console.log("fetch jobs error", error);
    }
  };

  React.useEffect(() => {
    fetchJobs();
  }, []);

  const handleEditOpen = (row) => {
    setEditFormData({
      jobId: row.jobId || "",
      jobTitle: row.jobTitle || "",
      companyName: row.companyName || "",
      position: row.position || "",
      description: row.description || "",
      qualification: row.qualification || "",
      experience: row.experience || "",
      salary: row.salary || "",
      jobType: row.jobType || "",
      address: row.address || "",
      recruiterId: row.recruiterId || "",
    });

    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);

    setEditFormData({
      jobId: "",
      jobTitle: "",
      companyName: "",
      position: "",
      description: "",
      qualification: "",
      experience: "",
      salary: "",
      jobType: "",
      address: "",
      recruiterId: "",
    });
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateSubmit = async (event) => {
    event.preventDefault();

    try {
      const payload = {
        ...editFormData,
        jobId: Number(editFormData.jobId),
        salary: Number(editFormData.salary),
        recruiterId: Number(editFormData.recruiterId),
      };

      const encRes = await fetch("http://localhost:3333/api/encpayload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: payload }),
      });

      const encPayload = await encRes.json();

      const updateRes = await fetch(
        "http://localhost:3333/api/admin/update_job",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: encPayload.encPayload || encPayload.encPaylaod,
          }),
        }
      );

      const result = await updateRes.json();

      if (!updateRes.ok || result.success === false) {
        throw new Error(result.message || "Job update failed");
      }

      alert("Job updated successfully");
      handleEditClose();
      fetchJobs();
    } catch (error) {
      console.log("update error", error);
      alert(error.message);
    }
  };

  const handleDelete = async (jobId) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this job?"
      );

      if (!confirmDelete) {
        return;
      }

      const res = await fetch(
        `http://localhost:3333/api/admin/delete_job_by_id?jobId=${jobId}`,
        {
          method: "DELETE",
        }
      );

      const responseText = await res.text();
      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error(`Delete request failed with status ${res.status}`);
      }

      if (!res.ok || result.success === false) {
        throw new Error(result.message || "Unable to delete job");
      }

      alert("Job deleted successfully");

      setRows((oldRows) => oldRows.filter((row) => row.jobId !== jobId));
    } catch (error) {
      console.log("delete error", error);
      alert(error.message);
    }
  };

  const visibleRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={adminPageSx}>
      <Box sx={adminHeaderSx}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0f172a">
            Jobs
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5}>
            Manage all jobs posted by recruiters.
          </Typography>
        </Box>
      </Box>

      <Paper sx={adminPaperSx}>
        <TableContainer sx={adminTableContainerSx}>
          <Table stickyHeader sx={{ ...adminTableSx, minWidth: minTableWidth }}>
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || "left"}
                    sx={{ ...adminHeadCellSx, width: column.width }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.length > 0 ? (
                visibleRows.map((row, index) => (
                  <TableRow hover key={row.jobId} sx={adminRowSx}>
                    {columns.map((column) => {
                      if (column.id === "sno") {
                        return (
                          <TableCell
                            key={column.id}
                            align="center"
                            sx={adminIndexCellSx}
                          >
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                        );
                      }

                      if (column.id === "update") {
                        return (
                          <TableCell
                            key={column.id}
                            align="center"
                            sx={adminActionCellSx}
                          >
                            <IconButton
                              color="primary"
                              onClick={() => handleEditOpen(row)}
                              size="small"
                            >
                              <EditIcon />
                            </IconButton>
                          </TableCell>
                        );
                      }

                      if (column.id === "delete") {
                        return (
                          <TableCell
                            key={column.id}
                            align="center"
                            sx={adminActionCellSx}
                          >
                            <IconButton
                              color="error"
                              onClick={() => handleDelete(row.jobId)}
                              size="small"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        );
                      }

                      return (
                        <TableCell
                          key={column.id}
                          align={column.align || "left"}
                          title={String(row[column.id] || "Not added")}
                          sx={{
                            ...adminBodyCellSx,
                            color: row[column.id] ? "#334155" : "#94a3b8",
                          }}
                        >
                          {row[column.id] || "Not added"}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                    <Typography variant="h6" fontWeight={800} color="#0f172a">
                      No jobs found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(event, newPage) => setPage(newPage)}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
          sx={adminPaginationSx}
        />
      </Paper>

      <Dialog
        open={editOpen}
        onClose={handleEditClose}
        fullWidth
        maxWidth="lg"
        PaperProps={{
          sx: {
            borderRadius: 2,
            overflow: "hidden",
            maxHeight: "88vh",
            border: "1px solid #e2e8f0",
            boxShadow: "0 28px 80px rgba(15, 23, 42, 0.28)",
          },
        }}
      >
        <Box component="form" onSubmit={handleUpdateSubmit}>
          <DialogTitle
            sx={{
              px: 3,
              py: 2.5,
              borderBottom: "1px solid #e5e7eb",
              bgcolor: "#f8fafc",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                  color: "#2563eb",
                  bgcolor: "#eff6ff",
                  border: "1px solid #bfdbfe",
                }}
              >
                <WorkIcon />
              </Box>

              <Box>
                <Typography variant="h6" fontWeight={900} color="#0f172a">
                  Update Job
                </Typography>
                <Typography variant="body2" color="#64748b" fontWeight={600}>
                  Edit job details and save the latest recruiter posting.
                </Typography>
              </Box>
            </Box>
          </DialogTitle>

          <DialogContent
            sx={{
              p: 3,
              bgcolor: "#ffffff",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
                maxHeight: "48vh",
                overflowY: "auto",
                pt: 1,
                pr: 1,
                pb: 0.5,
                scrollbarGutter: "stable",
                "&::-webkit-scrollbar": {
                  width: 10,
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "#f1f5f9",
                  borderRadius: 8,
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#94a3b8",
                  borderRadius: 8,
                  border: "2px solid #f1f5f9",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  backgroundColor: "#64748b",
                },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: "#ffffff",
                },
                "& .MuiInputLabel-root": {
                  fontWeight: 700,
                },
                "& .MuiInputBase-input": {
                  fontWeight: 600,
                  color: "#0f172a",
                },
              }}
            >
                <TextField
                  fullWidth
                  disabled
                  label="Job ID"
                  name="jobId"
                  value={editFormData.jobId}
                />

                <TextField
                  fullWidth
                  label="Job Title"
                  name="jobTitle"
                  value={editFormData.jobTitle}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Company Name"
                  name="companyName"
                  value={editFormData.companyName}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Position"
                  name="position"
                  value={editFormData.position}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Qualification"
                  name="qualification"
                  value={editFormData.qualification}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Experience"
                  name="experience"
                  value={editFormData.experience}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  type="number"
                  label="Salary"
                  name="salary"
                  value={editFormData.salary}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Job Type"
                  name="jobType"
                  value={editFormData.jobType}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  type="number"
                  label="Recruiter Id"
                  name="recruiterId"
                  value={editFormData.recruiterId}
                  onChange={handleEditChange}
                />

                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={editFormData.address}
                  onChange={handleEditChange}
                  sx={{ gridColumn: { xs: "1", md: "span 3" } }}
                />

                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  label="Description"
                  name="description"
                  value={editFormData.description}
                  onChange={handleEditChange}
                  sx={{ gridColumn: { xs: "1", md: "span 3" } }}
                />
            </Box>
          </DialogContent>

          <DialogActions
            sx={{
              px: 3,
              py: 2,
              gap: 1.5,
              borderTop: "1px solid #e5e7eb",
              bgcolor: "#f8fafc",
            }}
          >
            <Button
              onClick={handleEditClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 2.5,
                fontWeight: 800,
                borderColor: "#cbd5e1",
                color: "#334155",
              }}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 3,
                fontWeight: 900,
                bgcolor: "#2563eb",
                boxShadow: "0 10px 24px rgba(37, 99, 235, 0.26)",
                "&:hover": {
                  bgcolor: "#1d4ed8",
                  boxShadow: "0 14px 28px rgba(37, 99, 235, 0.32)",
                },
              }}
            >
              Update Job
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
