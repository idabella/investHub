import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ENV } from '../config/env';
import { ApiRole } from '../models/user.model';
import { db } from '../config/db';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: ApiRole;
  };
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;

  if (!token) {
    res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Token d’authentification requis.' });
    return;
  }

  try {
    const payload = jwt.verify(token, ENV.JWT_SECRET) as {
      sub: string;
      email: string;
      name: string;
      role: ApiRole;
    };

    // Verify user exists and is active in database
    const user = db.users.find((u) => u.id === payload.sub);
    if (!user || user.status !== 'ACTIVE') {
      res.status(403).json({ code: 'ACCOUNT_INVALID', message: 'Compte inactif ou invalide.' });
      return;
    }

    req.user = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    };

    next();
  } catch {
    res.status(401).json({ code: 'TOKEN_INVALID', message: 'Token invalide ou expiré.' });
  }
};

export const requireRoles = (...roles: ApiRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ code: 'FORBIDDEN', message: 'Accès non autorisé pour ce profil.' });
      return;
    }
    next();
  };
};
