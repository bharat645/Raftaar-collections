
// Import Node.js DNS module
const dns = require("dns");

// Set Google and Cloudflare DNS servers for domain name resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Import Express framework to create the backend server
const express = require("express");

// Import CORS to allow frontend and backend communication
const cors = require("cors");

// Load environment variables from the .env file
require("dotenv").config();

// Import MongoDB database connection function
const connectDB = require("./config/db");

// Import different API route files
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderroutes");
const uploadRoutes = require("./routes/uploadRoutes");

// Create an Express application
const app = express();

// Enable CORS for frontend and backend communication
app.use(cors());

// Middleware to read JSON data from incoming requests
app.use(express.json());

// Connect authentication APIs
app.use("/api/auth", authRoutes);

// Connect product APIs
app.use("/api/products", productRoutes);

// Connect order APIs
app.use("/api/orders", orderRoutes);

// Connect image upload APIs
app.use("/api/upload", uploadRoutes);

// Create a test route to check backend functionality
app.get("/test", (req, res) => {
  res.send("Test Route Working");
});

// Create the main route to check if the backend is running
app.get("/", (req, res) => {
  res.send("RAFTAAR Backend is Running");
});

// Get PORT from environment variables or use 5000 as default
const PORT = process.env.PORT || 5000;

// Create an asynchronous function to start the server
const startServer = async () => {
  try {
    // Connect to MongoDB before starting the server
    await connectDB();

    // Start the Express server on the configured port
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    // Handle errors during database connection or server startup
    console.log("Server Error:", error.message);
  }
};

// Call the function to start the backend server
startServer();
