import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";

import { BetSlipProvider } from "./context/BetSlipContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BetSlipProvider>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </BetSlipProvider>
);
