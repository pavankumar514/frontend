import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./forgot.css";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const mobile = searchParams.get("mobile");
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      setMessage("⚠️ Please fill in all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("❌ New and confirm passwords do not match!");
      return;
    }

    console.log("✅ Password reset for mobile:", mobile);
    console.log("Old Password:", oldPassword);
    console.log("New Password:", newPassword);

    setMessage("✅ Password updated successfully!");
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-box">
        <h2>Set New Password</h2>
        <form onSubmit={handleReset}>
          <label>Old Password</label>
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            placeholder="Enter old password"
            required
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            required
          />

          <button type="submit">Update Password</button>
        </form>
        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
}

export default ResetPassword;
