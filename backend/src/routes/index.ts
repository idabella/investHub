import { Router } from 'express';
import { authRoutes } from './auth.routes';
import { publicRoutes } from './public.routes';
import { expertRoutes } from './expert.routes';

export const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/', publicRoutes);
apiRouter.use('/', expertRoutes);
