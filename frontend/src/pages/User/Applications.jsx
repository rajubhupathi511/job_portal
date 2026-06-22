import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Button,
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

import RefreshIcon from "@mui/icons-material/Refresh";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const getArrayData = (result) => {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    if (Array.isArray(result?.user)) return result.user;
    if (Array.isArray(result?.applications)) return result.applications;
    if (Array.isArray(result?.appliedJobs)) return result.appliedJobs;
    return [];
  };

  const getResumeLink = (resume) => {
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

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("User ID not found. Please login again.");
        return;
      }

      const res = await fetch(
        `http://localhost:3333/api/user/get_applied_jobs?userId=${userId}`,
        {
          cache: "no-store",
        }
      );

      const result = await res.json();

      console.log("Applications result:", result);

      setApplications(getArrayData(result));
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <Box>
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
            Applications
          </Typography>

          <Typography color="#64748b" fontWeight={600} mt={0.5}>
            View all jobs you have applied for.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchApplications}
          sx={{
            textTransform: "none",
            fontWeight: 800,
            borderRadius: 2,
          }}
        >
          Refresh
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={adminPaperSx}>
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
        ) : (
          <>
          <TableContainer sx={adminTableContainerSx}>
            <Table stickyHeader sx={sharedTableSx}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 60 }}>SNO</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 130 }}>Application ID</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 90 }}>Job ID</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 180 }}>Job Title</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 180 }}>Company</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 130 }}>Job Type</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 140 }}>Phone</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 130 }}>Status</TableCell>
                  <TableCell sx={{ ...adminHeadCellSx, minWidth: 100 }}>Resume</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {applications.length > 0 ? (
                  applications
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((item, index) => {
                      const resumeLink = getResumeLink(item.resume);

                      return (
                        <TableRow hover key={item.applicationId || index} sx={adminRowSx}>
                          <TableCell sx={adminBodyCellSx}>
                            {page * rowsPerPage + index + 1}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.applicationId || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.jobId || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.jobTitle || item.applicationJobTitle || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.companyName ||
                              item.applicationCompanyName ||
                              "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.jobType || item.applicationJobType || "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            {item.phoneNumber ||
                              item.appliedPhoneNumber ||
                              "-"}
                          </TableCell>

                          <TableCell sx={adminBodyCellSx}>
                            <Chip
                              label={item.applicationStatus || "APPLIED"}
                              color={getStatusColor(item.applicationStatus)}
                              size="small"
                              sx={{ fontWeight: 800 }}
                            />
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
                                  fontWeight: 800,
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
                    <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                      No applications found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={applications.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setPage(0);
            }}
            sx={adminPaginationSx}
          />
          </>
        )}
      </Paper>
    </Box>
  );
}

export default Applications;