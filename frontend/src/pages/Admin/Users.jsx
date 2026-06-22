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
  IconButton,
  Tooltip,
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
  { id: "userId", label: "User ID", width: 100, align: "center" },
  { id: "name", label: "Name", width: 170 },
  { id: "fatherName", label: "Father Name", width: 170 },
  { id: "email", label: "Email", width: 230 },
  { id: "phoneNumber", label: "Phone Number", width: 150 },
  { id: "dateOfBirth", label: "Date Of Birth", width: 150 },
  { id: "address", label: "Address", width: 260 },
  { id: "resume", label: "Resume", width: 220 },
  { id: "delete", label: "Delete", width: 96, align: "center" },

];

const minTableWidth = columns.reduce((total, column) => total + column.width, 0);

export default function Users() {
  const [rows, setRows] = React.useState([]);

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:3333/api/admin/users");
        const result = await res.json();

        if (!res.ok || result.success === false) {
          throw new Error(result.message || "Unable to load users");
        }

        setRows(result.data || []);
      } catch (error) {
        console.log("API error:", error);
      }
    };

    fetchUsers();
  }, []);


  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(
        `http://localhost:3333/api/admin/delete_user_by_id?userId=${userId}`,
        { method: "DELETE" }
      );

      const result = await res.json();

      if (res.ok && result.success) {
        setRows((oldRows) => oldRows.filter((row) => row.userId !== userId));
      } else {
        alert(result.message || "Failed to delete user");
      }
    } catch (e) {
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
            Users
          </Typography>
          <Typography variant="body1" color="#64748b" mt={0.5}>
            Review registered job seekers and profile details.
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
                  <TableRow hover key={row.userId} sx={adminRowSx}>
                    {columns.map((column) => {
                      if (column.id === "sno") {
                        return (
                          <TableCell key={column.id} align="center" sx={adminIndexCellSx}>
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                        );
                      }

                      if (column.id === "delete") {
                        return (
                          <TableCell key={column.id} align="center" sx={adminBodyCellSx}>
                            <Tooltip title="Delete user">
                              <IconButton
                                size="small"
                                onClick={() => handleDelete(row.userId)}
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
                      No users found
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
