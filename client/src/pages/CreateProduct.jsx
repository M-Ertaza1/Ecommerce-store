import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/productService";
import ImageUpload from "../components/ImageUpload";
import "./ProductForm.css";

function CreateProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    visibility: "public",
  });
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const makeSlug = (name) => {
    const text = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return `${text || "product"}-${Date.now()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const slug = makeSlug(formData.name);
    const productData = {
      name: formData.name,
      slug,
      description: formData.description,
      brand: formData.brand,
      category: formData.category,
      image: formData.image,
      visibility: formData.visibility,
      variants: [
        {
          sku: slug.toUpperCase(),
          price: Number(formData.price),
          stock: Number(formData.stock),
        },
      ],
    };

    try {
      await createProduct(productData);
      setMessage("Product created successfully!");
      setTimeout(() => navigate("/manage-products"), 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create product");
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

        <ImageUpload
          image={formData.image}
          onUpload={(url) => setFormData((prev) => ({ ...prev, image: url }))}
          uploading={uploading}
          setUploading={setUploading}
        />

        <label>Visibility</label>
        <select name="visibility" value={formData.visibility}
          onChange={handleChange}>
          <option value="public">Public (sab ko nazar aaye)</option>
          <option value="private">Private (sirf mujhe)</option>
        </select>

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

        <button type="submit" disabled={loading || uploading}>
          {loading ? "Creating..." : "Create Product"}
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}

export default CreateProduct;