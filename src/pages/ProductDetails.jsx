
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2 className="message">Loading product...</h2>;

  if (error) return <h2 className="message">{error}</h2>;

  if (!product) return <h2 className="message">Product not found.</h2>;

  return (
    <div className="details-container">
      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <h2>{product.title}</h2>
        <p>Category: {product.category}</p>
        <p>Rating: ⭐ {product.rating.rate}</p>
        <h2>${product.price.toFixed(2)}</h2>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br />
        <Link to="/">Continue Shopping</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
