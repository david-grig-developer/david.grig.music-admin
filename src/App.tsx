import "./App.css";
import { Box, CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { themeDarkOptions, themeLightOptions } from "./config/muiThemeOptions";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import useThemeStore from "./store/useThemeMode";
import useGetAdmin from "./hooks/auth/useGetAccount";
import { SnackbarProvider } from "notistack";
import BrandLoader from "./components/shared/BrandLoader";
const themeDark = createTheme(themeDarkOptions);
const themeLight = createTheme(themeLightOptions);
const App = () => {
  const { theme } = useThemeStore();
  const { data: admin, isPending, isFetching } = useGetAdmin();
  const currentTheme = theme === "dark" ? themeDark : themeLight;
  if (isPending || (!admin && isFetching)) {
    return (
      <ThemeProvider theme={currentTheme}>
        <>
          {/* <style>
            @import
            url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Syne:wght@400..800&display=swap');
          </style> */}
          <CssBaseline />
          <SnackbarProvider
            maxSnack={3}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            autoHideDuration={4000}
          >
            <BrandLoader />
          </SnackbarProvider>
        </>
      </ThemeProvider>
    );
  }
  return (
    <ThemeProvider theme={theme === "dark" ? themeDark : themeLight}>
      <CssBaseline />
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        autoHideDuration={4000}
      >
        <Box>
          <RouterProvider router={router} />
        </Box>
      </SnackbarProvider>
    </ThemeProvider>
  );
};
export default App;
