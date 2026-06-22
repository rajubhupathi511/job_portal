import * as React from "react";
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  IconButton,
  Link,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";
import {
  adminBodyCellSx,
  adminHeadCellSx,
  adminIndexCellSx,
  adminPaginationSx,
  adminRowSx,
  adminTableContainerSx,
  adminTableSx,
} from "./adminTableStyles";

const columns = [
  { id: "sno", label: "SNO", width: 72, align: "center" },
  { id: "recruiterName", label: "Name", width: 190 },
  { id: "status", label: "Status", width: 150 },
  { id: "action", label: "Action", width: 170 },
  { id: "email", label: "Email", width: 240 },
  { id: "phoneNumber", label: "Phone", width: 150 },
  { id: "companyName", label: "Company", width: 190 },
  { id: "companyWebsite", label: "Website", width: 220 },
  { id: "companyLocation", label: "Location", width: 190 },
  { id: "delete", label: "Delete", width: 96, align: "center" },
];

const minTableWidth = columns.reduce((total, column) => total + column.width, 0);

const statusColors = {
  APPROVED: {
    color: "#047857",
    backgroundColor: "#ecfdf5",
    borderColor: "#a7f3d0",
  },
  PENDING_APPROVAL: {
    color: "#b45309",
    backgroundColor: "#fffbeb",
    borderColor: "#fde68a",
  },
  REJECTED: {
    color: "#b91c1c",
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
  },
};

function normalizeStatus(status) {
  const value = String(status || "PENDING_APPROVAL")
    .trim()
    .toUpperCase()
    .replaceAll(" ", "_");

  if (value === "AP" || value === "APPROVED") {
    return "APPROVED";
  }

  if (value === "REJECT" || value === "REJECTED") {
    return "REJECTED";
  }

  return "PENDING_APPROVAL";
}

function formatStatus(status) {
  return normalizeStatus(status).replaceAll("_", " ");
}

function RecruiterCell({ row }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: 2,
          display: "grid",
          placeItems: "center",
          color: "#2563eb",
          bgcolor: "#eff6ff",
          fontWeight: 800,
        }}
      >
        {(row.recruiterName || "R").charAt(0).toUpperCase()}
      </Box>

      <Box>
        <Typography fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
          {row.recruiterName || "Not added"}
        </Typography>
      </Box>
    </Box>
  );
}

