import { Response } from 'express';
import { db } from '../config/db';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { ConsultationMessage } from '../models/consultation.model';

export class ExpertController {
  static getStats(req: AuthenticatedRequest, res: Response): void {
    const expertId = req.user?.id;
    const isDemoExpert = req.user?.email === 'mehdi@mbs-counsel.tn' || expertId === 'usr_expert_mehdi';

    if (isDemoExpert) {
      res.json({
        consultationsThisMonth: 47,
        pendingConsultations: 8,
        monthlyRevenue: 18450,
        averageRating: 4.8,
        revenueThisMonth: 18450,
        revenueLastMonth: 14200,
        revenueGrowth: 29.9,
        upcomingPayouts: 2340,
      });
      return;
    }

    const expertConsultations = db.consultations.filter((c) => c.expertId === expertId);
    const pendingCount = expertConsultations.filter((c) => c.status === 'PENDING').length;
    const completed = expertConsultations.filter((c) => c.status === 'COMPLETED');
    const totalRev = completed.reduce((acc, c) => acc + (c.price || 0), 0);

    res.json({
      consultationsThisMonth: expertConsultations.length,
      pendingConsultations: pendingCount,
      monthlyRevenue: totalRev,
      averageRating: 5.0,
      revenueThisMonth: totalRev,
      revenueLastMonth: 0,
      revenueGrowth: 0,
      upcomingPayouts: 0,
    });
  }

  static getConsultations(req: AuthenticatedRequest, res: Response): void {
    const expertId = req.user?.id;
    const isDemoExpert = req.user?.email === 'mehdi@mbs-counsel.tn' || expertId === 'usr_expert_mehdi';

    if (isDemoExpert) {
      // Demo expert receives the rich demo consultations
      const consultations = db.consultations.filter(
        (c) => c.expertId === expertId || c.expertId === 'usr_expert_mehdi'
      );
      res.json(consultations);
      return;
    }

    // New / Real experts only see their own real consultations (starts empty)
    const consultations = db.consultations.filter((c) => c.expertId === expertId);
    res.json(consultations);
  }

  static getConsultationById(req: AuthenticatedRequest, res: Response): void {
    const id = req.params.id;
    const consultation = db.consultations.find((c) => c.id === id);

    if (!consultation) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Consultation introuvable.' });
      return;
    }

    res.json(consultation);
  }

  static createConsultation(req: AuthenticatedRequest, res: Response): void {
    const { expertId, subject, sector, type, price, message, country } = req.body;

    if (!subject || !message) {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Le sujet et le message sont requis.' });
      return;
    }

    const assignedExpertId = expertId || 'usr_expert_mehdi';
    const consultationId = `C-${Date.now().toString().slice(-4)}`;

    const newConsultation: any = {
      id: consultationId,
      expertId: assignedExpertId,
      clientId: req.user?.id || 'usr_anonymous',
      clientName: req.user?.name || 'Investisseur Partenaire',
      clientEmail: req.user?.email || 'client@investintunisia.tn',
      country: country || 'France',
      countryCode: 'FR',
      subject: String(subject).trim(),
      question: String(message).trim(),
      sector: sector || 'technologies',
      type: type || 'WRITTEN',
      price: price ? Number(price) : 350,
      status: 'pending',
      priority: 'high',
      receivedAt: 'À l’instant',
      hoursAgo: 0,
      createdAt: new Date().toISOString(),
      messages: [
        {
          id: `msg_${Date.now()}`,
          senderId: req.user?.id || 'usr_anonymous',
          senderName: req.user?.name || 'Investisseur Partenaire',
          senderRole: req.user?.role || 'INVESTOR',
          content: String(message).trim(),
          timestamp: new Date().toISOString(),
        },
      ],
      history: [
        {
          id: `h_${Date.now()}`,
          role: 'client',
          message: String(message).trim(),
          at: 'À l’instant',
          status: 'pending',
          priority: 'high',
        },
      ],
    };

    db.consultations.unshift(newConsultation);

    // Create Notification for the assigned expert
    db.notifications.unshift({
      id: `N-${Date.now()}`,
      userId: assignedExpertId,
      kind: 'consultation',
      title: 'Nouvelle demande de consultation',
      body: `${newConsultation.country} — ${newConsultation.subject}`,
      at: 'À l’instant',
      unread: true,
      link: `/consultations/${consultationId}`,
    });

    db.save();

    res.status(201).json({
      success: true,
      message: 'Demande de consultation transmise avec succès.',
      consultation: newConsultation,
    });
  }

  static replyConsultation(req: AuthenticatedRequest, res: Response): void {
    const id = req.params.id;
    const { content } = req.body;

    if (!content || !String(content).trim()) {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Le message ne peut pas être vide.' });
      return;
    }

    const consultation = db.consultations.find((c) => c.id === id);
    if (!consultation) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Consultation introuvable.' });
      return;
    }

    const newMessage: ConsultationMessage = {
      id: `msg_${Date.now()}`,
      senderId: req.user!.id,
      senderName: req.user!.name,
      senderRole: req.user!.role,
      content: String(content).trim(),
      timestamp: new Date().toISOString(),
    };

    if (!consultation.messages) consultation.messages = [];
    consultation.messages.push(newMessage);
    (consultation as any).status = 'completed';

    if ((consultation as any).history) {
      (consultation as any).history.push({
        id: `h_${Date.now()}`,
        role: 'expert',
        message: String(content).trim(),
        at: 'À l’instant',
        status: 'completed',
      });
    }

    db.save();

    res.json({ success: true, message: 'Réponse transmise avec succès.', consultation });
  }

  static getCalendarSlots(req: AuthenticatedRequest, res: Response): void {
    const expertId = req.user?.id;
    const isDemoExpert = req.user?.email === 'mehdi@mbs-counsel.tn' || expertId === 'usr_expert_mehdi';

    if (isDemoExpert) {
      const slots = db.calendarSlots.filter(
        (s) => s.expertId === expertId || s.expertId === 'usr_expert_mehdi'
      );
      res.json(slots);
      return;
    }

    const slots = db.calendarSlots.filter((s) => s.expertId === expertId);
    res.json(slots);
  }

  static saveCalendarSlots(req: AuthenticatedRequest, res: Response): void {
    const expertId = req.user?.id;
    if (!expertId) {
      res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Non authentifié.' });
      return;
    }

    const { slots } = req.body;
    if (Array.isArray(slots)) {
      // Remove old slots for this expert
      const otherSlots = db.calendarSlots.filter((s) => s.expertId !== expertId);
      db.save({
        ...db['data'],
        calendarSlots: [...otherSlots, ...slots.map((s: any) => ({ ...s, expertId }))],
      });
    }

    res.json({ success: true, message: 'Disponibilités sauvegardées.' });
  }

  static getRevenue(req: AuthenticatedRequest, res: Response): void {
    const expertId = req.user?.id;
    const isDemoExpert = req.user?.email === 'mehdi@mbs-counsel.tn' || expertId === 'usr_expert_mehdi';

    if (isDemoExpert) {
      res.json(db.revenue);
      return;
    }

    // Calculate real revenue for new expert
    const expertConsultations = db.consultations.filter(
      (c) => c.expertId === expertId && c.status === 'COMPLETED'
    );
    const totalRevenue = expertConsultations.reduce((sum, c) => sum + (c.price || 0), 0);

    res.json({
      totalRevenue,
      balance: totalRevenue,
      pendingPayout: 0,
      completedConsultations: expertConsultations.length,
      records: [],
      transactions: [],
    });
  }
}
