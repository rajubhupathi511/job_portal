import * as React from "react";
import {
  Alert,
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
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
  { id: "name", label: "Name", width: 180 },
  { id: "email", label: "Email", width: 260 },
  { id: "phoneNumber", label: "Phone Number", width: 160 },
  { id: "description", label: "Description", width: 440 },
  { id: "delete", label: "Delete", width: 96, align: "center" },
];

const minTableWidth = columns.reduce((total, column) => total + column.width, 0);

export default function ContactUs() {
  const [rows, setRows] = React.useState([]);
  const [deleteError, setDeleteError] = React.useState("");

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  React.useEffect(() => {
    const fetchContactUs = async () => {
      try {
        const res = await fetch(
          "http://localhost:3333/api/admin/get_all_contact_us"
        );

        const result = await res.json();

        if (!res.ok || result.success === false) {
          throw new Error(result.message || "Unable to load contact us data");
        }

        setRows(result.data || []);
      } catch (error) {
        console.log("API error:", error);
      }
    };

    fetchContactUs();
  }, []);

  const handleDelete = async (row) => {
    const contactId = row.contactId ?? row.contact_id;

    if (!contactId) {
      setDeleteError("Cannot identify this record. Please refresh the page.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this message?")) return;

    setDeleteError("");

    try {
      const res = await fetch(
        `http://localhost:3333/api/admin/delete_contact_by_id?contactId=${contactId}`,
        { method: "DELETE" }
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setRows((oldRows) =>
          oldRows.filter((r) => (r.contactId ?? r.contact_id) !== contactId)
        );
      } else {
        setDeleteError(result.message || "Failed to delete message");
      }
    } catch (e) {
      setDeleteError("Network error — make sure the backend server is running.");
      console.log("Delete error:", e);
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
            Contact Us
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5}>
            View messages submitted through the contact form.
          </Typography>
        </Box>
      </Box>

      {deleteError && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} onClose={() => setDeleteError("")}>
          {deleteError}
        </Alert>
      )}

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
                  <TableRow hover key={row.contactId} sx={adminRowSx}>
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

                      if (column.id === "delete") {
                        return (
                          <TableCell key={column.id} align="center" sx={adminBodyCellSx}>
                            <Tooltip title="Delete message">
                              <IconButton
                                size="small"
                                onClick={() => handleDelete(row)}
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
                          title={String(row[column.id] || "Not added")}
                          sx={{
                            ...adminBodyCellSx,
                            color: row[column.id] ? "#334155" : "#94a3b8",
                          }}
                        >
                          {row[column.id] ? String(row[column.id]) : "Not added"}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center" sx={{ py: 8 }}>
                    <Typography variant="h6" fontWeight={800} color="#0f172a">
                      No messages found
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
