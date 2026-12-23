
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

// Importing cart actions to add and decrease product quantities.
import {
  addToCart,
  decreaseQuantity
} from "./features/cartslice";

// Using the same CSS file as the Veg page for styling.
import "./Veg.css";

function CoolDrinks() {
  // Used to send actions to the Redux store.
  const dispatch = useDispatch();

  // State to store the search text entered by the user.
  const [search, setSearch] = useState("");

  // State to display toast notification messages.
  const [toast, setToast] = useState(null);

  // Getting all cart items from the Redux store.
  const cartItems = useSelector((state) => state.cart.items);

  // This useEffect automatically hides the toast after 2.5 seconds.
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Function to display a message whenever a drink is added to the cart.
  const showToast = (name) => {
    setToast({
      id: Date.now(),
      message: `${name} added to cart!`
    });
  };

  // Checking how many quantities of a particular drink are in the cart.
  const getQuantity = (id) => {
    const item = cartItems.find(
      (product) =>
        product.id === id && product.category === "cooldrinks"
    );
    return item ? item.quantity : 0;
  };

  // List of 20 cool drink products with their name, price, weight and image.
  const drinks = [
    { id: 1, name: "Coca-Cola", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400" },
    { id: 2, name: "Pepsi", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400" },
    { id: 3, name: "Sprite", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400" },
    { id: 4, name: "Fanta Orange", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400" },
    { id: 5, name: "Mountain Dew", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400" },
    { id: 6, name: "Thums Up", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400" },
    { id: 7, name: "Limca", weight: "750 ml", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400" },
    { id: 8, name: "Maaza Mango", weight: "600 ml", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400" },
    { id: 9, name: "Slice Mango", weight: "600 ml", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400" },
    { id: 10, name: "Real Orange Juice", weight: "1 L", price: 110, oldPrice: 130, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400" },
    { id: 11, name: "Tropicana Orange", weight: "1 L", price: 115, oldPrice: 140, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400" },
    { id: 12, name: "Appy Fizz", weight: "600 ml", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=400" },
    { id: 13, name: "Red Bull", weight: "250 ml", price: 110, oldPrice: 125, image: "https://images.unsplash.com/photo-1613390199514-7b3b7b5f6f0a?w=400" },
    { id: 14, name: "Sting Energy", weight: "250 ml", price: 20, oldPrice: 25, image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400" },
    { id: 15, name: "Paper Boat Aam Panna", weight: "250 ml", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400" },
    { id: 16, name: "Cold Coffee", weight: "250 ml", price: 45, oldPrice: 55, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 17, name: "Iced Tea", weight: "500 ml", price: 50, oldPrice: 60, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },
    { id: 18, name: "Lemonade", weight: "500 ml", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=400" },
    { id: 19, name: "Coconut Water", weight: "200 ml", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1532634896-26909d0d4b7c?w=400" },
    { id: 20, name: "Mineral Water", weight: "1 L", price: 20, oldPrice: 25, image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?w=400" }
  ];

  // Filtering the drinks based on the name entered in the search box.
  const filteredDrinks = drinks.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Calculating the total number of items present in the cart.
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Function to add a drink to the cart using Redux.
  const handleAdd = (item) => {
    dispatch(addToCart({ ...item, category: "cooldrinks" }));
    showToast(item.name);
  };

  return (
    <div className="veg-page">

      {/* Showing a small notification when a drink is added to the cart. */}
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}

      {/* Main heading and description of the Cool Drinks page. */}
      <div className="veg-heading">
        <h1>Cool Drinks 🥤</h1>
        <p>Refresh yourself with your favourite drinks!</p>
      </div>

      {/* Search box to find a particular cool drink. */}
      <div className="veg-search">
        <input
          type="text"
          placeholder="Search for cool drinks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Displaying the total quantity of products in the cart. */}
      <div className="veg-cart-summary">
        🛒 Cart Items: {totalCartItems}
      </div>

      {/* Displaying all the filtered cool drink products. */}
      <div className="veg-grid">
        {filteredDrinks.map((item) => (
          <div className="veg-card" key={item.id}>

            {/* Product image and discount percentage. */}
            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="veg-discount">
                {Math.round((1 - item.price / item.oldPrice) * 100)}% OFF
              </span>
            </div>

            {/* Displaying product name, weight and prices. */}
            <div className="veg-details">
              <h3>{item.name}</h3>
              <p className="veg-weight">{item.weight}</p>

              {/* Showing current price and original price. */}
              <div className="veg-price">
                <strong>₹{item.price}</strong>
                <del>₹{item.oldPrice}</del>
              </div>

              {/* If the product is not in the cart, showing the Add to Cart button.
                  Otherwise, showing plus and minus quantity buttons. */}
              {getQuantity(item.id) === 0 ? (
                <button
                  className="add-cart-btn"
                  onClick={() => handleAdd(item)}
                >
                  ADD TO CART
                </button>
              ) : (
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity({
                        id: item.id,
                        category: "cooldrinks"
                      }))
                    }
                  >
                    −
                  </button>

                  <span>{getQuantity(item.id)}</span>

                  <button onClick={() => handleAdd(item)}>+</button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Displaying this message when the search does not find any drink. */}
        {filteredDrinks.length === 0 && (
          <p className="veg-empty">No cool drinks found!</p>
        )}
      </div>
    </div>
  );
}

export default CoolDrinks;
