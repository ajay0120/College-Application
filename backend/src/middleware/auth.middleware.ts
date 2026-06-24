import type { NextFunction, Request, Response } from 'express';
import { verifyJwtToken, type AuthTokenPayload } from '../utils/jwt';

export interface AuthenticatedRequest extends Request {
  authUser?: AuthTokenPayload;
}

const getTokenFromRequest = (req: Request) => {
  const authorizationHeader = req.headers.authorization;

  if (authorizationHeader?.startsWith('Bearer ')) {
    return authorizationHeader.slice(7).trim();
  }

  if (typeof req.cookies?.accessToken === 'string' && req.cookies.accessToken.trim()) {
    return req.cookies.accessToken.trim();
  }

  return null;
};

export const protect = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is required',
      });
    }

    req.authUser = verifyJwtToken(token);
    return next();
  } catch (_error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }
};
