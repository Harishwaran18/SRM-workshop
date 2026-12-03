import { config } from '../config/env.js';
import { ApiError } from '../utils/errors.js';

export function requireAdmin(req, _res, next) {
  if (!config.adminApiKey) {
    return next(ApiError.forbidden('Admin API is disabled'));
  }

  const provided = req.get('x-api-key') || '';
  if (provided.length !== config.adminApiKey.length) {
    return next(ApiError.unauthorized());
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(config.adminApiKey);
  if (!a.equals(b)) return next(ApiError.unauthorized());

  next();
}
