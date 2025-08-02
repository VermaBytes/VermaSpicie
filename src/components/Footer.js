import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and About */}
        <div className="footer-section about">
          <h2 className="footer-logo">Spicei Store 🌶️</h2>
          <p>
            Bringing authentic flavors to your kitchen with premium quality
            spices sourced from trusted farms.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">🏠 Home</Link></li>
            <li><Link to="/products">🛍 Products</Link></li>
            <li><Link to="/cart">🛒 Cart</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>📞 +91 8981900990</p>
          <p>📧 vermaspices@gmail.com</p>
          <p>📍 Lakhimpur Kheri - 2627201, India</p>
        </div>

        {/* Social Media */}
        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Spicei Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
