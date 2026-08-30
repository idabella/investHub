import { Request, Response } from 'express';
import { db } from '../config/db';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export class PublicContentController {
  static getStats(req: Request, res: Response): void {
    res.json(db.stats);
  }

  static getOpportunities(req: Request, res: Response): void {
    const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : 100;
    const sector = String(req.query.sector || '').toLowerCase();

    let items = [...db.opportunities];
    if (sector) {
      items = items.filter((o) => o.sector.toLowerCase().includes(sector));
    }

    res.json(items.slice(0, limit));
  }

  static getNews(req: Request, res: Response): void {
    const page = Math.max(1, parseInt(String(req.query.page || '1'), 10));
    const pageSize = Math.max(1, parseInt(String(req.query.pageSize || '10'), 10));
    const sector = String(req.query.sector || '').toLowerCase();
    const region = String(req.query.region || '').toLowerCase();
    const q = String(req.query.q || '').toLowerCase().trim();

    let items = [...db.news];

    if (sector) {
      items = items.filter((n) => n.sector.toLowerCase() === sector);
    }
    if (region) {
      items = items.filter((n) => n.region.toLowerCase() === region);
    }
    if (q) {
      items = items.filter((n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q));
    }

    const total = items.length;
    const start = (page - 1) * pageSize;
    const paginatedItems = items.slice(start, start + pageSize);

    res.json({
      items: paginatedItems,
      total,
      page,
      pageSize,
    });
  }

  static getNewsById(req: Request, res: Response): void {
    const id = parseInt(req.params.id, 10);
    const item = db.news.find((n) => n.id === id);

    if (!item) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Actualité introuvable.' });
      return;
    }

    res.json(item);
  }

  static getSectors(req: Request, res: Response): void {
    res.json(db.sectors);
  }

  static getSectorBySlug(req: Request, res: Response): void {
    const slug = req.params.slug;
    const sector = db.sectors.find((s) => s.slug.toLowerCase() === slug.toLowerCase());

    if (!sector) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Secteur introuvable.' });
      return;
    }

    res.json(sector);
  }

  static getEvents(req: Request, res: Response): void {
    const type = String(req.query.type || '');
    const from = String(req.query.from || '');

    let items = [...db.events];
    if (type) {
      items = items.filter((e) => e.type === type);
    }
    if (from) {
      items = items.filter((e) => e.date >= from);
    }

    items.sort((a, b) => a.date.localeCompare(b.date));
    res.json(items);
  }

  static getEventById(req: Request, res: Response): void {
    const id = parseInt(req.params.id, 10);
    const event = db.events.find((e) => e.id === id);

    if (!event) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Événement introuvable.' });
      return;
    }

    res.json(event);
  }

  static registerEvent(req: AuthenticatedRequest, res: Response): void {
    const id = parseInt(req.params.id, 10);
    const event = db.events.find((e) => e.id === id);

    if (!event) {
      res.status(404).json({ code: 'NOT_FOUND', message: 'Événement introuvable.' });
      return;
    }

    if (!req.user) {
      res.status(401).json({ code: 'UNAUTHENTICATED', message: 'Connectez-vous pour vous inscrire.' });
      return;
    }

    if (!event.registeredUserIds) {
      event.registeredUserIds = [];
    }

    if (!event.registeredUserIds.includes(req.user.id)) {
      event.registeredUserIds.push(req.user.id);
      db.save();
    }

    res.json({
      success: true,
      message: `Inscription confirmée pour « ${event.title} ».`,
    });
  }

  static getInvestGuide(req: Request, res: Response): void {
    res.json(db.investGuide);
  }

  static getNotifications(req: AuthenticatedRequest, res: Response): void {
    const isDemo = !req.user || req.user.email === 'mehdi@mbs-counsel.tn' || req.user.id === 'usr_expert_mehdi';
    if (isDemo) {
      res.json(db.notifications);
      return;
    }
    const userNotifs = db.notifications.filter((n) => n.userId === req.user?.id);
    res.json(userNotifs);
  }

  static markNotificationRead(req: AuthenticatedRequest, res: Response): void {
    const id = req.params.id;
    const notif = db.notifications.find((n) => n.id === id);
    if (notif) {
      notif.unread = false;
      db.save();
    }
    res.json({ success: true });
  }

  static markAllNotificationsRead(req: AuthenticatedRequest, res: Response): void {
    const isDemo = !req.user || req.user.email === 'mehdi@mbs-counsel.tn' || req.user.id === 'usr_expert_mehdi';
    if (isDemo) {
      db.notifications.forEach((n) => (n.unread = false));
    } else {
      db.notifications.filter((n) => n.userId === req.user?.id).forEach((n) => (n.unread = false));
    }
    db.save();
    res.json({ success: true });
  }
}
