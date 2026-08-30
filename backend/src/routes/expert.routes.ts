import { Router } from 'express';
import { ExpertController } from '../controllers/expert.controller';
import { authenticateToken, requireRoles } from '../middlewares/auth.middleware';

export const expertRoutes = Router();

// Consultations (Accessible by authenticated users, responses restricted to expert)
expertRoutes.get('/consultations', authenticateToken, ExpertController.getConsultations);
expertRoutes.get('/consultations/:id', authenticateToken, ExpertController.getConsultationById);
expertRoutes.post('/consultations', authenticateToken, ExpertController.createConsultation);
expertRoutes.post('/consultations/:id/reply', authenticateToken, requireRoles('EXPERT', 'ADMIN'), ExpertController.replyConsultation);

// Expert Private Services
expertRoutes.get('/expert/stats', authenticateToken, requireRoles('EXPERT', 'ADMIN'), ExpertController.getStats);
expertRoutes.get('/expert/calendar', authenticateToken, requireRoles('EXPERT', 'ADMIN'), ExpertController.getCalendarSlots);
expertRoutes.post('/expert/calendar', authenticateToken, requireRoles('EXPERT', 'ADMIN'), ExpertController.saveCalendarSlots);
expertRoutes.get('/expert/revenue', authenticateToken, requireRoles('EXPERT', 'ADMIN'), ExpertController.getRevenue);
