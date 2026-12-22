const express = require("express");
const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  getMyProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, sellerOnly } = require("../middleware/auth");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/my-products", protect, sellerOnly, getMyProducts);
router.post("/", protect, sellerOnly, createProduct);
router.put("/:id", protect, sellerOnly, updateProduct);
router.delete("/:id", protect, sellerOnly, deleteProduct);

module.exports = router;