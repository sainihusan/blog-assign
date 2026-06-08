const AppError = require("../utils/AppError");
const { readJson, writeJson } = require("../utils/fileStore");
const { requireString } = require("../utils/validation");
const authService = require("./authService");

const usersFile = "users.json";
const postsFile = "posts.json";

async function getProfile(userId) {
  const user = await authService.findUserById(userId);

  if (!user) {
    throw new AppError("Profile not found.", 404);
  }

  return authService.toPublicUser(user);
}

async function updateProfile(userId, body) {
  const users = await readJson(usersFile);
  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    throw new AppError("Profile not found.", 404);
  }

  const updates = {};

  if (body.name !== undefined) {
    updates.name = requireString(body.name, "Name", 2);
  }

  if (body.bio !== undefined) {
    updates.bio = String(body.bio).trim().slice(0, 500);
  }

  users[index] = {
    ...users[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };

  await writeJson(usersFile, users);

  return authService.toPublicUser(users[index]);
}

async function updateAvatar(userId, file) {
  if (!file) {
    throw new AppError("Please upload an image file.", 400);
  }

  const users = await readJson(usersFile);
  const index = users.findIndex((user) => user.id === userId);

  if (index === -1) {
    throw new AppError("Profile not found.", 404);
  }

  users[index] = {
    ...users[index],
    avatar: `/uploads/${file.filename}`,
    updatedAt: new Date().toISOString()
  };

  await writeJson(usersFile, users);

  return authService.toPublicUser(users[index]);
}

async function getDashboard(user) {
  const posts = await readJson(postsFile);
  const ownPosts = posts.filter((post) => post.authorId === user.id);
  const publishedPosts = ownPosts.filter((post) => post.status === "published");
  const draftPosts = ownPosts.filter((post) => post.status === "draft");
  const categories = [...new Set(ownPosts.map((post) => post.category))];
  const recentPosts = ownPosts
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  return {
    stats: {
      totalPosts: ownPosts.length,
      publishedPosts: publishedPosts.length,
      draftPosts: draftPosts.length,
      categories: categories.length
    },
    recentPosts
  };
}

module.exports = {
  getProfile,
  updateProfile,
  updateAvatar,
  getDashboard
};
