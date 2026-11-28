import { Box } from "@mui/material";
import BioSectionDataGrid from "../components/bio-section/BioSectionDataGrid";
const BioSectionsPage = () => {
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
        <BioSectionDataGrid />
      </Box>
    </Box>
  );
};
export default BioSectionsPage;
