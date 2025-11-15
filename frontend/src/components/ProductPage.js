import React, { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";   // ⭐ ADD THIS
import "../styles/ProductPage.css";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Access addToCart function
  const { addToCart } = useContext(CartContext);

  // ⭐ Initialize navigate
  const navigate = useNavigate();

  // Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  // Filter by category
  useEffect(() => {
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  }, [products, category]);

  // Add product to cart + navigate to cart
  const handleAddToCart = (product) => {
    addToCart(product);

    alert(`${product.name} added to cart!`);

    // ⭐ After clicking OK on alert → go to Cart Page
    navigate("/cart");
  };

  return (
    <div className="product-container">
      <div className="category-btn">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Fruits")}>Fruits</button>
        <button onClick={() => setCategory("Spices")}>Spices</button>
      </div>

      {filteredProducts.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((item) => (
            <div key={item._id} className="product-card">
              <img src={item.image} alt={item.name} style={{ width: "150px", height: "150px" }} />
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <p>Price: ₹{item.price}</p>

              <button className="add-to-cart-btn" onClick={() => handleAddToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductPage;
