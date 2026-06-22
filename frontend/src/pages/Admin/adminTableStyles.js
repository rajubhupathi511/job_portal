const brandGradient = "linear-gradient(135deg, #07133f 0%, #0a66c2 100%)";

export const adminPageSx = {
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
};

export const adminHeaderSx = {
  display: "flex",
  alignItems: { xs: "flex-start", md: "center" },
  justifyContent: "space-between",
  flexDirection: { xs: "column", md: "row" },
  gap: 1.5,
  mb: 3,
};

export const adminPaperSx = {
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  borderRadius: 3,
  border: "1px solid #e2e8f0",
  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.10)",
  bgcolor: "#ffffff",
};

export const adminTableContainerSx = {
  maxHeight: "calc(100vh - 285px)",
  width: "100%",
  maxWidth: "100%",
  overflowX: "auto",
  overflowY: "auto",
  scrollbarGutter: "stable",
  "&::-webkit-scrollbar": {
    height: 8,
    width: 8,
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#94a3b8",
    borderRadius: 8,
    border: "2px solid #f8fafc",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor: "#f1f5f9",
  },
};

export const adminTableSx = {
  tableLayout: "fixed",
  "& .MuiTableCell-root": {
    borderBottom: "1px solid #e5e7eb",
  },
};

// Shared table sx for pages that use minWidth instead of fixed width
export const sharedTableSx = {
  "& .MuiTableCell-root": {
    borderBottom: "1px solid #e5e7eb",
  },
};

export const adminHeadCellSx = {
  background: brandGradient,
  color: "#ffffff",
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: 0.4,
  lineHeight: 1.25,
  px: 1.75,
  py: 2,
  whiteSpace: "nowrap",
  borderBottom: "none",
};

export const adminBodyCellSx = {
  color: "#334155",
  fontWeight: 700,
  fontSize: 14,
  lineHeight: 1.35,
  px: 1.75,
  py: 1.75,
  overflow: "hidden",
  textOverflow: "ellipsis",
  overflowWrap: "anywhere",
};

export const adminIndexCellSx = {
  ...adminBodyCellSx,
  color: "#0f172a",
  fontWeight: 800,
  textAlign: "center",
};

export const adminActionCellSx = {
  ...adminBodyCellSx,
  textAlign: "center",
  whiteSpace: "nowrap",
};

export const adminPaginationSx = {
  borderTop: "1px solid #e5e7eb",
  bgcolor: "#f8fafc",
  overflow: "visible",
  "& .MuiTablePagination-toolbar": {
    minHeight: 56,
    px: { xs: 1.5, sm: 2 },
    gap: 1,
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },
  "& .MuiTablePagination-spacer": {
    flex: "1 1 auto",
  },
  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
    m: 0,
    whiteSpace: "nowrap",
    fontWeight: 600,
    color: "#475569",
  },
  "& .MuiTablePagination-actions": {
    ml: 1,
    flexShrink: 0,
  },
};

export const adminRowSx = {
  "&:last-child td": { borderBottom: 0 },
  "&:hover td": {
    bgcolor: "#f0f7ff",
  },
};
