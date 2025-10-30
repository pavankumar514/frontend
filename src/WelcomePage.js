import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Welcome() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail");
    if (!storedEmail) navigate("/login");
    else setUserEmail(storedEmail);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <h1>SafeCryptoStocks</h1>
        <button className="nav-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <h2>Welcome, {userEmail}</h2>
      <p>
        You can now explore the latest crypto market insights and stock trends.
        Stay tuned for live updates and analytics.
      </p>
    </div>
  );
}

export default Welcome;
