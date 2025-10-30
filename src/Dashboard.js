import React, { useState, useEffect } from "react";
import "./dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "./api/api";

const Dashboard = () => {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState("");
  const [chartData, setChartData] = useState([]);
  const [coinInfo, setCoinInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCoins();
  }, []);

  const fetchCoins = async () => {
    try {
      setError("");
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h"
      );
      if (!response.ok) throw new Error("Failed to fetch data");

      const data = await response.json();
      if (Array.isArray(data)) {
        setCoins(data);
      } else {
        setError("No coins available at the moment.");
      }
    } catch (error) {
      console.error("Error fetching coins:", error);
      setError("⚠️ Unable to load coins. Please check your internet connection.");
    }
  };

  const selectCoinData = (coin) => {
    if (coin && coin.sparkline_in_7d?.price) {
      const formatted = coin.sparkline_in_7d.price.map((val, index) => ({
        name: `Day ${index + 1}`,
        value: val,
      }));
      setChartData(formatted);
      setCoinInfo({
        name: coin.name,
        price: coin.current_price,
        change: coin.price_change_percentage_24h,
      });
      setSelectedCoin(coin.id);
    }
  };

  const handleCoinChange = (e) => {
    const coinId = e.target.value;
    const selected = coins.find((coin) => coin.id === coinId);
    selectCoinData(selected);
  };

  const handleTrade = async (type) => {
    const quantity = parseFloat(prompt(`Enter quantity to ${type}:`));
    if (!quantity || quantity <= 0) return;

    const selected = coins.find((c) => c.id === selectedCoin);
    if (!selected) return;

    try {
      const payload = {
        coinId: selected.id,
        coinName: selected.name,
        coinSymbol: selected.symbol,
        quantity,
        price: selected.current_price,
      };

      const endpoint = type === "buy" ? "/portfolio/buy" : "/portfolio/sell";
      const response = await api.post(endpoint, payload);

      alert(`✅ ${type.toUpperCase()} successful: ${response.data}`);
    } catch (error) {
      console.error("Trade failed:", error);
      alert("Something went wrong while processing your trade.");
    }
  };

  return (
    <div className="dashboard">
      <main className="main">
        {/* 🌐 Network Alert */}
        {error && <div className="network-alert">{error}</div>}

        {/* === Coin Selection === */}
        <section className="stats">
          <article className="card">
            <div className="card__label">Top Holdings</div>
            <select
              className="card__dropdown"
              value={selectedCoin}
              onChange={handleCoinChange}
            >
              <option value="">-- Select a Coin --</option>
              {coins.map((coin) => (
                <option key={coin.id} value={coin.id}>
                  {coin.name}
                </option>
              ))}
            </select>
          </article>
        </section>

        {/* === Chart Panel === */}
        <section className="panel">
          <div className="panel__title">
            Performance Overview — {coinInfo?.name || "Select a Coin"}
          </div>

          {coinInfo && (
            <div className="coin-stats">
              <p>
                Current Price:{" "}
                <span style={{ color: "#ff8a00" }}>
                  ₹{coinInfo.price.toLocaleString()}
                </span>
              </p>
              <p
                style={{
                  color: coinInfo.change >= 0 ? "green" : "red",
                }}
              >
                24h Change: {coinInfo.change.toFixed(2)}%
              </p>
            </div>
          )}

          {selectedCoin && (
            <div className="trade-buttons">
              <button
                className="buy-btn"
                style={{ marginRight: "10px" }}
                onClick={() => handleTrade("buy")}
              >
                Buy {coinInfo?.name}
              </button>
              <button className="sell-btn" onClick={() => handleTrade("sell")}>
                Sell {coinInfo?.name}
              </button>
            </div>
          )}

          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart
                data={chartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ff8a00"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ textAlign: "center", color: "#64748b" }}>
              Select a coin to view its performance
            </p>
          )}
        </section>

        {/* === Market Highlights Showcase === */}
        <section className="market-showcase">
          <h3 className="showcase-title">Crypto Market Highlights</h3>
          <div className="showcase-grid">
            {coins.slice(0, 6).map((coin) => (
              <div
                key={coin.id}
                className={`showcase-card ${
                  selectedCoin === coin.id ? "active" : ""
                }`}
                onClick={() => selectCoinData(coin)}
              >
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="showcase-icon"
                />
                <div className="showcase-info">
                  <h4>{coin.name}</h4>
                  <p className="price">
                    ₹{coin.current_price.toLocaleString()}
                  </p>
                  <p
                    className={`change ${
                      coin.price_change_percentage_24h >= 0
                        ? "positive"
                        : "negative"
                    }`}
                  >
                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === Top Movers Ticker === */}
        <div className="ticker-bar">
          <div className="ticker-inner">
            {coins.slice(0, 10).map((coin) => (
              <div key={coin.id} className="ticker-item">
                <img src={coin.image} alt={coin.name} />
                <span>{coin.symbol.toUpperCase()}</span>
                <span
                  className={`ticker-change ${
                    coin.price_change_percentage_24h >= 0 ? "up" : "down"
                  }`}
                >
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
