const User = require("../models/User");

module.exports = (io, socket) => {

  // 🔹 initial setup
  socket.on("setup", async ({ userId }) => {
    socket.userId = userId;

    socket.join(userId); // personal room (multi-device support)

    await User.findByIdAndUpdate(userId, {
      "status.isOnline": true
    });

    socket.emit("connected");
  });

  // 🔹 join conversation room
  socket.on("join_conversation", (conversationId) => {
    socket.join(conversationId);
  });

};
