import React, { useState } from "react";
import "./FilterSidebar.css";

const FilterSidebar = ({ onFilterChange }) => {
  const [price, setPrice] = useState(500);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  // Handle Filter Change
  const applyFilters = () => {
    onFilterChange({ price, category, sort });
  };

  return (
    <div className="filter-sidebar">
      <h3>🔍 Filters</h3>

      {/* Category Filter */}
      <div className="filter-group">
        <h4>Category</h4>
        <label>
          <input
            type="radio"
            name="category"
            value="all"
            checked={category === "all"}
            onChange={(e) => setCategory(e.target.value)}
          />{" "}
          All
        </label>
        <label>
          <input
            type="radio"
            name="category"
            value="powder"
            checked={category === "powder"}
            onChange={(e) => setCategory(e.target.value)}
          />{" "}
          पिसे मसाले
        </label>
        <label>
          <input
            type="radio"
            name="category"
            value="whole"
            checked={category === "whole"}
            onChange={(e) => setCategory(e.target.value)}
          />{" "}
          खड़े मसाले
        </label>
      </div>

      {/* Price Filter */}
      <div className="filter-group">
        <h4>Price Range</h4>
        <input
          type="range"
          min="50"
          max="500"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <span>Up to ₹{price}</span>
      </div>

      {/* Sort Filter */}
      <div className="filter-group">
        <h4>Sort By</h4>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Default</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="discount">Highest Discount</option>
        </select>
      </div>

      <button className="apply-btn" onClick={applyFilters}>
        ✅ Apply Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
