import React, { useState } from "react";
import { useBetSlip } from "../../context/BetSlipContext";

function MatchRow({ match }) {
  const { addBet } = useBetSlip();
  const [selected, setSelected] = useState(null);

  const handleBet = (type) => {
    setSelected(type);

    addBet({
      id: match.id,
      match: `${match.home} vs ${match.away}`,
      type,
      odds: match.odds[type]
    });
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px",
      borderBottom: "1px solid #333",
      alignItems: "center"
    }}>

      <div style={{ width: "40%" }}>
        <div>{match.home} vs {match.away}</div>
        <div style={{ fontSize: "12px", color: "#aaa" }}>
          {match.time}
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>

        {["home", "draw", "away"].map((type) => (
          <button
            key={type}
            onClick={() => handleBet(type)}
            style={{
              padding: "6px",
              background: selected === type ? "#00C853" : "#1f2937",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            {match.odds[type]}
          </button>
        ))}

      </div>

    </div>
  );
}

export default MatchRow;
