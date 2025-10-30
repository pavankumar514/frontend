import React, { useState } from "react";
import { FaUserCircle, FaSave, FaEdit, FaLock } from "react-icons/fa";
import "./settings.css";

export default function Settings() {
  // 🔹 Mock user profile data
  const [userData, setUserData] = useState({
    name: "Pavan",
    email: "pavan@gmail.com",
    phone: "9876543210",
    address: "Balajinagar, Hyderabad",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [theme, setTheme] = useState("orange");

  // 🔹 Form handling
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("✅ Profile updated successfully (mock data)");
  };

  // 🔹 Password change mock
  const handlePasswordChange = (e) => {
    e.preventDefault();
    alert("🔒 Password changed successfully (mock)");
  };

  return (
    <div className="settings-page">
      <h1>Account Settings</h1>
      <p className="subtitle">Manage your personal information and preferences</p>

      {/* Profile Card */}
      <div className="settings-card">
        <div className="profile-header">
          <FaUserCircle className="profile-icon" />
          <div>
            <h2>{userData.name}</h2>
            <p>{userData.email}</p>
          </div>
        </div>

        <div className="profile-body">
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={userData.name}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input type="email" value={userData.email} disabled />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={userData.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="input-group">
            <label>Address</label>
            <textarea
              name="address"
              value={userData.address}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="settings-actions">
            {isEditing ? (
              <button className="btn save" onClick={handleSave}>
                <FaSave /> Save Changes
              </button>
            ) : (
              <button className="btn edit" onClick={() => setIsEditing(true)}>
                <FaEdit /> Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Password Change */}
      {/* <div className="settings-card">
  <h3>Security Settings</h3>
  <p>
    To update your password,{" "}
    <a href="/change-password" className="link-password">
      click here
    </a>.
  </p>
</div> */}

      

      {/* Theme Customization */}
      {/* <div className="settings-card">
        <h3>Theme Color</h3>
        <div className="theme-options">
          {["orange", "purple", "green", "blue"].map((color) => (
            <div
              key={color}
              className={`theme-circle ${color} ${theme === color ? "active" : ""}`}
              onClick={() => setTheme(color)}
            />
          ))}
        </div>
        <p className="theme-note">
          Selected Theme: <strong>{theme.toUpperCase()}</strong>
        </p>
      </div> */}

    </div>
  );
}
