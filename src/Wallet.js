import React, { useState } from "react";
import { FaArrowUp, FaArrowDown, FaWallet, FaPlus, FaMinus } from "react-icons/fa";
import "./wallet.css";

export default function Wallet() {
  // 🔹 Initial mock data
  const [balance, setBalance] = useState(2500);
  const [transactions, setTransactions] = useState([
    { id: 1, type: "Deposit", amount: 1000, date: "2025-10-20", status: "Completed" },
    { id: 2, type: "Withdrawal", amount: 500, date: "2025-10-19", status: "Completed" },
    { id: 3, type: "Deposit", amount: 2000, date: "2025-10-18", status: "Completed" },
    { id: 4, type: "Withdrawal", amount: 1000, date: "2025-10-15", status: "Pending" },
  ]);

  // 🔹 Mock action to deposit money
  const handleDeposit = () => {
    const amount = 1000;
    const newTransaction = {
      id: transactions.length + 1,
      type: "Deposit",
      amount,
      date: new Date().toISOString().split("T")[0],
      status: "Completed",
    };
    setTransactions([newTransaction, ...transactions]);
    setBalance(balance + amount);
  };

  // 🔹 Mock action to withdraw money
  const handleWithdraw = () => {
    const amount = 500;
    if (balance < amount) return alert("Insufficient funds!");
    const newTransaction = {
      id: transactions.length + 1,
      type: "Withdrawal",
      amount,
      date: new Date().toISOString().split("T")[0],
      status: "Completed",
    };
    setTransactions([newTransaction, ...transactions]);
    setBalance(balance - amount);
  };

  // 🔹 Summary Calculations
  const totalDeposits = transactions
    .filter((t) => t.type === "Deposit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawals = transactions
    .filter((t) => t.type === "Withdrawal")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="wallet-page">
      <h1>My Wallet</h1>
      <p className="subtitle">Manage your funds and view transaction history</p>

      {/* Wallet Summary */}
      <div className="wallet-summary">
        <div className="wallet-card main-card">
          <FaWallet className="wallet-icon" />
          <h3>Wallet Balance</h3>
          <p className="balance">₹{balance.toLocaleString()}</p>
          <div className="wallet-actions">
            <button className="btn deposit" onClick={handleDeposit}>
              <FaPlus /> Add Funds
            </button>
            <button className="btn withdraw" onClick={handleWithdraw}>
              <FaMinus /> Withdraw
            </button>
          </div>
        </div>

        <div className="wallet-card">
          <h3>Total Deposits</h3>
          <p className="positive">+₹{totalDeposits.toLocaleString()}</p>
        </div>

        <div className="wallet-card">
          <h3>Total Withdrawals</h3>
          <p className="negative">-₹{totalWithdrawals.toLocaleString()}</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="transaction-container">
        <h2>Recent Transactions</h2>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Amount (₹)</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id}>
                <td>
                  {txn.type === "Deposit" ? (
                    <span className="type deposit-type">
                      <FaArrowDown /> Deposit
                    </span>
                  ) : (
                    <span className="type withdraw-type">
                      <FaArrowUp /> Withdrawal
                    </span>
                  )}
                </td>
                <td>₹{txn.amount.toLocaleString()}</td>
                <td>{txn.date}</td>
                <td
                  className={
                    txn.status === "Completed"
                      ? "status completed"
                      : "status pending"
                  }
                >
                  {txn.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
