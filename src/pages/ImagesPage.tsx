import { Box } from "@mui/material";
import ImageDataGrid from "../components/image/ImageDataGrid";
const ImagesPage = () => {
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
        <ImageDataGrid />
      </Box>
    </Box>
  );
};
export default ImagesPage;
