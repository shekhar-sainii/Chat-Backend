const ApiError = require("../utils/ApiError");
const logger = require("../utils/logger");

const errorMiddleware = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // 🔹 Log error (important for production)
  logger.error(err.message);

  // 🔹 Mongoose bad ObjectId
  if (err.name === "CastError") {
    error = new ApiError(400, "Invalid ID format");
  }

  // 🔹 Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = new ApiError(
      409,
      `${field} already exists`
    );
  }

  // 🔹 Joi validation error
  if (err.isJoi) {
    error = new ApiError(
      400,
      "Validation error",
      err.details.map(d => d.message)
    );
  }

  // 🔹 JWT errors
  if (err.name === "JsonWebTokenError") {
    error = new ApiError(401, "Invalid token");
  }

  if (err.name === "TokenExpiredError") {
    error = new ApiError(401, "Token expired");
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Server Error",
    errors: error.errors || []
  });
};

module.exports = errorMiddleware;
