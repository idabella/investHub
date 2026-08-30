import fs from 'fs';
import path from 'path';
import { User } from '../models/user.model';
import { AppNotification, Event, InvestGuide, LandingStats, News, Opportunity, Sector } from '../models/content.model';
import { CalendarSlot, Consultation, RevenueRecord } from '../models/consultation.model';
import {
  SEED_CALENDAR_SLOTS,
  SEED_CONSULTATIONS,
  SEED_EVENTS,
  SEED_INVEST_GUIDE,
  SEED_NEWS,
  SEED_NOTIFICATIONS,
  SEED_OPPORTUNITIES,
  SEED_REVENUE,
  SEED_SECTORS,
  SEED_STATS,
  SEED_USERS,
} from '../data/seed.data';

interface DatabaseSchema {
  users: User[];
  stats: LandingStats;
  opportunities: Opportunity[];
  sectors: Sector[];
  news: News[];
  events: Event[];
  investGuide: InvestGuide;
  consultations: Consultation[];
  calendarSlots: CalendarSlot[];
  revenue: RevenueRecord[];
  notifications: AppNotification[];
  resetTokens: Record<string, { email: string; expiresAt: number }>;
}

class Database {
  private data: DatabaseSchema;
  private readonly dbFilePath: string;

  constructor() {
    this.dbFilePath = path.resolve(process.cwd(), 'data', 'db.json');
    this.data = this.load();
  }

  private load(): DatabaseSchema {
    try {
      if (fs.existsSync(this.dbFilePath)) {
        const raw = fs.readFileSync(this.dbFilePath, 'utf-8');
        const parsed = JSON.parse(raw) as DatabaseSchema;
        if (!parsed.notifications) {
          parsed.notifications = [...SEED_NOTIFICATIONS];
        }
        return parsed;
      }
    } catch {
      // fallback to initial seed
    }
    return this.initSeed();
  }

  private initSeed(): DatabaseSchema {
    const seed: DatabaseSchema = {
      users: [...SEED_USERS],
      stats: { ...SEED_STATS },
      opportunities: [...SEED_OPPORTUNITIES],
      sectors: [...SEED_SECTORS],
      news: [...SEED_NEWS],
      events: [...SEED_EVENTS],
      investGuide: { ...SEED_INVEST_GUIDE },
      consultations: [...SEED_CONSULTATIONS],
      calendarSlots: [...SEED_CALENDAR_SLOTS],
      revenue: [...SEED_REVENUE],
      notifications: [...SEED_NOTIFICATIONS],
      resetTokens: {
        'valid-reset-token': { email: 'mehdi@mbs-counsel.tn', expiresAt: Date.now() + 3600 * 1000 * 24 },
        'expired-reset-token': { email: 'mehdi@mbs-counsel.tn', expiresAt: Date.now() - 3600 * 1000 },
      },
    };
    this.save(seed);
    return seed;
  }

  public save(dataToSave?: DatabaseSchema): void {
    if (dataToSave) {
      this.data = dataToSave;
    }
    try {
      const dir = path.dirname(this.dbFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.dbFilePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch {
      // in-memory fallback
    }
  }

  // Users
  get users(): User[] { return this.data.users; }
  // Stats
  get stats(): LandingStats { return this.data.stats; }
  // Opportunities
  get opportunities(): Opportunity[] { return this.data.opportunities; }
  // Sectors
  get sectors(): Sector[] { return this.data.sectors; }
  // News
  get news(): News[] { return this.data.news; }
  // Events
  get events(): Event[] { return this.data.events; }
  // Invest Guide
  get investGuide(): InvestGuide { return this.data.investGuide; }
  // Consultations
  get consultations(): Consultation[] { return this.data.consultations; }
  // Calendar
  get calendarSlots(): CalendarSlot[] { return this.data.calendarSlots; }
  // Revenue
  get revenue(): RevenueRecord[] { return this.data.revenue; }
  // Notifications
  get notifications(): AppNotification[] { return this.data.notifications; }
  // Reset Tokens
  get resetTokens(): Record<string, { email: string; expiresAt: number }> { return this.data.resetTokens; }
}

export const db = new Database();
