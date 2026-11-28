import { Box } from "@mui/material";
import { Navigate, Outlet } from "react-router";
import RootAppBar from "../components/root/RootAppBar";
import RootSideBarMini from "../components/root/RootSideBarMini";
import useGetAdmin from "../hooks/auth/useGetAccount";
const RootLayout = () => {
  const { data: admin } = useGetAdmin();
  if (!admin) {
    return <Navigate to="/login" replace />;
  }
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <RootAppBar />
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          flexGrow: 1,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexGrow: 1,
            overflow: "hidden",
          }}
        >
          <RootSideBarMini />
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
              }}
            >
              <Outlet />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
export default RootLayout;
