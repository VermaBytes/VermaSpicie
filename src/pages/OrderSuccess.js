import React from "react";
import { Link } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  return (
    <div className="success-container">
      <h1>🎉 Order Placed Successfully!</h1>
      <p>Thank you for shopping with Spicei Store.</p>
      <Link to="/"><button>Back to Home</button></Link>
    </div>
  );
};

export default OrderSuccess;
