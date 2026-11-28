import { Home } from "@mui/icons-material";
import { Box, Button, Container, Typography } from "@mui/material";
import {
  isRouteErrorResponse,
  Link,
  useNavigate,
  useRouteError,
} from "react-router";
const ErrorPage = () => {
  const error = useRouteError();
  let errorMessage = "An unexpected error occurred.";
  if (isRouteErrorResponse(error)) {
    errorMessage = error.status === 404 ? "Page Not Found" : error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Typography variant="h5">{errorMessage}</Typography>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 4 }}>
            <Button
              variant="contained"
              component={Link}
              to="/"
              onClick={() => navigate(-1)}
              endIcon={<Home />}
            >
              Go Back
            </Button>
            <Button
              variant="contained"
              component={Link}
              to="/"
              endIcon={<Home />}
            >
              Return Home
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
export default ErrorPage;
