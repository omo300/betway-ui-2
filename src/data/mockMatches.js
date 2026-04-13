const mockMatches = [
  {
    league: "Premier League",
    matches: [
      {
        id: 1,
        home: "Arsenal",
        away: "Chelsea",
        time: "18:00",
        odds: { home: 1.9, draw: 3.2, away: 4.1 }
      },
      {
        id: 2,
        home: "Liverpool",
        away: "Man City",
        time: "20:00",
        odds: { home: 2.1, draw: 3.4, away: 3.0 }
      }
    ]
  },
  {
    league: "La Liga",
    matches: [
      {
        id: 3,
        home: "Barcelona",
        away: "Real Madrid",
        time: "21:00",
        odds: { home: 2.0, draw: 3.5, away: 3.1 }
      }
    ]
  }
];

export default mockMatches;
