const express = require("express");
const router = express.Router();

const controller = require("../../controllers/conversation.controller");
const validate = require("../../middlewares/validate.middleware");
const auth = require("../../middlewares/auth.middleware");

const {
  createPrivateConversationSchema,
  clearChatSchema
} = require("../../validations/conversation.validation");

// create / get private chat
router.post(
  "/private",
  auth,
  validate(createPrivateConversationSchema),
  controller.createPrivateConversation
);

// list my chats
router.get(
  "/my",
  auth,
  controller.getMyConversations
);

// clear chat (for me)
router.post(
  "/clear",
  auth,
  validate(clearChatSchema),
  controller.clearChat
);

module.exports = router;
