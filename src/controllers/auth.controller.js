const authService = require("../services/auth.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.register = catchAsync(async (req, res) => {
  const user = await authService.register(req.body);
  res.status(201).json(new ApiResponse(user, "User registered"));
});

exports.login = catchAsync(async (req, res) => {
  const data = await authService.login(req.body);
  res.json(new ApiResponse(data, "Login successful"));
});

exports.logout = catchAsync(async (req, res) => {
  await authService.logout(req.user.id);
  res.json(new ApiResponse(null, "Logout successful"));
});

exports.forgotPassword = catchAsync(async (req, res) => {
  await authService.forgotPassword(req.body.email);
  res.json(new ApiResponse(null, "Reset link sent"));
});

exports.resetPassword = catchAsync(async (req, res) => {
  await authService.resetPassword(req.params.token, req.body.password);
  res.json(new ApiResponse(null, "Password reset successful"));
});

exports.getMe = catchAsync(async (req, res) => {
  res.json(new ApiResponse(req.user));
});
