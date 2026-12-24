import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getProductById,
  updateProduct,
} from "../services/productService";
import ImageUpload from "../components/ImageUpload";
import "./ProductForm.css";


function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    visibility: "public",
  });
  const [uploading, setUploading] = useState(false);
  const [variants, setVariants] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await getProductById(id);
        const product = result.data;

        setFormData({
          name: product.name || "",
          slug: product.slug || "",
          description: product.description || "",
          brand: product.brand || "",
          category: product.category || "",
          price: product.variants[0]?.price ?? "",
          stock: product.variants[0]?.stock ?? "",
          image: product.image || "",
          visibility: product.visibility || "public",
        });
        setVariants(product.variants);
      } catch {
        setMessage("Failed to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const { price, stock, ...productInfo } = formData;

    // Pehle variant mein nayi price/stock, baqi sab waisa hi
    const updatedVariants = variants.map((variant, index) =>
      index === 0
        ? { ...variant, price: Number(price), stock: Number(stock) }
        : variant
    );

    try {
      await updateProduct(id, { ...productInfo, variants: updatedVariants });
      setMessage("Product updated successfully!");

      setTimeout(() => navigate(`/products/${id}`), 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update product"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <h2 className="status-message">Loading...</h2>;

  return (
    <div className="product-form-page">
        <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <h1>Edit Product</h1>
          <p>Update your product information.</p>
        </div>

        <label>Product Name</label>
        <input name="name" value={formData.name}
          onChange={handleChange} required />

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
          onChange={handleChange} required />

        <div className="form-row">
          <div>
            <label>Brand</label>
            <input name="brand" value={formData.brand}
              onChange={handleChange} />
          </div>

          <div>
            <label>Category</label>
            <input name="category" value={formData.category}
              onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div>
            <label>Price (Rs.)</label>
            <input name="price" type="number" min="0" step="any"
              value={formData.price} onChange={handleChange} required />
          </div>

          <div>
            <label>Stock</label>
            <input name="stock" type="number" min="0" step="1"
              value={formData.stock} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" disabled={saving || uploading || variants.length === 0}>
          {saving ? "Updating..." : "Update Product"}
        </button>

        {message && <p className="form-message">{message}</p>}
      </form>
    </div>
  );
}

export default EditProduct;