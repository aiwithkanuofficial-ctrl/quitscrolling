import { NextFunction, Request, Response } from 'express';

export function errorHandler(
  err: Error & { status?: number; statusCode?: number },
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) return next(err);

  const status = err.status ?? err.statusCode ?? 500;

  req.log.error({ err, status }, 'Unhandled request error');

  res.status(status).json({
    error:
      process.env['NODE_ENV'] === 'production'
        ? status < 500
          ? err.message
          : 'Internal server error'
        : err.message,
  });
}
