import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../components/ProductCard.css"; 
export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
   
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: 20 }}>Products</h2>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
