import { Router } from 'express';
import { PublicContentController } from '../controllers/public.controller';
import { ChatbotController } from '../controllers/chatbot.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

export const publicRoutes = Router();

// Landing Stats
publicRoutes.get('/landing/stats', PublicContentController.getStats);

// Opportunities
publicRoutes.get('/opportunities', PublicContentController.getOpportunities);

// News
publicRoutes.get('/news', PublicContentController.getNews);
publicRoutes.get('/news/:id', PublicContentController.getNewsById);

// Sectors
publicRoutes.get('/sectors', PublicContentController.getSectors);
publicRoutes.get('/sectors/:slug', PublicContentController.getSectorBySlug);

// Events
publicRoutes.get('/events', PublicContentController.getEvents);
publicRoutes.get('/events/:id', PublicContentController.getEventById);
publicRoutes.post('/events/:id/register', authenticateToken, PublicContentController.registerEvent);

// Invest Guide
publicRoutes.get('/investir', PublicContentController.getInvestGuide);

// Chatbot Assistant
publicRoutes.post('/chatbot/message', ChatbotController.handleMessage);

// Notifications
publicRoutes.get('/notifications', authenticateToken, PublicContentController.getNotifications);
publicRoutes.post('/notifications/:id/read', authenticateToken, PublicContentController.markNotificationRead);
publicRoutes.post('/notifications/read-all', authenticateToken, PublicContentController.markAllNotificationsRead);

