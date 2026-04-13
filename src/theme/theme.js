import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#00C853",
    },
    background: {
      default: "#0B1C2C",
      paper: "#121212",
    },
    text: {
      primary: "#ffffff",
      secondary: "#b0b0b0",
    },
    error: {
      main: "#ff1744",
    },
  },
});

export default theme;
