const userRepository = require("../repositories/user.repository");
const ApiError = require("../utils/ApiError");

exports.getMyProfile = async (userId) => {
  return userRepository.findById(userId).select("-password");
};

exports.getUserProfile = async (userId) => {
  const user = await userRepository.findById(userId).select("-password");
  if (!user) throw new ApiError(404, "User not found");
  return user;
};

exports.updateProfile = async (userId, data) => {
  return userRepository.updateById(userId, data);
};

exports.updateSettings = async (userId, settings) => {
  return userRepository.updateById(userId, {
    settings
  });
};

exports.searchUsers = async (currentUserId, query) => {
  return userRepository.find({
    _id: { $ne: currentUserId },
    username: { $regex: query, $options: "i" }
  }).select("username avatar");
};
