const express = require("express");
const router = express.Router();
const Product = require("../models/products"); // (name later fix karenge)

// POST → add product
router.post("/add", async (req, res) => {
  try {
    const { name, slug } = req.body;

    const product = new Product({ name, slug });
    await product.save();

    res.status(201).json({
      message: "Product saved successfully",
      data: product
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving product",
      error: error.message
    });
  }
});

// GET → show products
router.get("/show", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      message: "Products fetched successfully",
      data: products
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
});

module.exports = router;
