const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  getApiStatus,
  uploadMenu,
  getAllMenus,
  getMenuById,
  deleteMenu,
} = require("../controllers/menuController");

// Health Check
router.get("/", getApiStatus);

router.post(
  "/upload",
  upload.single("menuFile"),
  uploadMenu
);

router.get("/all", getAllMenus);

router.get("/:id", getMenuById);

router.delete("/:id", deleteMenu);

router.post(
  "/upload",
  upload.single("menuFile"),
  uploadMenu
);

router.get("/all", getAllMenus);

// Upload CSV
router.post(
  "/upload",
  upload.single("menuFile"),
  uploadMenu
);

module.exports = router;