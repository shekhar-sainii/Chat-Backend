const express = require("express");
const router = express.Router();

const controller = require("../../controllers/group.controller");
const auth = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");

const {
  createGroupSchema,
  addRemoveMemberSchema,
  updateGroupSchema,
  changeAdminSchema
} = require("../../validations/group.validation");

router.post(
  "/",
  auth,
  validate(createGroupSchema),
  controller.createGroup
);

router.get(
  "/my",
  auth,
  controller.getMyGroups
);

router.get(
  "/:groupId",
  auth,
  controller.getGroupById
);

router.post(
  "/add-member",
  auth,
  validate(addRemoveMemberSchema),
  controller.addMember
);

router.post(
  "/remove-member",
  auth,
  validate(addRemoveMemberSchema),
  controller.removeMember
);

router.post(
  "/promote-admin",
  auth,
  validate(changeAdminSchema),
  controller.promoteAdmin
);

router.post(
  "/demote-admin",
  auth,
  validate(changeAdminSchema),
  controller.demoteAdmin
);

router.put(
  "/update",
  auth,
  validate(updateGroupSchema),
  controller.updateGroup
);

module.exports = router;
