const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  type: {
    type: String,
    enum: ["text", "image", "video"],
    required: true
  },

  text: String,
  mediaUrl: String,

  viewers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],

  expiresAt: {
    type: Date,
    required: true
  }

}, { timestamps: true });

// ⏰ Auto delete after 24h
storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Story", storySchema);
