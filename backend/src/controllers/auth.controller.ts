import type { NextFunction, Request, Response } from 'express';
import passport from '../config/passport';
import { generateJwtToken } from '../utils/jwt';
import type { User } from '../generated/prisma/client';
import type { AuthenticatedRequest } from '../middleware/auth.middleware';

const sanitizeUser = (user: User) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  rollNumber: user.rollNumber,
  profilePicture: user.profilePicture,
  userType: user.userType,
  systemRole: user.systemRole,
  branchId: user.branchId,
  batch: user.batch,
});

export const redirectToGoogle = passport.authenticate('google', {
  scope: ['profile', 'email'],
  session: false,
  prompt: 'select_account',
});

export const handleGoogleCallback = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate('google', { session: false }, (error: Error | null, user?: User | false) => {
    if (error) {
      return next(error);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Google authentication failed',
      });
    }

    const token = generateJwtToken({
      sub: user.id,
      email: user.email,
      systemRole: user.systemRole,
      userType: user.userType,
    });

    res.cookie('accessToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token,
      user: sanitizeUser(user),
    });
  })(req, res, next);
};

export const getCurrentUser = (req: AuthenticatedRequest, res: Response) => {
  return res.status(200).json({
    success: true,
    user: req.authUser,
  });
};

export const logout = (_req: Request, res: Response) => {
  res.clearCookie('accessToken');

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};
