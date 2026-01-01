const storyService = require("../services/story.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.createStory = catchAsync(async (req, res) => {
  const story = await storyService.createStory(req.user.id, req.body);
  res.status(201).json(new ApiResponse(story, "Story created"));
});

exports.getStories = catchAsync(async (req, res) => {
  const stories = await storyService.getStoriesFeed(req.user.id);
  res.json(new ApiResponse(stories));
});

exports.viewStory = catchAsync(async (req, res) => {
  await storyService.viewStory(req.user.id, req.body.storyId);
  res.json(new ApiResponse(null, "Story viewed"));
});

exports.deleteStory = catchAsync(async (req, res) => {
  await storyService.deleteStory(req.user.id, req.params.storyId);
  res.json(new ApiResponse(null, "Story deleted"));
});
