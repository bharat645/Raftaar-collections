
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const User = require("../models/User");

const {
  registerUser,
  loginUser,
  getAllUsers
} = require("../controllers/authcontroller");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

router.get("/admin", protect, admin, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin"
  });
});

router.get("/users", protect, admin, getAllUsers);

module.exports = router;
