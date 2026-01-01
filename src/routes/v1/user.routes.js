const express = require("express");
const router = express.Router();

const controller = require("../../controllers/user.controller");
const auth = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");

const {
  updateProfileSchema,
  updateSettingsSchema,
  searchUserSchema
} = require("../../validations/user.validation");

// 🔹 my profile
router.get("/me", auth, controller.getMyProfile);

// 🔹 other user profile
router.get("/:userId", auth, controller.getUserProfile);

// 🔹 update profile
router.put(
  "/profile",
  auth,
  validate(updateProfileSchema),
  controller.updateProfile
);

// 🔹 update settings
router.put(
  "/settings",
  auth,
  validate(updateSettingsSchema),
  controller.updateSettings
);

// 🔹 search users
router.get(
  "/search",
  auth,
  validate(searchUserSchema, "query"),
  controller.searchUsers
);

module.exports = router;
