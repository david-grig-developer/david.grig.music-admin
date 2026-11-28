import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { GridActionsCellItem } from "@mui/x-data-grid";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import type { IAudio } from "../../types/audio.types";
import { RemoveRedEye } from "@mui/icons-material";
import type { FileType, IFilePreview } from "../../types/shared/file.types";
import type { GridColDef } from "@mui/x-data-grid";
interface GetAudioColumnsProps {
  onEdit: (row: IAudio) => void;
  onDelete: (row: IAudio) => void;
  onFilePreviewClick: (filePreview: IFilePreview, type: FileType) => void;
}
export const getAudioColumns = ({
  onEdit,
  onDelete,
  onFilePreviewClick,
}: GetAudioColumnsProps) =>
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
      headerName: "Audiofile Preview",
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
              <Tooltip title={"Audio Preview"}>
                <IconButton
                  onClick={(event) => {
                    event.stopPropagation();
                    onFilePreviewClick(params.row.filePreview, "audio");
                  }}
                  sx={{
                    padding: "4px",
                  }}
                >
                  <RemoveRedEye />
                </IconButton>
              </Tooltip>
            ) : (
              <Typography variant="body2">
                No <br /> preview
              </Typography>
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
