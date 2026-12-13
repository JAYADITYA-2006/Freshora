
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity
} from "./features/cartslice";
import "./Veg.css";

function Veg() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (name) => {
    setToast({
      id: Date.now(),
      message: `${name} added to cart!`
    });
  };

  const getQuantity = (id) => {
    const item = cartItems.find(
      (product) => product.id === id && product.category === "veg"
    );
    return item ? item.quantity : 0;
  };

  const vegetables = [
    { id: 1, name: "Fresh Tomato", weight: "500 g", price: 25, oldPrice: 35, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400" },
    { id: 2, name: "Potato", weight: "1 kg", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" },
    { id: 3, name: "Onion", weight: "1 kg", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400" },
    { id: 4, name: "Fresh Carrot", weight: "500 g", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400" },
    { id: 5, name: "Green Capsicum", weight: "500 g", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400" },
    { id: 6, name: "Fresh Cucumber", weight: "500 g", price: 25, oldPrice: 35, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400" },
    { id: 7, name: "Broccoli", weight: "250 g", price: 55, oldPrice: 70, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400" },
    { id: 8, name: "Cauliflower", weight: "1 pc", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1568584711271-6c929fb49b60?w=400" },
    { id: 9, name: "Green Peas", weight: "500 g", price: 45, oldPrice: 60, image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400" },
    { id: 10, name: "Fresh Spinach", weight: "250 g", price: 20, oldPrice: 30, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400" },
    { id: 11, name: "Lady Finger", weight: "500 g", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1632675510887-3d6c1e1e9d4d?w=400" },
    { id: 12, name: "Brinjal", weight: "500 g", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1659959101275-8e4b8b0d8b4d?w=400" },
    { id: 13, name: "Green Chilli", weight: "100 g", price: 15, oldPrice: 20, image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=400" },
    { id: 14, name: "Fresh Garlic", weight: "250 g", price: 35, oldPrice: 45, image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400" },
    { id: 15, name: "Ginger", weight: "200 g", price: 25, oldPrice: 35, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f1?w=400" },
    { id: 16, name: "Beetroot", weight: "500 g", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400" },
    { id: 17, name: "Sweet Corn", weight: "2 pcs", price: 40, oldPrice: 50, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400" },
    { id: 18, name: "Cabbage", weight: "1 pc", price: 30, oldPrice: 40, image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400" },
    { id: 19, name: "Lemon", weight: "250 g", price: 25, oldPrice: 35, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" },
    { id: 20, name: "Red Bell Pepper", weight: "500 g", price: 60, oldPrice: 80, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400" }
  ];

  const filteredVegetables = vegetables.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAdd = (item) => {
    dispatch(addToCart({ ...item, category: "veg" }));
    showToast(item.name);
  };

  return (
    <div className="veg-page">
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}

      <div className="veg-heading">
        <h1>Fresh Vegetables 🥦</h1>
        <p>Freshness delivered straight to your doorstep!</p>
      </div>

      <div className="veg-search">
        <input
          type="text"
          placeholder="Search for vegetables..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="veg-cart-summary">
        🛒 Cart Items: {totalCartItems}
      </div>

      <div className="veg-grid">
        {filteredVegetables.map((item) => (
          <div className="veg-card" key={item.id}>
            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="veg-discount">
                {Math.round((1 - item.price / item.oldPrice) * 100)}% OFF
              </span>
            </div>

            <div className="veg-details">
              <h3>{item.name}</h3>
              <p className="veg-weight">{item.weight}</p>

              <div className="veg-price">
                <strong>₹{item.price}</strong>
                <del>₹{item.oldPrice}</del>
              </div>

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
                        category: "veg"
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

        {filteredVegetables.length === 0 && (
          <p className="veg-empty">No vegetables found!</p>
        )}
      </div>
    </div>
  );
}

export default Veg;
