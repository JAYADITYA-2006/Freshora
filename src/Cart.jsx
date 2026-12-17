
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { QRCodeSVG } from "qrcode.react";

import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "./features/cartslice";

import "./Cart.css";

const UPI_ID = "7032964939-2@ybl";
const PAYEE_NAME = "Freshora";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = 0;
  const handlingFee = 0;

  const grandTotal = subtotal + deliveryFee + handlingFee;

  const upiLink = `upi://pay?pa=${encodeURIComponent(
    UPI_ID
  )}&pn=${encodeURIComponent(
    PAYEE_NAME
  )}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(
    "Freshora Grocery Order"
  )}`;

  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  const handleDecrease = (item) => {
    dispatch(
      decreaseQuantity({
        id: item.id,
        category: item.category,
      })
    );
  };

  const handleRemove = (item) => {
    dispatch(
      removeFromCart({
        id: item.id,
        category: item.category,
      })
    );
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      dispatch(clearCart());
    }
  };

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert(
      "Please complete your UPI payment. Your payment must be verified before your Freshora order can be confirmed."
    );
  };

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>🛒 Your Shopping Cart</h1>
        <p>Review your items before placing your order.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite groceries to get started.</p>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-products">

            <div className="clear-cart-container">
              <button
                className="clear-cart-btn"
                onClick={handleClearCart}
              >
                Clear Cart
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
                    <button onClick={() => handleDecrease(item)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => handleAdd(item)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-product-right">
                  <strong>
                    ₹{(item.price * item.quantity).toFixed(2)}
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

            <div className="qr-payment">

              <h3>Scan & Pay with UPI</h3>

              <p>Scan this QR code using Google Pay, PhonePe or Paytm.</p>

              <QRCodeSVG
                value={upiLink}
                size={200}
                level="H"
                includeMargin={true}
              />

              <p className="upi-id-text">
                UPI ID: {UPI_ID}
              </p>

              <p>
                Payment Amount: ₹{grandTotal.toFixed(2)}
              </p>

            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              PLACE ORDER
            </button>

            <p className="secure-checkout">
              🔒 Complete your payment and wait for payment verification.
              <br />
              Freshness delivered straight to your doorstep!
            </p>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
