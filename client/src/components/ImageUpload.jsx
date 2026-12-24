import { useState } from "react";
import { uploadImage } from "../services/productService";
import "./ImageUpload.css";

function ImageUpload({ image, onUpload, uploading, setUploading }) {
  const [error, setError] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const result = await uploadImage(file);
      onUpload(result.url);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="image-upload">
      <label>Product Picture</label>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFile}
        disabled={uploading}
      />

      {uploading && <p>Uploading...</p>}
      {error && <p className="image-upload-error">{error}</p>}
      {image && <img src={image} alt="Product preview" />}
    </div>
  );
}

export default ImageUpload;