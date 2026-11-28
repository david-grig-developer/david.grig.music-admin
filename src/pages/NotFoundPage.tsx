import { Home, ArrowBack } from "@mui/icons-material";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router";
const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        gap: 4,
      }}
    >
      <Typography variant="h4">Oops! Page Not Found</Typography>
      <Stack gap={2} direction={"row"}>
        <Button
          variant="outlined"
          onClick={() => {
            navigate(-1);
          }}
          startIcon={<ArrowBack />}
        >
          Go Back
        </Button>
        <Button variant="outlined" component={Link} to="/" endIcon={<Home />}>
          Return Home
        </Button>
      </Stack>
    </Box>
  );
};
export default NotFoundPage;
