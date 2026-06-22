import * as React from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
} from "@mui/material";
import {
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
  { id: "applicationId", label: "Application ID", width: 140, align: "center" },
  { id: "jobTitle", label: "Job Title", width: 190 },
  { id: "jobType", label: "Job Type", width: 130 },
  { id: "companyName", label: "Company Name", width: 190 },
  { id: "appliedDate", label: "Applied Date", width: 150 },
  { id: "phoneNumber", label: "Phone Number", width: 150 },
  { id: "resume", label: "Resume", width: 220 },
  { id: "userId", label: "User ID", width: 100, align: "center" },
  { id: "jobId", label: "Job ID", width: 100, align: "center" },
  { id: "applicationStatus", label: "Status", width: 150 },
  {
    id: "reviewedByRecruiterId",
    label: "Reviewed By Recruiter ID",
    width: 220,
    align: "center",
  },
];

const minTableWidth = columns.reduce((total, column) => total + column.width, 0);

export default function AppliedJobs() {
  const [rows, setRows] = React.useState([]);

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  React.useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await fetch(
          "http://localhost:3333/api/admin/all_applied_jobs"
        );

        const result = await res.json();

        if (!res.ok || result.success === false) {
          throw new Error(result.message || "Unable to load applied jobs");
        }

        setRows(result.data || []);
      } catch (error) {
        console.log("API error:", error);
      }
    };

    fetchAppliedJobs();
  }, []);

  const visibleRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={adminPageSx}>
      <Box sx={adminHeaderSx}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="#0f172a">
            Applied Jobs
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5}>
            Track all applications submitted by users.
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
                  <TableRow hover key={row.applicationId} sx={adminRowSx}>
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
                      No applications found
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
    </Box>
  );
}
