import React, { useEffect, useState } from "react";
import api from "./api/api";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";
import "./Portfolio.css";

const COLORS = ["#ffb300", "#f57c00", "#5c6bc0", "#2e7d32"];
const RADIAN = Math.PI / 180;

// ✅ Custom Label Renderer (Prevents Overlap)
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  percent,
  name,
}) => {
  const radius = outerRadius * 1.35;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.01) return null; // hide very small slices

  return (
    <text
      x={x}
      y={y}
      fill="#1e293b"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={500}
    >
      {`${name}: ${(percent * 100).toFixed(2)}%`}
    </text>
  );
};

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const response = await api.get("/portfolio");
      setPortfolio(response.data);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
    }
  };

  const totalValue = portfolio.reduce(
    (sum, coin) => sum + coin.avgBuyPrice * coin.quantity,
    0
  );

  const topCoin =
    portfolio.length > 0
      ? portfolio.reduce((a, b) =>
          a.totalInvested > b.totalInvested ? a : b
        ).coinName
      : "";

  return (
    <div className="portfolio-page">
      <h1>📊 My Portfolio</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <h2>Total Coins</h2>
          <p>{portfolio.length}</p>
        </div>
        <div className="summary-card">
          <h2>Total Portfolio Value</h2>
          <p>₹{totalValue.toLocaleString()}</p>
        </div>
        <div className="summary-card">
          <h2>Top Holding</h2>
          <p>{topCoin || "—"}</p>
        </div>
        <div className="summary-card">
          <h2>Last Updated</h2>
          <p>{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Portfolio Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Coin Name</th>
              <th>Quantity</th>
              <th>Avg. Buy Price (₹)</th>
              <th>Total Invested (₹)</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map((coin) => (
              <tr key={coin.coinId}>
                <td>{coin.coinName}</td>
                <td>{coin.quantity}</td>
                <td>₹{coin.avgBuyPrice.toLocaleString()}</td>
                <td>₹{coin.totalInvested.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts Section */}
      {portfolio.length > 0 && (
        <div className="chart-container">
          <h2>Investment Overview</h2>

          <div className="charts-wrapper">
            {/* Bar Chart */}
            <ResponsiveContainer width="45%" height={300}>
              <BarChart data={portfolio}>
                <XAxis dataKey="coinName" />
                <YAxis />
                <Tooltip
                  formatter={(value) => `₹${value.toLocaleString()}`}
                />
                <Legend />
                <Bar
                  dataKey="totalInvested"
                  radius={[10, 10, 0, 0]}
                  label={{ position: "top" }}
                >
                  {portfolio.map((entry, index) => (
                    <Cell
                      key={`bar-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* Donut Chart */}
            <ResponsiveContainer width="45%" height={320}>
              <PieChart>
                <Pie
                  data={portfolio}
                  dataKey="totalInvested"
                  nameKey="coinName"
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  labelLine={true}
                  label={renderCustomizedLabel}
                  paddingAngle={2}
                >
                  {portfolio.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke="#fff"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>

                {/* Center Label */}
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{
                    fontSize: "1rem",
                    fontWeight: "600",
                    fill: "#1e293b",
                  }}
                >
                  ₹{totalValue.toLocaleString()}
                </text>
                <text
                  x="50%"
                  y="63%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{
                    fontSize: "0.85rem",
                    fill: "#64748b",
                  }}
                >
                  Total Value
                </text>

                <Tooltip
                  formatter={(value, name) => [
                    `₹${value.toLocaleString()}`,
                    name,
                  ]}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