export default function Recruiters() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [updatingId, setUpdatingId] = React.useState(null);

  React.useEffect(() => {
    const fetchRecruiters = async () => {
      try {
        const res = await fetch("http://localhost:3333/api/admin/get_recuriters");
        const result = await res.json();

        if (!res.ok || result.success === false) {
          throw new Error(result.message || "Unable to load recruiters");
        }

        setRows(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecruiters();
  }, []);

  const approvedCount = rows.filter(
    (row) => normalizeStatus(row.status) === "APPROVED"
  ).length;

  const pendingCount = rows.filter(
    (row) => normalizeStatus(row.status) === "PENDING_APPROVAL"
  ).length;

  const visibleRows = React.useMemo(
    () => rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rows, rowsPerPage]
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const handleDelete = async (recruiterId) => {
    if (!window.confirm("Are you sure you want to delete this recruiter?")) return;

    try {
      const res = await fetch(
        `http://localhost:3333/api/admin/delete_recruiter_by_id?recruiterId=${recruiterId}`,
        { method: "DELETE" }
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setRows((oldRows) => oldRows.filter((row) => row.recruiterId !== recruiterId));
      } else {
        setError(result.message || "Failed to delete recruiter");
      }
    } catch (err) {
      setError("Something went wrong while deleting recruiter");
    }
  };

  const handleStatusChange = async (row, status) => {
    setUpdatingId(row.recruiterId);
    setError("");

    try {
      const res = await fetch("http://localhost:3333/api/admin/update_recuriter", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recruiterId: row.recruiterId,
          status,
        }),
      });

      const result = await res.json();

      if (!res.ok || result.success === false) {
        throw new Error(result.message || "Unable to update recruiter status");
      }

      setRows((currentRows) =>
        currentRows.map((item) =>
          item.recruiterId === row.recruiterId
            ? { ...item, status }
            : item
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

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
          <Typography variant="h4" fontWeight={800} color="#0f172a">
            Recruiters
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          <Chip
            icon={<PeopleIcon />}
            label={`${rows.length} total`}
            sx={{
              bgcolor: "#eff6ff",
              color: "#1d4ed8",
              fontWeight: 800,
            }}
          />

          <Chip
            icon={<BusinessIcon />}
            label={`${approvedCount} approved`}
            sx={{
              bgcolor: "#ecfdf5",
              color: "#047857",
              fontWeight: 800,
            }}
          />

          <Chip
            icon={<LocationOnIcon />}
            label={`${pendingCount} pending`}
            sx={{
              bgcolor: "#fffbeb",
              color: "#b45309",
              fontWeight: 800,
            }}
          />
        </Box>
      </Box>

      <Paper
        sx={{
          width: "100%",
          overflow: "hidden",
          borderRadius: 2,
          border: "1px solid #e5e7eb",
          boxShadow: "0 18px 45px rgba(15, 23, 42, 0.08)",
        }}
      >
        {error && (
          <Alert severity="error" sx={{ borderRadius: 0 }}>
            {error}
          </Alert>
        )}

        <TableContainer
          sx={{
            ...adminTableContainerSx,
            maxHeight: "calc(100vh - 290px)",
          }}
        >
          <Table
            stickyHeader
            aria-label="recruiters table"
            sx={{ ...adminTableSx, minWidth: minTableWidth }}
          >
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || "left"}
                    sx={{
                      ...adminHeadCellSx,
                      width: column.width,
                    }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading && (
                <TableRow>
                  <TableCell colSpan={columns.length} sx={{ py: 8 }}>
                    <Box sx={{ display: "grid", placeItems: "center", gap: 2 }}>
                      <CircularProgress size={32} />
                      <Typography color="#64748b" fontWeight={700}>
                        Loading recruiters
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}

              {!loading && !error && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columns.length} sx={{ py: 8 }}>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h6" fontWeight={800} color="#0f172a">
                        No recruiters found
                      </Typography>

                      <Typography color="#64748b" mt={0.5}>
                        New recruiter registrations will appear here.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                visibleRows.map((row, index) => (
                  <TableRow
                    hover
                    tabIndex={-1}
                    key={row.recruiterId}
                    sx={adminRowSx}
                  >
                    {columns.map((column) => {
                      const value = row[column.id];

                      if (column.id === "sno") {
                        return (
                          <TableCell
                            key={column.id}
                            align="center"
                            sx={{
                              ...adminIndexCellSx,
                            }}
                          >
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                        );
                      }

                      if (column.id === "recruiterName") {
                        return (
                          <TableCell key={column.id} sx={adminBodyCellSx}>
                            <RecruiterCell row={row} />
                          </TableCell>
                        );
                      }

                      if (column.id === "companyWebsite") {
                        return (
                          <TableCell key={column.id} sx={adminBodyCellSx}>
                            {value ? (
                              <Link
                                href={
                                  value.startsWith("http")
                                    ? value
                                    : `https://${value}`
                                }
                                target="_blank"
                                rel="noreferrer"
                                underline="hover"
                                sx={{
                                  display: "block",
                                  fontWeight: 700,
                                  overflowWrap: "anywhere",
                                  wordBreak: "break-word",
                                }}
                              >
                                {value}
                              </Link>
                            ) : (
                              <Typography color="#94a3b8">Not added</Typography>
                            )}
                          </TableCell>
                        );
                      }

                      if (column.id === "status") {
                        const status = normalizeStatus(value);
                        const styles =
                          statusColors[status] || statusColors.PENDING_APPROVAL;

                        return (
                          <TableCell key={column.id} sx={adminBodyCellSx}>
                            <Chip
                              label={formatStatus(status)}
                              size="small"
                              sx={{
                                ...styles,
                                maxWidth: "100%",
                                border: "1px solid",
                                fontWeight: 800,
                                textTransform: "capitalize",
                                "& .MuiChip-label": {
                                  overflow: "hidden",
                                  px: 1,
                                  textOverflow: "ellipsis",
                                },
                              }}
                            />
                          </TableCell>
                        );
                      }

                      if (column.id === "action") {
                        const isUpdating = updatingId === row.recruiterId;

                        return (
                          <TableCell key={column.id} sx={adminBodyCellSx}>
                            <Select
                              size="small"
                              fullWidth
                              value={normalizeStatus(row.status)}
                              disabled={isUpdating}
                              onChange={(event) =>
                                handleStatusChange(row, event.target.value)
                              }
                              sx={{
                                bgcolor: "#ffffff",
                                fontWeight: 800,
                                "& .MuiSelect-select": {
                                  py: 0.75,
                                  fontSize: 13,
                                },
                              }}
                            >
                              <MenuItem value="PENDING_APPROVAL">
                                Pending
                              </MenuItem>
                              <MenuItem value="APPROVED">Approved</MenuItem>
                              <MenuItem value="REJECTED">Rejected</MenuItem>
                            </Select>
                          </TableCell>
                        );
                      }

                      if (column.id === "delete") {
                        return (
                          <TableCell key={column.id} align="center" sx={adminBodyCellSx}>
                            <Tooltip title="Delete recruiter">
                              <IconButton
                                size="small"
                                onClick={() => handleDelete(row.recruiterId)}
                                sx={{
                                  color: "#ef4444",
                                  "&:hover": { bgcolor: "#fef2f2", color: "#b91c1c" },
                                }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        );
                      }

                      return (
                        <TableCell
                          key={column.id}
                          align={column.align || "left"}
                          sx={{
                            ...adminBodyCellSx,
                            color: value ? "#334155" : "#94a3b8",
                          }}
                        >
                          {value || "Not added"}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            ...adminPaginationSx,
          }}
        />
      </Paper>
    </Box>
  );
}
