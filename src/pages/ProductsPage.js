import React, { useState } from "react";
import spices from "../data/spicesData";
import ProductCard from "../components/ProductCard";
import "./ProductsPage.css";

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // ✅ Filter products based on category, price, and search term
  const filteredProducts = spices.filter((item) => {
    const categoryMatch =
      selectedCategory === "all" ||
      (selectedCategory === "powder" && item.name.toLowerCase().includes("powder")) ||
      (selectedCategory === "whole" && !item.name.toLowerCase().includes("powder"));

    const priceMatch = item.price <= maxPrice;
    const searchMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase());

    return categoryMatch && priceMatch && searchMatch;
  });

  // ✅ Handle live suggestions
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.length > 0) {
      const filtered = spices.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // Show top 5 suggestions
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (name) => {
    setSearchTerm(name);
    setSuggestions([]);
  };

  return (
    <div className="products-page">
      {/* ===== SIDEBAR FILTERS ===== */}
      <aside className="filter-sidebar">
        <h3>Filters</h3>

        {/* ✅ Search Bar */}
        <div className="search-bar-container">
          <input
            type="text"
            placeholder="🔍 Search spices..."
            value={searchTerm}
            onChange={handleSearch}
          />
          {suggestions.length > 0 && (
            <ul className="suggestion-box">
              {suggestions.map((item) => (
                <li key={item.id} onClick={() => handleSuggestionClick(item.name)}>
                  {item.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ✅ Category Filter */}
        <div className="filter-group">
          <h4>Category</h4>
          <label>
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === "all"}
              onChange={() => setSelectedCategory("all")}
            />
            All Products
          </label>
          <label>
            <input
              type="radio"
              name="category"
              value="powder"
              checked={selectedCategory === "powder"}
              onChange={() => setSelectedCategory("powder")}
            />
            पिसे मसाले (Powders)
          </label>
          <label>
            <input
              type="radio"
              name="category"
              value="whole"
              checked={selectedCategory === "whole"}
              onChange={() => setSelectedCategory("whole")}
            />
            खड़े मसाले (Whole Spices)
          </label>
        </div>

        {/* ✅ Price Filter */}
        <div className="filter-group">
          <h4>Max Price: ₹{maxPrice}</h4>
          <input
            type="range"
            min="50"
            max="1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </aside>

      {/* ===== PRODUCT GRID ===== */}
      <section className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
