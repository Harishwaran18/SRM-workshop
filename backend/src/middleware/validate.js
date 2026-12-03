import { ApiError } from '../utils/errors.js';

export function validate(schemas) {
  return (req, _res, next) => {
    try {
      const validated = {};
      for (const key of ['params', 'query', 'body']) {
        if (schemas[key]) {
          validated[key] = schemas[key].parse(req[key]);
        }
      }
      req.validated = validated;
      next();
    } catch (error) {
      if (error?.issues) {
        const details = error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message
        }));
        return next(ApiError.badRequest('Validation failed', details));
      }
      next(error);
    }
  };
}
