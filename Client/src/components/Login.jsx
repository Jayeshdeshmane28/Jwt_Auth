import React, { useState } from "react";
import axios from "axios";
import "../App.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/auth/login", form);
      localStorage.setItem("token", response.data.token);
      alert("Login Successful");
      window.location.href = "/dashboard"; // Redirect
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      alert("Login Failed: " + (error.response?.data?.message || "An error occurred"));
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Welcome Back</h2>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
        <p>
          Create New Account{" "}
          <a href="/signup">Sign Up</a> here.
        </p>
      </form>
    </div>
  );
};

export default Login;
