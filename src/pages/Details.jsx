import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./Details.css";

export default function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="details-loading">Loading product...</div>;
  if (error) return <div className="details-error">{error}</div>;
  if (!product) return null;

  return (
    <div className="details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">
        <img className="details-img" src={product.image} alt={product.title} />

        <div className="details-info">
          <h2>{product.title}</h2>

          <p className="details-description">{product.description}</p>

          <p className="details-category">
            <strong>Category:</strong> {product.category}
          </p>

          <p className="details-price">${product.price}</p>

          <Link className="order-btn" to={`/order/${product.id}`}>
            Order this product
          </Link>
        </div>
      </div>
    </div>
  );
}
