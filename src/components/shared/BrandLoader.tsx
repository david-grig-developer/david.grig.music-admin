import { Box, LinearProgress, Typography } from "@mui/material";
export const BrandLoader = () => {
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        zIndex: 9999,
      }}
    >
      <Box sx={{ width: "240px", textAlign: "center" }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            mb: 2,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "text.primary",
          }}
        >
          David Grig
        </Typography>

        <LinearProgress
          sx={{
            height: 3,
            borderRadius: 2,
            bgcolor: "grey.100",
            "& .MuiLinearProgress-bar": {
              borderRadius: 2,
            },
          }}
        />
      </Box>
    </Box>
  );
};
export default BrandLoader;
