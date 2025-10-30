import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <div className="overlay">
        <div className="content">
          <h1 className="title">Welcome to SafeCryptoStocks</h1>
          <p className="subtitle">
            Your secure gateway to explore, trade, and learn about cryptocurrency markets.
          </p>
          <div className="buttons">
            <button className="signup-btn" onClick={() => navigate("/signup")}>
              Signup
            </button>
            <button className="login-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
