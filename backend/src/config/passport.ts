import passport from 'passport';
import { Strategy as GoogleStrategy, type Profile, type VerifyCallback } from 'passport-google-oauth20';
import { findOrCreateGoogleUser } from '../services/auth.service';

const getRequiredEnv = (name: string) => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is not configured`);
  }

  return value;
};

export const configurePassport = () => {
  passport.use(
    new GoogleStrategy(
      {
        clientID: getRequiredEnv('GOOGLE_CLIENT_ID'),
        clientSecret: getRequiredEnv('GOOGLE_CLIENT_SECRET'),
        callbackURL: getRequiredEnv('GOOGLE_CALLBACK_URL'),
        scope: ['profile', 'email'],
      },
      async (_accessToken: string, _refreshToken: string, profile: Profile, done: VerifyCallback) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase();

          if (!email) {
            return done(new Error('Google account email is not available'));
          }

          const user = await findOrCreateGoogleUser({
            email,
            name: profile.displayName?.trim() || 'BVRIT User',
            profilePicture: profile.photos?.[0]?.value,
          });

          return done(null, user);
        } catch (error) {
          return done(error as Error);
        }
      },
    ),
  );
};

export default passport;
