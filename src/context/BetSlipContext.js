import React, { createContext, useContext, useState } from "react";

const BetSlipContext = createContext();

export const useBetSlip = () => useContext(BetSlipContext);

export function BetSlipProvider({ children }) {
  const [bets, setBets] = useState([]);

  const addBet = (bet) => {
    setBets((prev) => {
      const exists = prev.find(
        (b) => b.id === bet.id && b.type === bet.type
      );

      if (exists) return prev;

      return [...prev, bet];
    });
  };

  const removeBet = (id, type) => {
    setBets((prev) =>
      prev.filter((b) => !(b.id === id && b.type === type))
    );
  };

  const clearBets = () => setBets([]);

  return (
    <BetSlipContext.Provider
      value={{ bets, addBet, removeBet, clearBets }}
    >
      {children}
    </BetSlipContext.Provider>
  );
}
