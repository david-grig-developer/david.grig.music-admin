import { Box, Paper, Typography } from "@mui/material";
import LoginAdminForm from "../components/auth/LoginForm";

const LoginPage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: { xs: 3, sm: 4 },
          borderRadius: 0,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                bgcolor: "primary.main",
                flexShrink: 0,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                fontFamily: '"JetBrains Mono", monospace',
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "text.secondary",
              }}
            >
              David Grig Music // Admin
            </Typography>
          </Box>

          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              color: "text.primary",
            }}
          >
            Sign In
          </Typography>
        </Box>

        <LoginAdminForm />
      </Paper>
    </Box>
  );
};

export default LoginPage;
