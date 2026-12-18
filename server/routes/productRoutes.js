
const express = require("express");

const router = express.Router();

// Import Product Controllers
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");


// Create Product
router.post("/", createProduct);

// Get All Products
router.get("/", getAllProducts);

// Get Single Product
router.get("/:id", getProductById);

// Update Product
router.put("/:id", updateProduct);

module.exports = router;


router.delete("/:id", deleteProduct);