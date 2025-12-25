// const express = require("express");
// const router = express.Router();
// const Design = require("./models/Design");

// // POST → Admin adds a design (Standard / Classic)
// router.post("/add", async (req, res) => {
//   try {
//     const { productId, name, previewImage, layout } = req.body;

//     const design = new Design({
//       productId,
//       name,
//       previewImage,
//       layout
//     });

//     await design.save();

//     res.status(201).json({
//       message: "Design added successfully",
//       data: design
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Error adding design",
//       error: error.message
//     });
//   }
// });

// module.exports = router;
