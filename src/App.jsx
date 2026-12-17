
import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react";

import Cart from "./Cart.jsx";
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import CoolDrinks from "./CoolDrinks.jsx";
import Desserts from "./Desserts.jsx";
import AboutUs from "./Aboutus.jsx";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <header className="site-header">

        <NavLink to="/" className="site-logo">
          <span className="logo-icon">🛒</span>
          <span>
            JAYADITYA
            <small>FRESHNESS AT YOUR DOORSTEP</small>
          </span>
        </NavLink>

        <nav className="navigation-buttons">

          <NavLink to="/" end className="nav-button">
            <span>⌂</span> Home
          </NavLink>

          <NavLink to="/veg" className="nav-button">
            <span>🥦</span> Veg
          </NavLink>

          <NavLink to="/nonveg" className="nav-button">
            <span>🍗</span> Non-Veg
          </NavLink>

          <NavLink to="/cooldrinks" className="nav-button">
            <span>🥤</span> Cool Drinks
          </NavLink>

          <NavLink to="/desserts" className="nav-button">
            <span>🍰</span> Desserts
          </NavLink>

          <NavLink to="/aboutus" className="nav-button">
            <span>ℹ️</span> About Us
          </NavLink>

          <NavLink to="/cart" className="nav-button cart-nav-button">
            <ShoppingCart size={20} />
            Cart
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </NavLink>

        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/cooldrinks" element={<CoolDrinks />} />
          <Route path="/desserts" element={<Desserts />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <h2>JAYADITYA</h2>
        <p>Freshness at Your Doorstep.</p>
        <p>© 2026 Jayaditya Grocery Store. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
