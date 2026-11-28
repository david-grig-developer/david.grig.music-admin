import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { GridCloseIcon } from "@mui/x-data-grid";
import type { FileType, IFilePreview } from "../../types/shared/file.types";
import FilePreview from "./FilePreview";

interface FilePreviewDrawerProps {
  filePreview: IFilePreview | null;
  onClose: () => void;
}

const DRAWER_WIDTH = 350;

const formatFileSize = (bytes: number): string => {
  if (!bytes || Number.isNaN(bytes)) return "—";
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
};

const FilePreviewDrawer = ({
  filePreview,
  onClose,
}: FilePreviewDrawerProps) => {
  const filePreviewExist = Boolean(filePreview);

  const resolvedType: FileType =
    filePreview?.fileType ||
    (filePreview?.type?.split("/")[0] as FileType) ||
    "image";

  const resolvedMimeType = filePreview?.type || filePreview?.mimetype || "—";

  return (
    <Drawer
      variant="persistent"
      anchor="right"
      open={filePreviewExist}
      sx={{
        flexShrink: 0,
        width: filePreviewExist ? DRAWER_WIDTH : 0,
        "& .MuiDrawer-paper": {
          top: 48,
          height: "calc(100% - 48px)",
          width: DRAWER_WIDTH,
          boxShadow: "none",
          borderLeft: 1,
          borderColor: "divider",
          borderTop: "none",
          boxSizing: "border-box",
          transition: (theme) =>
            theme.transitions.create("transform", {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          p: 2,
        },
      }}
    >
      {filePreview && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              {`${resolvedType} preview`}
            </Typography>
            <IconButton onClick={onClose} size="small" sx={{ borderRadius: 0 }}>
              <GridCloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Card
            variant="outlined"
            sx={{
              width: "100%",
              borderRadius: 0,
            }}
          >
            <CardHeader
              title={filePreview.name}
              slotProps={{
                title: {
                  variant: "subtitle2",
                  noWrap: true,
                },
              }}
            />

            <Box sx={{ px: 2, pb: 1 }}>
              <FilePreview
                serverFileUrl={filePreview.url}
                localFile={null}
                type={resolvedType}
              />
            </Box>

            <CardContent>
              <List dense disablePadding>
                <ListItem
                  disableGutters
                  sx={{ justifyContent: "space-between" }}
                >
                  <ListItemText
                    primary="Type"
                    primaryTypographyProps={{ color: "text.secondary" }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {resolvedMimeType}
                  </Typography>
                </ListItem>
                <ListItem
                  disableGutters
                  sx={{ justifyContent: "space-between" }}
                >
                  <ListItemText
                    primary="Size"
                    primaryTypographyProps={{ color: "text.secondary" }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {formatFileSize(filePreview.size)}
                  </Typography>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>
      )}
    </Drawer>
  );
};

export default FilePreviewDrawer;
