import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaChartBar,
  FaChartLine,
  FaBitcoin,
  FaWallet,
  FaHistory,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getActiveClass = (path) =>
    location.pathname === path ? "active-link" : "";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">SafeCryptoStocks</h2>
        <ul className="nav-links">
          <li className={getActiveClass("/dashboard")}>
            <Link to="/dashboard">
              <FaChartBar /> Dashboard
            </Link>
          </li>
          <li className={getActiveClass("/portfolio")}>
            <Link to="/portfolio">
              <FaChartLine /> Portfolio
            </Link>
          </li>
          <li className={getActiveClass("/markets")}>
            <Link to="/markets">
              <FaBitcoin /> Markets
            </Link>
          </li>
          <li className={getActiveClass("/wallet")}>
            <Link to="/wallet">
              <FaWallet /> Wallet
            </Link>
          </li>
          <li className={getActiveClass("/history")}>
            <Link to="/history">
              <FaHistory /> History
            </Link>
          </li>
          {/* <li className={getActiveClass("/settings")}>
            <Link to="/settings">
              <FaCog /> Settings
            </Link>
          </li> */}
        </ul>
      </div>

      {/* <div className="navbar-right">
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div> */}


      <div className="profile-menu">
      {/* 👤 Profile Button */}
      <button className="profile-btn">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="User"
          className="profile-avatar"
        />
      </button>

      {/* 🔽 Dropdown Menu */}
      <div className="profile-dropdown">
        <button className="dropdown-item">Profile</button>
          <button className="dropdown-item">
            <Link to="/change-password">
              Change Password
            </Link>
          </button>
          <button className="dropdown-item">
            <Link to="/settings">
              Settings
            </Link>
          </button>
      </div>
    </div>
    </nav>
  );
};

export default Navbar;
