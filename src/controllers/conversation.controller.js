const conversationService = require("../services/conversation.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.createPrivateConversation = catchAsync(async (req, res) => {
  const conversation =
    await conversationService.createPrivateConversation(
      req.user.id,
      req.body.userId
    );

  res.status(201).json(
    new ApiResponse(conversation, "Conversation ready")
  );
});

exports.getMyConversations = catchAsync(async (req, res) => {
  const conversations =
    await conversationService.getMyConversations(req.user.id);

  res.json(new ApiResponse(conversations));
});

exports.clearChat = catchAsync(async (req, res) => {
  await conversationService.clearChat(
    req.user.id,
    req.body.conversationId
  );

  res.json(new ApiResponse(null, "Chat cleared"));
});
