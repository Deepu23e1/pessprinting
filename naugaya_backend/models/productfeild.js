const mongoose = require("mongoose");

const productFieldSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    label: {
      type: String,
      required: true,
      trim: true
    },
    fieldKey: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ["text", "textarea", "date", "image", "number"],
      default: "text"
    },
    required: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProductField", productFieldSchema);
