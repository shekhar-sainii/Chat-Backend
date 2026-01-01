const express = require("express");
const router = express.Router();

// import all v1 route files
const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const conversationRoutes = require("./conversation.routes");
const messageRoutes = require("./message.routes");
const groupRoutes = require("./group.routes");
const storyRoutes = require("./story.routes");
const reportRoutes = require("./report.routes");

// mount routes
router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/conversation", conversationRoutes);
router.use("/message", messageRoutes);
router.use("/group", groupRoutes);
router.use("/story", storyRoutes);
router.use("/report", reportRoutes);

module.exports = router;
