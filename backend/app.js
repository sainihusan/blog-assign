require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");
const loggerMiddleware = require("./middleware/loggerMiddleware");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { uploadsDirectory } = require("./config/paths");

const app = express();

const port = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";

// Helmet adds secure HTTP headers. The image policy is relaxed so uploaded
// profile pictures can be loaded by the frontend during local development.
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

app.use(
  cors({
    origin: clientUrl,
    credentials: true
  })
);

app.use(
  rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: Number(process.env.RATE_LIMIT_MAX) || 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later."
    }
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);

// Files saved by Multer live in backend/uploads and are exposed with a stable
// URL so the frontend can render avatars with the API base URL.
app.use("/uploads", express.static(uploadsDirectory));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Mini Blog & Notes API is running",
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`API server listening on http://localhost:${port}`);
    console.log(`Accepting frontend requests from ${clientUrl}`);
    console.log(`Uploads served from ${path.relative(process.cwd(), uploadsDirectory)}`);
  });
}

module.exports = app;
