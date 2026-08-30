export interface LandingStats {
  investors: number;
  opportunities: number;
  sectors: number;
  users: number;
}

export interface Opportunity {
  id: number;
  title: string;
  sector: string;
  country: string;
  amount: string;
  description: string;
  date: string;
  badge: string;
  roi: string;
}

export interface News {
  id: number;
  title: string;
  summary: string;
  body: string;
  date: string;
  category: string;
  sector: string;
  region: string;
  img: string;
  readTime: string;
}

export interface Sector {
  id: number;
  slug: string;
  icon: string;
  name: string;
  description: string;
  color: string;
  img: string;
  projectCount: number;
  keyFigures: { label: string; value: string }[];
  yearSeries: { year: number; value: number }[];
  flagshipProjects: { title: string; location: string; amount: string }[];
  fiscalAdvantages: string[];
}

export type EventType = 'salon' | 'conference' | 'webinar';

export interface Event {
  id: number;
  title: string;
  type: EventType;
  date: string;
  time: string;
  location: string;
  summary: string;
  description: string;
  capacity: number;
  registeredUserIds?: string[];
}

export interface InvestGuide {
  advantages: { title: string; description: string }[];
  fiscalIncentives: { sector: string; incentive: string; duration: string }[];
  freeZones: { name: string; city: string; focus: string; benefits: string[] }[];
  companySteps: string[];
  faq: { q: string; a: string }[];
}

export type NotificationKind = 'consultation' | 'payment' | 'meeting' | 'system' | 'product';

export interface AppNotification {
  id: string;
  userId?: string;
  kind: NotificationKind;
  title: string;
  body: string;
  at: string;
  unread: boolean;
  link: string;
}
