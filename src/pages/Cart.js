import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaTrash, FaPlus, FaMinus, FaRupeeSign, FaWhatsapp } from "react-icons/fa";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState("Cash on Delivery");

  // ✅ Field-specific warnings (for WhatsApp only)
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // ✅ Create WhatsApp Message
  const createWhatsAppMessage = () => {
    return `🛍 *New Order Received*\n\n👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n📍 *Address:* ${address}\n💳 *Payment Mode:* ${paymentMode}\n\n🛒 *Order Details:*\n${cart
      .map(
        (item) =>
          `• ${item.name} (${item.weight}) × ${item.quantity} = ₹${item.price * item.quantity}`
      )
      .join("\n")}\n\n💰 *Total:* ₹${total}\n\n✅ Please confirm the order.`;
  };

  // ✅ Validation for WhatsApp only
  const validateInputs = () => {
    let newErrors = {};
    if (!name.trim()) newErrors.name = "⚠️ Please enter your full name";
    if (!phone.trim()) newErrors.phone = "⚠️ Please enter your phone number";
    if (!address.trim()) newErrors.address = "⚠️ Please enter your full address";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle WhatsApp Order
  const handleWhatsAppOrder = () => {
    if (!validateInputs()) return;
    const sellerNumber = "918381900990";
    const url = `https://wa.me/${sellerNumber}?text=${encodeURIComponent(createWhatsAppMessage())}`;
    window.open(url, "_blank");
  };

  // ✅ Handle Proceed to Checkout (NO validation)
  const goToCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="cart-page">
      <h2>🛒 My Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-table">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p className="weight">{item.weight}</p>
                  </div>
                </div>

                <div className="item-price">
                  <FaRupeeSign /> {item.price}
                </div>

                <div className="item-qty">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <FaPlus />
                  </button>
                </div>

                <div className="item-remove">
                  <button onClick={() => removeFromCart(item.id)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ Customer Info Section */}
          <div className="customer-info">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="warning-msg">{errors.name}</p>}

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && <p className="warning-msg">{errors.phone}</p>}

            <textarea
              placeholder="Full Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
            ></textarea>
            {errors.address && <p className="warning-msg">{errors.address}</p>}

            {/* ✅ Payment Mode */}
            <div className="payment-mode">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={paymentMode === "Cash on Delivery"}
                  onChange={(e) => setPaymentMode(e.target.value)}
                />
                💵 Cash on Delivery
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Online Payment (UPI/Card)"
                  onChange={(e) => setPaymentMode(e.target.value)}
                />
                💳 Online Payment (UPI/Card)
              </label>
            </div>
          </div>

          {/* ✅ Sticky Checkout Bar */}
          <div className="checkout-bar">
            <h3>
              Total: <FaRupeeSign /> {total}
            </h3>
            <div className="checkout-buttons">
              <button className="checkout-btn" onClick={goToCheckout}>
                Proceed to Checkout
              </button>
              <button className="whatsapp-btn-inline" onClick={handleWhatsAppOrder}>
                <FaWhatsapp /> Order on WhatsApp
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
