import { Box } from "@mui/material";
import MessageDataGrid from "../components/message/MessageDataGrid";
const MessagesPage = () => {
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
        <MessageDataGrid />
      </Box>
    </Box>
  );
};
export default MessagesPage;
