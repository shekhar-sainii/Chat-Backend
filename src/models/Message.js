const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  conversationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Conversation",
    required: true
  },

  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  type: {
    type: String,
    enum: ["text", "image", "audio", "emoji"],
    default: "text"
  },

  text: String,
  mediaUrl: String,
  duration: Number,

  reactions: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    emoji: String
  }],

  // delete for me
  deletedFor: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],

  // delete for everyone
  deletedForEveryone: {
    type: Boolean,
    default: false
  },

  // edit
  isEdited: { type: Boolean, default: false },
  editedAt: Date

}, { timestamps: true });

messageSchema.index({ conversationId: 1, createdAt: 1 });

module.exports = mongoose.model("Message", messageSchema);
