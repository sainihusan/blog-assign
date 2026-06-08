const jwt = require("jsonwebtoken");

const defaultSecret = "development-secret-change-me";

function signToken(user) {
  return jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET || defaultSecret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    }
  );
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET || defaultSecret);
}

module.exports = {
  signToken,
  verifyToken
};
