const userRepository = require("../repositories/user.repository");
const ApiError = require("../utils/ApiError");
const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken, verifyToken } = require("../utils/jwt");
const sendEmail = require("../utils/email");

exports.register = async (data) => {
  const existing = await userRepository.findByEmail(data.email);
  if (existing) throw new ApiError(409, "User already exists");

  data.password = await hashPassword(data.password);
  return userRepository.create(data);
};

exports.login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);
  if (!user) throw new ApiError(401, "Invalid credentials");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new ApiError(401, "Invalid credentials");

  const token = generateToken({ id: user._id });
  return { user, token };
};

exports.logout = async () => {
  // frontend token remove karega
  return true;
};

exports.forgotPassword = async (email) => {
  const user = await userRepository.findByEmail(email);
  if (!user) return;

  const token = generateToken({ id: user._id }, "15m");

  const resetLink = `${process.env.FRONTEND_URL}/reset-password/${token}`;

  await sendEmail(email, "Reset Password", resetLink);
};

exports.resetPassword = async (token, password) => {
  const payload = verifyToken(token);
  const hashed = await hashPassword(password);

  await userRepository.updateById(payload.id, { password: hashed });
};
