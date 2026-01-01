const Joi = require("joi");

exports.createGroupSchema = Joi.object({
  name: Joi.string().min(3).required(),
  description: Joi.string().allow("").optional(),
  avatar: Joi.string().uri().optional(),
  members: Joi.array().items(Joi.string()).min(1).required()
});

exports.addRemoveMemberSchema = Joi.object({
  groupId: Joi.string().required(),
  userId: Joi.string().required()
});

exports.updateGroupSchema = Joi.object({
  groupId: Joi.string().required(),
  name: Joi.string().optional(),
  description: Joi.string().optional(),
  avatar: Joi.string().optional()
});

exports.changeAdminSchema = Joi.object({
  groupId: Joi.string().required(),
  userId: Joi.string().required()
});
