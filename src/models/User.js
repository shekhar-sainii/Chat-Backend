const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email:    { type: String, unique: true },
  phone:    { type: String, unique: true },
  password: { type: String, required: true },

  avatar: String,
  bio: String,

  // 🔐 Embedded settings
  settings: {
    lastSeenVisibility: {
      type: String,
      enum: ["everyone", "contacts", "nobody"],
      default: "everyone"
    },
    profilePhotoVisibility: {
      type: String,
      enum: ["everyone", "contacts", "nobody"],
      default: "everyone"
    },
    readReceipts: { type: Boolean, default: true },
    notifications: { type: Boolean, default: true }
  },

  // 🟢 Online / Last Seen
  status: {
    isOnline: { type: Boolean, default: false },
    lastSeen: Date
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
