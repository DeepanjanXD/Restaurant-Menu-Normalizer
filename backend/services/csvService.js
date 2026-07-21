const fs = require("fs");
const csv = require("csv-parser");

/**
 * Reads a CSV file and converts it into an array of objects.
 * @param {string} filePath - Path to the uploaded CSV file.
 * @returns {Promise<Array>}
 */
const parseCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        results.push(row);
      })
      .on("end", () => {
        resolve(results);
      })
      .on("error", (error) => {
        reject(error);
      });
  });
};

module.exports = {
  parseCSV,
};