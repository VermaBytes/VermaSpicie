import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./FloatingCart.css";

const FloatingCart = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  // ✅ Calculate total items and total price
  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      className="floating-cart"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate("/cart")}
    >
      <span className="cart-icon">🛒</span>
      {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}

      {/* Hover Popup */}
      {isHovered && totalItems > 0 && (
        <div className="cart-popup">
          <p>{totalItems} item(s) in cart</p>
          <p className="cart-total">Total: ₹{totalPrice}</p>
          <button>View Cart</button>
        </div>
      )}
    </div>
  );
};

export default FloatingCart;
