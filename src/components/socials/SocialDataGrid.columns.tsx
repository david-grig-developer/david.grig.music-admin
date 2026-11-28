import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Box, Switch } from "@mui/material";
import type { ISocial } from "../../types/social.types";
import type { GridColDef } from "@mui/x-data-grid";
interface GetSocialColumnsProps {
  onEdit: (row: ISocial) => void;
  onDelete: (row: ISocial) => void;
  onToggleAvailable?: (row: ISocial, isAvailable: boolean) => void;
}
export const getSocialColumns = ({
  onEdit,
  onDelete,
  onToggleAvailable,
}: GetSocialColumnsProps) =>
  [
    { field: "_id", headerName: "Id", width: 100, editable: false },
    {
      field: "createdAt",
      headerName: "Created At",
      sortable: true,
      editable: false,
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
      sortable: true,
    },
    {
      field: "url",
      headerName: "URL",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
    },
    {
      field: "isAvailable",
      headerName: "Available",
      width: 110,
      align: "center",
      headerAlign: "center",
      sortable: true,
      editable: false,
      renderCell: (params) => {
        const checked = params.row.isAvailable ?? true;
        return (
          <Switch
            checked={checked}
            size="small"
            color="primary"
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              onToggleAvailable?.(params.row, e.target.checked);
            }}
          />
        );
      },
    },
    {
      field: "actions",
      type: "actions",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => {
        return (
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <GridActionsCellItem
              icon={<EditIcon />}
              label="Edit"
              onClick={() => {
                onEdit(params.row);
              }}
            />
            <GridActionsCellItem
              icon={<DeleteIcon />}
              label="Delete"
              onClick={() => {
                onDelete(params.row);
              }}
            />
          </Box>
        );
      },
    },
  ] as GridColDef[];
