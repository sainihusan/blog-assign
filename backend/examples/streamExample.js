const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "..", "data", "posts.json");
const destinationPath = path.join(__dirname, "..", "uploads", "posts-backup.json");

const readStream = fs.createReadStream(sourcePath);
const writeStream = fs.createWriteStream(destinationPath);

readStream.on("data", (chunk) => {
  console.log(`Read ${chunk.length} bytes from posts.json`);
});

readStream.on("error", (error) => {
  console.error("Read stream failed:", error.message);
});

writeStream.on("finish", () => {
  console.log(`Backup written to ${destinationPath}`);
});

writeStream.on("error", (error) => {
  console.error("Write stream failed:", error.message);
});

readStream.pipe(writeStream);
