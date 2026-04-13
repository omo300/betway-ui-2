import React from "react";
import { Drawer } from "@mui/material";
import Betslip from "../Betslip";

function MobileBetslip({ open, onClose }) {
  return (
    <Drawer anchor="bottom" open={open} onClose={onClose}>
      <div style={{ background: "#111827", padding: "10px" }}>
        <Betslip />
      </div>
    </Drawer>
  );
}

export default MobileBetslip;
