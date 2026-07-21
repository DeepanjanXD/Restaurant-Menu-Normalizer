const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    restaurant: {
      type: String,
      required: true,
      trim: true,
    },

    originalMenu: {
      type: Array,
      required: true,
    },

    normalizedMenu: {
      type: Array,
      default: [],
    },

    status: {
      type: String,
      enum: ["uploaded", "processing", "completed", "failed"],
      default: "uploaded",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Menu", menuSchema);