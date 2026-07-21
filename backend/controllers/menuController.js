const { parseCSV } = require("../services/csvService");
const Menu = require("../models/Menu");
const {
  normalizeMenu,
} = require("../services/localNormalizationService");

// Get all uploaded menus
const getAllMenus = async (req, res) => {
  try {
    const menus = await Menu.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: menus.length,
      menus,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menus.",
    });
  }
};
// Get a single menu by ID
const getMenuById = async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Menu not found.",
      });
    }

    res.status(200).json({
      success: true,
      menu,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menu.",
    });
  }
};

// Delete a menu
const deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Menu not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete menu.",
    });
  }
};

// Health Check
const getApiStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Restaurant Menu Normalizer API is running!",
  });
};

// Upload CSV
const uploadMenu = async (req, res) => {
  try {
    // Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV file.",
      });
    }

    // Parse the uploaded CSV
const data = await parseCSV(req.file.path);

// Get restaurant name from first row
const restaurantName =
  data.length > 0 ? data[0]["Restaurant"] : "Unknown Restaurant";

// Normalize the menu data
const normalizedMenu = normalizeMenu(data);

// Save to MongoDB
const menu = await Menu.create({
  restaurant: restaurantName,
  originalMenu: data,
  normalizedMenu: normalizedMenu,
  status: "completed",
});

return res.status(201).json({
  success: true,
  message: "Menu uploaded successfully.",
  menu,
});
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to process CSV file.",
    });
  }
};

module.exports = {
  getApiStatus,
  uploadMenu,
  getAllMenus,
  getMenuById,
  deleteMenu,
};