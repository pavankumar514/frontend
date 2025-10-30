import React, { useState } from "react";
import { FaArrowUp, FaArrowDown, FaCalendarAlt, FaSearch } from "react-icons/fa";
import "./history.css";

export default function History() {
  // 🔹 Mock transaction data
  const [transactions] = useState([
    { id: 1, asset: "Bitcoin (BTC)", type: "Buy", quantity: 0.3, price: 2400000, date: "2025-10-18", profit: 15000 },
    { id: 2, asset: "Ethereum (ETH)", type: "Sell", quantity: 1.5, price: 145000, date: "2025-10-17", profit: -2000 },
    { id: 3, asset: "Solana (SOL)", type: "Buy", quantity: 3, price: 9500, date: "2025-10-16", profit: 1200 },
    { id: 4, asset: "Binance Coin (BNB)", type: "Sell", quantity: 2, price: 28000, date: "2025-10-15", profit: 3000 },
    { id: 5, asset: "Bitcoin (BTC)", type: "Sell", quantity: 0.2, price: 3050000, date: "2025-10-14", profit: 8000 },
  ]);

  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // 🔹 Filter transactions by search & date
  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.asset.toLowerCase().includes(search.toLowerCase());
    const matchesDate =
      (!startDate || new Date(txn.date) >= new Date(startDate)) &&
      (!endDate || new Date(txn.date) <= new Date(endDate));
    return matchesSearch && matchesDate;
  });

  // 🔹 Totals
  const totalProfit = transactions.reduce((sum, t) => sum + t.profit, 0);

  return (
    <div className="history-page">
      <h1>Trade History</h1>
      <p className="subtitle">Review your past trades and performance summary</p>

      {/* Summary Section */}
      <div className="history-summary">
        <div className="history-card">
          <h3>Total Trades</h3>
          <p>{transactions.length}</p>
        </div>
        <div className="history-card">
          <h3>Total Profit / Loss</h3>
          <p className={totalProfit >= 0 ? "profit" : "loss"}>
            {totalProfit >= 0 ? "+" : "-"}₹{Math.abs(totalProfit).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="search-bar">
          <FaSearch className="icon" />
          <input
            type="text"
            placeholder="Search by coin (e.g., Bitcoin)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="date-filters">
          <div className="date-input">
            <FaCalendarAlt className="icon" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="date-input">
            <FaCalendarAlt className="icon" />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="history-table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Asset</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Price (₹)</th>
              <th>Profit / Loss (₹)</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((txn) => (
              <tr key={txn.id}>
                <td>{txn.date}</td>
                <td>{txn.asset}</td>
                <td className={txn.type === "Buy" ? "buy" : "sell"}>
                  {txn.type}
                </td>
                <td>{txn.quantity}</td>
                <td>{txn.price.toLocaleString()}</td>
                <td className={txn.profit >= 0 ? "profit" : "loss"}>
                  {txn.profit >= 0 ? (
                    <span className="profit">
                      <FaArrowUp /> +₹{txn.profit.toLocaleString()}
                    </span>
                  ) : (
                    <span className="loss">
                      <FaArrowDown /> -₹{Math.abs(txn.profit).toLocaleString()}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <p className="no-results">No trades found for selected filters.</p>
        )}
      </div>
    </div>
  );
}
