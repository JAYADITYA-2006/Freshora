
import React, { useState } from "react";

// Importing emailjs to send order confirmation emails
import emailjs from "@emailjs/browser";

// Importing useDispatch to send actions and useSelector to access Redux store data
import { useDispatch, useSelector } from "react-redux";

// Importing QRCodeSVG to generate a QR code for UPI payment
import { QRCodeSVG } from "qrcode.react";

// Importing cart actions from the cart slice
import {
  addToCart,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "./features/cartslice";

// Importing CSS file to style the Cart page
import "./Cart.css";

// Storing UPI ID and receiver name for payment
const UPI_ID = "7032964939-2@ybl";
const PAYEE_NAME = "Freshora";

// EmailJS details
const SERVICE_ID = "service_4zv2vzj";
const TEMPLATE_ID = "template_ejobpff";
const PUBLIC_KEY = "6NlZS0SqFqF3xOWM4";

// This function displays the shopping cart page
function Cart() {

  // useDispatch is used to send actions to the Redux store
  const dispatch = useDispatch();

  // Getting all cart items from the Redux store
  const cartItems = useSelector((state) => state.cart.items);

  // Storing the customer's email address
  const [customerEmail, setCustomerEmail] = useState("");

  // Calculating the total quantity of all products in the cart
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculating the subtotal by multiplying price with quantity of each item
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Delivery fee is free for all orders
  const deliveryFee = 0;

  // Handling fee is also zero
  const handlingFee = 0;

  // Calculating the final amount by adding all charges
  const grandTotal = subtotal + deliveryFee + handlingFee;

  // Creating a UPI payment link with receiver details and total amount
  const upiLink = `upi://pay?pa=${encodeURIComponent(
    UPI_ID
  )}&pn=${encodeURIComponent(
    PAYEE_NAME
  )}&am=${grandTotal.toFixed(2)}&cu=INR&tn=${encodeURIComponent(
    "Freshora Grocery Order"
  )}`;

  // This function increases the quantity of the selected product
  const handleAdd = (item) => {
    dispatch(addToCart(item));
  };

  // This function decreases the quantity of the selected product
  const handleDecrease = (item) => {
    dispatch(
      decreaseQuantity({
        id: item.id,
        category: item.category,
      })
    );
  };

  // This function removes the selected product completely from the cart
  const handleRemove = (item) => {
    dispatch(
      removeFromCart({
        id: item.id,
        category: item.category,
      })
    );
  };

  // This function clears all products from the cart after confirmation
  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      dispatch(clearCart());
    }
  };

  // This function handles the Place Order button click
  const placeOrder = () => {

    // Checking whether the cart is empty before proceeding
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Asking the customer to complete UPI payment
    // Actual payment verification is not implemented in this project
    alert(
      "Please complete your UPI payment. Your payment must be verified before your Freshora order can be confirmed."
    );
  };

  // This function sends the order details to the customer's email
  const handleCheckout = () => {

    // Checking whether the cart is empty
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Checking whether the customer entered an email address
    if (!customerEmail.trim()) {
      alert("Please enter your email address!");
      return;
    }

    // Checking whether the entered email address is valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      alert("Please enter a valid email address!");
      return;
    }

    // Creating the details that will be sent to the EmailJS template
    const templateParams = {
      order_id: `FRESHORA-${Date.now()}`,

      // Sending all cart products to the email template
      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      // Sending delivery fee, handling fee and total amount
      cost: {
        shipping: deliveryFee,
        tax: handlingFee,
        total: grandTotal.toFixed(2),
      },

      // Sending the customer's email address
      email: customerEmail.trim(),
    };

    // Sending the order details using EmailJS
    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      )
      .then(() => {

        // Showing a message when the email is sent successfully
        alert("Order details email sent successfully!");

      })
      .catch((error) => {

        // Displaying the error in the browser console
        console.error("Email sending failed:", error);

        // Showing a message if email sending fails
        alert("Email sending failed. Please try again.");

      });
  };

  // Returning the complete Cart page layout
  return (
    <div className="cart-page">

      {/* Cart heading and short description */}
      <div className="cart-heading">
        <h1>🛒 Your Shopping Cart</h1>
        <p>Review your items before placing your order.</p>
      </div>

      {/* Checking whether the cart contains any products */}
      {cartItems.length === 0 ? (

        // Displaying this section when the cart is empty
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite groceries to get started.</p>
        </div>

      ) : (

        // Displaying products and bill details when cart has items
        <div className="cart-layout">

          {/* Left section containing all cart products */}
          <div className="cart-products">

            {/* Button to remove all products from the cart */}
            <div className="clear-cart-container">
              <button
                className="clear-cart-btn"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>
            </div>

            {/* Using map to display every product added to the cart */}
            {cartItems.map((item) => (
              <div
                className="cart-product"
                key={`${item.category}-${item.id}`}
              >

                {/* Displaying the product image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-product-image"
                />

                {/* Displaying product name, weight, price and quantity */}
                <div className="cart-product-info">
                  <h3>{item.name}</h3>

                  <p>{item.weight}</p>

                  <strong>₹{item.price}</strong>

                  {/* Quantity controls to increase or decrease products */}
                  <div className="cart-quantity">

                    {/* Minus button decreases product quantity */}
                    <button onClick={() => handleDecrease(item)}>
                      −
                    </button>

                    {/* Displaying the current quantity */}
                    <span>{item.quantity}</span>

                    {/* Plus button increases product quantity */}
                    <button onClick={() => handleAdd(item)}>
                      +
                    </button>

                  </div>
                </div>

                {/* Displaying total price of the selected product */}
                <div className="cart-product-right">
                  <strong>
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </strong>

                  {/* Button to remove this particular product */}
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

          {/* Right section containing billing and payment details */}
          <div className="cart-bill">

            <h2>Bill Details</h2>

            {/* Displaying total item count and subtotal amount */}
            <div className="bill-row">
              <span>Items ({totalItems})</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            {/* Displaying delivery fee as free */}
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span className="free-delivery">FREE</span>
            </div>

            {/* Displaying handling fee */}
            <div className="bill-row">
              <span>Handling Fee</span>
              <span>₹0</span>
            </div>

            {/* Divider between bill details and grand total */}
            <div className="bill-divider"></div>

            {/* Displaying the final payable amount */}
            <div className="bill-row grand-total">
              <strong>Grand Total</strong>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            {/* Email input section for order confirmation */}
            <div className="customer-email">

              <label>
                📧 Enter your Gmail to receive order confirmation
              </label>

              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
              />

            </div>

            {/* UPI payment section */}
            <div className="qr-payment">

              <h3>Scan & Pay with UPI</h3>

              <p>Scan this QR code using Google Pay, PhonePe or Paytm.</p>

              {/* Generating QR code using the UPI payment link */}
              <QRCodeSVG
                value={upiLink}
                size={200}
                level="H"
                includeMargin={true}
              />

              {/* Displaying the receiver's UPI ID */}
              <p className="upi-id-text">
                UPI ID: {UPI_ID}
              </p>

              {/* Displaying the exact payment amount in rupees */}
              <p>
                Payment Amount: ₹{grandTotal.toFixed(2)}
              </p>

            </div>

            {/* Place Order button calls the placeOrder function */}
            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              PLACE ORDER
            </button>

            {/* Button to send order details through EmailJS */}
            <button
              className="place-order-btn"
              onClick={handleCheckout}
            >
              ✅ Checkout & Send Email
            </button>

            {/* Displaying checkout information and delivery message */}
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

// Exporting Cart component so it can be used in App.jsx
export default Cart;
