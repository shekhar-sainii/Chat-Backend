const jwt = require("jsonwebtoken");
const { serverConfig } = require("../config");

/**
 * Generate JWT token
 */
const generateToken = (payload) => {
  return jwt.sign(
    payload,
    serverConfig.JWT_SECRET,
    {
      expiresIn: serverConfig.JWT_EXPIRES_IN
    }
  );
};

/**
 * Verify JWT token
 */
const verifyToken = (token) => {
  return jwt.verify(token, serverConfig.JWT_SECRET);
};

module.exports = {
  generateToken,
  verifyToken
};
