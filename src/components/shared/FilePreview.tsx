import { Box } from "@mui/material";
import useFilePreview from "../../hooks/shared/useFilePreview";

type FilePreviewType = "image" | "audio" | "video";

interface FilePreviewProps {
  serverFileUrl?: string;
  localFile?: File | null;
  type: FilePreviewType | string;
}

const renderPreviewByFileType = (fileUrl: string, type: string) => {
  if (type.startsWith("audio")) {
    return (
      <audio
        src={fileUrl}
        controls
        style={{ width: "100%", display: "block" }}
      />
    );
  }
  if (type.startsWith("video")) {
    return (
      <video
        src={fileUrl}
        controls
        style={{
          width: "100%",
          maxHeight: 240,
          objectFit: "contain",
          display: "block",
        }}
      />
    );
  }
  if (type.startsWith("image")) {
    return (
      <img
        src={fileUrl}
        alt="File preview"
        style={{
          width: "100%",
          maxHeight: 240,
          objectFit: "contain",
          display: "block",
        }}
      />
    );
  }
  return null;
};

const FilePreview = ({ serverFileUrl, localFile, type }: FilePreviewProps) => {
  const { fileUrl: localFileUrl } = useFilePreview(localFile);
  const fileUrl = localFileUrl || serverFileUrl;

  if (!fileUrl) {
    return null;
  }

  return (
    <Box sx={{ width: "100%" }}>{renderPreviewByFileType(fileUrl, type)}</Box>
  );
};

export default FilePreview;
