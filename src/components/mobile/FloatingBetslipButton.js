import React from "react";
import { useBetSlip } from "../../context/BetSlipContext";

function FloatingBetslipButton({ onClick }) {
  const { bets } = useBetSlip();

  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#00C853",
        color: "white",
        padding: "12px",
        borderRadius: "50%",
        border: "none",
        fontSize: "16px",
        cursor: "pointer"
      }}
    >
      🧾 {bets.length}
    </button>
  );
}

export default FloatingBetslipButton;
