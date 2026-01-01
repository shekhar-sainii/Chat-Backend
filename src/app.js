const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const apiRoutes = require("./routes");
const rateLimiter = require("./middlewares/rateLimiter.middleware");
const ApiError = require("./utils/ApiError");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

// ===== GLOBAL MIDDLEWARES =====
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimiter);

// ===== API ROUTES =====
app.use("/api", apiRoutes);


// ===== 404 =====
// app.all("*", (req, res, next) => {
//   next(new ApiError(404, `Route ${req.originalUrl} not found`));
// });

// ✅ 404 handler (safe)
app.use((req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

// ===== ERROR HANDLER =====
app.use(errorMiddleware);

module.exports = app;
