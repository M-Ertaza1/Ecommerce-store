const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    country: { type: String, required: true, trim: true },
    province: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    completeAddress: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
      match: [
        /^\+[1-9]\d{7,14}$/,
        "Please enter a valid phone number (e.g. +923001234567)",
      ],
    },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    dateOfBirth: { type: Date, default: null },
    nationality: { type: String, trim: true, default: "" },
    profilePicture: { type: String, default: "" },
    password: { type: String, required: true, minlength: 8, select: false },
    address: { type: addressSchema, required: false },
    role: { type: String, enum: ["seller", "buyer"], default: "buyer" },
    isEmailVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);