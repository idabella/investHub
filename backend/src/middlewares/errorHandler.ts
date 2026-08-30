import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
  console.error('[Error Middleware]:', err);
  const status = err.status || 500;
  const message = err.message || 'Une erreur interne est survenue sur le serveur.';
  const code = err.code || 'INTERNAL_SERVER_ERROR';

  res.status(status).json({ code, message });
};
