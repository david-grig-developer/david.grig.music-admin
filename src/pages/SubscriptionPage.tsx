import { Box } from "@mui/material";
import SubscriptionDataGrid from "../components/subscription/SubscriptionDataGrid";
const SubscriptionsPage = () => {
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
        <SubscriptionDataGrid />
      </Box>
    </Box>
  );
};
export default SubscriptionsPage;
