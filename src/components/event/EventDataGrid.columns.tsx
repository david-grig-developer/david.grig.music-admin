import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  GridActionsCellItem,
  type GridRenderCellParams,
} from "@mui/x-data-grid";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import type { IEvent } from "../../types/event.types";
import { RemoveRedEye } from "@mui/icons-material";
import type { FileType, IFilePreview } from "../../types/shared/file.types";
import type { GridColDef } from "@mui/x-data-grid";
interface GetEventColumnsProps {
  onEdit: (row: IEvent) => void;
  onDelete: (row: IEvent) => void;
  onFilePreviewClick: (filePreview: IFilePreview, type: FileType) => void;
}
export const getEventColumns = ({
  onEdit,
  onDelete,
  onFilePreviewClick,
}: GetEventColumnsProps): GridColDef<IEvent>[] => [
  { field: "_id", headerName: "Id", width: 100, editable: false },
  {
    field: "createdAt",
    headerName: "Created At",
    sortable: true,
    editable: false,
  },
  {
    field: "title",
    headerName: "Title",
    flex: 1,
    minWidth: 150,
    align: "left",
    headerAlign: "left",
    editable: true,
    sortable: true,
  },
  {
    field: "subtitle",
    headerName: "Subtitle",
    flex: 1,
    minWidth: 150,
    align: "left",
    headerAlign: "left",
    editable: true,
  },
  {
    field: "date",
    headerName: "Date",
    width: 120,
    editable: true,
    valueFormatter: (value) => {
      if (!value) return "";
      return new Date(value).toLocaleDateString();
    },
  },
  {
    field: "time",
    headerName: "Time",
    width: 100,
    editable: true,
    valueFormatter: (value) => {
      if (!value) return "";
      return new Date(value).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
  {
    field: "place",
    headerName: "Place",
    width: 150,
    editable: true,
  },
  {
    field: "city",
    headerName: "City",
    width: 120,
    editable: true,
  },
  {
    field: "country",
    headerName: "Country",
    width: 120,
    editable: true,
  },
  {
    field: "location",
    headerName: "Location",
    width: 150,
    editable: true,
  },
  {
    field: "participants",
    headerName: "Participants",
    width: 110,
    valueGetter: (_value, row) => {
      return Array.isArray(row.participants) ? row.participants.length : 0;
    },
  },
  {
    field: "posterFilePreview",
    headerName: "Posterfile Preview",
    align: "center",
    headerAlign: "center",
    width: 130,
    renderCell: (params: GridRenderCellParams<IEvent>) => {
      return (
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {params.row.posterFilePreview ? (
            <Tooltip title={"Poster Preview"}>
              <IconButton
                onClick={(event) => {
                  event.stopPropagation();
                  onFilePreviewClick(params.row.posterFilePreview!, "image");
                }}
                sx={{ padding: "4px" }}
              >
                <RemoveRedEye />
              </IconButton>
            </Tooltip>
          ) : (
            <Typography variant="body2">No preview</Typography>
          )}
        </Box>
      );
    },
  },
  {
    field: "actions",
    type: "actions",
    headerName: "Actions",
    width: 100,
    getActions: (params) => [
      <GridActionsCellItem
        key="edit"
        icon={<EditIcon />}
        label="Edit"
        onClick={() => onEdit(params.row)}
      />,
      <GridActionsCellItem
        key="delete"
        icon={<DeleteIcon />}
        label="Delete"
        onClick={() => onDelete(params.row)}
      />,
    ],
  },
];
