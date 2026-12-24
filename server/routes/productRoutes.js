const express = require("express");
const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
} = require("../controllers/productController");

const { protect, sellerOnly, optionalAuth } = require("../middleware/auth");

router.get("/", optionalAuth, getAllProducts);
router.get("/my-products", protect, sellerOnly, getMyProducts);
router.get("/:id", optionalAuth, getProductById);
router.post("/", protect, sellerOnly, createProduct);
router.put("/:id", protect, sellerOnly, updateProduct);
router.delete("/:id", protect, sellerOnly, deleteProduct);

module.exports = router;