import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import HomePage from "./Homepage";
import Login from "./login";
import Signup from "./signup";
import LandingPage from "./LandingPage";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import Dashboard from "./Dashboard";
import Portfolio from "./Portfolio";
import Markets from "./Markets";
import Wallet from "./Wallet";
import History from "./History";
import Settings from "./Settings";
import ChangePassword from "./ChangePassword";
import Navbar from "./Navbar";

// ✅ Import the context provider
import { PortfolioProvider } from "./context/PortfolioContext";

// ✅ Internal component to handle route-specific navbar rendering and layout fixes
function AppContent() {
  const location = useLocation();

  // List of routes where Navbar should NOT appear
  const hideNavbarRoutes = [
    "/",
    "/login",
    "/signup",
    "/forgotpassword",
    "/reset-password",
  ];

  // Check if Navbar should be hidden
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  // ✅ Add body classes dynamically (for CSS adjustments)
  React.useEffect(() => {
    document.body.className = ""; // reset existing classes

    if (location.pathname === "/") {
      document.body.classList.add("landing-page");
    } else if (location.pathname === "/login") {
      document.body.classList.add("login-page");
    } else if (location.pathname === "/signup") {
      document.body.classList.add("signup-page");
    }
  }, [location.pathname]);

  return (
    <>
      {/* ✅ Navbar will appear only on logged-in pages */}
      {!shouldHideNavbar && <Navbar />}

      <div className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/change-password" element={<ChangePassword />} />
        </Routes>
      </div>
    </>
  );
}

// ✅ Main App Wrapper
export default function App() {
  return (
    <PortfolioProvider>
      <Router>
        <AppContent />
      </Router>
    </PortfolioProvider>
  );
}
