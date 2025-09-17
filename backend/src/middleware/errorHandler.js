import { CustomAPIError } from "../errors/index.js";

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({ error: messages.join(", ") });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      error: `Duplicate value entered for ${Object.keys(err.keyValue)} field`,
    });
  }

  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ error: "Invalid token" });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ error: "Token expired" });
  }

  return res
    .status(500)
    .json({ error: "Something went wrong, please try again later" });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
};
