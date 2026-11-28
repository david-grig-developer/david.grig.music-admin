import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { RemoveRedEye } from "@mui/icons-material";
import type { GridColDef } from "@mui/x-data-grid";
import type { FileType, IFilePreview } from "../../types/shared/file.types";
import type { IVideo } from "../../types/video.types";
interface GetVideoColumnsProps {
  onEdit: (row: IVideo) => void;
  onDelete: (row: IVideo) => void;
  onFilePreviewClick: (filePreview: IFilePreview, type: FileType) => void;
}
export const getVideoColumns = ({
  onEdit,
  onDelete,
  onFilePreviewClick,
}: GetVideoColumnsProps) =>
  [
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
      align: "left",
      headerAlign: "left",
      editable: true,
      sortable: true,
    },
    {
      field: "subtitle",
      headerName: "Subtitle",
      flex: 1,
      align: "left",
      headerAlign: "left",
      editable: true,
    },
    {
      field: "filePreview",
      headerName: "Videofile Preview",
      align: "center",
      headerAlign: "center",
      width: 100,
      renderCell: (params) => {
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
            {params.row.filePreview ? (
              <Tooltip title={"Video Preview"}>
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    onFilePreviewClick(params.row.filePreview, "video");
                  }}
                  sx={{
                    padding: "4px",
                  }}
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
      field: "posterFilePreview",
      headerName: "Posterfile Preview",
      align: "center",
      headerAlign: "center",
      width: 100,
      renderCell: (params) => {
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
                    onFilePreviewClick(params.row.posterFilePreview, "image");
                  }}
                  sx={{
                    padding: "4px",
                  }}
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
