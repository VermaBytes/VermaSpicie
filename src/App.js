import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
 import FloatingCart from "./components/FloatingCart";
// import SmartCartButton from "./components/SmartCartbutton";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
//import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import ProductsPage from "./pages/ProductsPage";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  return (
    <>
      <Navbar onCategorySelect={setSelectedCategory} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<ProductsPage selectedCategory={selectedCategory} />}
        />
        {/* <Route path="/products" element={<Products />} /> */}
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
      <FloatingCart />
      {/* <SmartCartButton /> */}
      <WhatsAppButton />  
      <Footer />
    </>
  );
}

export default App;
