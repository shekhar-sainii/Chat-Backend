const Joi = require("joi");

exports.createPrivateConversationSchema = Joi.object({
  userId: Joi.string().required() // other user
});

exports.clearChatSchema = Joi.object({
  conversationId: Joi.string().required()
});
