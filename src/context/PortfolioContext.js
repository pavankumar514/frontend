// src/context/PortfolioContext.js
import React, { createContext, useState } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState([]);

  const buyCoin = (coin, quantity) => {
    setPortfolio((prev) => {
      const existing = prev.find((c) => c.id === coin.id);
      if (existing) {
        // If coin already exists, update quantity
        return prev.map((c) =>
          c.id === coin.id
            ? { ...c, quantity: c.quantity + quantity }
            : c
        );
      } else {
        return [...prev, { ...coin, quantity }];
      }
    });
  };

  const sellCoin = (coin, quantity) => {
    setPortfolio((prev) =>
      prev
        .map((c) =>
          c.id === coin.id
            ? { ...c, quantity: c.quantity - quantity }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  return (
    <PortfolioContext.Provider value={{ portfolio, buyCoin, sellCoin }}>
      {children}
    </PortfolioContext.Provider>
  );
};
