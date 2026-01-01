const storyRepo = require("../repositories/story.repository");
const ApiError = require("../utils/ApiError");

exports.createStory = async (userId, data) => {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  return storyRepo.create({
    userId,
    type: data.type,
    text: data.text,
    mediaUrl: data.mediaUrl,
    expiresAt
  });
};

exports.getStoriesFeed = async (userId) => {
  // for now: show all users’ stories except expired
  // later: contacts/followers logic
  return storyRepo.getActiveStories([userId]);
};

exports.viewStory = async (userId, storyId) => {
  const story = await storyRepo.findById(storyId);
  if (!story) throw new ApiError(404, "Story not found");

  if (!story.viewers.includes(userId)) {
    story.viewers.push(userId);
    await story.save();
  }

  return true;
};

exports.deleteStory = async (userId, storyId) => {
  const story = await storyRepo.findById(storyId);
  if (!story) throw new ApiError(404, "Story not found");

  if (story.userId.toString() !== userId) {
    throw new ApiError(403, "Not allowed");
  }

  await storyRepo.deleteById(storyId);
  return true;
};
