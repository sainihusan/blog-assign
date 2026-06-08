const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { verifyToken } = require("../utils/token");
const authService = require("../services/authService");

function getTokenFromRequest(req) {
  const header = req.headers.authorization || "";

  if (header.startsWith("Bearer ")) {
    return header.slice("Bearer ".length);
  }

  return null;
}

const protect = asyncHandler(async (req, res, next) => {
  const token = getTokenFromRequest(req);

  if (!token) {
    throw new AppError("You must be logged in to access this route.", 401);
  }

  const payload = verifyToken(token);
  const user = await authService.getCurrentUser(payload.id);

  req.user = user;
  next();
});

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("You do not have permission to perform this action.", 403));
    }

    next();
  };
}

module.exports = {
  protect,
  requireRole
};
