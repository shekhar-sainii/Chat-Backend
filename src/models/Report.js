const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  reporterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  reportedUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  messageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Message"
  },

  reason: String,
  description: String,

  status: {
    type: String,
    enum: ["pending", "reviewed", "action_taken"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Report", reportSchema);
