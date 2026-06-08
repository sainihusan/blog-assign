const path = require("path");

// Keeping paths in one place avoids brittle "../" strings throughout the app.
const rootDirectory = path.join(__dirname, "..");
const dataDirectory = path.join(rootDirectory, "data");
const uploadsDirectory = path.join(rootDirectory, "uploads");

module.exports = {
  rootDirectory,
  dataDirectory,
  uploadsDirectory
};
