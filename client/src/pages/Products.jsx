import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../services/productService";
import ProductFilter from "../components/ProductFilter";
import filterProducts from "../utils/filterProducts";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getAllProducts();
        setProducts(result.data);
      } catch {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <h2 className="status-message">Loading Products...</h2>;
  if (error) return <h2 className="status-message">{error}</h2>;

  const filteredProducts = filterProducts(products, filters);

  return (
    <div className="products-page">
      <div className="products-heading">
        <div>
          <h1>Our Products</h1>
          <p>Explore our latest collection</p>
        </div>
        <span>{filteredProducts.length} Products Available</span>
      </div>

      <ProductFilter
        products={products}
        filters={filters}
        onChange={setFilters}
      />

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : filteredProducts.length === 0 ? (
        <p>No products match your search.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <div className="product-image-placeholder">
                {product.image ? (
                  <img src={product.image} alt={product.name} />
                ) : (
                  product.name.charAt(0)
                )}
              </div>
              <div className="product-card-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-brand">{product.brand}</p>
                <p className="product-brand">
                  Added by: {product.seller?.fullName || "Unknown"}
                </p>
                <div className="product-price">
                  Rs. {product.variants[0]?.discountPrice ??
                    product.variants[0]?.price ?? "N/A"}
                </div>
                <Link to={`/products/${product._id}`} className="view-product-btn">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;