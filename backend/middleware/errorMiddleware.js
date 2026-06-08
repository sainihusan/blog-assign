const AppError = require("../utils/AppError");

function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
}

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (process.env.NODE_ENV !== "test") {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message: error.isOperational ? error.message : "Something went wrong on the server.",
    details: process.env.NODE_ENV === "development" ? error.message : undefined
  });
}

module.exports = {
  notFound,
  errorHandler
};
