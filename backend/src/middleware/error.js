import { ApiError } from '../utils/errors.js';
import { config } from '../config/env.js';

export function notFound(req, _res, next) {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
}

export function errorHandler(error, req, res, _next) {
  let status = 500;
  let code = 'INTERNAL_ERROR';
  let message = 'An unexpected error occurred';
  let details;

  if (error instanceof ApiError) {
    status = error.status;
    code = error.code;
    message = error.message;
    details = error.details;
  } else if (error?.message?.includes('UNIQUE constraint failed')) {
    status = 409;
    code = 'CONFLICT';
    message = 'A record with those details already exists';
  } else if (error?.message?.includes('SQLITE_CONSTRAINT')) {
    status = 400;
    code = 'BAD_REQUEST';
    message = 'The request violates a data constraint';
  }

  if (status >= 500) {
    console.error(`[error] ${req.method} ${req.originalUrl}`, error);
  }

  const payload = { success: false, error: { code, message } };
  if (details) payload.error.details = details;
  if (!config.isProduction && status >= 500 && error?.stack) {
    payload.error.stack = error.stack;
  }

  res.status(status).json(payload);
}
