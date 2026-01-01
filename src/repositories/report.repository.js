const BaseRepository = require("./base.repository");
const Report = require("../models/Report");

class ReportRepository extends BaseRepository {
  constructor() {
    super(Report);
  }

  getAllReports() {
    return Report.find()
      .populate("reporterId", "username email")
      .populate("reportedUserId", "username email")
      .populate("messageId")
      .sort({ createdAt: -1 });
  }
}

module.exports = new ReportRepository();
