
const Product = require("../models/Product"); // Import Product model from MongoDB

// Function to prepare and validate product images
const prepareImages = (body) => {
  let images = body.images; // Get images from request body

  // Check if images are received as a string
  if (typeof images === "string") {
    try {
      images = JSON.parse(images); // Convert JSON string into array
    } catch {
      images = [images]; // If parsing fails, convert single image into array
    }
  }

  // Make sure images is an array
  if (!Array.isArray(images)) {
    images = [];
  }

  // Remove invalid and empty image URLs
  images = images.filter(
    (img) => typeof img === "string" && img.trim() !== ""
  );

  // Use single image if images array is empty
  if (images.length === 0 && body.image) {
    images = [body.image];
  }

  return images; // Return prepared images array
};

// CREATE PRODUCT API
exports.createProduct = async (req, res) => {
  try {
    // Prepare product images
    const images = prepareImages(req.body);

    // Create a new product in MongoDB
    const product = await Product.create({
      ...req.body, // Get all product details from request body
      images, // Save multiple product images
      image: images[0] || req.body.image || "" // Save first image as main image
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  } catch (error) {
    // Handle errors during product creation
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL PRODUCTS API
exports.getProducts = async (req, res) => {
  try {
    // Fetch all products from MongoDB
    const products = await Product.find();

    // Send all products in response
    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    // Handle errors while fetching products
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE PRODUCT BY ID API
exports.getProductById = async (req, res) => {
  try {
    // Find product using ID from URL parameters
    const product = await Product.findById(req.params.id);

    // Check if product exists
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Send the found product
    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    // Handle errors while finding product
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE PRODUCT API
exports.updateProduct = async (req, res) => {
  try {
    // Find existing product using ID
    const product = await Product.findById(req.params.id);

    // Check if product exists
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Copy updated details from request body
    const updatedData = { ...req.body };

    // Check if new images are provided
    if (req.body.images !== undefined || req.body.image !== undefined) {
      const images = prepareImages(req.body); // Prepare updated images

      updatedData.images = images; // Update multiple images
      updatedData.image = images[0] || ""; // Update main image
    }

    // Assign updated data to existing product
    Object.assign(product, updatedData);

    // Save updated product in MongoDB
    await product.save();

    // Send success response
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    // Handle errors during product update
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE PRODUCT API
exports.deleteProduct = async (req, res) => {
  try {
    // Find and delete product using ID
    const product = await Product.findByIdAndDelete(req.params.id);

    // Check if product exists
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Send successful deletion response
    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    // Handle errors during product deletion
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
