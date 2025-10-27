import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

// This middleware is now less necessary since we parse in the controller,
// which is a more modern pattern. However, it's useful if you prefer the
// middleware-based validation approach.

export const validate = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    next(error); // Pass ZodError to the global error handler
  }
};