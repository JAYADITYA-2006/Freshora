
import React from "react";

// Importing CSS file to apply styles to the About Us page
import "./assets/AboutUs.css";

// This function is used to display the About Us page of Freshora
function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section - Displays the main welcome message */}
      <section className="about-hero">
        <div className="about-hero-content">

          {/* Small heading and main title of the page */}
          <span>WELCOME TO OUR STORE</span>
          <h1>Freshness Delivered to Your Doorstep</h1>

          {/* Short introduction about our grocery store */}
          <p>
            Your one-stop destination for fresh vegetables, quality meat,
            fruits and everyday grocery essentials.
          </p>

          {/* Clicking this button takes the user to the Veg page */}
          <a href="/veg" className="about-shop-btn">
            Shop Now
          </a>
        </div>
      </section>

      {/* About Section - Gives information about our grocery store */}
      <section className="about-intro">

        {/* Displaying an image related to fresh grocery products */}
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
            alt="Fresh grocery vegetables"
          />
        </div>

        {/* Displaying information about Freshora and its purpose */}
        <div className="about-intro-text">
          <span className="about-label">WHO WE ARE</span>
          <h2>Your Everyday Grocery Partner</h2>

          <p>
            We believe that fresh and quality groceries should be easily
            available to everyone. Our grocery store brings together
            fresh vegetables, fruits, meat and daily essentials in one place.
          </p>

          <p>
            Our goal is to make grocery shopping simple, convenient and
            enjoyable. Browse our products, choose your favourites and
            shop from the comfort of your home.
          </p>
        </div>
      </section>

      {/* Mission and Vision Section - Explains our goals */}
      <section className="about-mission">

        {/* Card displaying the mission of our grocery store */}
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To provide customers with quality grocery products,
            convenient shopping and a reliable shopping experience.
          </p>
        </div>

        {/* Card displaying the future vision of our store */}
        <div className="mission-card">
          <div className="mission-icon">🌱</div>
          <h2>Our Vision</h2>
          <p>
            To become a trusted everyday grocery destination by making
            fresh products accessible and affordable.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section - Shows the advantages of Freshora */}
      <section className="about-why">

        {/* Heading and short description of this section */}
        <div className="about-section-heading">
          <span className="about-label">OUR ADVANTAGES</span>
          <h2>Why Choose Us?</h2>
          <p>We make your grocery shopping easier every day.</p>
        </div>

        {/* Displaying different features in separate cards */}
        <div className="about-features">

          {/* Feature card explaining product freshness */}
          <div className="feature-card">
            <div className="feature-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>Explore a wide range of fresh grocery products.</p>
          </div>

          {/* Feature card explaining affordable prices */}
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>Shop your daily essentials at reasonable prices.</p>
          </div>

          {/* Feature card explaining easy online shopping */}
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Easy Shopping</h3>
            <p>Browse and select products conveniently online.</p>
          </div>

          {/* Feature card showing the variety of products available */}
          <div className="feature-card">
            <div className="feature-icon">🛒</div>
            <h3>Wide Variety</h3>
            <p>Vegetables, meat and everyday essentials in one place.</p>
          </div>

        </div>
      </section>

      {/* Services Section - Displays the main product categories */}
      <section className="about-services">
        <h2>Everything You Need in One Place</h2>

        {/* Showing the different grocery services offered by Freshora */}
        <div className="service-items">

          {/* Vegetable category information */}
          <div className="service-item">
            <span>🥦</span>
            <h3>Fresh Vegetables</h3>
            <p>Daily grocery essentials and fresh vegetables.</p>
          </div>

          {/* Non-vegetable category information */}
          <div className="service-item">
            <span>🍗</span>
            <h3>Fresh Non-Veg</h3>
            <p>Explore our meat, seafood and egg selection.</p>
          </div>

          {/* Daily essentials category information */}
          <div className="service-item">
            <span>🍎</span>
            <h3>Daily Essentials</h3>
            <p>Discover products for your everyday needs.</p>
          </div>

        </div>
      </section>

      {/* Contact Section - Allows customers to contact the store */}
      <section className="about-contact">
        <h2>We'd Love to Hear From You!</h2>

        {/* Displaying a message for customers who have questions */}
        <p>
          Have a question or suggestion? Get in touch with our team.
        </p>

        {/* Opens the default email application when clicked */}
        <a href="mailto:yourstore@example.com" className="about-contact-btn">
          Contact Us
        </a>
      </section>

    </div>
  );
}

// Exporting AboutUs component so it can be used in App.jsx
export default AboutUs;
