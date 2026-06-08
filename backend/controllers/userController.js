const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/authService");
const userService = require("../services/userService");

const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user.id);

  res.json({
    success: true,
    data: {
      user
    }
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user.id, req.body);

  res.json({
    success: true,
    message: "Profile updated successfully.",
    data: {
      user
    }
  });
});

const uploadAvatar = asyncHandler(async (req, res) => {
  const user = await userService.updateAvatar(req.user.id, req.file);

  res.json({
    success: true,
    message: "Profile picture uploaded successfully.",
    data: {
      user
    }
  });
});

const getDashboard = asyncHandler(async (req, res) => {
  const dashboard = await userService.getDashboard(req.user);

  res.json({
    success: true,
    data: dashboard
  });
});

const listUsers = asyncHandler(async (req, res) => {
  const users = await authService.listUsersForAdmin();

  res.json({
    success: true,
    data: {
      users
    }
  });
});

module.exports = {
  getProfile,
  updateProfile,
  uploadAvatar,
  getDashboard,
  listUsers
};
