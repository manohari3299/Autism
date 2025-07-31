const express = require("express");
const { register, login } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Test protected route
router.get("/me", verifyToken, (req, res) => {
  res.json({ msg: "Secure route", user: req.user });
});

module.exports = router;
// This file defines the authentication routes for user registration and login.
// It uses the authController to handle the logic and authMiddleware to protect routes. 