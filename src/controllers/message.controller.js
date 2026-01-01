const messageService = require("../services/message.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.sendMessage = catchAsync(async (req, res) => {
  const msg = await messageService.sendMessage(req.user.id, req.body);
  res.status(201).json(new ApiResponse(msg));
});

exports.getMessages = catchAsync(async (req, res) => {
  const msgs = await messageService.getMessages(
    req.params.conversationId,
    req.user.id
  );
  res.json(new ApiResponse(msgs));
});

exports.editMessage = catchAsync(async (req, res) => {
  const msg = await messageService.editMessage(
    req.user.id,
    req.body.messageId,
    req.body.text
  );
  res.json(new ApiResponse(msg, "Message edited"));
});

exports.deleteMessage = catchAsync(async (req, res) => {
  await messageService.deleteMessage(
    req.user.id,
    req.body.messageId,
    req.body.deleteType
  );
  res.json(new ApiResponse(null, "Message deleted"));
});


exports.getPaginatedMessages = catchAsync(async (req, res) => {
  const messages = await messageService.getPaginatedMessages(
    req.user.id,
    req.query.conversationId,
    req.query.limit,
    req.query.before
  );

  res.json(new ApiResponse(messages));
});

exports.searchMessages = catchAsync(async (req, res) => {
  const messages = await messageService.searchMessages(
    req.user.id,
    req.query.conversationId,
    req.query.q
  );

  res.json(new ApiResponse(messages));
});
