import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline, useTheme, useMediaQuery } from "@mui/material";
import theme from "./theme/theme";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Betslip from "./components/Betslip";

import MobileDrawer from "./components/MobileDrawer";
import MobileBetslip from "./components/mobile/MobileBetslip";
import FloatingBetslipButton from "./components/mobile/FloatingBetslipButton";

import mockMatches from "./data/mockMatches";
import LeagueSection from "./components/matches/LeagueSection";

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [betslipOpen, setBetslipOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>

      <Header onMenuClick={() => setMenuOpen(true)} />

      {/* MOBILE DRAWERS */}
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <MobileBetslip open={betslipOpen} onClose={() => setBetslipOpen(false)} />

      <div style={{ display: "flex", flex: 1 }}>

        {/* SIDEBAR (DESKTOP ONLY) */}
        {!isMobile && (
          <div style={{ width: "20%", background: "#111827" }}>
            <Sidebar />
          </div>
        )}

        {/* MAIN */}
        <div style={{ flex: 1, padding: "10px", background: "#0B1C2C" }}>
          {children}
        </div>

        {/* BETSLIP (DESKTOP ONLY) */}
        {!isMobile && (
          <div style={{ width: "20%", background: "#111827" }}>
            <Betslip />
          </div>
        )}

      </div>

      {/* FLOATING BUTTON (MOBILE ONLY) */}
      {isMobile && (
        <FloatingBetslipButton onClick={() => setBetslipOpen(true)} />
      )}

    </div>
  );
}

function Home() {
  return (
    <div>
      {mockMatches.map((league, index) => (
        <LeagueSection key={index} league={league} />
      ))}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
