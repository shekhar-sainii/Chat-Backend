const connectDB = require("./db");
const redis = require("./redis");
const serverConfig = require("./server");

module.exports = {
  connectDB,
  redis,
  serverConfig
};
