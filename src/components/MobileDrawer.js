import React from "react";
import { Drawer } from "@mui/material";
import Sidebar from "./Sidebar";

function MobileDrawer({ open, onClose }) {
  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <div style={{ width: 250, background: "#111827", height: "100%" }}>
        <Sidebar />
      </div>
    </Drawer>
  );
}

export default MobileDrawer;
