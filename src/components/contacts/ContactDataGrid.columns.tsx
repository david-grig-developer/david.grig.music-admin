import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import type { IContact } from "../../types/contact.types";
import type { GridColDef } from "@mui/x-data-grid";
interface GetContactColumnsProps {
  onEdit: (row: IContact) => void;
  onDelete: (row: IContact) => void;
}
export const getContactColumns = ({
  onEdit,
  onDelete,
}: GetContactColumnsProps) =>
  [
    { field: "_id", headerName: "Id", width: 100, editable: false },
    {
      field: "createdAt",
      headerName: "Created At",
      sortable: true,
      editable: false,
    },
    {
      field: "type",
      headerName: "Type",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
      sortable: true,
    },
    {
      field: "label",
      headerName: "Label",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
    },
    {
      field: "value",
      headerName: "Value",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
    },
    {
      field: "link",
      headerName: "Link",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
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
