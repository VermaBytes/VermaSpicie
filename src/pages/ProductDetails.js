import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import spices from "../data/spicesData";
import { CartContext } from "../context/CartContext";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = spices.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div className="details-container">
      <img src={product.image} alt={product.name} />
      <div className="details-info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>Price: ₹{product.price}</h3>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <Link to="/cart"><button className="go-cart">Go to Cart</button></Link>
      </div>
    </div>
  );
};

export default ProductDetails;
