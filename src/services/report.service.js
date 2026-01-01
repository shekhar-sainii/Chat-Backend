const reportRepo = require("../repositories/report.repository");
const ApiError = require("../utils/ApiError");

exports.createReport = async (reporterId, data) => {
  return reportRepo.create({
    reporterId,
    reportedUserId: data.reportedUserId,
    messageId: data.messageId,
    reason: data.reason,
    description: data.description
  });
};

exports.getAllReports = async () => {
  return reportRepo.getAllReports();
};

exports.getReportById = async (reportId) => {
  const report = await reportRepo.findById(reportId);
  if (!report) throw new ApiError(404, "Report not found");
  return report;
};

exports.updateReportStatus = async (reportId, status) => {
  const report = await reportRepo.findById(reportId);
  if (!report) throw new ApiError(404, "Report not found");

  report.status = status;
  await report.save();

  return report;
};
