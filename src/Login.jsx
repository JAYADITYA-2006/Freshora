
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {

  // State variables to store the user's email and password.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // State used to display toast notification messages.
  const [toast, setToast] = useState(null);

  // Automatically hiding the toast message after 2.5 seconds.
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Function to display different notification messages.
  const showToast = (message) => {
    setToast({
      id: Date.now(),
      message
    });
  };

  // This function runs when the user submits the login form.
  const handleSubmit = (e) => {
    e.preventDefault();

    // Checking whether the email and password fields are empty.
    if (!email.trim() || !password) {
      showToast("Please enter email and password!");
      return;
    }

    // Getting the registered users' details from localStorage.
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Checking whether the entered email matches a registered user.
    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    // If the user is not registered, displaying a message.
    if (!existingUser) {
      showToast("Please register first!");
      return;
    }

    // Checking whether the entered password is correct.
    if (existingUser.password !== password) {
      showToast("Invalid email or password!");
      return;
    }

    // Calling the login function and sending the user's details.
    onLogin(existingUser);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Login icon and welcome message. */}
        <div className="auth-icon">🔐</div>

        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">
          Login to continue shopping with Freshora.
        </p>

        {/* Login form where registered users enter their details. */}
        <form onSubmit={handleSubmit} className="auth-form">

          {/* Email input field. */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password input field. */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Button to submit the login form. */}
          <button type="submit" className="auth-submit">
            LOGIN
          </button>
        </form>

        {/* Link to the registration page for new users. */}
        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Register Now</Link>
        </p>
      </div>

      {/* Displaying toast messages for login success or errors. */}
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default Login;
