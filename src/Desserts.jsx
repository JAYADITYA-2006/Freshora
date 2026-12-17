
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity
} from "./features/cartslice";
import "./Veg.css";

function Desserts() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message) => {
    setToast(message);
  };

  const desserts = [
    { id: 301, name: "Chocolate Cake", weight: "500 g", price: 299, oldPrice: 350, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 302, name: "Black Forest Cake", weight: "500 g", price: 320, oldPrice: 380, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 303, name: "Red Velvet Pastry", weight: "1 Piece", price: 90, oldPrice: 120, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500" },
    { id: 304, name: "Chocolate Brownie", weight: "2 Pieces", price: 100, oldPrice: 130, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 305, name: "Vanilla Cupcake", weight: "2 Pieces", price: 80, oldPrice: 100, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 306, name: "Chocolate Donut", weight: "2 Pieces", price: 90, oldPrice: 120, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 307, name: "Gulab Jamun", weight: "250 g", price: 90, oldPrice: 110, image: "https://images.unsplash.com/photo-1666190092159-6f4a3b7c6f6c?w=500" },
    { id: 308, name: "Rasgulla", weight: "250 g", price: 85, oldPrice: 105, image: "https://images.unsplash.com/photo-1605197580520-6d4f8e1b6c7b?w=500" },
    { id: 309, name: "Kaju Katli", weight: "250 g", price: 220, oldPrice: 260, image: "https://images.unsplash.com/photo-1605197580520-6d4f8e1b6c7b?w=500" },
    { id: 310, name: "Jalebi", weight: "250 g", price: 70, oldPrice: 90, image: "https://images.unsplash.com/photo-1605197580520-6d4f8e1b6c7b?w=500" },
    { id: 311, name: "Rasmalai", weight: "250 g", price: 120, oldPrice: 150, image: "https://images.unsplash.com/photo-1605197580520-6d4f8e1b6c7b?w=500" },
    { id: 312, name: "Vanilla Ice Cream", weight: "500 ml", price: 150, oldPrice: 180, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 313, name: "Chocolate Ice Cream", weight: "500 ml", price: 170, oldPrice: 200, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 314, name: "Strawberry Ice Cream", weight: "500 ml", price: 160, oldPrice: 190, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 315, name: "Mango Kulfi", weight: "2 Pieces", price: 80, oldPrice: 100, image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
    { id: 316, name: "Cheesecake", weight: "1 Slice", price: 140, oldPrice: 170, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 317, name: "Tiramisu", weight: "1 Piece", price: 160, oldPrice: 190, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500" },
    { id: 318, name: "Chocolate Muffin", weight: "2 Pieces", price: 90, oldPrice: 110, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500" },
    { id: 319, name: "Choco Lava Cake", weight: "1 Piece", price: 100, oldPrice: 130, image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500" },
    { id: 320, name: "Fruit Custard", weight: "250 g", price: 80, oldPrice: 100, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" }
  ];

  const getQuantity = (id) => {
    const item = cartItems.find(
      (item) => item.id === id && item.category === "desserts"
    );
    return item ? item.quantity : 0;
  };

  const handleAdd = (item) => {
    dispatch(addToCart({ ...item, category: "desserts" }));
    showToast(`${item.name} added to cart!`);
  };

  const handleDecrease = (item) => {
    const quantity = getQuantity(item.id);

    dispatch(decreaseQuantity({
      id: item.id,
      category: "desserts"
    }));

    if (quantity === 1) {
      showToast(`${item.name} removed from cart!`);
    } else {
      showToast(`${item.name} quantity decreased!`);
    }
  };

  const filteredDesserts = desserts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="veg-page">

      {toast && (
        <div className="cart-toast">
          <span className="toast-check">✓</span>
          {toast}
        </div>
      )}

      <h1 className="veg-heading">🍰 Delicious Desserts</h1>

      <input
        type="text"
        className="veg-search"
        placeholder="Search desserts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="veg-cart-summary">
        🛒 Cart Items: {totalCartItems}
      </div>

      <div className="veg-grid">
        {filteredDesserts.map((item) => {
          const quantity = getQuantity(item.id);
          const discount = Math.round(
            ((item.oldPrice - item.price) / item.oldPrice) * 100
          );

          return (
            <div className="veg-card" key={item.id}>

              <div className="veg-image">
                <img src={item.image} alt={item.name} />
                <span className="veg-discount">{discount}% OFF</span>
              </div>

              <div className="veg-details">
                <h3>{item.name}</h3>
                <p className="veg-weight">{item.weight}</p>

                <div className="veg-price">
                  <strong>₹{item.price}</strong>
                  <del>₹{item.oldPrice}</del>
                </div>

                {quantity === 0 ? (
                  <button
                    className="add-cart-btn"
                    onClick={() => handleAdd(item)}
                  >
                    ADD
                  </button>
                ) : (
                  <div className="quantity-controls">
                    <button onClick={() => handleDecrease(item)}>
                      −
                    </button>
                    <span>{quantity}</span>
                    <button onClick={() => handleAdd(item)}>
                      +
                    </button>
                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>

      {filteredDesserts.length === 0 && (
        <p className="veg-empty">No desserts found!</p>
      )}

    </div>
  );
}

export default Desserts;
