import { Router } from 'express';
import { getCurrentUser, handleGoogleCallback, logout, redirectToGoogle } from '../controllers/auth.controller';
import { protect } from '../middleware/auth.middleware';

const authRouter = Router();

authRouter.get('/google', redirectToGoogle);
authRouter.get('/google/callback', handleGoogleCallback);
authRouter.get('/me', protect, getCurrentUser);
authRouter.post('/logout', logout);

export default authRouter;
