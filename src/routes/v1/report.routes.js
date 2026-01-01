const express = require("express");
const router = express.Router();

const controller = require("../../controllers/report.controller");
const auth = require("../../middlewares/auth.middleware");
const validate = require("../../middlewares/validate.middleware");
const {
  createReportSchema,
  updateReportStatusSchema
} = require("../../validations/report.validation");

// 👤 USER
router.post(
  "/",
  auth,
  validate(createReportSchema),
  controller.createReport
);

// 🔐 ADMIN ROUTES
router.get(
  "/",
  auth,            // later: admin middleware
  controller.getAllReports
);

router.get(
  "/:reportId",
  auth,
  controller.getReportById
);

router.put(
  "/:reportId/status",
  auth,
  validate(updateReportStatusSchema),
  controller.updateReportStatus
);

module.exports = router;
