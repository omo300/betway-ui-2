import React from "react";
import { Box } from "@mui/material";

const MainLayout = ({ children }) => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>

      {/* HEADER */}
      <Box sx={{ height: 70, bgcolor: "background.paper", display: "flex", alignItems: "center", px: 2 }}>
        HEADER
      </Box>

      {/* BODY */}
      <Box sx={{ display: "flex" }}>

        {/* SIDEBAR */}
        <Box sx={{ width: "20%", display: { xs: "none", md: "block" }, bgcolor: "background.paper", minHeight: "100vh" }}>
          SIDEBAR
        </Box>

        {/* MAIN */}
        <Box sx={{ flex: 1, p: 2 }}>
          {children}
        </Box>

        {/* BETSLIP */}
        <Box sx={{ width: "20%", display: { xs: "none", md: "block" }, bgcolor: "background.paper", minHeight: "100vh" }}>
          BETSLIP
        </Box>

      </Box>
    </Box>
  );
};

export default MainLayout;
