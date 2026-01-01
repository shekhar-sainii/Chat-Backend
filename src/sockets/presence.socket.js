const User = require("../models/User");

module.exports = (io, socket) => {

  socket.on("disconnect", async () => {
    if (!socket.userId) return;

    await User.findByIdAndUpdate(socket.userId, {
      "status.isOnline": false,
      "status.lastSeen": new Date()
    });

    // broadcast presence update
    socket.broadcast.emit("user_offline", {
      userId: socket.userId
    });
  });

};
