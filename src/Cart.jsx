
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { QRCodeSVG } from "qrcode.react";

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

  const [toast, setToast] = useState("");

  const UPI_ID = "7032964939-2@ybl";
  const PAYEE_NAME = "JAYADITYA";

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2000);

    return () => clearTimeout(timer);
  }, [toast]);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const grandTotal = subtotal;

  const upiLink = `upi://pay?pa=${encodeURIComponent(
    UPI_ID
  )}&pn=${encodeURIComponent(
    PAYEE_NAME
  )}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(
    "Jayaditya Grocery Order"
  )}`;

  const handleRemove = (item) => {
    dispatch(
      removeFromCart({
        id: item.id,
        category: item.category
      })
    );

    setToast(`${item.name} removed from cart!`);
  };

  const handleClearCart = () => {
    if (cartItems.length === 0) return;

    dispatch(clearCart());
    setToast("All items cleared from cart!");
  };

  const placeOrder = () => {
    if (cartItems.length === 0) return;

    alert(
      "Please complete your UPI payment. Your order will need payment verification before it can be confirmed."
    );
  };

  return (
    <div className="cart-page">

      {toast && (
        <div className="cart-toast">
          ✓ {toast}
        </div>
      )}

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

            <div className="clear-cart-container">
              <button
                className="clear-cart-btn"
                onClick={handleClearCart}
              >
                🗑 CLEAR CART
              </button>
            </div>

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

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                  <button
                    className="remove-item"
                    onClick={() => handleRemove(item)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* BILL DETAILS */}

          <div className="cart-bill">

            <h2>Bill Details</h2>

            <div className="bill-row">
              <span>Items ({totalItems})</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="bill-row">
              <span>Delivery Fee</span>
              <span className="free-delivery">FREE</span>
            </div>

            <div className="bill-row">
              <span>Handling Fee</span>
              <span>₹0</span>
            </div>

            <div className="bill-divider"></div>

            <div className="bill-row grand-total">
              <strong>Grand Total</strong>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            {/* UPI QR CODE */}

            <div className="qr-payment">

              <h3>Scan & Pay Using UPI</h3>

              <QRCodeSVG
                value={upiLink}
                size={200}
                level="H"
                includeMargin={true}
              />

              <h3>Pay ₹{grandTotal.toFixed(2)}</h3>

              <p>Scan using Google Pay, PhonePe or Paytm.</p>

              <p className="upi-id-text">
                UPI ID: {UPI_ID}
              </p>

            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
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
