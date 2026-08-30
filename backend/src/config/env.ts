import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  JWT_SECRET: process.env.JWT_SECRET || 'tunisia_invest_super_secret_jwt_key_2026',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  CORS_ORIGINS: (process.env.CORS_ORIGIN || 'http://localhost:4200,http://127.0.0.1:4200').split(','),
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || process.env.GEMENI_API_KEY || '',
};
