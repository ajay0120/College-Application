import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { ZodError } from 'zod';
import passport, { configurePassport } from './config/passport';
import authRouter from './routes/auth.routes';
import experienceRouter from './routes/experience.routes';

const app = express();

const corsOptions: cors.CorsOptions = {
  origin: process.env.CORS_ORIGIN?.split(',').map((origin) => origin.trim()) ?? true,
  credentials: true,
};

app.disable('x-powered-by');

app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());
configurePassport();
app.use(passport.initialize());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1/auth', authRouter);
app.use('/api/experiences', experienceRouter);

app.use((_req: Request, _res: Response, next: NextFunction) => {
  const error = new Error('Route not found') as Error & { statusCode?: number };
  error.statusCode = 404;
  next(error);
});

app.use((error: Error & { statusCode?: number }, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  const statusCode = error.statusCode ?? 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction && statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal server error',
    ...(isProduction ? {} : { stack: error.stack }),
  });
});

export default app;
