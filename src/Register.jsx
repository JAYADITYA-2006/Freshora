
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

// This component is used to create a new Freshora user account.
function Register() {
  // Used to navigate the user to the login page after registration.
  const navigate = useNavigate();

  // Storing all the details entered by the user in the registration form.
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: ""
  });

  // This state is used to display success and error messages.
  const [toast, setToast] = useState(null);

  // This useEffect hides the toast after 2.5 seconds.
  // If registration is successful, it also redirects to the login page.
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);

      if (toast.redirect) {
        navigate("/login");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast, navigate]);

  // This function displays a toast message.
  const showToast = (message, redirect = false) => {
    setToast({
      id: Date.now(),
      message,
      redirect
    });
  };

  // This function updates the form data whenever the user types something.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // This function runs when the user submits the registration form.
  const handleSubmit = (e) => {
    e.preventDefault();

    // Getting all the values entered in the registration form.
    const {
      name,
      email,
      phone,
      address,
      password,
      confirmPassword
    } = formData;

    // Checking whether the password contains at least 6 characters.
    if (password.length < 6) {
      showToast("Password must contain at least 6 characters!");
      return;
    }

    // Checking whether both password fields contain the same password.
    if (password !== confirmPassword) {
      showToast("Passwords do not match!");
      return;
    }

    // Getting the already registered users from localStorage.
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Checking whether the entered email is already registered.
    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    // Showing an error message if the email already exists.
    if (emailExists) {
      showToast("Email already registered! Please login.");
      return;
    }

    // Creating a new user object with the entered details.
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone,
      address,
      password
    };

    // Adding the new user to the existing users list.
    users.push(newUser);

    // Saving the updated users list in localStorage.
    localStorage.setItem("users", JSON.stringify(users));

    // Clearing all the form fields after successful registration.
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: ""
    });

    // Showing the success message and redirecting to the login page.
    showToast("Registration successful!", true);
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {/* Icon displayed at the top of the registration form. */}
        <div className="register-icon">👤</div>

        <h2>Create Account</h2>

        <p className="register-subtitle">
          Join Freshora and enjoy fresh groceries!
        </p>

        {/* Registration form containing all the required user details. */}
        <form onSubmit={handleSubmit} className="register-form">

          {/* Input field for the user's full name. */}
          <div className="register-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Input field for the user's email address. */}
          <div className="register-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Input field for the phone number with 10-digit validation. */}
          <div className="register-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Text area where the user enters their address. */}
          <div className="register-group">
            <label>Address</label>
            <textarea
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="3"
            />
          </div>

          {/* Input field to create a password. */}
          <div className="register-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          {/* Input field to confirm the password entered above. */}
          <div className="register-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Button to submit the registration form. */}
          <button type="submit" className="register-submit">
            REGISTER NOW
          </button>

        </form>

        {/* Link to the login page for users who already have an account. */}
        <p className="register-switch">
          Already have an account?
          <Link to="/login"> Login Now</Link>
        </p>
      </div>

      {/* Displaying toast messages for registration success or errors. */}
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default Register;
