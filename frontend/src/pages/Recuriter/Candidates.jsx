import { useEffect, useMemo, useState } from "react";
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
  Typography,
  CircularProgress,
  Alert,
  Button,
  Chip,
  FormControl,
  Select,
  MenuItem,
  Snackbar,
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

import GroupsIcon from "@mui/icons-material/Groups";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

const GET_APPLIED_CANDIDATES_API =
  "http://localhost:3333/api/recruiter/recruiters_applied_candidates";

const UPDATE_STATUS_API =
  "http://localhost:3333/api/recruiter/application_status_update";

const statusOptions = [
  { value: "SHORTLISTED", label: "Shortlisted" },
  { value: "REJECTED", label: "Rejected" },
  { value: "SELECTED", label: "Selected" },
];

const columns = [
  { id: "sno", label: "SNO", minWidth: 70 },
  { id: "jobId", label: "Job ID", minWidth: 90 },
  { id: "applicationJobTitle", label: "Job Title", minWidth: 180 },
  { id: "applicationJobType", label: "Job Type", minWidth: 140 },
  { id: "applicationCompanyName", label: "Company Name", minWidth: 200 },
  { id: "appliedDate", label: "Applied Date", minWidth: 150 },
  { id: "applicationStatus", label: "Current Status", minWidth: 160 },
  { id: "updateStatus", label: "Update Status", minWidth: 180 },
  { id: "userId", label: "User ID", minWidth: 90 },
  { id: "name", label: "Name", minWidth: 160 },
  { id: "fatherName", label: "Father Name", minWidth: 180 },
  { id: "email", label: "Email", minWidth: 220 },
  { id: "appliedPhoneNumber", label: "Applied Phone", minWidth: 160 },
  { id: "phoneNumber", label: "User Phone", minWidth: 160 },
  { id: "dateOfBirth", label: "Date of Birth", minWidth: 150 },
  { id: "userAddress", label: "Address", minWidth: 250 },
  { id: "resume", label: "Resume", minWidth: 120 },
];

function AppliedCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const statusCounts = useMemo(() => {
    const counts = {
      total: candidates.length,
      applied: 0,
      shortlisted: 0,
      selected: 0,
      rejected: 0,
    };

    candidates.forEach((candidate) => {
      const status = String(candidate.applicationStatus || "").toUpperCase();

      if (status === "APPLIED") counts.applied += 1;
      if (status === "SHORTLISTED") counts.shortlisted += 1;
      if (status === "SELECTED") counts.selected += 1;
      if (status === "REJECTED") counts.rejected += 1;
    });

    return counts;
  }, [candidates]);

  const fetchAppliedCandidates = async () => {
    try {
      setLoading(true);
      setError("");

      const recruiterId = localStorage.getItem("recruiterId");

      if (!recruiterId) {
        setError("Recruiter ID not found. Please login again.");
        return;
      }

      const res = await fetch(
        `${GET_APPLIED_CANDIDATES_API}?recruiterId=${recruiterId}`
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setCandidates(result.data || []);
      } else {
        setError(result.message || "Failed to fetch applied candidates");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching applied candidates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppliedCandidates();
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const handleStatusUpdate = async (item, newStatus) => {
    try {
      setError("");
      setSuccessMessage("");

      if (!item?.applicationId) {
        setError(
          "Application ID not found. Please return applicationId from your GET API."
        );
        return;
      }

      setUpdatingId(item.applicationId);

      const res = await fetch(UPDATE_STATUS_API, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          applicationId: item.applicationId,
          applicationStatus: newStatus,
        }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setCandidates((prevCandidates) =>
          prevCandidates.map((candidate) =>
            candidate.applicationId === item.applicationId
              ? { ...candidate, applicationStatus: newStatus }
              : candidate
          )
        );

        setSuccessMessage("Application status updated successfully");
      } else {
        setError(result.message || "Failed to update application status");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while updating application status");
    } finally {
      setUpdatingId(null);
    }
  };

  const getResumeLink = (row) => {
    const resume = row?.resume || row?.userResume || row?.user?.resume;

    if (!resume) return "";

    if (resume.startsWith("http")) {
      return resume;
    }

    return `http://localhost:3333/uploads/${resume}`;
  };

  const getStatusColor = (status) => {
    switch (String(status).toUpperCase()) {
      case "APPLIED":
        return "primary";
      case "SHORTLISTED":
        return "info";
      case "SELECTED":
        return "success";
      case "REJECTED":
        return "error";
      case "PENDING":
        return "warning";
      default:
        return "default";
    }
  };

  const CountBadge = ({ icon, count, label, bgColor, textColor }) => {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 0.8,
          borderRadius: 999,
          backgroundColor: bgColor,
          color: textColor,
          fontWeight: 900,
          whiteSpace: "nowrap",
        }}
      >
        {icon}

        <Typography
          component="span"
          sx={{
            fontWeight: 900,
            fontSize: "15px",
            color: textColor,
          }}
        >
          {count} {label}
        </Typography>
      </Box>
    );
  };

  const paginatedCandidates = candidates.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#0f172a",
              mb: 1,
            }}
          >
            Applied Candidates
          </Typography>

          <Typography
            sx={{
              color: "#64748b",
              fontSize: "15px",
            }}
          >
            View all candidates who applied for your jobs and update their
            application status.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "flex-start", md: "flex-end" },
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <CountBadge
            icon={<GroupsIcon fontSize="small" />}
            count={statusCounts.total}
            label="total"
            bgColor="#eef2ff"
            textColor="#1d4ed8"
          />

          <CountBadge
            icon={<PendingActionsIcon fontSize="small" />}
            count={statusCounts.applied}
            label="applied"
            bgColor="#fef3c7"
            textColor="#b45309"
          />

          <CountBadge
            icon={<PlaylistAddCheckIcon fontSize="small" />}
            count={statusCounts.shortlisted}
            label="shortlisted"
            bgColor="#e0f2fe"
            textColor="#0369a1"
          />

          <CountBadge
            icon={<CheckCircleIcon fontSize="small" />}
            count={statusCounts.selected}
            label="selected"
            bgColor="#dcfce7"
            textColor="#047857"
          />

          <CountBadge
            icon={<CancelIcon fontSize="small" />}
            count={statusCounts.rejected}
            label="rejected"
            bgColor="#fee2e2"
            textColor="#b91c1c"
          />
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper sx={adminPaperSx}>
        {loading ? (
          <Box
            sx={{
              height: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer sx={adminTableContainerSx}>
              <Table stickyHeader sx={sharedTableSx}>
                <TableHead>
                  <TableRow>
                    {columns.map((column) => (
                      <TableCell
                        key={column.id}
                        sx={{ ...adminHeadCellSx, minWidth: column.minWidth }}
                      >
                        {column.label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {paginatedCandidates.length > 0 ? (
                    paginatedCandidates.map((item, index) => {
                      const resumeLink = getResumeLink(item);

                      return (
                        <TableRow
                          hover
                          key={
                            item.applicationId ||
                            `${item.jobId}-${item.userId}-${index}`
                          }
                          sx={adminRowSx}
                        >
                          <TableCell sx={adminBodyCellSx}>
                            {page * rowsPerPage + index + 1}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.jobId || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.applicationJobTitle || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.applicationJobType || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.applicationCompanyName || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.appliedDate || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.applicationStatus ? (
                              <Chip
                                label={item.applicationStatus}
                                color={getStatusColor(item.applicationStatus)}
                                size="small"
                                sx={{
                                  fontWeight: 800,
                                  minWidth: 95,
                                }}
                              />
                            ) : (
                              "-"
                            )}
                          </TableCell>

                          <TableCell sx={{ ...adminBodyCellSx, overflow: "visible" }}>
                            <FormControl size="small" fullWidth>
                              <Select
                                value=""
                                displayEmpty
                                disabled={
                                  updatingId === item.applicationId ||
                                  !item.applicationId
                                }
                                onChange={(e) =>
                                  handleStatusUpdate(item, e.target.value)
                                }
                                sx={{
                                  borderRadius: 2,
                                  fontWeight: 700,
                                  minWidth: 150,
                                }}
                              >
                                <MenuItem value="" disabled>
                                  Change Status
                                </MenuItem>

                                {statusOptions.map((status) => (
                                  <MenuItem
                                    key={status.value}
                                    value={status.value}
                                  >
                                    {status.label}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.userId || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.name || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.fatherName || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.email || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.appliedPhoneNumber || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.phoneNumber || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.dateOfBirth || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.userAddress || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {resumeLink ? (
                              <Button
                                variant="outlined"
                                size="small"
                                href={resumeLink}
                                target="_blank"
                                rel="noreferrer"
                                sx={{
                                  textTransform: "none",
                                  fontWeight: 700,
                                  borderRadius: 2,
                                }}
                              >
                                View
                              </Button>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        align="center"
                        sx={{
                          py: 5,
                          fontWeight: 700,
                          color: "#64748b",
                        }}
                      >
                        No applied candidates found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25, 50]}
              component="div"
              count={candidates.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={adminPaginationSx}
            />
          </>
        )}
      </Paper>

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={2500}
        onClose={() => setSuccessMessage("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default AppliedCandidates;