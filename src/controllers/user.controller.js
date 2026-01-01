const userService = require("../services/user.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.getMyProfile = catchAsync(async (req, res) => {
  const user = await userService.getMyProfile(req.user.id);
  res.json(new ApiResponse(user));
});

exports.getUserProfile = catchAsync(async (req, res) => {
  const user = await userService.getUserProfile(req.params.userId);
  res.json(new ApiResponse(user));
});

exports.updateProfile = catchAsync(async (req, res) => {
  const user = await userService.updateProfile(req.user.id, req.body);
  res.json(new ApiResponse(user, "Profile updated"));
});

exports.updateSettings = catchAsync(async (req, res) => {
  const user = await userService.updateSettings(req.user.id, req.body);
  res.json(new ApiResponse(user, "Settings updated"));
});

exports.searchUsers = catchAsync(async (req, res) => {
  const users = await userService.searchUsers(
    req.user.id,
    req.query.q
  );
  res.json(new ApiResponse(users));
});
