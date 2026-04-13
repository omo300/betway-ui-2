import React from "react";
import { useTheme, useMediaQuery } from "@mui/material";

function Header({ onMenuClick }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <div style={{ width: "100%" }}>

      {/* MOBILE HEADER */}
      {isMobile ? (
        <div style={{
          height: "50px",
          background: "#0f172a",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 12px",
          color: "white"
        }}>
          <div onClick={onMenuClick} style={{ cursor: "pointer" }}>
            ☰
          </div>

          <div>BETWAY</div>

          <div>🔔</div>
        </div>
      ) : (
        <>
          {/* DESKTOP ROW 1 */}
          <div style={{
            height: "50px",
            background: "#0f172a",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 12px",
            color: "white"
          }}>
            <div>☰ BETWAY</div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span>User</span>
              <span>Balance: R0</span>
              <button style={{
                background: "#00C853",
                border: "none",
                padding: "6px 10px",
                color: "white"
              }}>
                Deposit
              </button>
              <span>🔔</span>
            </div>
          </div>

          {/* DESKTOP ROW 2 */}
          <div style={{
            height: "45px",
            background: "#111827",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            padding: "0 12px",
            color: "white",
            fontSize: "14px"
          }}>
            <span>Home</span>
            <span>Sport</span>
            <span>Live</span>
            <span>Casino</span>
            <span>Horse Racing</span>
            <span>Promotions</span>

            <div style={{ marginLeft: "auto" }}>
              My Bets | Betslip
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default Header;
