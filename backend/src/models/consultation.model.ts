export type ConsultationStatus = 'PENDING' | 'ACCEPTED' | 'COMPLETED' | 'CANCELLED';

export interface ConsultationMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  content: string;
  timestamp: string;
}

export interface Consultation {
  id: string;
  expertId: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  subject: string;
  sector: string;
  type: 'WRITTEN' | 'VIDEO';
  price: number;
  status: ConsultationStatus;
  scheduledAt?: string;
  createdAt: string;
  messages: ConsultationMessage[];
}

export interface CalendarSlot {
  id: string;
  expertId: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  bookedBy?: string;
}

export interface RevenueRecord {
  month: string;
  consultationsCount: number;
  grossAmount: number;
  netAmount: number;
  currency: string;
}
