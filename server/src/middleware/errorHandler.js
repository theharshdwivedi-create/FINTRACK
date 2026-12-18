import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.js';

export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

// Express recognises an error handler by its 4 parameters
export function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  if (status === 500) console.error(err);

  res.status(status).json({
    success: false,
    message:
      status === 500 && env.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message,
  });
}