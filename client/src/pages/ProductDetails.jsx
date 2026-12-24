import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await getProductById(id);
        setProduct(result.data);
      } catch {
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading Product...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="details-page">
      <div className="details-container">
        <div className="details-image">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            product.name.charAt(0)
          )}
        </div>

        <div className="details-content">
          <span className="details-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="details-brand">
            Brand: {product.brand || "Not specified"}
          </p>
          <p className="details-description">{product.description}</p>

          <h2>Specifications</h2>
          {product.specifications.map((spec, index) => (
            <p key={index}>
              <strong>{spec.name}:</strong> {spec.value}
            </p>
          ))}

          <h2>Available Variants</h2>
          {product.variants.map((variant) => (
            <div className="variant-card" key={variant._id}>
              {variant.attributes.map((attribute, index) => (
                <span key={index}>
                  {attribute.name}: {attribute.value}
                </span>
              ))}
              <h3>Rs. {variant.discountPrice ?? variant.price}</h3>
              {variant.discountPrice != null && <del>Rs. {variant.price}</del>}
              <p>Stock: {variant.stock}</p>
              <p>SKU: {variant.sku}</p>
            </div>
          ))}

          <p className="details-brand">
            Created by: {product.seller?.fullName || "Unknown"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;