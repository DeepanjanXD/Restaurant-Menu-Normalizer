// Import Express
const express = require("express");

// Import CORS
const cors = require("cors");

// Import routes
const menuRoutes = require("./routes/menuRoutes");

// Create the Express application
const app = express();

// Enable CORS
app.use(cors());

// Middleware
app.use(express.json());

// Register routes
app.use("/api/menus", menuRoutes);

// Export the application
module.exports = app;