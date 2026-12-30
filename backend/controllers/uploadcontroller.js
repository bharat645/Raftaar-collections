// Import Cloudinary configuration
const cloudinary = require("../config/cloudinary");

// Import Streamifier to convert Buffer into Readable Stream
const streamifier = require("streamifier");

// Create an async function to upload an image
const uploadImage = async (req, res) => {
  try {

    // Check if the user has selected an image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    // Create a Cloudinary upload stream
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        // Specify the folder where the image will be stored
        folder: "raftaar/products",

        // Specify that the uploaded file is an image
        resource_type: "image",
      },

      // Callback function to handle upload result
      (error, result) => {

        // Check if any error occurs during image upload
        if (error) {
          return res.status(500).json({
            success: false,
            message: "Image upload failed",
          });
        }

        // Send successful response to the frontend
        return res.status(200).json({
          success: true,
          image: {

            // Get the secure HTTPS URL of uploaded image
            url: result.secure_url,

            // Get the unique public ID of uploaded image
            publicId: result.public_id,
          },
        });
      }
    );

    // Convert image Buffer into Readable Stream
    // Pipe the stream directly to Cloudinary
    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);

  } catch (error) {

    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Export the function so it can be used in routes
module.exports = { uploadImage };