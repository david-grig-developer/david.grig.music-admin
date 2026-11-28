import { Box } from "@mui/material";
import VideoDataGrid from "../components/video/VideoDataGrid";
const VideosPage = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        flexGrow: 1,
        display: "flex",
        flexDirection: "row",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          flexGrow: 1,
          overflow: "hidden",
        }}
      >
        <VideoDataGrid />
      </Box>
    </Box>
  );
};
export default VideosPage;
