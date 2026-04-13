import React from "react";
import MatchRow from "./MatchRow";

function LeagueSection({ league }) {
  return (
    <div style={{ marginBottom: "20px" }}>

      <h3 style={{ color: "white" }}>
        {league.league}
      </h3>

      {league.matches.map((match) => (
        <MatchRow key={match.id} match={match} />
      ))}

    </div>
  );
}

export default LeagueSection;
