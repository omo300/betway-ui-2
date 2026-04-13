import React from "react";
import { useBetSlip } from "../context/BetSlipContext";

function Betslip() {
  const { bets, removeBet, clearBets } = useBetSlip();

  const totalOdds = bets.reduce((acc, b) => acc * b.odds, 1).toFixed(2);

  const stake = 10;
  const winnings = (stake * totalOdds).toFixed(2);

  return (
    <div style={{ color: "white" }}>

      <h3>Betslip</h3>

      {bets.length === 0 && <p>No bets selected</p>}

      {bets.map((bet, index) => (
        <div
          key={index}
          style={{
            background: "#1f2937",
            padding: "6px",
            marginBottom: "6px"
          }}
        >
          <div>{bet.match}</div>
          <div>{bet.type} @ {bet.odds}</div>

          <button onClick={() => removeBet(bet.id, bet.type)}>
            Remove
          </button>
        </div>
      ))}

      <hr />

      <div>Total Odds: {totalOdds}</div>
      <div>Stake: R{stake}</div>
      <div>Potential Win: R{winnings}</div>

      <button onClick={clearBets} style={{ marginTop: "10px" }}>
        Clear Bets
      </button>

    </div>
  );
}

export default Betslip;
