const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/authService");

const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    data: result
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);

  res.json({
    success: true,
    message: "Logged in successfully.",
    data: result
  });
});

const me = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      user: req.user
    }
  });
});

const logout = asyncHandler(async (req, res) => {
  // JWT logout is handled on the client by deleting the token. A token blocklist
  // can be added later if you need immediate server-side revocation.
  res.json({
    success: true,
    message: "Logged out successfully."
  });
});

module.exports = {
  register,
  login,
  me,
  logout
};
