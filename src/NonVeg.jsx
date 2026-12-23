
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity
} from "./features/cartslice";
import "./NonVeg.css";

// This component is used to display all the non-veg products.
function NonVeg() {
  // Used to send actions to the Redux store.
  const dispatch = useDispatch();

  // These states are used for searching products and showing toast messages.
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  // Getting cart items from the Redux store.
  const cartItems = useSelector((state) => state.cart.items);

  // This useEffect automatically hides the toast message after 2.5 seconds.
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // This function displays a message when a product is added to the cart.
  const showToast = (name) => {
    setToast({
      id: Date.now(),
      message: `${name} added to cart!`
    });
  };

  // List of all non-veg products with their details and images.
  const products = [
    { id: 1, name: "Chicken Breast", weight: "500 g", price: 180, oldPrice: 220, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400" },
    { id: 2, name: "Chicken Curry Cut", weight: "500 g", price: 150, oldPrice: 190, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400" },
    { id: 3, name: "Chicken Drumsticks", weight: "500 g", price: 170, oldPrice: 210, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400" },
    { id: 4, name: "Chicken Wings", weight: "500 g", price: 160, oldPrice: 200, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400" },
    { id: 5, name: "Chicken Boneless", weight: "500 g", price: 220, oldPrice: 260, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400" },
    { id: 6, name: "Mutton Curry Cut", weight: "500 g", price: 450, oldPrice: 500, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400" },
    { id: 7, name: "Mutton Boneless", weight: "500 g", price: 520, oldPrice: 580, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400" },
    { id: 8, name: "Lamb Chops", weight: "500 g", price: 480, oldPrice: 550, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400" },
    { id: 9, name: "Chicken Keema", weight: "500 g", price: 190, oldPrice: 230, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400" },
    { id: 10, name: "Chicken Liver", weight: "250 g", price: 70, oldPrice: 90, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400" },
    { id: 11, name: "Rohu Fish", weight: "500 g", price: 180, oldPrice: 220, image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400" },
    { id: 12, name: "Catla Fish", weight: "500 g", price: 200, oldPrice: 240, image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400" },
    { id: 13, name: "Salmon", weight: "250 g", price: 350, oldPrice: 400, image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400" },
    { id: 14, name: "Prawns", weight: "250 g", price: 220, oldPrice: 260, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400" },
    { id: 15, name: "Seer Fish", weight: "500 g", price: 400, oldPrice: 450, image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400" },
    { id: 16, name: "Crab", weight: "500 g", price: 250, oldPrice: 300, image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400" },
    { id: 17, name: "Eggs", weight: "6 pieces", price: 45, oldPrice: 55, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400" },
    { id: 18, name: "Country Eggs", weight: "6 pieces", price: 70, oldPrice: 85, image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400" },
    { id: 19, name: "Duck Meat", weight: "500 g", price: 280, oldPrice: 330, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400" },
    { id: 20, name: "Chicken Sausages", weight: "250 g", price: 130, oldPrice: 160, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400" }
  ];

  // This function checks the quantity of a particular product in the cart.
  const getQuantity = (id) => {
    const item = cartItems.find(
      (product) => product.id === id && product.category === "nonveg"
    );
    return item ? item.quantity : 0;
  };

  // Filtering products based on the text entered in the search box.
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Counting the total quantity of non-veg items added to the cart.
  const nonVegCartCount = cartItems
    .filter((item) => item.category === "nonveg")
    .reduce((total, item) => total + item.quantity, 0);

  // This function adds the selected product to the cart and shows a toast.
  const handleAdd = (product) => {
    dispatch(addToCart({ ...product, category: "nonveg" }));
    showToast(product.name);
  };

  return (
    <div className="nonveg-page">
      {/* Displaying the toast message when a product is added. */}
      {toast && (
        <div className="cart-toast" key={toast.id}>
          <span className="toast-check">✓</span>
          {toast.message}
        </div>
      )}

      {/* Heading and description of the non-veg page. */}
      <h1>Fresh Non-Veg 🥩</h1>
      <p className="nonveg-subtitle">
        Fresh meat, seafood and eggs delivered to your door
      </p>

      {/* Search box to find non-veg products easily. */}
      <input
        className="nonveg-search"
        type="text"
        placeholder="Search chicken, fish, mutton..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Showing the total number of non-veg items in the cart. */}
      <div className="nonveg-cart-summary">
        🛒 Cart Items: {nonVegCartCount}
      </div>

      {/* Displaying all the products that match the search. */}
      <div className="nonveg-grid">
        {filteredProducts.map((product) => (
          <div className="nonveg-card" key={product.id}>
            {/* Product image and discount percentage. */}
            <div className="nonveg-image-container">
              <img src={product.image} alt={product.name} />
              <span className="nonveg-discount">
                {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
              </span>
            </div>

            {/* Displaying product name, weight and price details. */}
            <div className="nonveg-details">
              <h3>{product.name}</h3>
              <p className="nonveg-weight">{product.weight}</p>

              <div className="nonveg-price">
                <strong>₹{product.price}</strong>
                <del>₹{product.oldPrice}</del>
              </div>

              {/* If quantity is zero, showing ADD TO CART button.
                  Otherwise, showing plus and minus buttons. */}
              {getQuantity(product.id) === 0 ? (
                <button
                  className="nonveg-add-btn"
                  onClick={() => handleAdd(product)}
                >
                  ADD TO CART
                </button>
              ) : (
                <div className="nonveg-quantity">
                  {/* Minus button decreases the product quantity. */}
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity({
                        id: product.id,
                        category: "nonveg"
                      }))
                    }
                  >
                    −
                  </button>

                  {/* Showing the current quantity of the product. */}
                  <span>{getQuantity(product.id)}</span>

                  {/* Plus button increases the product quantity. */}
                  <button onClick={() => handleAdd(product)}>+</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Showing this message when no product matches the search. */}
      {filteredProducts.length === 0 && (
        <p className="nonveg-no-results">No products found.</p>
      )}
    </div>
  );
}

export default NonVeg;
