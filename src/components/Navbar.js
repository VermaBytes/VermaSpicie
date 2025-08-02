import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = ({ onCategorySelect }) => {
  const { cart } = useContext(CartContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate("/products");
    onCategorySelect(category);
    setShowDropdown(false);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <h2 className="logo"><Link to="/">Spicei Store</Link></h2>

      {/* ✅ Hamburger Menu */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

        {/* ✅ Dropdown Menu */}
        <div
          className="dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <span
            className="dropdown-btn"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            Categories ▾
          </span>
          {showDropdown && (
            <div className="dropdown-menu">
              <button onClick={() => handleCategoryClick("powder")}>
                🌶 पिसे मसाले (Powders)
              </button>
              <button onClick={() => handleCategoryClick("whole")}>
                🌿 खड़े मसाले (Whole Spices)
              </button>
            </div>
          )}
        </div>

        <Link to="/products" onClick={() => setMenuOpen(false)}>All Products</Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>
          🛒 Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
