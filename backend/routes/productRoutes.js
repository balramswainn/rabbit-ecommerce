const express = require("express");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// @route POST /api/products
// @desc Create a new Product
// @access Private/Admin

router.post("/", protect, async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      materials,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight,
      sku,
    } = req.body;

    const product = new Product({
      name,
      description,
      price,
      discountPrice,
      countInStock,
      category,
      brand,
      sizes,
      colors,
      collections,
      materials,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight,
      sku,
      user: req.user._id, //Reference to the admin user who created it
    });
    const createdProduct = await product.save();

    res.status(201).json(createdProduct);
  } catch (error) {
    console.error(error);

    res.status(500).send("Server Error");
  }
});

module.exports = router;


// {
//     "name": "Classic Denim Jacket",
//     "description": "A timeless denim jacket perfect for any season, Comfortable fit and durable material.",
//     "price": 59.99,
//     "discountPrice": 49.99,
//     "countInStock": 200,
//     "category": "Apparel",
//     "brand": "UrbanWear",
//     "sizes": [
//         "XS",
//         "S",
//         "M",
//         "L",
//         "XL"
//     ],
//     "colors": [
//         "Blue",
//         "Black"
//     ],
//     "collections": "Spring Collection",
//     "material": "Denim",
//     "gender": "Unisex",
//     "images": [
//         {
//             "url": "https://picsum.photos/seed/denim1/500/500",
//             "altText": "Front view of the denim Sacket"
//         },
//         {
//             "url": "https://picsum.photos/seed/denim2/500/500",
//             "altText": "Back view of the denim jacket"
//         }
//     ],
//     "isFeatured": true,
//     "isPublished": true,
//     "tags": [
//         "denim",
//         "jacket",
//         "casual",
//         "spring"
//     ],
//     "dimensions": {
//         "length": 12,
//         "width": 8,
//         "height": 1
//     },
//     "weight": 1.5,
//     "sku": "CLTH12345"
// }