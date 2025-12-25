const express = require("express");
const router = express.Router();
const ProductField = require("../models/productfeild");

// GET → All fields get karegi
router.get("/", async (req, res) => {
  console.log("📥 GET /productfeild - Request received");
  try {
    const fields = await ProductField.find();
    console.log("✅ Found", fields.length, "fields");
    res.status(200).json({
      message: "Fields fetched successfully",
      data: fields
    });
  } catch (err) {
    console.error("❌ Error fetching fields:", err.message);
    res.status(500).json({
      message: "Error fetching fields",
      error: err.message
    });
  }
});

// POST → Admin adds ONE field (both spellings for compatibility)
router.post("/addfeild", async (req, res) => {
  console.log("📥 POST /productfeild/addfeild - Request received");
  console.log("📦 Request body:", req.body);
  
  try {
    const { productId, label, fieldKey, type, required, order } = req.body;

    console.log("✅ Creating field with data:", { productId, label, fieldKey, type, required, order });

    const field = new ProductField({
      productId,
      label,
      fieldKey,
      type,
      required,
      order
    });

    await field.save();
    console.log("✅ Field saved successfully:", field._id);

    res.status(201).json({
      message: "Field added successfully",
      data: field
    });
  } catch (err) {
    console.error("❌ Error adding field:", err.message);
    console.error("❌ Full error:", err);
    res.status(500).json({
      message: "Error adding field",
      error: err.message
    });
  }
});

// POST → Admin adds ONE field (correct spelling)
router.post("/addfield", async (req, res) => {
  console.log("📥 POST /productfeild/addfield - Request received");
  console.log("📦 Request body:", req.body);
  
  try {
    const { productId, label, fieldKey, type, required, order } = req.body;

    console.log("✅ Creating field with data:", { productId, label, fieldKey, type, required, order });

    const field = new ProductField({
      productId,
      label,
      fieldKey,
      type,
      required,
      order
    });

    await field.save();
    console.log("✅ Field saved successfully:", field._id);

    res.status(201).json({
      message: "Field added successfully",
      data: field
    });
  } catch (err) {
    console.error("❌ Error adding field:", err.message);
    console.error("❌ Full error:", err);
    res.status(500).json({
      message: "Error adding field",
      error: err.message
    });
  }
});

router.get("/show_productfeild", async (req, res) => {
  try {
    const products = await ProductField.find();
    res.status(200).json({
      message: "Products Feild fetched successfully",
      data: products
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
});


router.get("/show/:productId", async (req, res) => {
  try {
    const { productId } = req.params;

    const fields = await ProductField.find({ productId }).sort({ order: 1 });

    res.status(200).json({
      message: "Product fields fetched successfully",
      data: fields
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product fields",
      error: error.message
    });
  }
});



module.exports = router;
