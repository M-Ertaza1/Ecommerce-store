
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/productService";
import "./ProductForm.css";


function CreateProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const productData = {
      name: formData.name,
      slug: formData.slug,
      description: formData.description,
      brand: formData.brand,
      category: formData.category,
      variants: [
        {
          sku: formData.slug.toUpperCase(),
          price: Number(formData.price),
          stock: Number(formData.stock),
        },
      ],
    };

    try {
      await createProduct(productData);
      setMessage("Product created successfully!");

      setTimeout(() => navigate("/products"), 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-form-page">
      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h1>Add New Product</h1>
          <p>Enter product information below.</p>
        </div>

        <label>Product Name</label>
        <input name="name" value={formData.name} onChange={handleChange}
          placeholder="Enter product name" required />

        <label>Product Slug</label>
        <input name="slug" value={formData.slug} onChange={handleChange}
          placeholder="nike-cotton-t-shirt" required />

        <label>Description</label>
        <textarea name="description" value={formData.description}
          onChange={handleChange} placeholder="Product description" required />

        <div className="form-row">
          <div>
            <label>Brand</label>
            <input name="brand" value={formData.brand}
              onChange={handleChange} placeholder="Nike" />
          </div>

          <div>
            <label>Category</label>
            <input name="category" value={formData.category}
              onChange={handleChange} placeholder="Clothing" required />
          </div>
        </div>

        <div className="form-row">
          <div>
            <label>Price (Rs.)</label>
            <input name="price" type="number" min="0"
              value={formData.price} onChange={handleChange} required />
          </div>

          <div>
            <label>Stock</label>
            <input name="stock" type="number" min="0"
              value={formData.stock} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}

export default CreateProduct;
