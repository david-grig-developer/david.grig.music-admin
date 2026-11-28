import { type ThemeOptions } from "@mui/material/styles";

const sharedTypography: ThemeOptions["typography"] = {
  fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
  h1: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 700,
  },
  h2: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 700,
  },
  h3: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 700,
  },
  h4: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 700,
  },
  h5: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 600,
  },
  h6: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontWeight: 600,
  },
  button: {
    fontFamily: '"JetBrains Mono", monospace',
    fontWeight: 600,
    fontSize: "11px",
    letterSpacing: "0.14em",
  },
};

export const themeDarkOptions: ThemeOptions = {
  palette: {
    mode: "dark",
    text: { primary: "#F5F5F3", secondary: "#8E8E93" },
    primary: {
      main: "#E5482E",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#F5F5F3",
      contrastText: "#0E0E10",
    },
    error: { main: "#F87171" },
    divider: "rgba(255, 255, 255, 0.12)",
    background: { default: "#0E0E10", paper: "#161619" },
  },
  typography: sharedTypography,
  shape: { borderRadius: 0 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollbarColor: "rgba(229, 72, 46, 0.45) #0E0E10",
          scrollbarWidth: "thin",
        },
        "*::-webkit-scrollbar": { width: "8px", height: "8px" },
        "*::-webkit-scrollbar-track": { background: "#0E0E10" },
        "*::-webkit-scrollbar-thumb": {
          background: "rgba(229, 72, 46, 0.45)",
          borderRadius: "0px",
          border: "2px solid #0E0E10",
        },
        "*::-webkit-scrollbar-thumb:hover": { background: "#E5482E" },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
        },
      },
    },
  },
};

export const themeLightOptions: ThemeOptions = {
  palette: {
    mode: "light",
    text: { primary: "#111113", secondary: "#6E6E73" },
    primary: {
      main: "#D9381E",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#111113",
      contrastText: "#F8F8F6",
    },
    error: { main: "#DC2626" },
    divider: "rgba(0, 0, 0, 0.12)",
    background: { default: "#F8F8F6", paper: "#EFEFED" },
  },
  typography: sharedTypography,
  shape: { borderRadius: 0 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollbarColor: "rgba(217, 56, 30, 0.35) #F8F8F6",
          scrollbarWidth: "thin",
        },
        "*::-webkit-scrollbar": { width: "8px", height: "8px" },
        "*::-webkit-scrollbar-track": { background: "#F8F8F6" },
        "*::-webkit-scrollbar-thumb": {
          background: "rgba(217, 56, 30, 0.35)",
          borderRadius: "0px",
          border: "2px solid #F8F8F6",
        },
        "*::-webkit-scrollbar-thumb:hover": { background: "#D9381E" },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
        },
      },
    },
  },
};
