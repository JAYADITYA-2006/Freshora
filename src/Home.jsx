
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  // List of grocery categories displayed on the home page.
  // Each category has a name, emoji and link to its respective page.
  const categories = [
    { name: "Fresh Vegetables", emoji: "🥦", link: "/veg" },
    { name: "Fresh Fruits", emoji: "🍎", link: "/veg" },
    { name: "Chicken & Meat", emoji: "🍗", link: "/nonveg" },
    { name: "Fish & Seafood", emoji: "🐟", link: "/nonveg" },
    { name: "Eggs", emoji: "🥚", link: "/nonveg" },
    { name: "Daily Essentials", emoji: "🛒", link: "/veg" }
  ];

  // List of some popular products shown on the home page.
  const popularProducts = [
    { name: "Fresh Tomatoes", weight: "500 g", price: 30, emoji: "🍅", link: "/veg" },
    { name: "Fresh Potatoes", weight: "1 kg", price: 35, emoji: "🥔", link: "/veg" },
    { name: "Fresh Carrots", weight: "500 g", price: 40, emoji: "🥕", link: "/veg" },
    { name: "Fresh Chicken", weight: "500 g", price: 180, emoji: "🍗", link: "/nonveg" }
  ];

  return (
    <div className="jayaditya-home">

      {/* Welcome section with the main heading, description and shopping buttons. */}
      <section className="jay-welcome">
        <div>
          <span className="jay-tagline">YOUR DAILY GROCERY PARTNER</span>
          <h1>
            Everything Fresh.<br />
            Everything You Need.
          </h1>
          <p>
            Shop fresh vegetables, fruits, meat and everyday essentials
            at Freshora.
          </p>

          {/* These buttons take users to the grocery and non-veg pages. */}
          <div className="jay-welcome-buttons">
            <Link to="/veg" className="jay-primary-btn">
              Shop Groceries
            </Link>
            <Link to="/nonveg" className="jay-secondary-btn">
              Explore Non-Veg
            </Link>
          </div>
        </div>

        {/* Main grocery image with a small floating information card. */}
        <div className="jay-hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh groceries"
          />
          <div className="jay-floating-card">
            <span>🥬</span>
            <div>
              <strong>Fresh Choices</strong>
              <small>Everyday essentials</small>
            </div>
          </div>
        </div>
      </section>

      {/* Category section where users can explore different grocery categories. */}
      <section className="jay-section">
        <div className="jay-section-heading">
          <div>
            <span>EXPLORE OUR STORE</span>
            <h2>Shop by Category</h2>
          </div>
          <Link to="/veg">Explore All →</Link>
        </div>

        {/* Using map() to display all categories from the categories array. */}
        <div className="jay-category-grid">
          {categories.map((category, index) => (
            <Link
              to={category.link}
              className="jay-category-card"
              key={index}
            >
              <div className="jay-category-icon">
                {category.emoji}
              </div>
              <h3>{category.name}</h3>
              <span>Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Offer banner to encourage customers to start shopping. */}
      <section className="jay-offer-banner">
        <div>
          <span>FRESHNESS STARTS HERE</span>
          <h2>Good Food, Better Everyday!</h2>
          <p>Discover quality groceries for your everyday needs.</p>
          <Link to="/veg" className="jay-offer-btn">
            Start Shopping
          </Link>
        </div>
        <div className="jay-offer-emoji">🛍️</div>
      </section>

      {/* Popular products section showing some customer favourite items. */}
      <section className="jay-section">
        <div className="jay-section-heading">
          <div>
            <span>OUR CUSTOMER FAVOURITES</span>
            <h2>Popular Products</h2>
          </div>
          <Link to="/veg">View All →</Link>
        </div>

        {/* Displaying popular products using the map() method. */}
        <div className="jay-product-grid">
          {popularProducts.map((product, index) => (
            <div className="jay-product-card" key={index}>
              <Link to={product.link} className="jay-product-image">
                {product.emoji}
              </Link>
              <div className="jay-product-info">
                <h3>{product.name}</h3>
                <p>{product.weight}</p>
                <div className="jay-product-bottom">
                  <strong>₹{product.price}</strong>
                  <Link to={product.link}>VIEW</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section explaining the benefits of shopping at Freshora. */}
      <section className="jay-benefits">
        <div className="jay-section-heading">
          <div>
            <span>THE FRESHORA PROMISE</span>
            <h2>Why Shop With Us?</h2>
          </div>
        </div>

        {/* Displaying three main benefits of our grocery store. */}
        <div className="jay-benefit-grid">
          <div>
            <span>🌿</span>
            <h3>Fresh Products</h3>
            <p>Explore fresh grocery options for your home.</p>
          </div>

          <div>
            <span>💰</span>
            <h3>Great Prices</h3>
            <p>Find everyday essentials at affordable prices.</p>
          </div>

          <div>
            <span>🛒</span>
            <h3>Easy Shopping</h3>
            <p>Browse products and shop with convenience.</p>
          </div>
        </div>
      </section>

      {/* Final banner encouraging users to explore grocery products. */}
      <section className="jay-bottom-banner">
        <h2>Ready to Fill Your Basket?</h2>
        <p>Discover your everyday grocery essentials at Freshora.</p>
        <Link to="/veg">Explore Products →</Link>
      </section>

    </div>
  );
}

export default Home;
