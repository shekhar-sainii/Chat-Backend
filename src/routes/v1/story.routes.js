const express = require("express");
const router = express.Router();

const controller = require("../../controllers/story.controller");
const auth = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");

const {
  createStorySchema,
  viewStorySchema
} = require("../../validations/story.validation");

// create status
router.post(
  "/",
  auth,
  validate(createStorySchema),
  controller.createStory
);

// get stories feed
router.get(
  "/",
  auth,
  controller.getStories
);

// view story
router.post(
  "/view",
  auth,
  validate(viewStorySchema),
  controller.viewStory
);

// delete my story
router.delete(
  "/:storyId",
  auth,
  controller.deleteStory
);

module.exports = router;
