
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./features/cartslice";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const placeOrder = () => {
    if (cartItems.length === 0) return;

    alert("Your order has been placed successfully! 🎉");
    dispatch(clearCart());
  };

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <h1>My Shopping Cart 🛒</h1>
        <p>{totalItems} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty!</h2>
          <p>Add some fresh products to get started.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-products">
            {cartItems.map((item) => (
              <div
                className="cart-product"
                key={`${item.category}-${item.id}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>{item.weight}</p>
                  <strong>₹{item.price}</strong>

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        dispatch(
                          decreaseQuantity({
                            id: item.id,
                            category: item.category
                          })
                        )
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(addToCart(item))}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-product-right">
                  <strong>₹{item.price * item.quantity}</strong>

                  <button
                    className="remove-item"
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          id: item.id,
                          category: item.category
                        })
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-bill">
            <h2>Bill Details</h2>

            <div className="bill-row">
              <span>Items ({totalItems})</span>
              <span>₹{total}</span>
            </div>

            <div className="bill-row">
              <span>Delivery Fee</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="bill-row">
              <span>Handling Fee</span>
              <span>₹0</span>
            </div>

            <hr />

            <div className="bill-total">
              <strong>Grand Total</strong>
              <strong>₹{total}</strong>
            </div>

            <button className="place-order-btn" onClick={placeOrder}>
              PLACE ORDER →
            </button>

            <p className="secure-checkout">
              Freshness delivered straight to your doorstep!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
