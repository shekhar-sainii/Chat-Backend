const Joi = require("joi");

exports.createStorySchema = Joi.object({
  type: Joi.string().valid("text", "image", "video").required(),
  text: Joi.string().allow("").optional(),
  mediaUrl: Joi.string().uri().optional()
});

exports.viewStorySchema = Joi.object({
  storyId: Joi.string().required()
});
