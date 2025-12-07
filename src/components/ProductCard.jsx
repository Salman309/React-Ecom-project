import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-img"
      />

      <h3 className="product-title">{product.title}</h3>

      <p className="product-price">${product.price}</p>

      <Link to={`/products/${product.id}`} className="product-btn">
        View Details
      </Link>
    </div>
  );
}
