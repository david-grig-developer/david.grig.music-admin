import { Box, IconButton, Tooltip, Typography, styled } from "@mui/material";
import {
  ColumnsPanelTrigger,
  FilterPanelTrigger,
  GridFilterListIcon,
  GridViewColumnIcon,
  ToolbarButton,
  ExportCsv,
  ExportPrint,
  Toolbar,
} from "@mui/x-data-grid";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import PrintIcon from "@mui/icons-material/Print";
import AddIcon from "@mui/icons-material/Add";

declare module "@mui/x-data-grid" {
  interface ToolbarPropsOverrides {
    title?: string;
    tooltipAddTitle?: string;
    handleAddClick?: () => void;
  }
}

type DataGridCustomToolbarProps = {
  title?: string;
  tooltipAddTitle?: string;
  handleAddClick?: () => void;
};

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  boxShadow: theme.shadows[1],
  backgroundColor: theme.palette.background.paper,
  zIndex: 1,
  position: "relative",
}));

const DataGridCustomToolbar = ({
  handleAddClick,
  title = "data",
  tooltipAddTitle = "add",
}: DataGridCustomToolbarProps) => {
  return (
    <StyledToolbar>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Box>
          <Typography
            variant="subtitle2"
            sx={{ textTransform: "uppercase", fontWeight: "bold" }}
          >
            {title}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Tooltip title="Filters">
            <FilterPanelTrigger render={<ToolbarButton />}>
              <GridFilterListIcon fontSize="small" />
            </FilterPanelTrigger>
          </Tooltip>
          <Tooltip title="Columns">
            <ColumnsPanelTrigger render={<ToolbarButton />}>
              <GridViewColumnIcon fontSize="small" />
            </ColumnsPanelTrigger>
          </Tooltip>
          <Tooltip title="Download as CSV">
            <ExportCsv render={<ToolbarButton />}>
              <FileDownloadIcon fontSize="small" />
            </ExportCsv>
          </Tooltip>
          <Tooltip title="Print">
            <ExportPrint render={<ToolbarButton />}>
              <PrintIcon fontSize="small" />
            </ExportPrint>
          </Tooltip>
          {handleAddClick && (
            <Tooltip title={tooltipAddTitle}>
              <IconButton onClick={handleAddClick}>
                <AddIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>
    </StyledToolbar>
  );
};

export default DataGridCustomToolbar;
