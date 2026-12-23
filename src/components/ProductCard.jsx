
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3>{product.title}</h3>

        <p className="rating">
          ⭐ {product.rating?.rate || "N/A"}
        </p>

        <h4>${product.price.toFixed(2)}</h4>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to={`/product/${product.id}`} className="details-link">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
