const Joi = require("joi");

exports.updateProfileSchema = Joi.object({
  username: Joi.string().min(3).optional(),
  bio: Joi.string().max(200).allow("").optional(),
  avatar: Joi.string().uri().optional()
});

exports.updateSettingsSchema = Joi.object({
  lastSeenVisibility: Joi.string()
    .valid("everyone", "contacts", "nobody")
    .optional(),

  profilePhotoVisibility: Joi.string()
    .valid("everyone", "contacts", "nobody")
    .optional(),

  readReceipts: Joi.boolean().optional(),
  notifications: Joi.boolean().optional()
});

exports.searchUserSchema = Joi.object({
  q: Joi.string().min(1).required()
});
