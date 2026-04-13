import React, { useState } from "react";

const sportsData = [
  {
    name: "Soccer",
    leagues: ["Premier League", "La Liga", "Serie A"]
  },
  {
    name: "Cricket",
    leagues: ["IPL", "Big Bash"]
  },
  {
    name: "Tennis",
    leagues: ["ATP", "WTA"]
  }
];

function Sidebar() {
  const [openSport, setOpenSport] = useState(null);

  return (
    <div style={{
      height: "100%",
      overflowY: "auto",
      color: "white",
      fontSize: "14px"
    }}>

      {/* FAVORITES */}
      <div style={{ padding: "10px", borderBottom: "1px solid #333" }}>
        ⭐ Favorites
      </div>

      {/* RECENT */}
      <div style={{ padding: "10px", borderBottom: "1px solid #333" }}>
        ⏱ Recently Viewed
      </div>

      {/* SPORTS */}
      <div style={{ padding: "10px" }}>
        <h4>Sports</h4>

        {sportsData.map((sport, index) => (
          <div key={index}>

            {/* SPORT HEADER */}
            <div
              onClick={() =>
                setOpenSport(openSport === sport.name ? null : sport.name)
              }
              style={{
                padding: "8px",
                cursor: "pointer",
                background: "#1f2937",
                marginTop: "6px"
              }}
            >
              {sport.name}
            </div>

            {/* LEAGUES */}
            {openSport === sport.name && (
              <div style={{ paddingLeft: "12px" }}>
                {sport.leagues.map((league, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "6px",
                      cursor: "pointer",
                      color: "#b0b0b0"
                    }}
                  >
                    {league}
                  </div>
                ))}
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}

export default Sidebar;
