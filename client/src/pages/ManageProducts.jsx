
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPlus,
  FaEdit,
  FaEye,
  FaTrash,
} from "react-icons/fa";

import {
  getAllProducts,
  deleteProduct,
} from "../services/productService";

import "./ManageProducts.css";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Products
  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      try {
        const result = await getAllProducts();

        if (!ignore) {
          setProducts(result.data);
        }
      } catch {
        if (!ignore) {
          setError("Failed to load products.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, []);

  // Delete Product
  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product._id !== id)
      );

      alert("Product deleted successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to delete product."
      );
    }
  };

  return (
    <div className="manage-page">

      <div className="manage-heading">
        <div>
          <h1>Manage Products</h1>
          <p>Manage your product catalog.</p>
        </div>

        <Link to="/create-product" className="add-product-btn">
          <FaPlus /> Add Product
        </Link>
      </div>

      <div className="manage-summary">
        <h3>Total Products: {products.length}</h3>
      </div>

      {loading ? (
        <h3>Loading products...</h3>
      ) : error ? (
        <h3>{error}</h3>
      ) : products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="manage-table-wrapper">
          <table className="manage-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.brand || "N/A"}</td>
                  <td>{product.category}</td>

                  <td>
                    Rs. {
                      product.variants[0]?.discountPrice ??
                      product.variants[0]?.price ??
                      "N/A"
                    }
                  </td>

                  <td>
                    {product.variants.reduce(
                      (total, variant) => total + variant.stock,
                      0
                    )}
                  </td>

                  <td className="manage-actions">
                    <Link
                      to={`/products/${product._id}`}
                      title="View Product"
                    >
                      <FaEye />
                    </Link>

                    <Link
                      to={`/edit-product/${product._id}`}
                      title="Edit Product"
                    >
                      <FaEdit />
                    </Link>

                    <button
                      type="button"
                      className="delete-action"
                      title="Delete Product"
                      onClick={() =>
                        handleDelete(product._id, product.name)
                      }
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default ManageProducts;
