const { Server } = require("socket.io");
const connectionSocket = require("./connection.socket");
const messageSocket = require("./message.socket");
const presenceSocket = require("./presence.socket");
const groupSocket = require("./group.socket");

let io;

module.exports.initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.id);

    connectionSocket(io, socket);
    messageSocket(io, socket);
    presenceSocket(io, socket);
    groupSocket(io, socket);

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.id);
    });
  });

  return io;
};

module.exports.getIO = () => {
  if (!io) throw new Error("Socket.io not initialized");
  return io;
};
