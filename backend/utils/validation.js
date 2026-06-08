const AppError = require("./AppError");

function requireString(value, fieldName, minLength = 1) {
  if (typeof value !== "string" || value.trim().length < minLength) {
    throw new AppError(`${fieldName} must be at least ${minLength} character(s).`, 400);
  }

  return value.trim();
}

function normalizeEmail(email) {
  const cleaned = requireString(email, "Email").toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(cleaned)) {
    throw new AppError("Please provide a valid email address.", 400);
  }

  return cleaned;
}

function normalizeTags(tags) {
  if (!tags) {
    return [];
  }

  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean);
  }

  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function validateRegister(body) {
  return {
    name: requireString(body.name, "Name", 2),
    email: normalizeEmail(body.email),
    password: requireString(body.password, "Password", 6)
  };
}

function validateLogin(body) {
  return {
    email: normalizeEmail(body.email),
    password: requireString(body.password, "Password", 1)
  };
}

function validatePost(body, partial = false) {
  const post = {};

  if (!partial || body.title !== undefined) {
    post.title = requireString(body.title, "Title", 3);
  }

  if (!partial || body.content !== undefined) {
    post.content = requireString(body.content, "Content", 10);
  }

  if (body.category !== undefined) {
    post.category = requireString(body.category, "Category", 2);
  }

  if (body.tags !== undefined) {
    post.tags = normalizeTags(body.tags);
  }

  if (body.status !== undefined) {
    const status = String(body.status).trim().toLowerCase();
    if (!["draft", "published"].includes(status)) {
      throw new AppError("Status must be draft or published.", 400);
    }
    post.status = status;
  }

  return post;
}

module.exports = {
  normalizeEmail,
  normalizeTags,
  validateRegister,
  validateLogin,
  validatePost,
  requireString
};
