import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

export const authRoutes = Router();

authRoutes.post('/login', AuthController.login);
authRoutes.post('/register', AuthController.register);
authRoutes.post('/forgot-password', AuthController.forgotPassword);
authRoutes.get('/reset-token', AuthController.validateResetToken);
authRoutes.post('/reset-password', AuthController.resetPassword);
authRoutes.get('/me', authenticateToken, AuthController.me);
authRoutes.get('/profile', authenticateToken, AuthController.getProfile);
authRoutes.put('/profile', authenticateToken, AuthController.updateProfile);
