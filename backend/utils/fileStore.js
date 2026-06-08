const fs = require("fs/promises");
const path = require("path");
const { dataDirectory } = require("../config/paths");

async function ensureJsonFile(fileName, defaultValue = []) {
  const filePath = path.join(dataDirectory, fileName);
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    await fs.access(filePath);
  } catch (error) {
    await fs.writeFile(filePath, JSON.stringify(defaultValue, null, 2));
  }

  return filePath;
}

async function readJson(fileName, defaultValue = []) {
  const filePath = await ensureJsonFile(fileName, defaultValue);
  const raw = await fs.readFile(filePath, "utf8");

  if (!raw.trim()) {
    return defaultValue;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    error.message = `Invalid JSON in ${fileName}: ${error.message}`;
    throw error;
  }
}

async function writeJson(fileName, data) {
  const filePath = await ensureJsonFile(fileName);
  const temporaryPath = `${filePath}.tmp`;

  // Write-then-rename reduces the chance of leaving a half-written JSON file.
  await fs.writeFile(temporaryPath, JSON.stringify(data, null, 2));
  await fs.rename(temporaryPath, filePath);

  return data;
}

module.exports = {
  readJson,
  writeJson
};
