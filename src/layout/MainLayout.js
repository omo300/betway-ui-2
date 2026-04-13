import React from "react";
import { Box } from "@mui/material";

const MainLayout = ({ children }) => {
  return (
    <Box>
      <Box sx={{ height: 80, bgcolor: "background.paper" }}>
        Header Placeholder
      </Box>

      <Box sx={{ display: "flex" }}>
        <Box sx={{ width: "20%", display: { xs: "none", md: "block" } }}>
          Sidebar
        </Box>

        <Box sx={{ flex: 1 }}>{children}</Box>

        <Box sx={{ width: "20%", display: { xs: "none", md: "block" } }}>
          Betslip
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
