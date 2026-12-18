
const mongoose = require("mongoose");


const specificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    value: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);



const variantSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: true,
    trim: true,
  },

  attributes: {
    type: [specificationSchema],
    default: [],
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  discountPrice: {
    type: Number,
    min: 0,
    validate: {
      validator: function (value) {
        return value == null || value < this.price;
      },
      message: "Discount price must be less than regular price",
    },
  },

  stock: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: "Stock must be a whole number",
    },
  },

  isActive: {
    type: Boolean,
    default: true,
  },
});



const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    specifications: {
      type: [specificationSchema],
      default: [],
    },

    tags: {
      type: [String],
      default: [],
    },

    variants: {
      type: [variantSchema],
      required: true,
      validate: {
        validator: function (value) {
          return value.length > 0;
        },
        message: "At least one product variant is required",
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);



const Product = mongoose.model("Product", productSchema);

module.exports = Product;
