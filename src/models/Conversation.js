const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["private", "group"],
    required: true
  },

  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],

  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group",
    default: null
  },

  // 🧹 clear chat (per user)
  clearedBy: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    clearedAt: Date
  }],

  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: "Message" },
  lastMessageAt: Date,

  mutedBy: [{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  mutedUntil: Date // null = forever
}]

}, { timestamps: true });

conversationSchema.index({ participants: 1 });

module.exports = mongoose.model("Conversation", conversationSchema);
