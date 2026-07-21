const multer = require("multer");
const path = require("path");

// Store uploaded files temporarily in the uploads folder
const storage = multer.diskStorage({
destination: (req, file, cb) => {
  cb(null, path.join(__dirname, "../uploads"));
},

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

// Allow only CSV files
const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (extension !== ".csv") {
    return cb(new Error("Only CSV files are allowed."));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;