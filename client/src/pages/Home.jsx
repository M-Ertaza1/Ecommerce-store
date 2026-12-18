
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../services/productService";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getAllProducts();
        setProducts(result.data.slice(0, 4));
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO E-STORE</span>

          <h1>
            Discover Products
            <br />
            You'll Love
          </h1>

          <p>
            Explore our collection of quality products
            at great prices.
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <Link to="/products">View All Products →</Link>
        </div>

        <div className="featured-grid">
          {products.map((product) => (
            <div className="featured-card" key={product._id}>
              <div className="product-placeholder">
                {product.name.charAt(0)}
              </div>

              <div className="featured-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.brand}</p>

                <Link to={`/products/${product._id}`}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
