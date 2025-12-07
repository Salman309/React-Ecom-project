import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Order.css";

export default function Order() {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((r) => r.json())
      .then(setProduct);
  }, [id]);

  const handleOrder = (e) => {
    e.preventDefault();

    const order = {
      productId: id,
      productTitle: product?.title,
      userEmail: user?.email,
      date: new Date().toISOString(),
    };

    console.log("Order:", order);
    setStatus("Order placed successfully (demo)");
  };

  if (!product) return <div className="order-loading">Loading...</div>;

  return (
    <div className="order-container">
      <h2 className="order-title">Order Product</h2>

      <div className="order-card">

        <div className="order-product">
          <img src={product.image} alt={product.title} />
          <h3>{product.title}</h3>
          <p className="order-price">${product.price}</p>
        </div>

        <form className="order-form" onSubmit={handleOrder}>
          <h3>Customer Information</h3>

          <label>Name</label>
          <input defaultValue={user?.displayName || ""} required />

          <label>Address</label>
          <input placeholder="Your address" required />

          <button className="order-btn" type="submit">
            Place Order
          </button>

          {status && <p className="order-status">{status}</p>}
        </form>
      </div>
    </div>
  );
}
