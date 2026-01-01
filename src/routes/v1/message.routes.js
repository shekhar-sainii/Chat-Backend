const express = require("express");
const router = express.Router();

const controller = require("../../controllers/message.controller");
const auth = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");

const {
  sendMessageSchema,
  editMessageSchema,
  deleteMessageSchema,
  searchMessageSchema,
  getMessagesSchema
} = require("../../validations/message.validation");

router.post(
  "/send",
  auth,
  validate(sendMessageSchema),
  controller.sendMessage
);

router.get(
  "/:conversationId",
  auth,
  controller.getMessages
);

router.put(
  "/edit",
  auth,
  validate(editMessageSchema),
  controller.editMessage
);

router.delete(
  "/delete",
  auth,
  validate(deleteMessageSchema),
  controller.deleteMessage
);

// 🔹 pagination
router.get(
  "/paginated",
  auth,
  validate(getMessagesSchema, "query"),
  controller.getPaginatedMessages
);

// 🔹 search
router.get(
  "/search",
  auth,
  validate(searchMessageSchema, "query"),
  controller.searchMessages
);


module.exports = router;
