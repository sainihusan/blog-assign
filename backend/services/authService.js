const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const AppError = require("../utils/AppError");
const { readJson, writeJson } = require("../utils/fileStore");
const { signToken } = require("../utils/token");
const { validateRegister, validateLogin } = require("../utils/validation");

const usersFile = "users.json";

function toPublicUser(user) {
  if (!user) {
    return null;
  }

  const { passwordHash, ...publicUser } = user;
  return publicUser;
}

async function findUserById(id) {
  const users = await readJson(usersFile);
  return users.find((user) => user.id === id);
}

async function getCurrentUser(id) {
  const user = await findUserById(id);

  if (!user) {
    throw new AppError("User no longer exists.", 401);
  }

  return toPublicUser(user);
}

async function register(body) {
  const data = validateRegister(body);
  const users = await readJson(usersFile);
  const existingUser = users.find((user) => user.email === data.email);

  if (existingUser) {
    throw new AppError("An account with this email already exists.", 409);
  }

  const now = new Date().toISOString();
  const passwordHash = await bcrypt.hash(data.password, 12);

  const user = {
    id: crypto.randomUUID(),
    name: data.name,
    email: data.email,
    passwordHash,
    role: users.length === 0 ? "admin" : "user",
    bio: "",
    avatar: "",
    createdAt: now,
    updatedAt: now
  };

  users.push(user);
  await writeJson(usersFile, users);

  return {
    token: signToken(user),
    user: toPublicUser(user)
  };
}

async function login(body) {
  const data = validateLogin(body);
  const users = await readJson(usersFile);
  const user = users.find((item) => item.email === data.email);

  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const passwordMatches = await bcrypt.compare(data.password, user.passwordHash);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password.", 401);
  }

  return {
    token: signToken(user),
    user: toPublicUser(user)
  };
}

async function listUsersForAdmin() {
  const users = await readJson(usersFile);
  return users.map(toPublicUser);
}

module.exports = {
  register,
  login,
  getCurrentUser,
  findUserById,
  listUsersForAdmin,
  toPublicUser
};
