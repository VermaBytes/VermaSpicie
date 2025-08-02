import React from "react";
import { Link } from "react-router-dom";
import spices from "../data/spicesData";
import ProductCard from "../components/ProductCard";
import heroImage from "../images/hero-spices.png";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1><span>🌶</span> Fresh & Organic Spices <span className="chi">🌶</span></h1>
          <p>Elevate your cooking with authentic, handpicked spices delivered to your door.</p>
          <Link to="/products">
            <button className="shop-btn">🛒 Shop Now</button>
          </Link>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Spices" />
        </div>

        {/* ✅ Flying Spices */}
  <span className="spice spice1">🌶</span>
  <span className="spice spice2">🧄</span>
  <span className="spice spice3">🧂</span>
  <span className="spice spice4">🍋</span>
  <span className="spice spice5">🥥</span>
  <span className="spice spice6">🌿</span>
  <span className="spice spice7">🧅</span>
  <span className="spice spice8">🥕</span>
  <span className="spice spice9">🍅</span>
  <span className="spice spice10">🍋</span>
      </section>

      {/* Featured Section */}
      <section className="featured">
        <h2>🔥 Best Sellers</h2>
        <div className="products-container">
          {spices.slice(0, 3).map((spice) => (
            <ProductCard key={spice.id} product={spice} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <h3>🌟 Free Delivery on Orders Above ₹499</h3>
        <p>Get pure, high-quality spices with fast doorstep delivery.</p>
        <Link to="/products">
          <button className="banner-btn">Explore Spices</button>
        </Link>
      </section>
    </div>
  );
};

export default Home;
