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

const { protect, sellerOnly } = require("../middleware/auth");

router.get("/", getAllProducts);
router.get("/my-products", protect, sellerOnly, getMyProducts);
router.get("/:id", getProductById);
router.post("/", protect, sellerOnly, createProduct);
router.put("/:id", protect, sellerOnly, updateProduct);
router.delete("/:id", protect, sellerOnly, deleteProduct);

module.exports = router;