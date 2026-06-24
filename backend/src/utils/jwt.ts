import jwt, { type SignOptions } from 'jsonwebtoken';

export interface AuthTokenPayload {
  sub: string;
  email: string;
  systemRole: string;
  userType: string;
}

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();

  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  return secret;
};

export const generateJwtToken = (payload: AuthTokenPayload) => {
  const expiresIn = process.env.JWT_EXPIRES_IN?.trim() || '7d';

  return jwt.sign(payload, getJwtSecret(), {
    expiresIn,
  } as SignOptions);
};

export const verifyJwtToken = (token: string) => {
  return jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
};
