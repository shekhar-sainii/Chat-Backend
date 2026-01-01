const Joi = require("joi");

exports.createReportSchema = Joi.object({
  reportedUserId: Joi.string().required(),
  messageId: Joi.string().optional(),
  reason: Joi.string().min(3).required(),
  description: Joi.string().allow("").optional()
});

exports.updateReportStatusSchema = Joi.object({
  status: Joi.string()
    .valid("pending", "reviewed", "action_taken")
    .required()
});
