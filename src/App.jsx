
import React, { useState, useEffect } from "react";

// Importing routing components to move between different pages
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate
} from "react-router-dom";

// Importing useSelector to access cart data from Redux store
import { useSelector } from "react-redux";

// Importing ShoppingCart icon for the cart button
import { ShoppingCart } from "lucide-react";

// Importing all the pages used in our Freshora project
import Cart from "./Cart.jsx";
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import CoolDrinks from "./CoolDrinks.jsx";
import Desserts from "./Desserts.jsx";
import AboutUs from "./Aboutus.jsx";
import Register from "./Register.jsx";
import Login from "./Login.jsx";

// Importing CSS file for styling the app
import "./App.css";

// This component contains the main content and navigation of our application
function AppContent() {

  // useNavigate is used to move to another page through code
  const navigate = useNavigate();

  // Checking whether a user is already logged in
  // If logged in, user details are taken from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Creating a state to store toast notification messages
  const [toast, setToast] = useState(null);

  // Getting cart items from the Redux store
  const cartItems = useSelector((state) => state.cart.items);

  // Calculating the total number of products in the cart
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // useEffect is used to automatically remove toast message after 2.5 seconds
  useEffect(() => {
    if (!toast) return;

    // Setting a timer to hide the notification
    const timer = setTimeout(() => setToast(null), 2500);

    // Clearing the timer when the component updates or unmounts
    return () => clearTimeout(timer);
  }, [toast]);

  // This function is called when the user successfully logs in
  const handleLogin = (user) => {

    // Saving the logged-in user details in localStorage
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    // Updating the current user state
    setCurrentUser(user);

    // Displaying a welcome notification after login
    setToast({
      id: Date.now(),
      message: `Welcome ${user.name}!`
    });

    // Moving the user to the Home page
    navigate("/");
  };

  // This function is called when the user clicks the Logout button
  const handleLogout = () => {

    // Removing logged-in user details from localStorage
    localStorage.removeItem("loggedInUser");

    // Setting current user to null after logout
    setCurrentUser(null);

    // Displaying logout success notification
    setToast({
      id: Date.now(),
      message: "Logged out successfully!"
    });

    // Moving back to the Home page
    navigate("/");
  };

  // Returning the complete layout of our Freshora application
  return (
    <>

      {/* Header section containing logo and navigation buttons */}
      <header className="site-header">

        {/* Clicking the logo takes the user to Home page */}
        <NavLink to="/" className="site-logo">
          <span className="logo-icon">🛒</span>
          <span>
            FRESHORA
            <small>FRESHNESS AT YOUR DOORSTEP</small>
          </span>
        </NavLink>

        {/* Navigation menu containing all page links */}
        <nav className="navigation-buttons">

          {/* Home page link */}
          <NavLink to="/" end className="nav-button">
            <span>⌂</span> Home
          </NavLink>

          {/* Vegetable products page link */}
          <NavLink to="/veg" className="nav-button">
            <span>🥦</span> Veg
          </NavLink>

          {/* Non-vegetable products page link */}
          <NavLink to="/nonveg" className="nav-button">
            <span>🍗</span> Non-Veg
          </NavLink>

          {/* Cool drinks page link */}
          <NavLink to="/cooldrinks" className="nav-button">
            <span>🥤</span> Cool Drinks
          </NavLink>

          {/* Desserts page link */}
          <NavLink to="/desserts" className="nav-button">
            <span>🍰</span> Desserts
          </NavLink>

          {/* About Us page link */}
          <NavLink to="/aboutus" className="nav-button">
            <span>ℹ️</span> About Us
          </NavLink>

          {/* Register and Login buttons are shown only when user is not logged in */}
          {!currentUser && (
            <>
              <NavLink to="/register" className="nav-button">
                👤 Register
              </NavLink>

              <NavLink to="/login" className="nav-button">
                🔐 Login
              </NavLink>
            </>
          )}

          {/* Cart button displays the total number of products added */}
          <NavLink to="/cart" className="nav-button cart-nav-button">
            <ShoppingCart size={20} />
            Cart

            {/* Displaying cart count only when it is greater than zero */}
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </NavLink>

          {/* Welcome message and Logout button appear after successful login */}
          {currentUser && (
            <>
              <span className="user-welcome">
                Welcome, {currentUser.name}!
              </span>

              {/* Clicking this button calls the logout function */}
              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </nav>
      </header>

      {/* Main section where different pages are displayed */}
      <main>

        {/* Routes are used to display the correct component based on URL */}
        <Routes>

          {/* Home page route */}
          <Route
            path="/"
            element={<Home currentUser={currentUser} />}
          />

          {/* Vegetable page route */}
          <Route path="/veg" element={<Veg />} />

          {/* Non-vegetable page route */}
          <Route path="/nonveg" element={<NonVeg />} />

          {/* Cool drinks page route */}
          <Route path="/cooldrinks" element={<CoolDrinks />} />

          {/* Desserts page route */}
          <Route path="/desserts" element={<Desserts />} />

          {/* About Us page route */}
          <Route path="/aboutus" element={<AboutUs />} />

          {/* Registration page route */}
          <Route path="/register" element={<Register />} />

          {/* Login page route and passing handleLogin function as a prop */}
          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />

          {/* Cart page route */}
          <Route path="/cart" element={<Cart />} />

        </Routes>
      </main>

      {/* Displaying toast notification whenever a message is available */}
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}

      {/* Footer section displayed at the bottom of the application */}
      <footer className="site-footer">
        <h2>FRESHORA</h2>
        <p>Freshness at Your Doorstep.</p>
        <p>© 2026 Freshora Grocery Store. All Rights Reserved.</p>
      </footer>

    </>
  );
}

// Main App component which provides BrowserRouter to the application
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

// Exporting App component so it can be used in main.jsx
export default App;
