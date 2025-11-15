// src/pages/CartPage.js
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useContext(CartContext);

  const userId = "guest_user";

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (cart.length === 0) return alert("Cart is empty!");

    try {
      // 1️⃣ Create order in backend
      const res = await fetch("http://localhost:5000/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, cart }),
      });
      const data = await res.json();

      if (data.error) return alert(data.error);

      // 2️⃣ Open Razorpay checkout
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID, // frontend key
        amount: data.amount,
        currency: "INR",
        name: "FruitsNSpices",
        description: "Purchase from FruitsNSpices",
        order_id: data.orderId,
        handler: async function (response) {
          alert("Payment successful!");
          // You can verify payment here via backend if needed
          clearCart(); // clear frontend cart
        },
        prefill: {
          name: "Guest",
          email: "guest@example.com",
          contact: "9999999999",
        },
        theme: { color: "#F37254" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Checkout failed!");
    }
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      <p>Total Items: <b>{totalItems}</b></p>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <h2>{item.name}</h2>
              <p>Price: ₹{item.price}</p>
              <div className="quantity-section">
                <button onClick={() => decreaseQty(item._id)}>−</button>
                <span><b>{item.quantity}</b></span>
                <button onClick={() => increaseQty(item._id)}>+</button>
              </div>
              <button onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}

          <h2>Total Amount: ₹{totalPrice}</h2>

          <button onClick={handleCheckout}>Checkout</button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
