const reportService = require("../services/report.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.createReport = catchAsync(async (req, res) => {
  const report = await reportService.createReport(req.user.id, req.body);
  res.status(201).json(new ApiResponse(report, "Report submitted"));
});

// 🔐 ADMIN
exports.getAllReports = catchAsync(async (req, res) => {
  const reports = await reportService.getAllReports();
  res.json(new ApiResponse(reports));
});

exports.getReportById = catchAsync(async (req, res) => {
  const report = await reportService.getReportById(req.params.reportId);
  res.json(new ApiResponse(report));
});

exports.updateReportStatus = catchAsync(async (req, res) => {
  const report = await reportService.updateReportStatus(
    req.params.reportId,
    req.body.status
  );

  res.json(new ApiResponse(report, "Status updated"));
});
