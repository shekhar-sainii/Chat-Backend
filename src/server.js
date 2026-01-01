require("dotenv").config();
const http = require("http");

const app = require("./app");
const { connectDB, serverConfig } = require("./config");
const { initSocket } = require("./sockets");

// connect DB
connectDB();

// create server
const server = http.createServer(app);

// init socket
initSocket(server);

// start server
server.listen(serverConfig.PORT, () => {
  console.log(
    `🚀 Server running on port ${serverConfig.PORT} (${serverConfig.NODE_ENV})`
  );
});
