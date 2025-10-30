import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config/api";

const Signup = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/api/auth/register`, formData);
      setMessage("Registration successful!");
    } catch (err) {
      setMessage("Registration failed.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          value={formData.name}
          style={styles.input}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          value={formData.email}
          style={styles.input}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          value={formData.password}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Register</button>
      </form>
      <p style={{ color: "white" }}>{message}</p>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#121212",
    color: "#fff",
    padding: "40px",
    borderRadius: "10px",
    width: "350px",
    margin: "50px auto",
    textAlign: "center",
  },
  form: { display: "flex", flexDirection: "column" },
  input: {
    margin: "10px 0",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #555",
    background: "#1f1f1f",
    color: "white",
  },
  button: {
    padding: "10px",
    borderRadius: "5px",
    backgroundColor: "#00c853",
    border: "none",
    cursor: "pointer",
    color: "white",
  },
};

export default Signup;
