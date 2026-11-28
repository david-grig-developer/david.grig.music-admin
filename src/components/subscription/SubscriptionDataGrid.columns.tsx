import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem, type GridColDef } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import type { ISubscription } from "../../types/subscription.types";

interface GetSubscriptionColumnsProps {
  onDelete: (row: ISubscription) => void;
}

export const getSubscriptionColumns = ({
  onDelete,
}: GetSubscriptionColumnsProps) =>
  [
    { field: "_id", headerName: "Id", width: 100, editable: false },
    {
      field: "createdAt",
      headerName: "Created At",
      sortable: true,
      editable: false,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: false,
      sortable: true,
    },
    {
      field: "actions",
      type: "actions",
      headerName: "Actions",
      width: 80,
      renderCell: (params) => {
        return (
          <Box sx={{ display: "flex", alignItems: "center" }}>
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
