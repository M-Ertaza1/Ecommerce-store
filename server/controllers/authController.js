
const User = require("../models/User");
const bcrypt = require("bcryptjs");


const signup = async (req, res) => {
  try {
    // 1. Receive data from frontend
    const {
      fullName,
      email,
      contactNumber,
      gender,
      dateOfBirth,
      nationality,
      address,
      password,
      confirmPassword,
      termsAccepted,
    } = req.body;

    // 2. Check required fields
    if (
      !fullName ||
      !email ||
      !contactNumber ||
      !password ||
      !confirmPassword ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // 3. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // 4. Validate international phone number
    const phoneRegex = /^\+[1-9]\d{7,14}$/;

    if (!phoneRegex.test(contactNumber.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid international phone number.",
      });
    }

    // 5. Validate password
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,128}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain uppercase, lowercase, number and special character.",
      });
    }

    // 6. Check password confirmation
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    // 7. Check Terms and Conditions
    if (termsAccepted !== true) {
      return res.status(400).json({
        success: false,
        message: "You must accept Terms and Conditions.",
      });
    }

    // 8. Check existing email
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    // 9. Hash password using bcryptjs
    const hashedPassword = await bcrypt.hash(password, 10);

    // 10. Create new user
    const newUser = await User.create({
      fullName,
      email,
      contactNumber,
      gender,
      dateOfBirth,
      nationality,
      address,
      password: hashedPassword,
      termsAccepted: true,
      termsAcceptedAt: new Date(),
    });

    // 11. Remove password from response
    const userData = newUser.toObject();
    delete userData.password;

    // 12. Send success response
    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      data: userData,
    });

  } catch (error) {
    console.error("Signup Error:", error);

    // Duplicate email error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered.",
      });
    }

    // Mongoose validation error
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(
        (item) => item.message
      );

      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: messages,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Fields check
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password.",
      });
    }

    // 2. User dhoondo (password bhi mangwao, kyunke select:false hai)
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    // 3. User na mile to error
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 4. Plain password ko hash se compare karo
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 5. Password hata kar user ka data bhejo
    const userData = user.toObject();
    delete userData.password;

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: userData,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = { signup, login };
