export default {
  "& .MuiDataGrid-main": {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  "& .MuiDataGrid-virtualScroller": {
    flex: "1 1 auto",
    overflowY: "auto !important",
  },
  "& .MuiDataGrid-virtualScrollerContent": {
    height: "auto !important",
  },
  "& .MuiDataGrid-footerContainer": {
    flexShrink: 0,
    marginTop: "auto",
  },
  "--DataGrid-rowBorderColor": "#333 !important",
  borderColor: "#333 !important",
  "& .MuiDataGrid-columnHeaders": {
    borderBottom: "none !important",
    backgroundColor: "inherit",
  },
  "& .MuiDataGrid-cell, & .MuiDataGrid-columnHeader": {
    borderBottom: "1px solid #333 !important",
    borderRight: "1px solid #333 !important",
  },
  "& .MuiDataGrid-row": {
    borderBottom: "none !important",
  },
  "& .MuiDataGrid-row:last-child .MuiDataGrid-cell": {
    borderBottom: "none !important",
  },
  "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
    outline: "none !important",
  },
  "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
    {
      outline: "none !important",
    },
  "& .MuiDataGrid-columnHeader--showColumnRightBorder, & .MuiDataGrid-columnHeader--withRightBorder":
    {
      borderColor: "transparent !important",
    },
  "& .MuiDataGrid-columnHeader:hover": {
    outline: "none !important",
    borderColor: "#333 !important",
  },
  "& .MuiDataGrid-columnSeparator": {
    visibility: "hidden !important",
    display: "none !important",
  },
};
