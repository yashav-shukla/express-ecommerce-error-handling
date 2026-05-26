const express = require("express");

const router = express.Router();

const {
  getProductsPage,
  getAllProducts,
  getProductById,
  addProduct,
} = require("../controllers/productController");

// HTML Page
router.get("/", getProductsPage);

// GET Products
router.get("/all", getAllProducts);

// GET Product By ID
router.get("/:id", getProductById);

// POST Product
router.post("/", addProduct);

module.exports = router;