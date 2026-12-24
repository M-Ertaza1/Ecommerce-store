const express = require("express");
const router = express.Router();

const cloudinary = require("../config/cloudinary");
const upload = require("../middleware/upload");
const { protect, sellerOnly } = require("../middleware/auth");

router.post("/", protect, sellerOnly, (req, res) => {
  upload.single("image")(req, res, (error) => {
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Please select an image" });
    }

    const stream = cloudinary.uploader.upload_stream(
      { folder: "ecommerce-products", resource_type: "image" },
      (uploadError, result) => {
        if (uploadError) {
          console.log(uploadError.message);
          return res
            .status(500)
            .json({ success: false, message: "Image upload failed" });
        }

        res.status(201).json({ success: true, url: result.secure_url });
      }
    );

    stream.end(req.file.buffer);
  });
});

module.exports = router;