import { Box } from "@mui/material";
import SocialDataGrid from "../components/socials/SocialDataGrid";
const SocialsPage = () => {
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
        <SocialDataGrid />
      </Box>
    </Box>
  );
};
export default SocialsPage;
