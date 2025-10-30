import React from "react";
import "./Market.css";

const Market = () => {
  const marketData = [
    { rank: 1, name: "Bitcoin", symbol: "BTC", price: 4520000, change: 2.3, cap: "85T" },
    { rank: 2, name: "Ethereum", symbol: "ETH", price: 285000, change: -1.4, cap: "32T" },
    { rank: 3, name: "Binance Coin", symbol: "BNB", price: 32500, change: 0.8, cap: "8T" },
    { rank: 4, name: "Solana", symbol: "SOL", price: 18500, change: 3.9, cap: "6T" },
    { rank: 5, name: "Ripple", symbol: "XRP", price: 48, change: -0.5, cap: "3.5T" },
    { rank: 6, name: "Cardano", symbol: "ADA", price: 27, change: 1.7, cap: "2.9T" },
    { rank: 7, name: "Dogecoin", symbol: "DOGE", price: 12.5, change: -2.1, cap: "2.1T" },
    { rank: 8, name: "Polygon", symbol: "MATIC", price: 65, change: 4.4, cap: "1.9T" },
    { rank: 9, name: "Avalanche", symbol: "AVAX", price: 2400, change: 0.9, cap: "1.5T" },
    { rank: 10, name: "Litecoin", symbol: "LTC", price: 9500, change: -1.2, cap: "1.3T" },
  ];

  return (
    <div className="market-page">
      <div className="market-header">
        <h1>📈 Crypto Market Overview</h1>
        <p>Track real-time prices, trends, and market performance</p>
        <input
          type="text"
          placeholder="🔍 Search coin (e.g. BTC, Ethereum)"
          className="search-bar"
        />
      </div>

      <div className="market-table-container">
        <table className="market-table">
          <thead>
            <tr>
              <th>RANK</th>
              <th>COIN</th>
              <th>PRICE (₹)</th>
              <th>24H CHANGE</th>
              <th>MARKET CAP</th>
            </tr>
          </thead>
          <tbody>
            {marketData.map((coin) => (
              <tr key={coin.rank} className="market-row">
                <td>#{coin.rank}</td>
                <td className="coin-cell">
                  <img
                    src={`https://cryptologos.cc/logos/${coin.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")}-${coin.symbol.toLowerCase()}-logo.png?v=025`}
                    alt={coin.name}
                    className="coin-logo"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <span className="coin-name">
                    {coin.name} <span className="coin-symbol">({coin.symbol})</span>
                  </span>
                </td>
                <td>₹{coin.price.toLocaleString()}</td>
                <td
                  className={`${
                    coin.change >= 0 ? "change-positive" : "change-negative"
                  }`}
                >
                  {coin.change >= 0 ? "▲" : "▼"} {Math.abs(coin.change)}%
                </td>
                <td>{coin.cap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Market;
