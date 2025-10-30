import React from "react";
import { FaLock, FaSave, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./settings.css"; // reuse the same CSS for consistent styling

export default function ChangePassword() {
  const navigate = useNavigate();

  const handlePasswordChange = (e) => {
    e.preventDefault();
    alert("✅ Password changed successfully (mock)");
    navigate("/settings"); // navigate back to Settings after submit
  };

  return (
    <div className="settings-page">
      <div className="settings-card">
        <button className="back-link" onClick={() => navigate("/settings")}>
          <FaArrowLeft /> Back to Settings
        </button>

        <h3>
          <FaLock className="icon" /> Change Password
        </h3>
        <form onSubmit={handlePasswordChange}>
          <div className="input-group">
            <label>Old Password</label>
            <input type="password" placeholder="Enter old password" required />
          </div>

          <div className="input-group">
            <label>New Password</label>
            <input type="password" placeholder="Enter new password" required />
          </div>

          <div className="input-group">
            <label>Confirm New Password</label>
            <input type="password" placeholder="Confirm new password" required />
          </div>

          <button type="submit" className="btn save">
            <FaSave /> Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
