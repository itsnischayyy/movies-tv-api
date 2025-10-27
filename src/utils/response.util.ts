import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';

// These can be used to standardize responses, though the controller
// implementation above handles it directly for clarity.

export const sendSuccess = (res: Response, data: any, message: string, statusCode = StatusCodes.OK) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (res: Response, message: string, statusCode = StatusCodes.BAD_REQUEST, code = 'ERROR') => {
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
    },
  });
};