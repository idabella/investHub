import express from 'express';
import cors from 'cors';
import { ENV } from './config/env';
import { apiRouter } from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl) or localhost
      if (!origin || ENV.CORS_ORIGINS.includes(origin) || origin.includes('localhost') || origin.includes('127.0.0.1')) {
        callback(null, true);
      } else {
        callback(null, true); // Permissive in local development
      }
    },
    credentials: true,
  })
);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging in development
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[HTTP] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'UP', service: 'Tunisia Invest Backend API', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api', apiRouter);

// Central error handler
app.use(errorHandler);

// Server startup
const server = app.listen(ENV.PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Tunisia Invest Backend running on http://localhost:${ENV.PORT}`);
  console.log(`🔗 API Base URL: http://localhost:${ENV.PORT}/api`);
  console.log(`🏥 Health check: http://localhost:${ENV.PORT}/api/health`);
  console.log(`=======================================================`);
});

export default server;
