import { createTheme } from "@mui/material/styles";

const hairline = "rgba(15, 76, 92, 0.14)";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0f4c5c" },
    secondary: { main: "#9a3412" },
    background: { default: "#f7f8f7", paper: "#ffffff" },
    divider: hairline,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
    h1: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em" },
    h2: { fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.01em" },
    h3: { fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.4 },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.6 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: false } },
    MuiContainer: {
      defaultProps: { maxWidth: "lg" },
      styleOverrides: {
        maxWidthLg: { "@media (min-width: 1200px)": { maxWidth: 1440 } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
        outlined: { borderColor: hairline, boxShadow: "0 1px 2px rgba(15, 76, 92, 0.04)" },
      },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          borderColor: hairline,
          boxShadow: "0 1px 2px rgba(15, 76, 92, 0.04)",
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: "rgba(15, 76, 92, 0.12)" } },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true },
      styleOverrides: { root: { boxShadow: "none" } },
    },
  },
});

export default theme;
