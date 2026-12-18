
const express = require("express");

const router = express.Router();

// Import Signup Controller
const { signup , login} = require("../controllers/authController");

// Signup API Route
router.post("/signup", signup);

// Login API Route
router.post("/login", login);

module.exports = router;
