const Joi = require("joi");

exports.sendMessageSchema = Joi.object({
  conversationId: Joi.string().required(),
  type: Joi.string().valid("text", "image", "audio", "emoji").required(),
  text: Joi.string().allow(""),
  mediaUrl: Joi.string().allow(""),
  duration: Joi.number().optional()
});

exports.editMessageSchema = Joi.object({
  messageId: Joi.string().required(),
  text: Joi.string().required()
});

exports.deleteMessageSchema = Joi.object({
  messageId: Joi.string().required(),
  deleteType: Joi.string().valid("me", "everyone").required()
});


exports.getMessagesSchema = Joi.object({
  conversationId: Joi.string().required(),
  limit: Joi.number().min(1).max(50).default(20),
  before: Joi.date().optional()
});

exports.searchMessageSchema = Joi.object({
  conversationId: Joi.string().required(),
  q: Joi.string().min(1).required()
});
