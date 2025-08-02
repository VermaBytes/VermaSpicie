import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleOrder = () => {
    if (!name || !address || !phone) {
      alert("⚠️ Please fill in all details");
      return;
    }

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    // ✅ Create message for WhatsApp
    let orderDetails = `🛒 *New Spice Order*%0A
👤 Name: ${name}%0A
📍 Address: ${address}%0A
📞 Phone: ${phone}%0A
-----------------------%0A`;

    cart.forEach((item) => {
      orderDetails += `🔹 ${item.name} (${item.quantity} x ₹${item.price})%0A`;
    });

    orderDetails += `-----------------------%0A💰 Total: ₹${total}`;

    // ✅ Open WhatsApp with message
    const whatsappNumber = "918381900990"; // <-- Your WhatsApp Number
    window.open(`https://wa.me/${whatsappNumber}?text=${orderDetails}`, "_blank");

    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button className="order-btn" onClick={handleOrder}>
        ✅ Place Order via WhatsApp
      </button>
    </div>
  );
};

export default Checkout;
