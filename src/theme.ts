import { createTheme, alpha } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00e676", light: "#66ffa6", dark: "#00b248" },
    secondary: { main: "#448aff", light: "#83b9ff", dark: "#005ecb" },
    error: { main: "#ff5252" },
    warning: { main: "#ffab40" },
    background: {
      default: "#0a0e17",
      paper: "#111827",
    },
    text: {
      primary: "#e0e6ed",
      secondary: "#8892a4",
    },
    divider: alpha("#ffffff", 0.08),
  },
  typography: {
    fontFamily: "'Inter', 'Helvetica', 'Arial', sans-serif",
    h1: { fontFamily: "'Outfit', sans-serif", fontWeight: 900 },
    h2: { fontFamily: "'Outfit', sans-serif", fontWeight: 800 },
    h3: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    h5: { fontFamily: "'Outfit', sans-serif", fontWeight: 600 },
    h6: { fontFamily: "'Outfit', sans-serif", fontWeight: 600 },
    button: { fontWeight: 600, textTransform: "none" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 24px",
          fontSize: "0.9rem",
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #00e676, #00c853)",
          color: "#0a0e17",
          "&:hover": {
            background: "linear-gradient(135deg, #66ffa6, #00e676)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: "#111827",
          border: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(12px)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
  },
});

export default theme;
