import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./forgot.css";

function ForgotPassword() {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [message, setMessage] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(""); // store dummy OTP
  const navigate = useNavigate();

  // Step 1: Send Dummy OTP
  const handleSendOtp = (e) => {
    e.preventDefault();

    // basic validation for mobile number
    if (!/^[0-9]{10}$/.test(mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    // generate random 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(otpCode.toString());
    console.log("📱 Your dummy OTP is:", otpCode); // show OTP in console
    setShowOtp(true);
    setMessage("OTP sent successfully to your mobile (check console).");
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      setMessage("✅ OTP verified successfully! Redirecting...");
      setTimeout(() => navigate(`/reset-password?mobile=${mobile}`), 1000);
    } else {
      setMessage("❌ Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-box">
        <h2>Forgot Password</h2>

        {!showOtp ? (
          <form onSubmit={handleSendOtp}>
            <label>Enter your registered mobile number</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              maxLength={10}
              required
            />
            <button type="submit">Send OTP</button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <label>Enter OTP sent to your mobile</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              required
            />
            <button type="submit">Verify OTP</button>
          </form>
        )}

        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
}

export default ForgotPassword;
