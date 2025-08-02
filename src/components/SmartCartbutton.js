import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./SmartCartbutton.css";

const SmartCartButton = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  // ✅ Calculate total price
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="smart-cart" onClick={() => navigate("/cart")}>
      <span className="cart-icon">🛒</span>
      <div className="cart-info">
        <p>{cart.length} item(s)</p>
        <p className="total-price">₹{totalPrice}</p>
      </div>
    </div>
  );
};

export default SmartCartButton;
